import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {creatureHpGuardExpressions} from "../scripts/h0d-numeric-field-safety.mjs";
const load=async file=>JSON.parse(await readFile(new URL("../data/templates/"+file,import.meta.url),"utf8"));
const old=await load("H0D_Actor-template-creature-v1.28.json");
const next=await load("H0D_Actor-template-creature-v1.29.json");
assert.equal(next._id,old._id);
assert.equal(next.name,"H0D_Actor-template-creature v1.29");
assert.equal(next.system.templateSystemUniqueVersion,old.system.templateSystemUniqueVersion+8);
const normalized=structuredClone(next);
normalized.name=old.name;
normalized.system.templateSystemUniqueVersion=old.system.templateSystemUniqueVersion;
normalized.system.body=old.system.body;
assert.deepEqual(normalized,old,"Outside body, name and version, everything remains unchanged");
const all=(root)=>{const a=[];const walk=o=>{if(!o||typeof o!=="object")return;if(o.type)a.push(o);Object.values(o).forEach(walk);};walk(root);return a;};
const fields=root=>all(root).filter(o=>o.key&&!["panel","tab","tabbedPanel","table"].includes(o.type)).sort((a,b)=>a.key.localeCompare(b.key)||JSON.stringify(a).localeCompare(JSON.stringify(b)));
const before=fields(old.system.body),after=fields(next.system.body);
assert.equal(before.length,146);
const guard=creatureHpGuardExpressions();
const hp=after.filter(o=>o.key==="H0D_Creature_PV_Actuels");
assert.equal(hp.length,1);
for(const [key,value] of Object.entries(guard)) assert.equal(hp[0][key],value);
const expected=structuredClone(before);
const originalHp=expected.filter(o=>o.key==="H0D_Creature_PV_Actuels");
assert.equal(originalHp.length,1);
assert.equal(originalHp[0].editableFormula,"");
assert.equal(originalHp[0].minVal,"0");
assert.equal(originalHp[0].maxVal,"${H0D_Creature_PV_Max_Calc}$");
Object.assign(originalHp[0],guard);
// BAC-06T: CSB skips unresolved rows in lookup. A partial sum will otherwise
// count as computed and never be retried in the same preparation cycle.
const armorDef=expected.filter(o=>o.key==="H0D_Creature_Armure_DEF_Total_Calc");
assert.equal(armorDef.length,1);
assert.equal(armorDef[0].value,"${sum(lookup('H0D_Creature_Armures_Container','H0D_Creature_Armure_DEF_Hid'))}$");
armorDef[0].value="${%{const rows=Object.values(entity.getRollData().H0D_Creature_Armures_Container??{}).filter(r=>!r.$deleted);if(rows.some(r=>r.H0D_Creature_Armure_DEF_Hid==null))throwUncomputableError('DEF en attente');return 0;}%+sum(lookup('H0D_Creature_Armures_Container','H0D_Creature_Armure_DEF_Hid'))}$";
// Creature profiles may legitimately have neither NPC field. A partial
// profile must not be silently treated as a creature without NPC data.
const profileLabel=expected.filter(o=>o.key==="H0D_Creature_Niveau_Statut_Aff");
assert.equal(profileLabel.length,1);
assert.equal(profileLabel[0].value,"PNJ ${H0D_Creature_Statut_PNJ}$ · NIVEAU ${H0D_Creature_Niveau_PNJ}$ · MENACE / CR ${H0D_Creature_Menace}$");
const shortProfile="const p=entity.getRollData();return p.H0D_Creature_Type==='Creature' && p.H0D_Creature_Statut_PNJ===undefined && p.H0D_Creature_Niveau_PNJ===undefined;";
const useThreatOnly=new Function("entity",shortProfile);
for(const [type,status,level,short] of [
  ["Creature",undefined,undefined,true], ["Creature",undefined,0,false],
  ["Creature","Héroïque",undefined,false], ["Creature",null,null,false],
  ["Faction","Héroïque","4",false], ["PNJ",undefined,undefined,false],
  [undefined,undefined,undefined,false]
]){
  const values={H0D_Creature_Type:type,H0D_Creature_Statut_PNJ:status,H0D_Creature_Niveau_PNJ:level};
  assert.equal(useThreatOnly({getRollData:()=>values}),short);
}
profileLabel[0].value="${%{"+shortProfile+"}% ? 'MENACE / CR' : concat('PNJ ',string(H0D_Creature_Statut_PNJ),' · NIVEAU ',string(H0D_Creature_Niveau_PNJ),' · MENACE / CR')}$ ${H0D_Creature_Menace}$";
// CSB can prepare the actor before the embedded equipment totals exist.
// Require both totals through ref(), without a fallback. Only the displayed
// attack changes, never the chat roll. Both armor columns use the same sum.
const weapons=expected.find(o=>o.key==="H0D_Creature_Armes_Container");
const armor=expected.find(o=>o.key==="H0D_Creature_Armures_Container");
function deferBonuses(container,key,attribute,totals,occurrences=1){
  const hits=[];
  function walk(node){
    if(!node || typeof node!=="object")return;
    if(node.key===key)hits.push(node);
    for(const child of Object.values(node))walk(child);
  }
  walk(container);
  assert.equal(hits.length,1,key);
  const field=hits[0];
  for(const name of totals){
    const path="item.H0D_"+name;
    assert.equal(field[attribute].split(path).length,occurrences+1,path);
    field[attribute]=field[attribute].replaceAll(path,"ref('"+path+"')");
  }
  return field[attribute];
}
deferBonuses(weapons,"H0D_Creature_Arme_Attaque_Aff","value",
  ["Arme_Amelioration_Attaque_Total","Arme_Trait_Attaque_Total"]);
// Range reads the same total both in the condition and in the label.
// Neither field should interpret an unresolved trait as a zero.
deferBonuses(weapons,"H0D_Creature_Arme_Portee_Aff","value",["Arme_Trait_Portee_Total"],2);
deferBonuses(weapons,"H0D_Creature_Arme_Cooldown_Aff","value",["Arme_Trait_Cooldown_Total"]);
const defenseTotals=["Armure_Trait_DEF_Total","Armure_Amelioration_Defense_Total"];
const visible=deferBonuses(armor,"H0D_Creature_Armure_DEF_Aff","value",defenseTotals);
const hidden=deferBonuses(armor,"H0D_Creature_Armure_DEF_Hid","formula",defenseTotals);
assert.equal(visible,hidden);
// A resource without a recorded carrier must not break preparation.
// The empty fallback is only for the filter. It does not assign a carrier.
const resources=expected.filter(o=>o.key==="H0D_Creature_Ressources_Container");
assert.equal(resources.length,1);
assert.deepEqual(resources[0].templateFilter,["H0DResTpl0000001"]);
assert.equal(resources[0].itemFilterFormula,"equalText(item.H0D_Stockage,'PJ')");
resources[0].itemFilterFormula="equalText(fallback(item.H0D_Stockage,''),'PJ')";
assert.deepEqual(after,expected,"Only the three HP expressions, armor DEF guard, profile label, five equipment formulas and the resource filter may differ among the 146 keyed components");
const chatActions=fields=>fields.filter(o=>o.rollMessage).map(({key,rollMessage})=>({key,rollMessage}));
const rolls=chatActions(before);
assert.equal(rolls.length,21);
assert.deepEqual(chatActions(after),rolls);
const [banner,tabs]=next.system.body.contents;
assert.equal(banner.key,"");
assert.equal(banner.type,"label");
assert.ok(banner.cssClass.includes("h0d-pj-status-banner"));
assert.equal(banner.rollMessage,"");
for(const k of ["PV_Actuels","PV_Max_Calc","DEF_Total_Calc","Initiative_Total","Vitesse_Total_Aff","Menace"])
  assert.ok(banner.value.includes("${H0D_Creature_"+k+"}$"),"Missing banner stat "+k);
assert.equal(tabs.key,"H0D_Creature_Tabs");
assert.deepEqual(tabs.contents.map(t=>t.name),["Combat","Profil","Équipement","Technique"]);
assert.equal(tabs.contents[0].key,"H0D_Creature_Fiche_Tab");
assert.equal(tabs.contents[2].key,"H0D_Creature_Equipement_Tab");
const [combat,profile,equipment,technical]=tabs.contents;
const find=(root,k)=>all(root).find(o=>o.key===k);
for(const k of ["FOR_Jet","DEX_Jet","CON_Jet","INT_Jet","SAG_Jet","CHA_Jet","Vigueur_Total","Reflexes_Total","Volonte_Total","Initiative_Total","Perception_Jet","Detection_Calc","PV_Actuels","PV_Ajuster_Max","DD_Effectif_Aff","Armes_Container","Munitions_Container","Capacites_Table","Aptitudes_Table","Modules_Container"])
  assert.ok(find(combat,"H0D_Creature_"+k),"Combat action missing: "+k);
for(const k of ["Type","Faction","Taille","Notes","FOR_SCORE"])
  assert.ok(find(profile,"H0D_Creature_"+k),"Profile property missing: "+k);
for(const k of ["Armures_Container","Inventaire_Container","Ressources_Container"])
  assert.ok(find(equipment,"H0D_Creature_"+k),"Equipment missing: "+k);
for(const k of ["FOR_MOD","PV_Base","DEF_Base","Vigueur_Base","Perception","Sens_Speciaux"])
  assert.ok(find(technical,"H0D_Creature_"+k),"Editable technical property missing: "+k);
const panels=all(next.system.body).filter(o=>o.type==="panel"&&o.collapsible);
assert.equal(panels.length,15);
assert.ok(panels.every(p=>p.title));
const combatPanels=all(combat).filter(o=>o.type==="panel"&&o.collapsible);
assert.equal(combatPanels.length,6);
assert.ok(combatPanels.every(p=>p.defaultCollapsed===false),"Combat panels open by default");
const otherPanels=[profile,equipment,technical].flatMap(tab=>all(tab).filter(o=>o.type==="panel"&&o.collapsible));
assert.equal(otherPanels.length,9);
assert.ok(otherPanels.every(p=>p.defaultCollapsed===true),"Other panels collapsed by default");
const srd=panels.find(p=>p.title==="Scores SRD · personnage");
const oldSrd=all(old.system.body).find(p=>p.type==="panel"&&p.visibilityFormula?.includes("CaravanesLibres"));
assert.equal(srd.visibilityFormula,oldSrd.visibilityFormula);
for(const tab of tabs.contents){
  assert.ok(tab.contents[0].cssClass.includes("h0d-pj-sheet"));
}
for(const t of all(next.system.body).filter(o=>o.type==="table")){
  assert.equal(Number(t.rows),t.contents.length,"Table row count");
  assert.ok(t.contents.every(r=>r.length<=Number(t.cols)),"Table column count");
}
const containers=all(next.system.body).filter(o=>o.type==="itemContainer");
assert.equal(containers.length,6);
assert.equal(new Set(containers.map(o=>o.key)).size,6);
console.log("OK — creature/PNJ v1.29: 146 named components, HP, armor DEF, profile label, deferred equipment totals and resource filter checked, 21 roll/action formulas identical; 4 tabs and 15 collapsible panels.");
