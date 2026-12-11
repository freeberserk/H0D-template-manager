// PJ v3.84 — promotion après validation BAC confirmée le 11 décembre 2026.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read=async p=>JSON.parse(await readFile(new URL("../"+p,import.meta.url),"utf8"));
const current=await read("data/templates/H0D_Actor-template-PJ-v3.83.json");
const candidate=await read("proposals/H0D_Actor-template-PJ-v3.84-ergonomie-BAC.json");
const registry=await read("data/templates/index.json");
const manifest=await read("module.json");
assert.equal(manifest.version,"1.7.45");
assert.equal(registry.find(e=>e.id===current._id)?.file,"H0D_Actor-template-PJ-v3.84.json");
const canonicalPath="data/templates/H0D_Actor-template-PJ-v3.84.json";
assert.deepEqual(await read(canonicalPath),candidate,"Le JSON canonique doit être identique au candidat BAC");
assert.equal(await readFile(new URL("../"+canonicalPath,import.meta.url),"utf8"),await readFile(new URL("../proposals/H0D_Actor-template-PJ-v3.84-ergonomie-BAC.json",import.meta.url),"utf8"),"Promotion octet pour octet");
assert.equal(candidate.name,"H0D_Actor-template-PJ v3.84");
assert.equal(candidate._id,current._id,"ID stable CSB");
assert.equal(candidate.system.templateSystemUniqueVersion,current.system.templateSystemUniqueVersion+1);

const tabKeys=["H0D_Personnage_Tab","H0D_Equipement_Tab","H0D_Notes_Tab","H0D_Technique_Tab"];
const tabs=o=>o.system.body.contents.filter(n=>n.type==="tabbedPanel").flatMap(n=>n.contents);
assert.deepEqual(tabs(current).map(n=>n.key),tabKeys);
assert.deepEqual(tabs(candidate).map(n=>n.key),tabKeys);
assert.deepEqual(tabs(candidate).map(n=>n.name),["Personnage","Compétences & progression","Inventaire & monture","Technique"]);
assert.equal(tabs(candidate).length,4);

function audit(obj){
 const stats={nodes:0,types:{},keys:[],formulas:[],rolls:[],itemContainers:[],dynamic:[],scripts:[],icons:[]};
 function walk(n){if(n==null||typeof n!=="object")return;if(Array.isArray(n)){n.forEach(walk);return;}
  if(n.type){stats.nodes++;stats.types[n.type]=(stats.types[n.type]||0)+1;
    if(n.key)stats.keys.push(n.key);
    if(n.type==="itemContainer")stats.itemContainers.push(n);
    if(n.type==="dynamicTable")stats.dynamic.push(n);
    if(n.type==="label"&&n.rollMessage){stats.rolls.push(n.rollMessage);stats.icons.push(n.icon);}
  }
  for(const field of ["value","formula","rollMessage","altRollMessage","defaultValue","visibilityFormula"]){
    if(typeof n[field]==="string" && n[field].includes("${"))stats.formulas.push([n.key,field,n[field]]);
    if(typeof n[field]==="string" && n[field].includes("%{"))stats.scripts.push([n.key,field,n[field]]);
  }
  for(const val of Object.values(n))if(val&&typeof val==="object")walk(val);
 }
 walk(obj.system);
 for(const key of ["keys","formulas","rolls","scripts","icons"])stats[key].sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));
 stats.itemContainers.sort((a,b)=>a.key.localeCompare(b.key));
 stats.dynamic.sort((a,b)=>a.key.localeCompare(b.key));
 return stats;
}
const a=audit(current),b=audit(candidate);
assert.equal(a.nodes,840);
assert.equal(a.keys.length,419);
assert.equal(new Set(a.keys).size,419,"Collisions dans le template source");
assert.equal(a.formulas.length,410);
assert.equal(a.rolls.length,67);
assert.equal(a.itemContainers.length,14);
assert.equal(a.dynamic.length,2);
assert.deepEqual(a,b,"Fonctionnalité, clé, composant, formule, dé, container ou macro altéré");
assert.equal(candidate.system.body.contents[0].cssClass,"h0d-pj-status-banner");
assert.ok(candidate.system.body.contents[0].value.includes("H0D_Point_Action_Max_Calc"));
const tech=template=>tabs(template)[3].contents[0].contents;
for(const i of [2,4]){
 const old=tech(current)[i],neu=tech(candidate)[i];
 assert.equal(old.type,"panel");assert.equal(old.collapsible,true);
 assert.equal(old.defaultCollapsed,false);assert.equal(neu.collapsible,true);
 assert.equal(neu.defaultCollapsed,true,"Panneau technique ouvert par défaut");
 assert.equal(neu.cssClass,old.cssClass);
}
const clone=structuredClone(candidate);
clone.name=current.name;
clone.system.templateSystemUniqueVersion=current.system.templateSystemUniqueVersion;
for(const i of [2,4])tech(clone)[i].defaultCollapsed=false;
assert.deepEqual(clone,current,"Modifications hors des deux états de repli techniques");
const mount=tabs(candidate)[2].contents[0].contents.find(n=>n.cssClass?.includes("h0d-mount-card"));
assert.equal(mount.collapsible,true);assert.equal(mount.defaultCollapsed,true);
function collectRole4(obj){let keys=[];const walk=n=>{if(!n||typeof n!=="object")return;if(Array.isArray(n)){n.forEach(walk);return;}if(n.editRole===4&&n.type)keys.push(n.key||"[sans clé]");for(const v of Object.values(n))if(v&&typeof v==="object")walk(v);};walk(obj.system);return keys.sort();}
assert.deepEqual(collectRole4(candidate),collectRole4(current),"Permissions d'édition MJ modifiées");
assert.ok(collectRole4(candidate).includes("H0D_Skill_Progression"));
assert.ok(JSON.stringify(candidate.system).includes("globalThis.H0DLevelUp?.run"));
console.log("OK proposition PJ v3.84 : 840 composants, 419 clés, 410 formules, 67 jets, 14 conteneurs, 4 onglets ; seules deux valeurs defaultCollapsed changent.");
