/* SkillUp Chemistry modular registry. No Practice or Firebase mutations. */
(function (root) {
  "use strict";
  const entries = new Map();
  const validId = id => typeof id === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id);
  function register(def) {
    if (!def || !validId(def.id) || typeof def.title !== "string" ||
        typeof def.learn !== "function" || typeof def.simulator !== "function" ||
        (def.next != null && !validId(def.next))) throw new TypeError("Invalid chemistry module");
    if (entries.has(def.id)) throw new Error("Duplicate chemistry module: " + def.id);
    entries.set(def.id, Object.freeze({id:def.id,title:def.title,learn:def.learn,simulator:def.simulator,next:def.next || null}));
  }
  function get(id) { return entries.get(id) || null; }
  function render(id, mode, target, context) {
    const entry = get(id);
    if (!entry || (mode !== "learn" && mode !== "simulator")) return false;
    if (!target || target.nodeType !== 1) throw new TypeError("Missing render target");
    entry[mode](target, context || {});
    return true;
  }
  function next(id) { const entry = get(id); return entry ? entry.next : null; }
  if (root.SkillUpChemistryModules) throw new Error("Chemistry registry already loaded");
  root.SkillUpChemistryModules = Object.freeze({register,get,render,next,ids:()=>Array.from(entries.keys())});
})(window);
