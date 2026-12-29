/* SkillUp unified cheat sheet mind map — progressively enhances existing lessons. */
(() => {
  'use strict';
  const path = location.pathname.split('/').pop();
  const chemistry = {
    'matter-and-its-nature': ['Matter and Its Nature', [
      ['Matter','Has mass and occupies space.'],['Physical states','Solid: fixed shape and volume; liquid: fixed volume; gas: neither.'],['Pure substances','Elements and compounds have definite composition.'],['Mixtures','Homogeneous mixtures are uniform; heterogeneous mixtures are not.'],['Physical vs chemical changes','Physical changes do not form new substances; chemical changes do.']]],
    'atom-molecule-element-compound': ['Atoms, Molecules, Elements & Compounds', [
      ['Atom','Smallest unit of an element that retains its chemical identity.'],['Molecule','Two or more atoms chemically bonded, e.g. O₂ or H₂O.'],['Element','One type of atom, e.g. Fe, He or O₂.'],['Compound','Different elements chemically combined in a fixed ratio.'],['Ionic compounds','NaCl is represented by a formula unit, not a discrete molecule.']]],
    'laws-of-chemical-combination': ['Laws of Chemical Combination', [
      ['Conservation of mass','Total reactant mass = total product mass in a closed system.'],['Definite proportions','A pure compound has a fixed elemental mass ratio.'],['Multiple proportions','For two elements forming different compounds, masses combine in simple whole-number ratios.'],['Gaseous volumes','Reacting gas volumes have simple whole-number ratios at the same temperature and pressure.'],['Avogadro’s law','Equal gas volumes at the same temperature and pressure contain equal numbers of molecules.']]],
    'law-of-conservation-of-mass': ['Law of Conservation of Mass', [
      ['Core law','Total mass is conserved during a chemical reaction in a closed system.'],['Mass balance','Σ mass of reactants = Σ mass of products.'],['Balanced equation','The number of atoms of each element is identical on both sides.'],['Example','4 g H₂ + 32 g O₂ → 36 g H₂O.'],['Exam trap','Gas escaping an open vessel can make measured mass appear lower.']]],
    'law-of-definite-proportions': ['Law of Definite Proportions', [
      ['Core law','A pure compound always has the same elemental mass ratio.'],['Water','H:O mass ratio = 2:16 = 1:8.'],['Carbon dioxide','C:O mass ratio = 12:32 = 3:8.'],['Compare','Mixtures have variable composition.'],['Exam trap','Compare masses, not atom-count ratios.']]],
    'dalton-atomic-theory': ['Dalton Atomic Theory', [
      ['Matter','Matter consists of atoms.'],['Elements','Dalton proposed identical atoms of a given element. Isotopes qualify this postulate.'],['Compounds','Atoms of different elements combine in simple whole-number ratios.'],['Reactions','Atoms rearrange during ordinary chemical reactions.'],['Limitations','Subatomic particles, isotopes and isobars are not explained by the original theory.']]],
    'atomic-mass': ['Atomic Mass', [
      ['Mass scale','1 u = one-twelfth of the mass of a carbon-12 atom.'],['Relative atomic mass','Average atomic mass relative to the atomic mass unit.'],['Isotopes','Same atomic number; different mass numbers.'],['Weighted mean','Average mass = Σ(isotopic mass × fractional abundance).'],['Exam trap','Atomic number counts protons; mass number counts protons + neutrons.']]],
    'molecular-mass': ['Molecular Mass', [
      ['Definition','Sum of the atomic masses of every atom in a molecule.'],['Formula','Molecular mass = Σ(number of atoms × atomic mass).'],['Example','H₂O = 2 × 1 + 16 = 18 u.'],['Brackets','Multiply every atom inside brackets by the outside subscript.'],['Exam trap','Molecular mass is expressed in u; molar mass is in g/mol. Ionic solids have formula mass.']]],
    'molar-mass': ['Molar Mass', [
      ['Definition','Mass of one mole of particles; commonly expressed in g/mol.'],['Calculation','Add the atomic molar masses according to the chemical formula.'],['Mass ↔ moles','n = m/M; m = nM.'],['Example','Molar mass of CO₂ ≈ 44 g/mol.'],['Exam trap','State the specified particles; one mole of O atoms is not one mole of O₂ molecules.']]],
    'mole-concept': ['Mole Concept', [
      ['Amount','1 mol contains exactly 6.02214076 × 10²³ specified entities.'],['Mass','n = m/M (mass divided by molar mass).'],['Particles','N = nNₐ; n = N/Nₐ.'],['Gas volume','For an ideal gas, n = PV/RT.'],['Exam trap','Identify whether entities are atoms, molecules, ions or formula units.']]],
    'avogadro-constant': ['Avogadro Constant', [
      ['Constant','Nₐ = 6.02214076 × 10²³ mol⁻¹ exactly.'],['Moles to particles','N = nNₐ.'],['Particles to moles','n = N/Nₐ.'],['Mass to particles','N = (m/M) × Nₐ.'],['Exam trap','1 mol O₂ contains Nₐ molecules but 2Nₐ oxygen atoms.']]],
    'percentage-composition': ['Percentage Composition', [
      ['Definition','Mass percentage of an element in a compound.'],['Formula','% element = (mass of element in 1 mol compound ÷ molar mass) × 100.'],['Water','%H = 2/18 × 100 ≈ 11.1%; %O ≈ 88.9%.'],['Check','Elemental mass percentages sum to approximately 100%.'],['Application','Use mass percentages to determine the empirical formula.']]],
    'empirical-formula': ['Empirical Formula', [
      ['Meaning','Simplest whole-number ratio of atoms in a compound.'],['Convert','Assume 100 g for percentage data; divide each mass by its atomic molar mass.'],['Ratio','Divide each mole value by the smallest.'],['Whole numbers','Multiply all ratios by a common factor if necessary.'],['Example','Glucose C₆H₁₂O₆ → empirical formula CH₂O.']]],
    'molecular-formula': ['Molecular Formula', [
      ['Meaning','Actual number of atoms of each element in one molecule.'],['Empirical formula','Find the simplest whole-number atomic ratio first.'],['Multiplier','k = molecular mass ÷ empirical formula mass.'],['Formula','Molecular formula = (empirical formula) × k.'],['Example','CH₂O with molecular mass 180 u: k = 180/30 = 6 → C₆H₁₂O₆.']]],
    'chemical-equations': ['Chemical Equations', [
      ['Reactants → products','Chemical formulae represent the substances consumed and formed.'],['Coefficients','Indicate relative numbers of particles or moles.'],['Balance','Conserve each element on both sides.'],['State symbols','(s), (l), (g), (aq) indicate physical states.'],['Exam trap','Change coefficients to balance; never alter a correct formula’s subscripts.']]],
    'balancing-chemical-equations': ['Balancing Chemical Equations', [
      ['Write formulae','Use the correct formula for every reactant and product.'],['Count atoms','List each element on both sides.'],['Adjust coefficients','Multiply entire formulae; keep subscripts fixed.'],['Check','Confirm atom counts, and charge for ionic equations.'],['Example','2H₂ + O₂ → 2H₂O.']]],
    'stoichiometry': ['Stoichiometry', [
      ['Start','Write a balanced chemical equation.'],['Convert','Change given mass or particle count into moles.'],['Mole ratio','Use coefficients to link the known and required substance.'],['Convert back','Use molar mass, Avogadro constant or suitable gas law.'],['Limiting reactant','If multiple amounts are supplied, determine which reactant is consumed first.']]],
    'stoichiometric-calculations': ['Stoichiometric Calculations', [
      ['Balance','Write a balanced equation before calculating.'],['Given → moles','n = m/M or N/Nₐ.'],['Mole ratio','n(target) = n(known) × coefficient(target)/coefficient(known).'],['Moles → answer','Convert to the requested mass, particles or volume.'],['Check','Use units, limiting reactant and significant figures.']]],
    'limiting-reagent': ['Limiting Reagent', [
      ['Definition','Reactant consumed first; determines maximum product yield.'],['Balance','Use the coefficients from the balanced reaction.'],['Compare','For each reactant, compute available moles ÷ coefficient.'],['Identify','The smallest ratio identifies the limiting reactant.'],['Product','Multiply the smallest ratio by the product coefficient to obtain theoretical product moles.']]],
    'excess-reagent': ['Excess Reagent', [
      ['Definition','Reactant remaining after the limiting reactant is consumed.'],['Find limiting reagent','Compare available moles divided by stoichiometric coefficient.'],['Consumed','Use the limiting reagent’s mole ratio to calculate excess reactant used.'],['Remaining','Moles left = initial moles − consumed moles.'],['Exam trap','The reactant with greater initial mass is not necessarily in excess.']]],
    'percentage-yield': ['Percentage Yield', [
      ['Theoretical yield','Maximum product calculated from the limiting reactant.'],['Actual yield','Product actually obtained experimentally.'],['Formula','% yield = actual yield ÷ theoretical yield × 100.'],['Example','9 g obtained from a theoretical 10 g gives 90%.'],['Exam trap','An apparent yield over 100% can indicate impurities, moisture or measurement error.']]]
  };
  const specific = {
    'cell theory': [['Schleiden & Schwann','Classical cell theory: plants and animals are made of cells.'],['Cellular organisation','All organisms consist of one or more cells.'],['Basic unit','The cell is the structural and functional unit of life.'],['Virchow','New cells arise from pre-existing cells.'],['Exception','Viruses are acellular and depend on host cells.']],
    'prokaryotic cell': [['Nucleoid','DNA not enclosed by a nuclear membrane.'],['Cell envelope','Plasma membrane and usually a cell wall; Mycoplasma lacks a wall.'],['70S ribosomes','50S and 30S subunits synthesise proteins.'],['Other structures','Plasmids, inclusion bodies, capsule and flagella may occur.'],['Organelles','No membrane-bound nucleus or membrane-bound organelles.']],
    'eukaryotic cell': [['Nucleus','Nuclear envelope contains the chromosomes.'],['Organelles','ER, Golgi apparatus and mitochondria perform specialised functions.'],['Ribosomes','Typically 80S in cytoplasm; 70S-type in mitochondria and chloroplasts.'],['Cell membrane','Selectively permeable membrane separates the cell from its surroundings.']],
    'pancreas and islets': [['Mixed gland','Exocrine acini secrete digestive enzymes via ducts; endocrine islets release hormones into blood.'],['Islet cells','Alpha → glucagon; beta → insulin; delta → somatostatin.'],['Insulin','High glucose stimulates beta cells; glucose uptake and glycogenesis lower blood glucose.'],['Glucagon','Low glucose stimulates alpha cells; hepatic glycogenolysis and gluconeogenesis raise blood glucose.'],['Negative feedback','Opposing insulin and glucagon responses restore glucose homeostasis.']],
    'what is living': [['Organisation','Cells form the structural and functional basis of life.'],['Metabolism','Anabolism builds; catabolism breaks down.'],['Response','Organisms sense and respond to stimuli.'],['Growth','Internal living growth contrasts with crystal deposition.'],['Reproduction','Not universal in individuals: sterile mules and worker bees.']]
  };
  const clean = s => String(s || '').replace(/\s+/g,' ').trim();
  const strip = s => clean(s).replace(/^[\s\p{Extended_Pictographic}\uFE0F\u200D]+/u,'').replace(/^\d+[.)·:\s-]+/,'').trim();
  const key = s => strip(s).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const visible = el => !!(el && el.getClientRects().length && !el.closest('[hidden]') && getComputedStyle(el).visibility !== 'hidden');
  const text = el => clean(el?.innerText || el?.textContent);
  const generic = s => /^(?:\d+ )?(?:quick (?:check|revision|practice|recall|quiz)|exam (?:tips|trap|recap)|neet (?:revision|exam|trap)|high yield|memory (?:hook|line)|interactive (?:quick|mind)|practice (?:mcq|question)|start quiz|test your|recall cards|visual (?:memory|learning|guide)|mind map|overview|loading|lesson coming|update notice)/i.test(key(s));
  const create = (tag,cls,txt) => {const el=document.createElement(tag);if(cls)el.className=cls;if(txt)el.textContent=txt;return el;};
  function topicName(main) {
    const param=new URLSearchParams(location.search).get('concept');
    const chem=chemistry[path.replace(/^chemistry-/,'').replace(/-cheat-sheet\.html$/,'')];
    if(chem)return chem[0];
    if(param)return clean(param);
    const title=[...main.querySelectorAll('h1,h2')].find(el=>visible(el)&&!generic(text(el))&&!el.closest('.sum-map'));
    return strip(text(title)).replace(/\s*[—–-]\s*(?:Quick Revision|Cheat Sheet).*$/i,'');
  }
  function explore(main, roots, title) {
    const found=[], used=new Set();
    function add(label,facts) {
      label=strip(label).replace(/\s*[·—–]\s*$/,'');
      const k=key(label);
      if(!k || label.length>95 || generic(label) || k===key(title)||used.has(k))return;
      facts=facts.map(clean).filter(x=>x&&key(x)!==k&&x.length>9);
      if(!facts.length)return;
      used.add(k);found.push([label,facts.slice(0,3).join(' • ')]);
    }
    function factsFrom(el,heading) {
      let lis=[...el.querySelectorAll(':scope > ol > li, :scope > ul > li, :scope > .living-bytes > li')].filter(visible);
      if(lis.length)return lis.map(text);
      const ps=[...el.querySelectorAll(':scope > p, :scope > div > p, :scope > small, :scope > span:not(.emoji)')].filter(visible);
      if(ps.length)return ps.map(text);
      const all=text(el),label=text(heading);return [all.startsWith(label)?all.slice(label.length):all];
    }
    // Prioritise existing revision bytes and concept-sized cards, not questions or answer choices.
    for(const root of roots) {
      const candidates=root.querySelectorAll('article, .topic-tile, .quick-tile, .revision-card, .compact-facts > li, .tile, [class$="-node"], [class$="-tile"], [class$="-branch"]');
      for(const el of candidates){
        if(!visible(el)||el.closest('details, form, [class*="quiz"], [class*="recall"], [class*="trap"], [class*="question"], .sum-map'))continue;
        const heading=el.querySelector(':scope > h2,:scope > h3,:scope > h4,:scope > b,:scope > strong,:scope > header > h3,:scope > span > strong,:scope > span > b');
        if(!heading||!visible(heading))continue;
        add(text(heading),factsFrom(el,heading));
        if(found.length>=6)return found;
      }
    }
    for(const root of roots){
      for(const h of root.querySelectorAll('h2,h3,h4')){
        if(!visible(h)||h.closest('details,form,[class*="quiz"],[class*="recall"],[class*="trap"],[class*="question"],.sum-map'))continue;
        const parent=h.parentElement;const p=[...parent.children].filter(el=>el!==h&&visible(el)&&el.matches('p,ul,ol')).flatMap(el=>el.matches('ul,ol')?[...el.children].filter(visible).slice(0,3).map(text):[text(el)]);
        add(text(h),p);
        if(found.length>=6)return found;
      }
    }
    // Older sheets sometimes store all of their revision facts in tables or bold-led lists.
    for(const root of roots){
      for(const row of root.querySelectorAll('table tr, li')){
        if(!visible(row)||row.closest('details,form,[class*="quiz"],[class*="recall"],[class*="trap"],[class*="question"],.sum-map'))continue;
        if(row.matches('tr')){
          const cells=[...row.querySelectorAll(':scope > td')];
          if(cells.length>=2)add(text(cells[0]),cells.slice(1).map(text));
        }else{
          const label=row.querySelector(':scope > b,:scope > strong');
          if(label)add(text(label),[text(row).slice(text(label).length).replace(/^\s*[:—–-]\s*/,'')]);
        }
        if(found.length>=6)return found;
      }
    }
    return found;
  }
  function render(main) {
    if(path==='zoology-topic-cheat-sheet.html' && document.documentElement.dataset.zooRevisionState!=='ready')return;
    const previous=main.querySelector('.sum-map'); if(previous) return;
    const title=topicName(main);
    if(!title||generic(title))return;
    const chem=chemistry[path.replace(/^chemistry-/,'').replace(/-cheat-sheet\.html$/,'')];
    const roots=[...main.children].filter(el=>visible(el)&&!el.matches('script,style,nav,header,footer,.hero,.sheet-hero,.top,.actions,.learning-links,.update-notice,#updateNotice,.foot,.sheet-context,.sum-map')&&el.querySelector('h2,h3,h4,article'));
    const biologyShared=/^(?:botany|zoology)-topic-cheat-sheet/.test(path);
    if(biologyShared&&!roots.length)return; // an unavailable topic should retain its real notice.
    const meaningful=roots.filter(el=>!el.matches('[id*="Recall"],[id*="Plan"],[id*="Trap"],[id*="Quiz"],[id*="Check"],[id*="Distinctions"]'));
    let branches=chem?.[1] || specific[key(title)] || explore(main,meaningful.length?meaningful:roots.length?roots:[main],title);
    if(branches.length<2)return; // do not invent notes where a site has no lesson.
    const subject=path.startsWith('chemistry')?'chemistry':path.startsWith('botany')?'botany':'zoology';
    const map=create('div','sum-map');map.dataset.subject=subject;map.dataset.topic=title;map.setAttribute('role','region');map.setAttribute('aria-label',title+' mind map');
    const header=create('div','sum-map-head');header.append(create('h2','sum-map-heading','Mind map'),create('p','sum-map-caption','Connect the core ideas before you revise.'));map.append(header);
    const graph=create('div','sum-map-graph');const hub=create('div','sum-map-hub');hub.append(create('span','sum-map-kicker','CORE CONCEPT'),create('strong','sum-map-title',title));graph.append(hub);
    const tree=create('div','sum-map-tree');tree.setAttribute('role','list');
    branches.slice(0,6).forEach(([label,fact],i)=>{
      const node=create('div','sum-map-node');node.setAttribute('role','listitem');node.dataset.branch=String(i%6);
      const detail=create('details','sum-map-detail');detail.open=true;
      const summary=create('summary','sum-map-label',label);
      // Native details are keyboard operable; facts are initially visible for fast scanning and printing.
      detail.append(summary,create('p','sum-map-fact',fact));node.append(detail);tree.append(node);
    });graph.append(tree);map.append(graph);
    const hero=[...main.children].find(el=>visible(el)&&el.matches('.hero,.sheet-hero,header[class*="hero"],section[class*="hero"]'));
    const anchor=roots[0];
    if(hero)hero.after(map);else if(anchor)anchor.before(map);else main.prepend(map);
    // Some legacy route styles explicitly hide all siblings. Keep the map inside the active lesson in that case.
    if(!visible(map)&&anchor){anchor.prepend(map);}
    if(!visible(map))map.remove();
  }
  function run(){
    const main=document.querySelector('main')||document.querySelector('.wrap');
    if(!main)return;
    render(main);
    document.addEventListener('zoo:revision-ready',()=>render(main));
    // Existing shared routes occasionally replace their main content at load; retry after their scripts settle.
    let queued=false;
    const observer=new MutationObserver(()=>{
      if(queued||main.querySelector('.sum-map'))return;
      queued=true;requestAnimationFrame(()=>{queued=false;render(main);});
    });
    observer.observe(main,{childList:true,subtree:false});
    window.addEventListener('pagehide',()=>observer.disconnect(),{once:true});
    window.addEventListener('load',()=>render(main),{once:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
})();
