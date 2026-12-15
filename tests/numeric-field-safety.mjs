import test from "node:test";
import assert from "node:assert/strict";
import {creatureHpGuardExpressions} from "../scripts/h0d-numeric-field-safety.mjs";
const expressions=creatureHpGuardExpressions();
// Test generated JS only, not the CSB math parser or actual form submission.
const inner=expressions.editableFormula.match(/^recalculate\((".*")\) == 1$/s);
assert.ok(inner);
const sources={edit:JSON.parse(inner[1]),min:expressions.minVal,max:expressions.maxVal};
const fn=Object.fromEntries(Object.entries(sources).map(([k,s])=>{
  assert.ok(s.startsWith("%{")&&s.endsWith("}%"));
  return [k,new Function("options",s.slice(2,-2))];
}));
const context=(current,max)=>({
  getRollData:()=>({H0D_Creature_PV_Max_Calc:max}),
  entity:{toObject:()=>({system:{props:{H0D_Creature_PV_Actuels:current}}})}
});
const run=ctx=>[fn.edit,fn.min,fn.max].map(f=>Number(f({triggerEntity:ctx})));
test("healthy, injured, legitimate zero and reduced maximum",()=>{
  for(const [cur,max,expected] of [
    [18,18,[1,0,18]],[13,18,[1,0,18]],["13","18",[1,0,18]],
    [0,18,[1,0,18]],[13,12,[1,0,12]],[0,0,[1,0,0]]
  ]) assert.deepEqual(run(context(cur,max)),expected);
});
test("missing and invalid maximum freezes a valid source",()=>{
  for(const max of [undefined,null,"","   ","\t","ERROR",NaN,Infinity,-1,false,[],{},1.5]){
    assert.deepEqual(run(context(13,max)),[0,13,13]);
    assert.deepEqual(run(context(0,max)),[0,0,0]);
  }
});
test("invalid source is not normalized into zero; read-only gate required",()=>{
  for(const cur of [undefined,null,"","  ","ERROR",false,NaN,-1,1.5,{}]){
    assert.deepEqual(run(context(cur,18)),[0,-Infinity,Infinity]);
    assert.deepEqual(run(context(cur,undefined)),[0,-Infinity,Infinity]);
  }
});
test("reading unavailable values never produces a zero fallback",()=>{
  const c=context(13,18);
  c.getRollData=()=>{throw Error("unavailable");};
  assert.deepEqual(run(c),[0,13,13]);
  c.entity.toObject=()=>{throw Error("source unavailable");};
  assert.deepEqual(run(c),[0,-Infinity,Infinity]);
  assert.deepEqual(run(undefined),[0,-Infinity,Infinity]);
});
test("live evaluation tracks recovery and source without mutating it",()=>{
  let max=undefined,cur=13;
  const c={getRollData:()=>({H0D_Creature_PV_Max_Calc:max}),entity:{toObject:()=>({system:{props:{H0D_Creature_PV_Actuels:cur}}})}};
  assert.deepEqual(run(c),[0,13,13]);
  cur=12;assert.deepEqual(run(c),[0,12,12]);
  max=18;assert.deepEqual(run(c),[1,0,18]);
  assert.equal(cur,12);
});
