// PJ v3.83 — une seule zone repliable pour la monture.
// Vérifie qu'aucune donnée, formule, container ou autre structure de fiche ne change.
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const load=async path=>JSON.parse(await readFile(new URL("../"+path,import.meta.url),"utf8"));
const previous=await load("data/templates/H0D_Actor-template-PJ-v3.82.json");
const current=await load("data/templates/H0D_Actor-template-PJ-v3.83.json");
const manifest=await load("module.json");
const index=await load("data/templates/index.json");
const manager=await readFile(new URL("../scripts/h0d-template-manager.js",import.meta.url),"utf8");

const mount=sheet=>sheet.system.body.contents[1].contents[2].contents[0].contents[4];
const sections=sheet=>{
 const m=mount(sheet);
 return [m.contents[4].contents[0][0],m.contents[4].contents[0][1],
         m.contents[4].contents[1][0],m.contents[4].contents[1][1],
         m.contents[5]];
};
const names=[
 "H0D_Monture_Armes_Container",
 "H0D_Monture_Armures_Container",
 "H0D_Monture_Inventaire_Container",
 "H0D_Monture_Munitions_Container",
 "H0D_Monture_Ressources_Container"
];
assert.equal(previous.name,"H0D_Actor-template-PJ v3.82");
assert.equal(current.name,"H0D_Actor-template-PJ v3.83");
assert.equal(current._id,previous._id,"Identifiant CSB conservé");
assert.equal(current.system.templateSystemUniqueVersion,previous.system.templateSystemUniqueVersion+1);
assert.equal(manifest.version,"1.7.45");
assert.ok(manager.includes('const MODULE_VERSION = "1.7.45"'));
assert.ok(manager.includes('name:"H0D_Actor-template-PJ v3.84", version:"3.84", file:"H0D_Actor-template-PJ-v3.84.json"'));
assert.equal(index.find(x=>x.id===current._id)?.file,"H0D_Actor-template-PJ-v3.84.json");

const parent=mount(current);
assert.equal(parent.cssClass,"zd-section zd-orange h0d-mount-card");
assert.equal(parent.title,"Monture / machine — chargement");
assert.equal(parent.collapsible,true,"La monture doit rester refermable");
assert.equal(parent.defaultCollapsed,true,"La monture reste fermée par défaut");
const before=sections(previous),after=sections(current);
assert.equal(before.length,5);
for(let i=0;i<names.length;i++){
 const node=after[i];
 assert.equal(node.type,"panel");
 assert.equal(node.collapsible,false,"Sous-panneau encore refermable : "+names[i]);
 assert.equal(node.defaultCollapsed,false,"Sous-panneau fermé par défaut : "+names[i]);
 assert.equal(node.contents.find(x=>x.type==="itemContainer")?.key,names[i]);
 assert.deepEqual(node.contents, before[i].contents,"Titre, tableau ou transfert modifié : "+names[i]);
}
const clone=structuredClone(current);
clone.name=previous.name;
clone.system.templateSystemUniqueVersion=previous.system.templateSystemUniqueVersion;
for(let i=0;i<5;i++){
 sections(clone)[i].collapsible=before[i].collapsible;
 sections(clone)[i].defaultCollapsed=before[i].defaultCollapsed;
}
assert.deepEqual(clone,previous,"Modification inattendue hors affichage des 5 sections de monture");
console.log("PJ v3.83 OK : seul le panneau Monture est refermable, 5 catégories ouvertes, données et jets inchangés.");
