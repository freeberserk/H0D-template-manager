/**
 * BAC-06T: experimental, self-contained CSB 6.1.2 expressions for the
 * creature HP field. Generator only: not registered at runtime, does not
 * mutate documents or templates. Qualification in real CSB is required.
 */
export function creatureHpGuardExpressions() {
  const script=mode=>`%{
    const parse = v => {
      if (typeof v !== "number" &&
          !(typeof v === "string" && v.trim() !== "")) return null;
      const n = Number(v);
      return Number.isSafeInteger(n) && n >= 0 ? n : null;
    };
    const context = options?.triggerEntity;
    let max = null;
    let current = null;
    try {
      max = parse(context?.getRollData()?.H0D_Creature_PV_Max_Calc);
    } catch (e) {}
    try {
      current = parse(context?.entity?.toObject()?.system?.props?.H0D_Creature_PV_Actuels);
    } catch (e) {}
    ${mode==="edit"
      ? 'return max !== null && current !== null ? 1 : 0;'
      : 'if (current === null) return "'+(mode==="min"?"-Infinity":"Infinity")+'"; if (max !== null) return '+(mode==="min"?"0":"max")+'; return current;'}
  }%`;
  // Component.canBeEdited uses Formula, not ComputablePhrase. recalculate
  // is the native bridge; its compatibility must be verified in CSB.
  return {
    editableFormula: "recalculate("+JSON.stringify(script("edit"))+") == 1",
    minVal: script("min"),
    maxVal: script("max")
  };
}
