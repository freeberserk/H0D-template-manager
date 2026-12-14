import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {test} from "node:test";
// Load as ESM independently of the repository's package type.
const helper=await readFile(new URL("../scripts/h0d-equipment-defaults.js",import.meta.url),"utf8");
const {planEquipmentImprovementDefaults:plan,prepareEquipmentImprovementProps:prepare}
  = await import("data:text/javascript;base64,"+Buffer.from(helper).toString("base64"));
const load=async file=>JSON.parse(await readFile(new URL("../data/templates/"+file,import.meta.url),"utf8"));
const samples=[
  [await load("H0D_Arme-v3.0.json"),"H0D_Arme","Attaque"],
  [await load("H0D_Armure-v2.0.json"),"H0D_Armure","Defense"]
];
for(const [template,prefix,customType] of samples) {
  const key=(n,f)=>prefix+"_Amelioration_"+n+"_"+f;
  test(prefix+" : empty slots from actual template, pure and idempotent",()=>{
    const props={personal:"keep",zero:0,disabled:false};
    const before=JSON.stringify(template);
    const p=plan(template,props);
    assert.equal(p.applicable,true);
    assert.equal(Object.keys(p.additions).length,9);
    for(let n=1;n<=3;n++){
      assert.equal(p.additions[key(n,"Installee")],false);
      assert.equal(p.additions[key(n,"Type")],"Aucun");
      assert.equal(p.additions[key(n,"Valeur")],"0");
    }
    const result=prepare(template,props);
    assert.deepEqual(props,{personal:"keep",zero:0,disabled:false});
    assert.equal(JSON.stringify(template),before);
    assert.deepEqual(plan(template,result).additions,{});
    assert.equal(result.personal,"keep");
    assert.equal(result.zero,0);
    assert.equal(result.disabled,false);
    assert.ok(!Object.keys(p.additions).some(k=>k.endsWith("_Total")));
  });
  test(prefix+" : partial empty checkbox and numeric zero kept",()=>{
    const p={[key(1,"Installee")]:false,[key(1,"Valeur")]:0};
    const r=prepare(template,p);
    assert.equal(Object.keys(plan(template,p).additions).length,7);
    assert.equal(r[key(1,"Valeur")],0);
    assert.equal(r[key(1,"Type")],"Aucun");
  });
  test(prefix+" : installed or disabled custom complete slot preserved",()=>{
    for(const enabled of [true,false]){
      const p={[key(1,"Installee")]:enabled,[key(1,"Type")]:customType,[key(1,"Valeur")]:"2"};
      assert.deepEqual(Object.fromEntries(Object.keys(p).map(k=>[k,prepare(template,p)[k]])),p);
      assert.equal(Object.keys(plan(template,p).additions).length,6);
    }
  });
  test(prefix+" : incomplete custom data rejected, no silent zero",()=>{
    for(const p of [{[key(1,"Installee")]:true},{[key(1,"Type")]:customType},
      {[key(1,"Valeur")]:2},{[key(1,"Valeur")]:null},{[key(1,"Type")]:""}]){
      const before=JSON.stringify(p);
      assert.throws(()=>prepare(template,p),/arbitrage/);
      assert.equal(JSON.stringify(p),before);
    }
  });
  test(prefix+" : absent or changed component fails closed",()=>{
    const t=structuredClone(template);
    function walk(node){
      if(!node||typeof node!=="object")return;
      if(node.key===key(2,"Type"))node.defaultValue=customType;
      for(const child of Object.values(node))walk(child);
    }
    walk(t.system);
    assert.throws(()=>plan(t,{}),/défaut/);
    const missing={...template,system:{uniqueId:template.system.uniqueId}};
    assert.throws(()=>plan(missing,{}),/absent/);
  });
  test(prefix+" : installed Foundry document source works",()=>{
    const wrapped={id:template._id,toObject:()=>structuredClone(template)};
    assert.equal(Object.keys(plan(wrapped,{}).additions).length,9);
  });
}
test("unrelated templates unaffected; ambiguous identities refused",()=>{
  const props={foo:1};
  assert.deepEqual(plan({_id:"other",system:{}},props),{applicable:false,additions:{}});
  assert.deepEqual(prepare({_id:"other",system:{}},props),props);
  const conflicting=structuredClone(samples[0][0]);
  conflicting.system.uniqueId=samples[1][0].system.uniqueId;
  assert.throws(()=>plan(conflicting,{}),/identité/);
});
