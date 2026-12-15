/**
 * H0D-01B / BAC-06: initialise only the documented empty improvement slots.
 * Pure planner: no Foundry writes, no derived totals, no inferred combat values.
 */
const EQUIPMENT_TEMPLATES = new Map([
  ["O6qwtv7ozECILPHV", "H0D_Arme"],
  ["dEeBbuthkI0CVMa3", "H0D_Armure"]
]);
const own = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
const fields = [["Installee","checkbox"],["Type","select"],["Valeur","numberField"]];

function sameEmpty(field, value, expected) {
  // Native CSB number inputs may persist the empty numeric default as a string.
  if (field === "Valeur") return value === expected ||
    (value === 0 && expected === "0") || (value === "0" && expected === 0);
  return value === expected;
}

export function planEquipmentImprovementDefaults(template, props = {}) {
  const data = typeof template?.toObject === "function" ? template.toObject() : template;
  const system = data?.system;
  const ids = [data?._id, template?.id, system?.uniqueId].filter(Boolean);
  const prefixes = [...new Set(ids.map(id => EQUIPMENT_TEMPLATES.get(id)).filter(Boolean))];
  if (!prefixes.length) return {applicable:false, additions:{}};
  if (prefixes.length !== 1 || data?.type !== "_equippableItemTemplate")
    throw new Error("H0D: identité du template équipement incohérente.");
  if (!props || typeof props !== "object" || Array.isArray(props))
    throw new Error("H0D: propriétés équipement invalides.");
  const prefix = prefixes[0];
  const components = new Map();
  function walk(node, nestedTable=false) {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) { for (const child of node) walk(child,nestedTable); return; }
    const key = node.key;
    if (!nestedTable && typeof key === "string" &&
        [1,2,3].some(n => fields.some(([field]) => key === prefix+"_Amelioration_"+n+"_"+field))) {
      if (components.has(key)) throw new Error("H0D: composant dupliqué : "+key);
      components.set(key,node);
    }
    const next = nestedTable || ["dynamicTable","itemContainer"].includes(node.type);
    for (const child of Object.values(node)) walk(child,next);
  }
  walk(system);
  const additions = {};
  for (let n=1;n<=3;n++) {
    const slot = fields.map(([field,type]) => {
      const key=prefix+"_Amelioration_"+n+"_"+field;
      const c=components.get(key);
      if (c?.type !== type) throw new Error("H0D: composant d'amélioration absent/incompatible : "+key);
      const value=field==="Installee" ? c.defaultChecked : c.defaultValue;
      // Guard the currently validated EMPTY slot semantics. If the template
      // changes, review the policy instead of silently installing an upgrade.
      const valid=field==="Installee" ? value===false :
        field==="Type" ? value==="Aucun" && c.options?.some(o=>o.key===value) :
        value===0 || value==="0";
      if (!valid) throw new Error("H0D: valeur par défaut non reconnue : "+key);
      return {field,key,value};
    });
    const missing=slot.filter(({key})=>!own(props,key));
    if (!missing.length) continue; // existing complete slots, including custom ones, untouched
    if (slot.some(({field,key,value})=>own(props,key)&&!sameEmpty(field,props[key],value)))
      throw new Error("H0D: emplacement personnalisé incomplet, arbitrage requis : "+prefix+" "+n);
    for (const {key,value} of missing) additions[key]=value;
  }
  return {applicable:true, additions};
}

export function prepareEquipmentImprovementProps(template, props={}) {
  const {additions}=planEquipmentImprovementDefaults(template,props);
  return {...props,...additions};
}
