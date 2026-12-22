/* Unit 18.11: educational reaction overview; no Practice data changes. */
(function (registry) {
  "use strict";
  if (!registry) throw new Error("Load chemistry registry first");
  const reactions = [
    ["Sandmeyer","CuCl / CuBr","Ar–Cl / Ar–Br","N₂ released; copper(I) salts replace the diazonium group."],
    ["Sandmeyer cyanation","CuCN","Ar–CN","N₂ released; introduces a nitrile group."],
    ["Gattermann","Cu + HCl / HBr","Ar–Cl / Ar–Br","Copper powder and hydrogen halide replace the diazonium group."],
    ["Balz–Schiemann","Tetrafluoroborate decomposition","Ar–F","N₂ and BF₃ released."],
    ["Iodination","KI","Ar–I","N₂ released; copper catalyst is not required."],
    ["Hydrolysis","Water","Ar–OH","Phenol formation with loss of N₂."],
    ["Reduction","H₃PO₂","Ar–H","The diazonium group is replaced by hydrogen."],
    ["Azo coupling","Activated aromatic ring","Ar–N=N–Ar′","Electrophilic aromatic substitution; the azo linkage is retained."]
  ];
  const svg = r => '<svg viewBox="0 0 340 160" role="img" aria-label="'+r[0]+' reaction diagram" style="width:100%;max-width:560px;background:#eff6ff;border-radius:12px"><rect x="10" y="16" width="320" height="44" rx="10" fill="#dbeafe"/><text x="170" y="44" text-anchor="middle" fill="#1e3a8a" font-size="19">Ar–N₂⁺</text><path d="M170 65 V101 M164 94 L170 101 L176 94" stroke="#7c3aed" stroke-width="2" fill="none"/><text x="180" y="85" fill="#6d28d9" font-size="10">'+r[1]+'</text><rect x="10" y="108" width="320" height="42" rx="10" fill="#dcfce7"/><text x="170" y="135" text-anchor="middle" fill="#166534" font-size="19">'+r[2]+'</text></svg>';
  function learn(target) {
    target.innerHTML='<h1>Diazonium Reactions</h1><p>NEET focus: aromatic diazonium ions undergo replacement reactions or azo coupling. Nitrogen loss drives many replacements; azo coupling retains both nitrogen atoms.</p>'+reactions.map(r=>'<article style="margin:16px 0"><h2>'+r[0]+'</h2>'+svg(r)+'<p>'+r[3]+'</p></article>').join('')+'<p><strong>Recall:</strong> Ar denotes an aryl group. Azo coupling often occurs para to an activating group when that position is free.</p>';
  }
  function simulator(target) {
    target.innerHTML='<h1>Diazonium Reaction Simulator</h1><label>Select reaction <select data-reaction>'+reactions.map((r,i)=>'<option value="'+i+'">'+r[0]+'</option>').join('')+'</select></label><div data-diagram></div><button type="button" data-reveal>Reveal product</button><p data-feedback aria-live="polite"></p>';
    const select=target.querySelector('[data-reaction]'), diagram=target.querySelector('[data-diagram]'), feedback=target.querySelector('[data-feedback]');
    function reset(){const r=reactions[Number(select.value)];diagram.innerHTML=svg([r[0],r[1],'?']);feedback.textContent='Predict the product and whether nitrogen gas is released.';}
    select.addEventListener('change',reset);
    target.querySelector('[data-reveal]').addEventListener('click',()=>{const r=reactions[Number(select.value)];diagram.innerHTML=svg(r);feedback.textContent=r[3];});
    reset();
  }
  registry.register({id:"diazonium-reactions",title:"Diazonium Reactions",learn,simulator,next:null});
})(window.SkillUpChemistryModules);
