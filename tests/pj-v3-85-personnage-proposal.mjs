// PJ v3.85 : promotion après validation BAC confirmée le 11 décembre 2026.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read=async p=>JSON.parse(await readFile(new URL("../"+p,import.meta.url),"utf8"));
const current=await read("data/templates/H0D_Actor-template-PJ-v3.84.json");
const candidate=await read("proposals/H0D_Actor-template-PJ-v3.85-personnage-BAC.json");
const registry=await read("data/templates/index.json");
const manifest=await read("module.json");
assert.equal(manifest.version,"1.7.47");
assert.equal(registry.find(e=>e.id===current._id)?.file,"H0D_Actor-template-PJ-v3.86.json");
const canonicalPath="data/templates/H0D_Actor-template-PJ-v3.85.json";
assert.deepEqual(await read(canonicalPath),candidate,"Le JSON canonique doit être identique au candidat BAC");
assert.equal(await readFile(new URL("../"+canonicalPath,import.meta.url),"utf8"),await readFile(new URL("../proposals/H0D_Actor-template-PJ-v3.85-personnage-BAC.json",import.meta.url),"utf8"),"Promotion octet pour octet");
const page=o=>o.system.body.contents.find(n=>n.type==="tabbedPanel").contents.find(n=>n.key==="H0D_Personnage_Tab").contents[0].contents;
const old=page(current),neu=page(candidate);
assert.equal(candidate.name,"H0D_Actor-template-PJ v3.85");
assert.equal(candidate._id,current._id);
assert.equal(candidate.system.templateSystemUniqueVersion,current.system.templateSystemUniqueVersion+1);
assert.deepEqual(neu.map(n=>n.cssClass),[0,5,1,2,3,4,6].map(i=>old[i].cssClass));
assert.ok(neu[0].cssClass.includes("h0d-hero-card"));
assert.ok(neu[1].cssClass.includes("h0d-attributes-card"));
assert.ok(neu[6].cssClass.includes("h0d-rest-card"));
for(const [i,k] of [[5,1],[6,6]]){
 assert.equal(old[i].collapsible,true);
 assert.equal(old[i].defaultCollapsed,true);
 assert.equal(neu[k].collapsible,false);
 assert.equal(neu[k].defaultCollapsed,false);
 assert.equal(neu[k].title,"");
 assert.deepEqual(neu[k].contents,old[i].contents);
}
const reverted=structuredClone(candidate);
reverted.name=current.name;
reverted.system.templateSystemUniqueVersion=current.system.templateSystemUniqueVersion;
const blocks=page(reverted);
const attr=blocks.splice(1,1)[0];
blocks.splice(5,0,attr);
for(const i of [5,6]){
 blocks[i].title=old[i].title;
 blocks[i].collapsible=old[i].collapsible;
 blocks[i].defaultCollapsed=old[i].defaultCollapsed;
}
assert.deepEqual(reverted,current,"Tout changement hors périmètre est interdit");
console.log("OK PJ v3.85 : caractéristiques sous identité, deux replis supprimés, aucune autre modification hors versions.");
