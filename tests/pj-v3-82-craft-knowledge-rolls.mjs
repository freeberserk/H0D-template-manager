// PJ v3.82 : régression ciblée des 8 Artisanats et de la table Connaissances.
// Simulation des lectures de ligne ; exécution CSB réelle à contrôler en BAC.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const load=p=>JSON.parse(readFileSync(new URL("../"+p,import.meta.url),"utf8"));
const before=load("data/templates/H0D_Actor-template-PJ-v3.81.json");
const after=load("data/templates/H0D_Actor-template-PJ-v3.82.json");
const manifest=load("module.json"), index=load("data/templates/index.json");
const manager=readFileSync(new URL("../scripts/h0d-template-manager.js",import.meta.url),"utf8");
const walk=(n,fn)=>{if(!n||typeof n!=="object")return;if(n.key)fn(n);for(const v of Object.values(n))walk(v,fn)};
const field=(p,key)=>{const a=[];walk(p.system,n=>{if(n.key===key)a.push(n)});assert.equal(a.length,1,key);return a[0]};
assert.equal(manifest.version,"1.7.47");
assert.equal(index.find(x=>x.id===after._id)?.file,"H0D_Actor-template-PJ-v3.86.json");
assert.ok(manager.includes('name:"H0D_Actor-template-PJ v3.86", version:"3.86", file:"H0D_Actor-template-PJ-v3.86.json"'));
assert.equal(after._id,before._id);
assert.equal(after.name,"H0D_Actor-template-PJ v3.82");
assert.equal(after.system.templateSystemUniqueVersion,before.system.templateSystemUniqueVersion+1);
const restored=structuredClone(after);
restored.name=before.name;
restored.system.templateSystemUniqueVersion=before.system.templateSystemUniqueVersion;
const skill=field(after,"H0D_Skill_Perception_Total");
const crafts=["Chimique","Electronique","Mecanique","Pharmaceutique","Structurel","Arts_Visuels","Ecriture","Autre"];
for(const c of crafts){
 const key="H0D_Artisanat_"+c+"_Total", a=field(after,key), b=field(before,key), r=field(restored,key);
 assert.equal(a.rollMessageToChat,true,key);
 assert.equal(a.altRollMessageToChat,true,key);
 assert.equal(a.cssClass,skill.cssClass,key);
 assert.equal(a.icon,"dice-d20");
 assert.equal(a.rollMessage,b.rollMessage,"Formule de jet conservée : "+key);
 assert.equal(a.value,b.value,"Bonus conservé : "+key);
 assert.ok(a.rollMessage.startsWith("${#H0D_Jet:=[1d20]}$"));
 for(const prop of ["rollMessageToChat","altRollMessageToChat","cssClass"])r[prop]=b[prop];
}
const key="H0D_Connaissance_Total", a=field(after,key), b=field(before,key), r=field(restored,key);
assert.equal(a.rollMessageToChat,true);
assert.equal(a.icon,"dice-d20");
const neutral=["H0D_Connaissance_Rangs","H0D_Connaissance_Bonus_Origine","H0D_Connaissance_Divers"];
for(const k of neutral){assert.equal(String(field(after,k).defaultValue),"0");assert.ok(a.value.includes("number(sameRow('"+k+"',0))"))}
const items="H0D_Connaissance_Bonus_Items_Calc";
assert.ok(a.value.includes("number(sameRow('"+items+"'))"));
const expr=a.value.slice(2,-2);
assert.ok(a.rollMessage.startsWith("${#H0D_Jet_Connaissance:=[1d20]}$${#H0D_Bonus_Connaissance:="+expr+"}$"));
assert.ok(a.rollMessage.includes("${H0D_Jet_Connaissance + H0D_Bonus_Connaissance}$"));
assert.ok(!a.rollMessage.includes("sameRow('H0D_Connaissance_Total')"));
assert.ok(a.rollMessage.includes("sameRow('H0D_Connaissance_Perso','')"));
assert.ok(a.rollMessage.includes("Bonus origine</td><td>${number(sameRow('H0D_Connaissance_Bonus_Origine',0))}$"));
const evaluate=new Function("H0D_INT_MOD","sameRow","number","return ("+expr+");");
const bonus=(int,row)=>evaluate(int,(k,def)=>row[k]??def,v=>{const n=Number(v);if(v===undefined||!Number.isFinite(n))throw Error("Non numérique");return n;});
const base={H0D_Connaissance_Rangs:"5",H0D_Connaissance_Divers:"2",H0D_Connaissance_Bonus_Items_Calc:3};
assert.equal(bonus(2,base),12,"Ancienne ligne sans bonus origine");
assert.equal(bonus(2,{...base,H0D_Connaissance_Bonus_Origine:"4"}),16,"Bonus origine conservé");
assert.equal(bonus(-1,{...base,H0D_Connaissance_Divers:"-2",H0D_Connaissance_Bonus_Origine:0}),5,"Malus conservé");
assert.throws(()=>bonus(2,{...base,H0D_Connaissance_Bonus_Items_Calc:undefined}),"Un bonus calculé absent ne devient pas arbitrairement 0");
r.value=b.value;r.rollMessage=b.rollMessage;
assert.deepEqual(restored,before,"Autres clés, formules, jets, inventaires ou données modifiés");
console.log("PJ v3.82 : 8 boutons Artisanat, jet Connaissances et stabilité des autres champs OK (statique/émulation).");
