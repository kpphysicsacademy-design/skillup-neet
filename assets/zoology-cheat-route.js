/* Zoology route ownership and explicit unavailable states.
 * The curriculum is mirrored from zoology-home.html; CI checks exact parity.
 * A matching title alone never qualifies a lesson as published.
 */
(() => {
  'use strict';
  const curriculum = [["Diversity in Living World",["What is Living?","Biodiversity","Taxonomy and Systematics","Taxonomic Categories","Binomial Nomenclature","Taxonomical Aids","Animal Kingdom: Basis of Classification","Symmetry","Diploblastic and Triploblastic Organisation","Coelom and Body Cavity","Segmentation","Notochord","Porifera","Cnidaria","Ctenophora","Platyhelminthes","Aschelminthes","Annelida","Arthropoda","Mollusca","Echinodermata","Hemichordata","Chordata","Cyclostomata","Chondrichthyes","Osteichthyes","Amphibia","Reptilia","Aves","Mammalia"]],["Structural Organisation in Animals",["Animal Tissues","Epithelial Tissue","Connective Tissue","Muscular Tissue","Neural Tissue","Cockroach: Morphology and Anatomy","Cockroach: Digestive System","Cockroach: Circulatory System","Cockroach: Respiratory System","Cockroach: Excretory System","Cockroach: Nervous System","Cockroach: Reproductive System","Frog: Morphology and Anatomy","Frog: Digestive System","Frog: Circulatory System","Frog: Respiratory System","Frog: Nervous System","Frog: Reproductive System","Cartilage and Bone","Smooth, Skeletal and Cardiac Muscle"]],["Cell: Structure and Function",["Cell Theory","Prokaryotic Cell","Eukaryotic Cell","Animal Cell","Plasma Membrane","Fluid Mosaic Model","Membrane Transport","Cell Wall","Endoplasmic Reticulum","Golgi Apparatus","Lysosomes","Mitochondria","Ribosomes","Cilia, Flagella and Centrioles","Nucleus, Chromatin and Nucleolus","Cell Cycle","Mitosis","Meiosis","Osmosis and Plasmolysis"]],["Biomolecules",["Carbohydrates","Monosaccharides and Polysaccharides","Proteins and Amino Acids","Protein Structure","Lipids","Nucleic Acids","DNA and RNA","Enzymes","Enzyme Classification","Mechanism of Enzyme Action","Factors Affecting Enzyme Activity","Cofactors and Coenzymes"]],["Breathing and Respiration",["Breathing and Respiration","Human Respiratory System","Mechanism of Breathing","Respiratory Volumes and Capacities","Exchange of Gases","Transport of Oxygen and Carbon Dioxide","Oxygen-Haemoglobin Dissociation Curve","Regulation of Respiration","Respiratory Disorders","Inspiration and Expiration","Vital Capacity and Tidal Volume"]],["Body Fluids, Circulation and Excretion",["Body Fluids and Circulation","Blood and Its Components","RBCs and Haemoglobin","WBCs and Platelets","Blood Groups","Blood Coagulation","Lymph","Human Heart","Cardiac Cycle","ECG","Double Circulation","Blood Pressure","Disorders of Circulatory System","Excretory Products and Elimination","Human Excretory System","Urine Formation","Counter-current Mechanism","Osmoregulation","Role of ADH","Role of RAAS","Micturition","Renal Regulation","Dialysis","Disorders of Excretory System"]],["Locomotion and Movement",["Types of Movement","Skeletal System","Joints","Skeletal Muscle","Structure of Muscle Fibre","Actin and Myosin","Sliding Filament Theory","Mechanism of Muscle Contraction","Role of Calcium in Contraction","Muscle Fatigue","Disorders of Muscular and Skeletal System","Red and White Muscle Fibres"]],["Neural and Chemical Coordination",["Neural Control and Coordination","Neuron Structure","Generation of Nerve Impulse","Conduction of Nerve Impulse","Synapse","Central Nervous System","Peripheral Nervous System","Autonomic Nervous System","Reflex Action","Reflex Arc","Endocrine Glands","Pituitary Gland","Thyroid and Parathyroid","Adrenal Gland","Pancreas and Islets","Pineal and Thymus","Hypothalamus","Hormone Action","Hormonal Disorders"]],["Human Reproduction",["Human Male Reproductive System","Human Female Reproductive System","Gametogenesis","Spermatogenesis","Structure of Sperm","Oogenesis","Structure of Ovum","Menstrual Cycle","Hormonal Regulation of Menstrual Cycle","Fertilisation","Cleavage and Blastocyst Formation","Implantation","Pregnancy and Embryonic Development","Placenta and Functions","Parturition","Lactation","Reproductive Health","Contraceptive Methods","MTP","STIs","Infertility","Assisted Reproductive Technologies","Reproductive Hormones","Ovulation","Zygote to Embryo","Foetal Development"]],["Genetics and Molecular Biology",["Mendelian Inheritance","Test Cross","Incomplete Dominance","Codominance","Multiple Alleles","Polygenic Inheritance","Pleiotropy","Chromosomal Theory of Inheritance","Linkage","Crossing Over","Chromosome Mapping","Sex Determination","Sex-linked Inheritance","Pedigree Analysis","Human Genetic Disorders","DNA as Genetic Material","DNA Structure","DNA Replication","Transcription","Genetic Code","Translation","Lac Operon","Human Genome Project","DNA Fingerprinting","Chromosomal Disorders","Down Syndrome","Klinefelter Syndrome","Turner Syndrome"]],["Evolution",["Origin of Life","Evolutionary Theories","Evidence for Evolution","Fossils","Homologous Organs","Analogous Organs","Adaptive Radiation","Darwin's Natural Selection","Modern Synthetic Theory","Mutation and Variation","Genetic Drift","Gene Flow","Hardy-Weinberg Principle","Factors Affecting Hardy-Weinberg Equilibrium","Human Evolution","Natural Selection and Fitness","Speciation"]],["Human Health and Disease",["Health and Disease","Pathogens and Human Diseases","Innate Immunity","Acquired Immunity","Antigens and Antibodies","Primary and Secondary Immune Response","Vaccination and Immunisation","Malaria","Plasmodium Life Cycle","Filariasis","Ascariasis","Typhoid","Pneumonia","Common Cold","Amoebiasis","Ringworm","Dengue","Chikungunya","Cancer","HIV and AIDS","Drug and Alcohol Abuse","Tobacco Abuse","Allergy"]],["Biotechnology and Its Applications",["Principles of Biotechnology","Genetic Engineering","Recombinant DNA Technology","Restriction Enzymes","DNA Ligase","Cloning Vectors","PCR","Transformation and Selection","Bioreactors","Human Insulin Production","Vaccine Production","Gene Therapy","Bt Crops","Transgenic Animals","RNA Interference","Biopiracy","Patents and Intellectual Property"]],["Ecology and Environment",["Exponential Growth","Logistic Growth","Mutualism","Competition","Predation","Parasitism","Food Chains","Food Webs","Ecological Pyramids","Biodiversity","Patterns of Biodiversity","Importance of Biodiversity","Biodiversity Loss","Biodiversity Conservation","Biodiversity Hotspots","Endangered Species and Extinction","Red Data Book","Biosphere Reserves","National Parks and Wildlife Sanctuaries","Sacred Groves","Population Age Pyramids","Carrying Capacity","In-situ Conservation","Ex-situ Conservation"]]];
  const routes = curriculum.flatMap(([unit, topics]) => topics.map(topic => ({
    unit, topic, id: 'zoo-' + encodeURIComponent(unit) + '--' + encodeURIComponent(topic)
  })));
  const params = new URLSearchParams(location.search);
  const name = (params.get('concept') || '').trim();
  const id = params.get('conceptId') || '';
  const normalize = s => String(s || '').trim().toLowerCase();
  const decoded = s => {try {return decodeURIComponent(s)} catch {return s}};
  const candidates = routes.filter(r => normalize(r.topic) === normalize(name));
  const alias = ['what is living','features of living','characteristics of living organisms'].includes(normalize(name)) ? routes[0] : null;
  // Topic-only legacy links are safe when an exact unique topic or known legacy alias exists.
  // Biodiversity retains its historical Diversity-in-Living-World default.
  const route = id ? candidates.find(r => decoded(r.id) === decoded(id)) :
    (candidates.length === 1 ? candidates[0] : candidates.find(r => r.unit === 'Diversity in Living World') || alias);
  const root = document.documentElement;
  // These legacy sections leaked through their default display rules. Explicit ownership is mandatory.
  const fallbackOwners = {"skeletal-muscle-topic":"Skeletal Muscle","joints-topic":"Joints","skeletal-system-topic":"Skeletal System","types-movement-topic":"Types of Movement","excretory-disorders-topic":"Disorders of Excretory System","mict-topic":"Micturition","renal-topic":"Renal Regulation","enzymeClassificationSheet":"Enzyme Classification","mechanismEnzymeActionSheet":"Mechanism of Enzyme Action","factorsEnzymeActivitySheet":"Factors Affecting Enzyme Activity","cofactorsCoenzymesSheet":"Cofactors and Coenzymes","breathingRespirationInteractiveSheet":"Breathing and Respiration","humanRespiratorySystemSheet":"Human Respiratory System","mechanismOfBreathingSheet":"Mechanism of Breathing","exchangeOfGasesSheet":"Exchange of Gases","respiratoryVolumesCapacitiesSheet":"Respiratory Volumes and Capacities","dialysis-topic":"Dialysis","cni-topic":"Conduction of Nerve Impulse","synapse-topic":"Synapse","cns-topic":"Central Nervous System","livingSheet":"What is Living?","livingDistinctions":"What is Living?","livingRecall":"What is Living?","livingPlan":"What is Living?"};
  // Only reviewed lesson routes are published. Add new routes here when real content is implemented.
  const published = [["Ecology and Environment","Biodiversity"],["Diversity in Living World","What is Living?"],["Diversity in Living World","Biodiversity"],["Diversity in Living World","Taxonomy and Systematics"],["Diversity in Living World","Taxonomic Categories"],["Diversity in Living World","Binomial Nomenclature"],["Diversity in Living World","Taxonomical Aids"],["Diversity in Living World","Animal Kingdom: Basis of Classification"],["Diversity in Living World","Symmetry"],["Diversity in Living World","Diploblastic and Triploblastic Organisation"],["Diversity in Living World","Coelom and Body Cavity"],["Diversity in Living World","Segmentation"],["Diversity in Living World","Notochord"],["Diversity in Living World","Porifera"],["Diversity in Living World","Cnidaria"],["Diversity in Living World","Ctenophora"],["Diversity in Living World","Platyhelminthes"],["Diversity in Living World","Aschelminthes"],["Diversity in Living World","Annelida"],["Diversity in Living World","Arthropoda"],["Diversity in Living World","Mollusca"],["Diversity in Living World","Echinodermata"],["Diversity in Living World","Hemichordata"],["Diversity in Living World","Chordata"],["Diversity in Living World","Cyclostomata"],["Diversity in Living World","Chondrichthyes"],["Diversity in Living World","Osteichthyes"],["Diversity in Living World","Amphibia"],["Diversity in Living World","Reptilia"],["Diversity in Living World","Aves"],["Diversity in Living World","Mammalia"],["Structural Organisation in Animals","Animal Tissues"],["Structural Organisation in Animals","Epithelial Tissue"],["Structural Organisation in Animals","Connective Tissue"],["Structural Organisation in Animals","Muscular Tissue"],["Structural Organisation in Animals","Neural Tissue"],["Structural Organisation in Animals","Cockroach: Morphology and Anatomy"],["Structural Organisation in Animals","Cockroach: Digestive System"],["Structural Organisation in Animals","Cockroach: Circulatory System"],["Structural Organisation in Animals","Cockroach: Respiratory System"],["Structural Organisation in Animals","Cockroach: Excretory System"],["Structural Organisation in Animals","Cockroach: Nervous System"],["Structural Organisation in Animals","Cockroach: Reproductive System"],["Structural Organisation in Animals","Frog: Morphology and Anatomy"],["Structural Organisation in Animals","Frog: Digestive System"],["Structural Organisation in Animals","Frog: Circulatory System"],["Structural Organisation in Animals","Frog: Respiratory System"],["Structural Organisation in Animals","Frog: Nervous System"],["Structural Organisation in Animals","Frog: Reproductive System"],["Structural Organisation in Animals","Cartilage and Bone"],["Structural Organisation in Animals","Smooth, Skeletal and Cardiac Muscle"],["Cell: Structure and Function","Cell Theory"],["Cell: Structure and Function","Prokaryotic Cell"],["Cell: Structure and Function","Eukaryotic Cell"],["Cell: Structure and Function","Animal Cell"],["Cell: Structure and Function","Plasma Membrane"],["Cell: Structure and Function","Fluid Mosaic Model"],["Cell: Structure and Function","Membrane Transport"],["Cell: Structure and Function","Cell Wall"],["Cell: Structure and Function","Endoplasmic Reticulum"],["Cell: Structure and Function","Golgi Apparatus"],["Cell: Structure and Function","Lysosomes"],["Cell: Structure and Function","Mitochondria"],["Cell: Structure and Function","Ribosomes"],["Cell: Structure and Function","Cilia, Flagella and Centrioles"],["Cell: Structure and Function","Nucleus, Chromatin and Nucleolus"],["Cell: Structure and Function","Cell Cycle"],["Cell: Structure and Function","Mitosis"],["Cell: Structure and Function","Meiosis"],["Cell: Structure and Function","Osmosis and Plasmolysis"],["Biomolecules","Carbohydrates"],["Biomolecules","Monosaccharides and Polysaccharides"],["Biomolecules","Proteins and Amino Acids"],["Biomolecules","Protein Structure"],["Biomolecules","Lipids"],["Biomolecules","Nucleic Acids"],["Biomolecules","DNA and RNA"],["Biomolecules","Enzymes"],["Biomolecules","Enzyme Classification"],["Biomolecules","Mechanism of Enzyme Action"],["Biomolecules","Factors Affecting Enzyme Activity"],["Biomolecules","Cofactors and Coenzymes"],["Breathing and Respiration","Breathing and Respiration"],["Breathing and Respiration","Human Respiratory System"],["Breathing and Respiration","Mechanism of Breathing"],["Breathing and Respiration","Respiratory Volumes and Capacities"],["Breathing and Respiration","Exchange of Gases"],["Breathing and Respiration","Transport of Oxygen and Carbon Dioxide"],["Breathing and Respiration","Oxygen-Haemoglobin Dissociation Curve"],["Breathing and Respiration","Regulation of Respiration"],["Breathing and Respiration","Respiratory Disorders"],["Breathing and Respiration","Inspiration and Expiration"],["Breathing and Respiration","Vital Capacity and Tidal Volume"],["Body Fluids, Circulation and Excretion","Body Fluids and Circulation"],["Body Fluids, Circulation and Excretion","Blood and Its Components"],["Body Fluids, Circulation and Excretion","RBCs and Haemoglobin"],["Body Fluids, Circulation and Excretion","WBCs and Platelets"],["Body Fluids, Circulation and Excretion","Blood Groups"],["Body Fluids, Circulation and Excretion","Blood Coagulation"],["Body Fluids, Circulation and Excretion","Lymph"],["Body Fluids, Circulation and Excretion","Human Heart"],["Body Fluids, Circulation and Excretion","Cardiac Cycle"],["Body Fluids, Circulation and Excretion","ECG"],["Body Fluids, Circulation and Excretion","Double Circulation"],["Body Fluids, Circulation and Excretion","Blood Pressure"],["Body Fluids, Circulation and Excretion","Disorders of Circulatory System"],["Body Fluids, Circulation and Excretion","Excretory Products and Elimination"],["Body Fluids, Circulation and Excretion","Human Excretory System"],["Body Fluids, Circulation and Excretion","Urine Formation"],["Body Fluids, Circulation and Excretion","Counter-current Mechanism"],["Body Fluids, Circulation and Excretion","Osmoregulation"],["Body Fluids, Circulation and Excretion","Role of ADH"],["Body Fluids, Circulation and Excretion","Role of RAAS"],["Body Fluids, Circulation and Excretion","Micturition"],["Body Fluids, Circulation and Excretion","Renal Regulation"],["Body Fluids, Circulation and Excretion","Dialysis"],["Body Fluids, Circulation and Excretion","Disorders of Excretory System"],["Locomotion and Movement","Types of Movement"],["Locomotion and Movement","Skeletal System"],["Locomotion and Movement","Joints"],["Locomotion and Movement","Skeletal Muscle"],["Locomotion and Movement","Structure of Muscle Fibre"],["Locomotion and Movement","Actin and Myosin"],["Locomotion and Movement","Sliding Filament Theory"],["Locomotion and Movement","Mechanism of Muscle Contraction"],["Locomotion and Movement","Role of Calcium in Contraction"],["Locomotion and Movement","Muscle Fatigue"],["Locomotion and Movement","Disorders of Muscular and Skeletal System"],["Locomotion and Movement","Red and White Muscle Fibres"],["Neural and Chemical Coordination","Neural Control and Coordination"],["Neural and Chemical Coordination","Neuron Structure"],["Neural and Chemical Coordination","Generation of Nerve Impulse"],["Neural and Chemical Coordination","Conduction of Nerve Impulse"],["Neural and Chemical Coordination","Synapse"],["Neural and Chemical Coordination","Central Nervous System"],["Neural and Chemical Coordination","Peripheral Nervous System"],["Neural and Chemical Coordination","Autonomic Nervous System"],["Neural and Chemical Coordination","Reflex Action"],["Neural and Chemical Coordination","Reflex Arc"],["Neural and Chemical Coordination","Endocrine Glands"],["Neural and Chemical Coordination","Pituitary Gland"],["Neural and Chemical Coordination","Thyroid and Parathyroid"],["Neural and Chemical Coordination","Adrenal Gland"],["Neural and Chemical Coordination","Pancreas and Islets"],["Neural and Chemical Coordination","Pineal and Thymus"],["Neural and Chemical Coordination","Hypothalamus"],["Neural and Chemical Coordination","Hormone Action"],["Neural and Chemical Coordination","Hormonal Disorders"],["Human Reproduction","Human Male Reproductive System"],["Human Reproduction","Human Female Reproductive System"],["Human Reproduction","Gametogenesis"],["Human Reproduction","Spermatogenesis"],["Human Reproduction","Structure of Sperm"],["Human Reproduction","Oogenesis"],["Human Reproduction","Structure of Ovum"],["Human Reproduction","Menstrual Cycle"],["Human Reproduction","Hormonal Regulation of Menstrual Cycle"],["Human Reproduction","Fertilisation"],["Human Reproduction","Cleavage and Blastocyst Formation"],["Human Reproduction","Implantation"],["Human Reproduction","STIs"],["Human Reproduction","MTP"],["Evolution","Speciation"],["Evolution","Natural Selection and Fitness"],["Evolution","Human Evolution"],["Human Health and Disease","Health and Disease"],["Human Health and Disease","Innate Immunity"],["Human Health and Disease","Acquired Immunity"],["Human Health and Disease","Primary and Secondary Immune Response"],["Human Health and Disease","Vaccination and Immunisation"],["Human Health and Disease","Antigens and Antibodies"],["Human Health and Disease","Malaria"],["Human Health and Disease","Plasmodium Life Cycle"],["Human Health and Disease","Filariasis"],["Human Health and Disease","Ascariasis"]];
  const isPublished = r => published.some(([u,t]) => u===r.unit && t===r.topic);
  const skip = 'script,style,nav,header,footer,.hero,.sheet-hero,.top,.actions,.learning-links,.foot,.redundant-revision-nav,.sum-map,#zooRevisionUnavailable';
  const hide = el => {if(el)el.style.setProperty('display','none','important')};
  const visible = el => !!el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';
  const bodyText = el => (el.innerText || '').replace(/\s+/g,' ').trim();
  function setStatus(state) {
    root.dataset.zooRevisionState = state;
    root.dataset.zooRevisionConcept = route?.id || '';
    document.dispatchEvent(new CustomEvent('zoo:revision-ready'));
  }
  // Shared DOM factory for all lesson renderers, including the four parasite lessons.
  const el = (tag, cls, txt) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (txt !== undefined) node.textContent = txt;
    return node;
  };
  function removeLegacy(main) {
    for(const el of main.children) if(!el.matches('nav,script,style,footer,.foot,.hero,.learning-links'))hide(el);
  }
  // Resolve all study actions against the canonical unit-qualified route.
  const studyTargets = [['zoology-quicklearn.html','Quick Learn'],['zoology-mcq.html','Practice']];
  function studyLink(file,label) {
    const a=el('a','',label);a.href='/'+file+'?'+new URLSearchParams({concept:route.topic,conceptId:route.id});
    a.style.setProperty('display','inline-flex','important');return a;
  }
  function repairStudyLinks(main) {
    if(!route)return;
    for(const a of main.querySelectorAll('a[href]')){
      const u=new URL(a.href,location.href);
      if(!/\/zoology-(?:mcq|quicklearn)\.html$/.test(u.pathname))continue;
      if(u.searchParams.get('concept')===route.topic&&u.searchParams.get('conceptId')===route.id)continue;
      u.searchParams.set('concept',route.topic);u.searchParams.set('conceptId',route.id);
      a.setAttribute('href',u.pathname+u.search+u.hash);
    }
    const missing=studyTargets.filter(([file])=>![...main.querySelectorAll('a[href]')].some(a=>visible(a)&&
      new URL(a.href,location.href).pathname.endsWith('/'+file)));
    if(!missing.length)return;
    let nav=main.querySelector(':scope > .zoo-restored-links');
    if(!nav){
      nav=el('nav','learning-links revision-links zoo-restored-links');
      nav.setAttribute('aria-label','Additional learning resources');
      nav.style.setProperty('display','flex','important');
      nav.style.setProperty('visibility','visible','important');
      main.prepend(nav);
    }
    for(const [file,label] of missing){
      const existing=[...nav.querySelectorAll('a[href]')].find(a=>new URL(a.href).pathname.endsWith('/'+file));
      if(!existing)nav.append(studyLink(file,label));
    }
  }
  let unavailableReason='';
  function unavailable(main, reason) {
    unavailableReason=reason;
    // The fallback is the sole lesson view for an unreviewed or invalid route.
    // Legacy topic scripts may replace main on load; restore this exact view
    // without deleting their source, or exposing an unrelated lesson.
    for(const child of main.children){
      if(!child.matches('script,style,footer,.foot,#zooRevisionUnavailable') &&
        child.style.getPropertyValue('display')!=='none')hide(child);
    }
    let section=main.querySelector(':scope > #zooRevisionUnavailable');
    if(!section){
      section=el('section','card zoo-revision-unavailable');
      section.id='zooRevisionUnavailable';section.setAttribute('role','status');
      section.style.setProperty('display','block','important');
      section.style.setProperty('visibility','visible','important');
      section.append(el('h2','',route?route.topic:'Concept not found'),
        el('h3','',route?'Cheat sheet coming soon':'Choose a Zoology concept'),el('p','',reason));
      if(route){
        const nav=el('nav','learning-links');
        nav.setAttribute('aria-label','Learning resources');
        nav.style.setProperty('display','flex','important');
        nav.style.setProperty('flex-wrap','wrap');
        for(const [file,label] of studyTargets)nav.append(studyLink(file,label));
        section.append(nav);
      }
      const home=el('a','','Browse Zoology concepts');home.href='/zoology-home.html';section.append(home);
      main.insertBefore(section,main.querySelector(':scope > .foot')||null);
    } else if(!visible(section)){
      section.style.setProperty('display','block','important');
      section.style.setProperty('visibility','visible','important');
    }
    if(root.dataset.zooRevisionState!==(route?'missing':'invalid'))setStatus(route?'missing':'invalid');
  }
  function pancreas(main) {
    removeLegacy(main);
    const hero = main.querySelector('.hero');
    if(hero){hero.style.setProperty('display','block','important');const p=hero.querySelector('p');if(p)p.textContent='Mixed gland → islet cells → hormones → blood glucose homeostasis.';}
    const sheet = document.createElement('section');
    sheet.id = 'pancreasIsletsSheet';sheet.className = 'card zoo-pancreas-sheet';
    sheet.dataset.conceptId = route.id;
    sheet.innerHTML = `
      <h2>Pancreas and Islets · NEET revision</h2>
      <p class="zoo-pancreas-intro">The pancreas is a heterocrine (mixed) gland. Its exocrine tissue supplies digestive secretions; its endocrine islets regulate blood glucose.</p>
      <div class="zoo-pancreas-grid">
        <article><h3>Mixed gland</h3><ul><li>Most pancreatic tissue comprises exocrine acini.</li><li>Acini release digestive enzymes through ducts into the duodenum.</li><li>Endocrine islets of Langerhans release hormones into blood.</li></ul></article>
        <article><h3>Islet cells</h3><ul><li>Alpha (α) cells secrete glucagon.</li><li>Beta (β) cells secrete insulin.</li><li>Delta (δ) cells secrete somatostatin, which modulates islet hormone release.</li></ul></article>
        <article><h3>Insulin</h3><ul><li>High blood glucose stimulates beta cells.</li><li>Insulin promotes glucose uptake in skeletal muscle and adipose tissue and glycogen formation in liver and muscle.</li><li>Insulin lowers blood glucose; it is hypoglycaemic in action.</li></ul></article>
        <article><h3>Glucagon</h3><ul><li>Low blood glucose stimulates alpha cells.</li><li>Glucagon acts mainly on the liver, stimulating glycogenolysis and gluconeogenesis.</li><li>It increases blood glucose; it is hyperglycaemic in action.</li></ul></article>
        <article><h3>Homeostasis</h3><ul><li>Insulin and glucagon have opposing effects on blood glucose.</li><li>Negative feedback reduces the initial glucose disturbance.</li><li>Deficient insulin action or secretion contributes to diabetes mellitus; glucagon is not insulin.</li></ul></article>
      </div>
      <h2>Visual revision</h2>
      <div class="zoo-pancreas-grid">
        <figure><svg viewBox="0 0 320 170" role="img" aria-label="Pancreas: head near duodenum, body and tail; duct drains digestive secretions.">
          <path d="M35 45 Q5 66 25 119 Q42 147 77 128" fill="none" stroke="#b66b3c" stroke-width="18" stroke-linecap="round"/>
          <path d="M45 82 Q65 31 132 57 Q190 53 286 40 L280 71 Q215 98 137 97 Q89 130 45 103Z" fill="#f5bf61" stroke="#98601f" stroke-width="2"/>
          <path d="M50 90 Q130 76 278 56" fill="none" stroke="#256f8e" stroke-width="4"/>
          <g font-size="12" fill="currentColor"><text x="40" y="22">Head</text><text x="137" y="29">Body</text><text x="260" y="26">Tail</text><text x="107" y="145">Pancreatic duct</text><text x="4" y="160">Duodenum</text></g>
          <g stroke="currentColor" fill="none"><path d="M55 26L65 65M153 33L155 72M270 30L275 48M151 133L160 75"/></g></svg><figcaption>Exocrine secretions reach the duodenum by ducts.</figcaption></figure>
        <figure><svg viewBox="0 0 320 170" role="img" aria-label="Islet schematic with alpha, beta and delta cells beside a blood capillary.">
          <ellipse cx="120" cy="84" rx="98" ry="67" fill="#e0f2f1" stroke="#278878" stroke-width="2"/>
          <g fill="#f59e0b"><circle cx="57" cy="62" r="16"/><circle cx="61" cy="111" r="16"/></g>
          <g fill="#38a4df"><circle cx="112" cy="57" r="17"/><circle cx="118" cy="103" r="17"/><circle cx="167" cy="77" r="17"/></g>
          <circle cx="177" cy="113" r="14" fill="#a78bfa"/><path d="M215 12 Q194 80 219 159" stroke="#b73854" stroke-width="12" fill="none"/>
          <g font-size="12" font-weight="bold" fill="#172c3e"><text x="52" y="66">α</text><text x="56" y="115">α</text><text x="108" y="61">β</text><text x="114" y="107">β</text><text x="163" y="81">β</text><text x="172" y="117">δ</text></g>
          <g font-size="11" fill="currentColor"><text x="235" y="47">α Glucagon</text><text x="235" y="72">β Insulin</text><text x="235" y="97">δ Somatostatin</text><text x="235" y="140">Capillary</text></g></svg><figcaption>Islet hormones enter nearby capillaries. Cell positions are schematic, not a fixed pattern.</figcaption></figure>
        <figure class="zoo-pancreas-flow"><strong>Blood glucose rises</strong><span>↓</span><b>β cells → insulin</b><span>↓</span><span>Uptake + glycogenesis</span><span>↓</span><b>Blood glucose falls toward normal</b><figcaption>Negative feedback after a meal.</figcaption></figure>
        <figure class="zoo-pancreas-flow"><strong>Blood glucose falls</strong><span>↓</span><b>α cells → glucagon</b><span>↓</span><span>Liver releases glucose</span><span>↓</span><b>Blood glucose rises toward normal</b><figcaption>Negative feedback during fasting.</figcaption></figure>
      </div>
      <h2>NEET traps</h2><ul class="zoo-pancreas-traps"><li>Alpha cells make glucagon; beta cells make insulin — do not reverse them.</li><li>Islets are endocrine and ductless; acini are exocrine.</li><li>Glycogenesis makes glycogen; glycogenolysis breaks it down.</li><li>Glucagon raises glucose mainly through hepatic action, not by directly breaking down muscle glycogen.</li></ul>
      <h2>Active recall</h2>
      <div class="zoo-pancreas-recall">
        <details><summary>Why is the pancreas a mixed gland?</summary><p>It has both exocrine acini and endocrine islets.</p></details>
        <details><summary>Which cells release insulin, glucagon and somatostatin?</summary><p>Beta, alpha and delta cells, respectively.</p></details>
        <details><summary>What happens when glucose rises?</summary><p>Insulin secretion increases, promoting uptake and storage.</p></details>
        <details><summary>What happens when glucose falls?</summary><p>Glucagon secretion increases, promoting hepatic glucose release.</p></details>
      </div>
      <p class="zoo-pancreas-source">Syllabus alignment: NCERT Class XI Biology, Chemical Coordination and Integration (pancreas and endocrine hormones); digestive secretion context from human physiology.</p>`;
    main.insertBefore(sheet,main.querySelector('.foot') || null);
  }

  function pinealThymus(main) {
    removeLegacy(main);
    const hero = main.querySelector('.hero');
    if(hero) {
      hero.style.setProperty('display','block','important');
      const p=hero.querySelector('p');
      if(p)p.textContent='Two endocrine organs with distinct roles: melatonin synchronises biological rhythms, while thymic hormones support T-lymphocyte development.';
      const h=hero.querySelector('h1');if(h)h.textContent='Pineal and Thymus';
      const key=hero.querySelector('.hero-key');if(key)key.textContent='Melatonin • T-cell maturation • NEET revision';
    }
    const sheet=document.createElement('section');
    sheet.id='pinealThymusSheet';
    sheet.className='card zoo-pt-sheet';
    sheet.dataset.conceptId=route.id;
    sheet.innerHTML=`
      <div class="zoo-pt-intro"><span class="zoo-pt-kicker">ENDOCRINE SYSTEM · NEURAL AND CHEMICAL COORDINATION</span><h2>Pineal gland and Thymus</h2><p>Explore the two glands through an interactive, colour-coded mind map. Open or close each branch to revise the key NCERT facts.</p></div>
      <div class="sum-map zoo-pt-map" data-topic="Pineal and Thymus" role="region" aria-label="Interactive Pineal and Thymus mind map">
        <div class="sum-map-head"><h2 class="sum-map-heading">🧠 Interactive master mind map</h2><p class="sum-map-caption">Select a branch to reveal its location, hormone and function.</p></div>
        <div class="sum-map-graph">
          <div class="sum-map-hub"><span class="sum-map-kicker">CORE CONCEPT</span><strong class="sum-map-title">PINEAL + THYMUS</strong><small>Biological rhythms + immune development</small></div>
          <div class="sum-map-tree" role="list">
            <div class="sum-map-node" data-branch="0" role="listitem"><details class="sum-map-detail" open><summary class="sum-map-label">🌙 Pineal gland · Location</summary><p class="sum-map-fact">A small, pine-cone-shaped endocrine gland in the epithalamus, on the roof of the diencephalon in the brain.</p></details></div>
            <div class="sum-map-node" data-branch="1" role="listitem"><details class="sum-map-detail" open><summary class="sum-map-label">🟣 Pineal hormone · Melatonin</summary><p class="sum-map-fact">Pinealocytes secrete melatonin. Its secretion is generally higher in darkness and suppressed by light exposure.</p></details></div>
            <div class="sum-map-node" data-branch="2" role="listitem"><details class="sum-map-detail" open><summary class="sum-map-label">🌗 Pineal · Biological clock</summary><p class="sum-map-fact">Melatonin helps coordinate circadian (approximately 24-hour) rhythms, especially the sleep–wake cycle. Light information reaches the pineal through the retina–suprachiasmatic nucleus pathway.</p></details></div>
            <div class="sum-map-node" data-branch="3" role="listitem"><details class="sum-map-detail" open><summary class="sum-map-label">🛡️ Thymus · Location and structure</summary><p class="sum-map-fact">A bilobed lymphoid organ in the upper chest, behind the sternum and between the lungs. It has an outer cortex and inner medulla.</p></details></div>
            <div class="sum-map-node" data-branch="4" role="listitem"><details class="sum-map-detail" open><summary class="sum-map-label">🧬 Thymic hormones · Thymosins</summary><p class="sum-map-fact">The thymus secretes thymosins and other thymic factors that support differentiation, maturation and functional development of T-lymphocytes.</p></details></div>
            <div class="sum-map-node" data-branch="5" role="listitem"><details class="sum-map-detail" open><summary class="sum-map-label">🔰 Thymus · Immunity</summary><p class="sum-map-fact">T-lymphocytes are central to cell-mediated immunity. Thymic hormones also support the development of immune responses, including the capacity to help antibody-mediated (humoral) immunity.</p></details></div>
            <div class="sum-map-node" data-branch="1" role="listitem"><details class="sum-map-detail" open><summary class="sum-map-label">📉 Thymus · Age-related change</summary><p class="sum-map-fact">The thymus is relatively large and active during childhood. It gradually undergoes involution after puberty and much of its tissue is replaced by fat, although immune function is not simply switched off.</p></details></div>
          </div>
        </div>
      </div>
      <div class="zoo-pt-grid">
        <article class="zoo-pt-panel pineal"><h3>🌙 Pineal gland — quick revision</h3><ul><li><b>Position:</b> Epithalamus, roof of the diencephalon.</li><li><b>Main hormone:</b> Melatonin.</li><li><b>Light response:</b> Darkness favours secretion; light suppresses it.</li><li><b>Main role:</b> Synchronises circadian rhythms and the sleep–wake cycle.</li><li><b>Remember:</b> Pineal = melatonin = biological clock.</li></ul></article>
        <article class="zoo-pt-panel thymus"><h3>🛡️ Thymus — quick revision</h3><ul><li><b>Position:</b> Behind the sternum, in the upper thorax.</li><li><b>Hormone group:</b> Thymosins and related thymic factors.</li><li><b>Main role:</b> T-lymphocyte differentiation and maturation.</li><li><b>Immunity:</b> Supports cell-mediated immunity and immune-system development.</li><li><b>Age:</b> Prominent in childhood; undergoes involution after puberty.</li></ul></article>
      </div>
      <section class="zoo-pt-panel"><h3>⚖️ Pineal vs Thymus — compare at a glance</h3><div class="zoo-pt-table-wrap"><table class="zoo-pt-table"><thead><tr><th>Feature</th><th>🌙 Pineal</th><th>🛡️ Thymus</th></tr></thead><tbody><tr><th>System</th><td>Endocrine</td><td>Endocrine + lymphoid</td></tr><tr><th>Location</th><td>Epithalamus of brain</td><td>Upper chest, behind sternum</td></tr><tr><th>Hormone</th><td>Melatonin</td><td>Thymosins</td></tr><tr><th>Key function</th><td>Circadian rhythm / sleep–wake timing</td><td>T-cell maturation and immune development</td></tr><tr><th>Key association</th><td>Darkness and biological clock</td><td>Childhood activity; involution after puberty</td></tr></tbody></table></div></section>
      <section class="zoo-pt-panel"><h3>🎯 NEET high-yield facts</h3><div class="zoo-pt-facts"><p><b>1.</b> Melatonin is secreted by the pineal gland.</p><p><b>2.</b> Melatonin helps regulate 24-hour (circadian) rhythms.</p><p><b>3.</b> Thymosin supports T-lymphocyte differentiation and maturation.</p><p><b>4.</b> The thymus is a primary lymphoid organ and an endocrine organ.</p><p><b>5.</b> Thymus size and activity decline with age, especially after puberty.</p></div><div class="zoo-pt-warning"><b>Common mix-up:</b> Melatonin is associated with biological rhythms; thymosins are associated with T-cell development. Do not interchange their glands or functions.</div></section>
      <section class="zoo-pt-panel"><h3>🧩 Active recall</h3><div class="zoo-pt-recall">
        <details><summary>Which hormone is secreted by the pineal gland?</summary><p>Melatonin.</p></details>
        <details><summary>Where is the pineal gland located?</summary><p>In the epithalamus, on the roof of the diencephalon.</p></details>
        <details><summary>What is the major role of melatonin?</summary><p>Regulation of circadian rhythms, including the sleep–wake cycle.</p></details>
        <details><summary>Which thymic hormone group supports T-cell maturation?</summary><p>Thymosins and related thymic factors.</p></details>
        <details><summary>Which type of immunity is closely associated with T-lymphocytes?</summary><p>Cell-mediated immunity.</p></details>
        <details><summary>What happens to the thymus after puberty?</summary><p>It gradually undergoes involution and becomes smaller; fatty replacement increases with age.</p></details>
      </div></section>
      <p class="zoo-pt-source">Syllabus alignment: NCERT Class XI Biology — Chemical Coordination and Integration; endocrine glands, melatonin, thymosins and T-lymphocyte maturation.</p>`;
    main.insertBefore(sheet,main.querySelector('.foot')||null);
  }


  function hypothalamus(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      const p=hero.querySelector('p');if(p)p.textContent='The hypothalamus links the nervous and endocrine systems while maintaining homeostasis through autonomic and pituitary control.';
      const h=hero.querySelector('h1');if(h)h.textContent='Hypothalamus';
      const key=hero.querySelector('.hero-key');if(key)key.textContent='Homeostasis • Neuroendocrine control • Pituitary link';
    }
    const sheet=document.createElement('section');
    sheet.id='hypothalamusMindMap';sheet.className='card zoo-hypo-sheet';sheet.dataset.conceptId=route.id;
    sheet.innerHTML=`
      <style>
        .zoo-hypo-sheet{color:#172033!important;font-size:15px!important;line-height:1.65}
        .zoo-hypo-sheet *{box-sizing:border-box}
        .zh-intro{padding:18px;border-radius:18px;background:linear-gradient(135deg,#e0f2fe,#f0fdf4);border:1px solid #bae6fd}
        .zh-kicker{font-size:11px;font-weight:800;letter-spacing:1px;color:#075985}
        .zh-intro h2{margin:5px 0;color:#0f172a;font-size:24px}.zh-intro p{margin:0;color:#334155}
        .zh-core{margin:18px auto 12px;max-width:390px;padding:16px;text-align:center;border-radius:17px;background:#172554;color:white;border-bottom:5px solid #38bdf8}
        .zh-core strong{display:block;font-size:19px}.zh-core small{color:#bfdbfe}
        .zh-branches{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px}
        .zh-branch{border:1px solid var(--line);border-top:5px solid var(--accent);border-radius:14px;padding:12px;background:var(--wash);min-width:0}
        .zh-branch h3{margin:0 0 7px;color:var(--accent);font-size:15px}
        .zh-node{display:block;width:100%;margin:6px 0;padding:9px 10px;text-align:left;border:1px solid var(--line);border-radius:10px;background:#fff;color:#172033;font:inherit;font-size:13px;cursor:pointer}
        .zh-node[aria-pressed=true]{outline:2px solid var(--accent);background:#fff}
        .zh-node b{display:block;color:var(--accent)}.zh-node span{display:block;font-size:11px;color:#475569}
        .zh-detail{margin-top:13px;padding:14px;border-radius:13px;border:1px solid #bae6fd;border-left:6px solid #0284c7;background:#f0f9ff}
        .zh-detail h3{margin:0 0 5px;color:#075985}.zh-detail p{margin:0;color:#1e293b}
        .zh-flow{display:flex;flex-wrap:wrap;gap:7px;margin-top:9px}.zh-flow span{padding:5px 9px;border-radius:20px;background:#e0f2fe;color:#075985;font-size:12px;font-weight:700}
        .zh-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:15px}
        .zh-card{padding:13px;border:1px solid #dbe3ee;border-radius:13px;background:#fff}
        .zh-card h3{margin:0 0 6px;font-size:15px;color:#1e40af}.zh-card p,.zh-card li{font-size:13px;color:#263445}
        .zh-card ul{padding-left:18px;margin:5px 0}.zh-wide{grid-column:1/-1}
        .zh-table{width:100%;border-collapse:collapse;font-size:13px}.zh-table th,.zh-table td{padding:8px;border:1px solid #dbe3ee;text-align:left}.zh-table th{background:#eff6ff;color:#1e40af}
        .zh-memory{padding:13px;margin-top:13px;border-radius:12px;background:#fff7ed;border-left:5px solid #ea580c;color:#7c2d12;font-weight:650}
        @media(max-width:620px){.zh-branches,.zh-grid{grid-template-columns:1fr}.zh-intro h2{font-size:21px}}
      </style>
      <div class="zh-intro"><span class="zh-kicker">NEURAL AND CHEMICAL COORDINATION · NCERT REVISION</span><h2>Hypothalamus — interactive concept map</h2><p>A small but vital region of the forebrain that coordinates homeostasis, autonomic activity and endocrine responses.</p></div>
      <div class="zh-core"><strong>🧠 HYPOTHALAMUS</strong><small>Neural control ↔ endocrine control · Homeostasis</small></div>
      <div class="zh-branches" aria-label="Hypothalamus interactive mind map">
        <section class="zh-branch" style="--accent:#2563eb;--line:#bfdbfe;--wash:#eff6ff"><h3>📍 LOCATION & STRUCTURE</h3>
          <button class="zh-node" data-k="location" aria-pressed="true"><b>Position</b><span>Below thalamus · floor of diencephalon</span></button>
          <button class="zh-node" data-k="nuclei" aria-pressed="false"><b>Neurosecretory nuclei</b><span>Supraoptic and paraventricular nuclei</span></button>
          <button class="zh-node" data-k="connection" aria-pressed="false"><b>Pituitary connection</b><span>Infundibulum · hypothalamo-hypophyseal tract</span></button>
        </section>
        <section class="zh-branch" style="--accent:#059669;--line:#a7f3d0;--wash:#ecfdf5"><h3>⚖️ HOMEOSTASIS</h3>
          <button class="zh-node" data-k="temperature" aria-pressed="false"><b>Thermoregulation</b><span>Body temperature control</span></button>
          <button class="zh-node" data-k="hunger" aria-pressed="false"><b>Hunger & satiety</b><span>Feeding behaviour and energy balance</span></button>
          <button class="zh-node" data-k="thirst" aria-pressed="false"><b>Thirst & osmolarity</b><span>Water balance and osmoreception</span></button>
        </section>
        <section class="zh-branch" style="--accent:#7c3aed;--line:#ddd6fe;--wash:#f5f3ff"><h3>🧪 ENDOCRINE CONTROL</h3>
          <button class="zh-node" data-k="releasing" aria-pressed="false"><b>Releasing hormones</b><span>Control anterior pituitary</span></button>
          <button class="zh-node" data-k="inhibiting" aria-pressed="false"><b>Inhibiting hormones</b><span>Suppress selected pituitary hormones</span></button>
          <button class="zh-node" data-k="posterior" aria-pressed="false"><b>ADH & oxytocin</b><span>Synthesised here · released by posterior pituitary</span></button>
        </section>
        <section class="zh-branch" style="--accent:#c2410c;--line:#fed7aa;--wash:#fff7ed"><h3>⚡ AUTONOMIC & BEHAVIOUR</h3>
          <button class="zh-node" data-k="autonomic" aria-pressed="false"><b>Autonomic regulation</b><span>Coordinates sympathetic and parasympathetic responses</span></button>
          <button class="zh-node" data-k="emotion" aria-pressed="false"><b>Emotion & stress</b><span>Works with limbic system</span></button>
          <button class="zh-node" data-k="rhythm" aria-pressed="false"><b>Biological rhythms</b><span>Participates in circadian regulation</span></button>
        </section>
      </div>
      <section class="zh-detail" aria-live="polite"><h3 id="zh-title">Position in the brain</h3><p id="zh-copy">The hypothalamus lies below the thalamus and forms the floor and part of the lateral walls of the third ventricle. It is part of the diencephalon.</p><div class="zh-flow" id="zh-tags"><span>Forebrain</span><span>Diencephalon</span><span>Third ventricle</span></div></section>
      <div class="zh-grid">
        <article class="zh-card"><h3>1. Major functions</h3><ul><li>Maintains body temperature, hunger, thirst and water balance.</li><li>Regulates autonomic nervous system activity.</li><li>Controls pituitary endocrine activity.</li><li>Contributes to emotional and behavioural responses.</li></ul></article>
        <article class="zh-card"><h3>2. Hypothalamus–pituitary axis</h3><ul><li>Releasing and inhibiting hormones reach the anterior pituitary through the hypophyseal portal system.</li><li>ADH and oxytocin are made in hypothalamic neurons.</li><li>They travel along axons and are stored/released from the posterior pituitary.</li></ul></article>
        <article class="zh-card zh-wide"><h3>3. Key hypothalamic hormones</h3><table class="zh-table"><tr><th>Hormone / signal</th><th>Main action</th></tr><tr><td>TRH</td><td>Stimulates TSH release (also promotes prolactin release).</td></tr><tr><td>CRH</td><td>Stimulates ACTH release.</td></tr><tr><td>GnRH</td><td>Stimulates FSH and LH release.</td></tr><tr><td>GHRH</td><td>Stimulates growth hormone release.</td></tr><tr><td>Somatostatin (GHIH)</td><td>Inhibits growth hormone release.</td></tr><tr><td>Dopamine (PIH)</td><td>Inhibits prolactin release.</td></tr><tr><td>ADH (vasopressin)</td><td>Promotes water reabsorption in kidney collecting ducts; released by posterior pituitary.</td></tr><tr><td>Oxytocin</td><td>Supports uterine contraction and milk ejection; released by posterior pituitary.</td></tr></table></article>
        <article class="zh-card"><h3>4. ADH pathway</h3><p>Increased plasma osmolarity is detected by hypothalamic osmoreceptors → ADH synthesis in hypothalamus → transport to posterior pituitary → release into blood → increased water reabsorption by kidney collecting ducts.</p></article>
        <article class="zh-card"><h3>5. Anterior vs posterior pituitary</h3><ul><li><b>Anterior:</b> controlled by hypothalamic releasing/inhibiting hormones via portal blood.</li><li><b>Posterior:</b> neural extension; stores and releases hypothalamic ADH and oxytocin.</li></ul></article>
        <article class="zh-card zh-wide"><h3>🎯 NEET high-yield checkpoints</h3><ul><li>Hypothalamus is a part of the forebrain (diencephalon), not the pituitary gland.</li><li>ADH and oxytocin are synthesised in the hypothalamus, not in the posterior pituitary.</li><li>The posterior pituitary releases these hormones into circulation.</li><li>Hypothalamic releasing/inhibiting hormones regulate the anterior pituitary.</li><li>Hypothalamus is a major centre for homeostasis.</li></ul></article>
      </div>
      <div class="zh-memory">🧠 Memory line: Hypothalamus makes ADH + oxytocin; posterior pituitary stores and releases them. Anterior pituitary is controlled through the portal blood system.</div>
    `;
    const content={
      location:['Position in the brain','The hypothalamus lies below the thalamus and forms the floor and part of the lateral walls of the third ventricle. It is part of the diencephalon.',['Forebrain','Diencephalon','Third ventricle']],
      nuclei:['Neurosecretory nuclei','Important hypothalamic neurosecretory cells occur in the supraoptic and paraventricular nuclei. Their axons project to the posterior pituitary.',['Supraoptic','Paraventricular','Neurosecretory']],
      connection:['Connection with pituitary','The infundibulum connects the hypothalamus with the pituitary. Axons form the hypothalamo-hypophyseal tract to the posterior pituitary.',['Infundibulum','Axons','Posterior pituitary']],
      temperature:['Thermoregulation','Hypothalamic centres integrate temperature information and coordinate heat-loss or heat-conservation responses to help maintain core body temperature.',['Temperature','Homeostasis']],
      hunger:['Hunger and satiety','Hypothalamic networks integrate signals about energy stores and nutrients to influence feeding behaviour and energy balance.',['Feeding','Energy balance']],
      thirst:['Thirst and osmolarity','Osmoreceptors detect changes in blood osmolarity. Increased osmolarity promotes thirst and ADH release, helping conserve body water.',['Osmoreceptors','Thirst','ADH']],
      releasing:['Releasing hormones','Hypothalamic releasing hormones—including TRH, CRH, GnRH and GHRH—stimulate secretion of specific anterior-pituitary hormones.',['TRH','CRH','GnRH','GHRH']],
      inhibiting:['Inhibiting hormones','Somatostatin inhibits growth hormone release, while dopamine (prolactin-inhibiting hormone) suppresses prolactin secretion.',['Somatostatin','Dopamine','Anterior pituitary']],
      posterior:['ADH and oxytocin','Both hormones are synthesised by hypothalamic neurons, transported along axons, and stored and released by the posterior pituitary.',['Synthesis: hypothalamus','Release: posterior pituitary']],
      autonomic:['Autonomic regulation','The hypothalamus coordinates autonomic outputs involved in cardiovascular, digestive and other visceral functions.',['Sympathetic','Parasympathetic','Visceral control']],
      emotion:['Emotion and stress','Through connections with the limbic system and endocrine pathways, the hypothalamus participates in emotional, motivational and stress-related responses.',['Limbic system','Stress response']],
      rhythm:['Biological rhythms','The suprachiasmatic nucleus of the hypothalamus is a key circadian timing centre, coordinating daily rhythms with environmental light information.',['Suprachiasmatic nucleus','Circadian rhythm']]
    };
    sheet.querySelectorAll('.zh-node').forEach(btn=>btn.addEventListener('click',()=>{
      sheet.querySelectorAll('.zh-node').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      const d=content[btn.dataset.k];sheet.querySelector('#zh-title').textContent=d[0];sheet.querySelector('#zh-copy').textContent=d[1];
      sheet.querySelector('#zh-tags').innerHTML=d[2].map(t=>'<span>'+t+'</span>').join('');
    }));
    main.insertBefore(sheet,main.querySelector('.foot')||null);
  }


  function hormoneAction(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      const p=hero.querySelector('p');if(p)p.textContent='Hormones act only on target cells with suitable receptors, triggering membrane signalling or changes in gene expression.';
      const h=hero.querySelector('h1');if(h)h.textContent='Hormone Action';
      const key=hero.querySelector('.hero-key');if(key)key.textContent='Receptors • Signal transduction • Cellular response';
    }
    const sheet=document.createElement('section');
    sheet.id='hormoneActionSheet';sheet.className='card zoo-hormone-action';sheet.dataset.conceptId=route.id;
    sheet.innerHTML=`
      <style>
        .zha{color:#172033!important;font-size:15px!important;line-height:1.65}.zha *{box-sizing:border-box}
        .zha-intro{padding:17px;border:1px solid #c7d2fe;border-radius:17px;background:linear-gradient(135deg,#eef2ff,#ecfeff)}
        .zha-intro h2{margin:4px 0;color:#172554;font-size:23px}.zha-intro p{margin:0;color:#334155}
        .zha-core{max-width:400px;margin:15px auto;padding:15px;text-align:center;color:#fff;background:#312e81;border-radius:16px;border-bottom:5px solid #818cf8}
        .zha-core strong{display:block;font-size:19px}.zha-core small{color:#e0e7ff}
        .zha-branches{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
        .zha-branch{padding:11px;border:1px solid var(--line);border-top:5px solid var(--c);border-radius:14px;background:var(--bg);min-width:0}
        .zha-branch h3{margin:0 0 7px;color:var(--c);font-size:14px}
        .zha-node{display:block;width:100%;margin:6px 0;padding:9px;text-align:left;border:1px solid var(--line);border-radius:10px;background:#fff;color:#172033;font:inherit;font-size:13px;cursor:pointer}
        .zha-node b{display:block;color:var(--c)}.zha-node small{color:#475569}.zha-node[aria-pressed=true]{outline:2px solid var(--c);background:#fff}
        .zha-detail{margin-top:12px;padding:13px;border-radius:13px;border:1px solid #c7d2fe;border-left:6px solid #4f46e5;background:#eef2ff}
        .zha-detail h3{margin:0 0 5px;color:#312e81}.zha-detail p{margin:0;color:#1e293b}
        .zha-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px}
        .zha-card{padding:12px;border:1px solid #dbe3ee;border-radius:13px;background:#fff;min-width:0}
        .zha-card h3{margin:0 0 6px;color:#1e40af;font-size:15px}.zha-card p,.zha-card li{font-size:13px;color:#263445}
        .zha-card ul{margin:5px 0;padding-left:18px}.zha-wide{grid-column:1/-1}
        .zha-table{width:100%;border-collapse:collapse;font-size:13px}.zha-table th,.zha-table td{padding:8px;border:1px solid #dbe3ee;text-align:left;vertical-align:top}.zha-table th{background:#eff6ff;color:#1e40af}
        .zha-flow{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.zha-flow span{padding:5px 8px;border-radius:20px;background:#e0e7ff;color:#312e81;font-size:12px;font-weight:700}
        .zha-memory{margin-top:12px;padding:12px;border-left:5px solid #ea580c;border-radius:11px;background:#fff7ed;color:#7c2d12;font-weight:650}
        @media(max-width:620px){.zha-branches,.zha-grid{grid-template-columns:1fr}.zha-intro h2{font-size:21px}}
      </style>
      <div class="zha zha-intro"><span style="font-size:11px;font-weight:800;letter-spacing:1px;color:#4338ca">ENDOCRINE SYSTEM · NCERT REVISION</span><h2>How do hormones produce a response?</h2><p>Hormones circulate to tissues, but only cells with the appropriate receptors respond. The receptor starts a specific sequence inside the target cell.</p></div>
      <div class="zha zha-core"><strong>HORMONE → RECEPTOR → CELLULAR RESPONSE</strong><small>Specific recognition · Signal transduction · Response</small></div>
      <div class="zha zha-branches">
        <section class="zha-branch" style="--c:#2563eb;--line:#bfdbfe;--bg:#eff6ff"><h3>🔎 1 · RECOGNITION</h3>
          <button class="zha-node" data-k="target" aria-pressed="true"><b>Target cell</b><small>Has a specific receptor</small></button>
          <button class="zha-node" data-k="specificity" aria-pressed="false"><b>Specificity</b><small>Hormone fits its receptor</small></button>
          <button class="zha-node" data-k="affinity" aria-pressed="false"><b>Receptor affinity</b><small>Binding depends on receptor and hormone</small></button>
        </section>
        <section class="zha-branch" style="--c:#059669;--line:#a7f3d0;--bg:#ecfdf5"><h3>🧫 2 · MEMBRANE RECEPTORS</h3>
          <button class="zha-node" data-k="peptide" aria-pressed="false"><b>Peptide / protein hormones</b><small>Usually bind cell-surface receptors</small></button>
          <button class="zha-node" data-k="camp" aria-pressed="false"><b>cAMP pathway</b><small>Second messenger · protein kinase A</small></button>
          <button class="zha-node" data-k="ip3" aria-pressed="false"><b>IP₃–DAG / Ca²⁺</b><small>Intracellular signalling molecules</small></button>
        </section>
        <section class="zha-branch" style="--c:#7c3aed;--line:#ddd6fe;--bg:#f5f3ff"><h3>🧬 3 · INTRACELLULAR RECEPTORS</h3>
          <button class="zha-node" data-k="steroid" aria-pressed="false"><b>Steroid hormones</b><small>Cross membrane · bind cytoplasmic or nuclear receptors</small></button>
          <button class="zha-node" data-k="thyroid" aria-pressed="false"><b>Thyroid hormones</b><small>Act mainly through nuclear receptors</small></button>
          <button class="zha-node" data-k="genes" aria-pressed="false"><b>Gene regulation</b><small>Alter transcription and protein synthesis</small></button>
        </section>
        <section class="zha-branch" style="--c:#c2410c;--line:#fed7aa;--bg:#fff7ed"><h3>📈 4 · RESPONSE & CONTROL</h3>
          <button class="zha-node" data-k="amplify" aria-pressed="false"><b>Signal amplification</b><small>One signal can activate many molecules</small></button>
          <button class="zha-node" data-k="response" aria-pressed="false"><b>Cellular response</b><small>Enzyme activity, transport or gene expression</small></button>
          <button class="zha-node" data-k="feedback" aria-pressed="false"><b>Feedback regulation</b><small>Response helps regulate hormone release</small></button>
        </section>
      </div>
      <section class="zha zha-detail" aria-live="polite"><h3 id="zha-title">Target cell and receptor</h3><p id="zha-copy">A target cell responds because it has a receptor that recognises and binds the hormone. Cells without the matching receptor generally do not show that specific response.</p><div class="zha-flow" id="zha-tags"><span>Specific receptor</span><span>Target tissue</span><span>Selective response</span></div></section>
      <div class="zha zha-grid">
        <article class="zha-card"><h3>1. General sequence</h3><ul><li>Endocrine cell releases a hormone into blood.</li><li>Hormone reaches many tissues, but binds only suitable receptors.</li><li>Receptor activation initiates signal transduction.</li><li>Target cell changes its activity and produces a physiological response.</li></ul></article>
        <article class="zha-card"><h3>2. Two broad mechanisms</h3><ul><li><b>Water-soluble hormones:</b> commonly use cell-surface receptors and intracellular second messengers.</li><li><b>Lipid-soluble hormones:</b> commonly enter cells and bind intracellular receptors to regulate gene expression.</li><li>These are broad patterns; receptor type depends on the hormone.</li></ul></article>
        <article class="zha-card zha-wide"><h3>3. Compare the pathways</h3><table class="zha-table"><tr><th>Feature</th><th>Membrane-receptor pathway</th><th>Intracellular-receptor pathway</th></tr><tr><td>Typical hormones</td><td>Peptide/protein hormones and catecholamines</td><td>Steroid hormones; thyroid hormones act mainly through nuclear receptors</td></tr><tr><td>Receptor location</td><td>Plasma membrane</td><td>Cytoplasm and/or nucleus</td></tr><tr><td>Signal mechanism</td><td>Second messengers and protein-kinase cascades</td><td>Hormone–receptor complex interacts with DNA regulatory regions</td></tr><tr><td>Common outcome</td><td>Changes in enzyme activity, ion channels or transport</td><td>Changes in transcription and protein synthesis</td></tr></table></article>
        <article class="zha-card"><h3>4. cAMP pathway</h3><p>Hormone binds a G-protein-coupled receptor → G protein activates adenylyl cyclase → ATP is converted to cAMP → cAMP activates protein kinase A → target proteins are phosphorylated.</p></article>
        <article class="zha-card"><h3>5. IP₃–DAG pathway</h3><p>Activated receptor can stimulate phospholipase C → PIP₂ is split into IP₃ and DAG. IP₃ promotes Ca²⁺ release from the endoplasmic reticulum; DAG and Ca²⁺ help activate protein kinase C.</p></article>
        <article class="zha-card zha-wide"><h3>🎯 High-yield checkpoints</h3><ul><li>Hormone action depends on the presence of a suitable receptor in the target cell.</li><li>Peptide hormones generally cannot freely cross the lipid bilayer; they signal through membrane receptors.</li><li>cAMP, IP₃, DAG and Ca²⁺ can act as second messengers.</li><li>Steroid hormones commonly bind intracellular receptors and regulate gene expression.</li><li>Thyroid hormones act mainly through nuclear receptors.</li><li>Signal amplification allows a small hormonal signal to produce a substantial cellular response.</li></ul></article>
      </div>
      <div class="zha zha-memory">🧠 Memory line: Peptide hormone → membrane receptor → second messenger; steroid hormone → intracellular receptor → gene regulation. In both cases, receptor binding is the key to target-cell specificity.</div>
    `;
    const details={
      target:['Target cell and receptor','A target cell responds because it has a receptor that recognises and binds the hormone. Cells without the matching receptor generally do not show that specific response.',['Specific receptor','Target tissue','Selective response']],
      specificity:['Specificity of hormone action','Hormone receptors have molecular features that allow recognition of particular hormones. Receptor distribution helps determine which tissues respond.',['Recognition','Receptor distribution']],
      affinity:['Receptor affinity','Affinity describes how strongly a hormone binds its receptor. Binding and response also depend on hormone concentration and the number and state of receptors.',['Binding','Concentration','Receptor number']],
      peptide:['Peptide and protein hormones','Most peptide/protein hormones are water-soluble and bind receptors on the plasma membrane. Receptor activation triggers intracellular signalling rather than direct passage through the lipid bilayer.',['Water-soluble','Surface receptor']],
      camp:['cAMP second messenger','A receptor activates a G protein, which can stimulate adenylyl cyclase. This enzyme converts ATP to cAMP; cAMP activates protein kinase A and downstream phosphorylation.',['Adenylyl cyclase','ATP → cAMP','PKA']],
      ip3:['IP₃–DAG and calcium','Phospholipase C cleaves PIP₂ into IP₃ and DAG. IP₃ promotes Ca²⁺ release from the endoplasmic reticulum; DAG together with Ca²⁺ activates protein kinase C.',['PIP₂','IP₃','DAG','Ca²⁺']],
      steroid:['Steroid hormone action','Steroid hormones are lipid-soluble and can cross the plasma membrane. They bind intracellular receptors; the activated complex can regulate transcription of specific genes.',['Lipid-soluble','Intracellular receptor']],
      thyroid:['Thyroid hormone action','Thyroid hormones enter target cells and act mainly through nuclear thyroid-hormone receptors, changing transcription of responsive genes.',['Nuclear receptor','Transcription']],
      genes:['Gene regulation','Hormone–receptor complexes can bind specific DNA response elements and influence transcription. The resulting changes in mRNA and protein abundance alter cell function.',['DNA response element','mRNA','Protein synthesis']],
      amplify:['Signal amplification','A single activated receptor or signalling protein can activate many downstream molecules. Cascades make a small initiating signal capable of producing a larger response.',['Cascade','Amplification']],
      response:['Cellular response','Responses include altered enzyme activity, membrane transport, secretion, contraction, metabolism or gene expression, depending on the target cell.',['Enzymes','Transport','Gene expression']],
      feedback:['Feedback regulation','Hormone levels and physiological outcomes are commonly regulated by feedback. In negative feedback, the response reduces the stimulus that initiated hormone release.',['Negative feedback','Homeostasis']]
    };
    sheet.querySelectorAll('.zha-node').forEach(btn=>btn.addEventListener('click',()=>{
      sheet.querySelectorAll('.zha-node').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      const d=details[btn.dataset.k];sheet.querySelector('#zha-title').textContent=d[0];sheet.querySelector('#zha-copy').textContent=d[1];
      sheet.querySelector('#zha-tags').innerHTML=d[2].map(t=>'<span>'+t+'</span>').join('');
    }));
    main.insertBefore(sheet,main.querySelector('.foot')||null);
  }


  function hormonalDisorders(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      const p=hero.querySelector('p');if(p)p.textContent='Endocrine disorders arise when hormone secretion or hormone action is too high, too low, or poorly regulated.';
      const h=hero.querySelector('h1');if(h)h.textContent='Hormonal Disorders';
      const key=hero.querySelector('.hero-key');if(key)key.textContent='Hyposecretion • Hypersecretion • Hormone resistance';
    }
    const sheet=document.createElement('section');
    sheet.id='hormonalDisordersSheet';sheet.className='card zoo-hormonal-disorders';sheet.dataset.conceptId=route.id;
    sheet.innerHTML=`
      <style>
        .zhd{color:#172033!important;font-size:15px!important;line-height:1.65}.zhd *{box-sizing:border-box}
        .zhd-intro{padding:17px;border:1px solid #fecaca;border-radius:17px;background:linear-gradient(135deg,#fff1f2,#fff7ed)}
        .zhd-intro h2{margin:4px 0;color:#7f1d1d;font-size:23px}.zhd-intro p{margin:0;color:#334155}
        .zhd-core{max-width:410px;margin:15px auto;padding:15px;text-align:center;color:#fff;background:#7f1d1d;border-radius:16px;border-bottom:5px solid #fb7185}
        .zhd-core strong{display:block;font-size:19px}.zhd-core small{color:#ffe4e6}
        .zhd-branches{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
        .zhd-branch{padding:11px;border:1px solid var(--line);border-top:5px solid var(--c);border-radius:14px;background:var(--bg);min-width:0}
        .zhd-branch h3{margin:0 0 7px;color:var(--c);font-size:14px}
        .zhd-node{display:block;width:100%;margin:6px 0;padding:9px;text-align:left;border:1px solid var(--line);border-radius:10px;background:#fff;color:#172033;font:inherit;font-size:13px;cursor:pointer}
        .zhd-node b{display:block;color:var(--c)}.zhd-node small{color:#475569}.zhd-node[aria-pressed=true]{outline:2px solid var(--c);background:#fff}
        .zhd-detail{margin-top:12px;padding:13px;border-radius:13px;border:1px solid #fecaca;border-left:6px solid #dc2626;background:#fff1f2}
        .zhd-detail h3{margin:0 0 5px;color:#991b1b}.zhd-detail p{margin:0;color:#1e293b}
        .zhd-flow{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.zhd-flow span{padding:5px 8px;border-radius:20px;background:#ffe4e6;color:#9f1239;font-size:12px;font-weight:700}
        .zhd-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px}
        .zhd-card{padding:12px;border:1px solid #dbe3ee;border-radius:13px;background:#fff;min-width:0}
        .zhd-card h3{margin:0 0 6px;color:#1e40af;font-size:15px}.zhd-card p,.zhd-card li{font-size:13px;color:#263445}
        .zhd-card ul{margin:5px 0;padding-left:18px}.zhd-wide{grid-column:1/-1}
        .zhd-table{width:100%;border-collapse:collapse;font-size:13px}.zhd-table th,.zhd-table td{padding:8px;border:1px solid #dbe3ee;text-align:left;vertical-align:top}.zhd-table th{background:#eff6ff;color:#1e40af}
        .zhd-memory{margin-top:12px;padding:12px;border-left:5px solid #ea580c;border-radius:11px;background:#fff7ed;color:#7c2d12;font-weight:650}
        @media(max-width:620px){.zhd-branches,.zhd-grid{grid-template-columns:1fr}.zhd-intro h2{font-size:21px}}
      </style>
      <div class="zhd zhd-intro"><span style="font-size:11px;font-weight:800;letter-spacing:1px;color:#9f1239">ENDOCRINE SYSTEM · NCERT-ALIGNED REVISION</span><h2>Hormonal Disorders — interactive mind map</h2><p>Compare the gland, hormone imbalance and characteristic effects. Select any node to revise the mechanism and key features.</p></div>
      <div class="zhd zhd-core"><strong>HORMONAL DISORDERS</strong><small>Hyposecretion · Hypersecretion · Impaired hormone action</small></div>
      <div class="zhd-branches">
        <section class="zhd-branch" style="--c:#2563eb;--line:#bfdbfe;--bg:#eff6ff"><h3>🧠 PITUITARY</h3>
          <button class="zhd-node" data-k="dwarf" aria-pressed="true"><b>Growth hormone deficiency</b><small>Childhood · pituitary dwarfism</small></button>
          <button class="zhd-node" data-k="gigantism" aria-pressed="false"><b>Growth hormone excess</b><small>Childhood · gigantism</small></button>
          <button class="zhd-node" data-k="acromegaly" aria-pressed="false"><b>Growth hormone excess</b><small>Adult · acromegaly</small></button>
        </section>
        <section class="zhd-branch" style="--c:#059669;--line:#a7f3d0;--bg:#ecfdf5"><h3>🦋 THYROID</h3>
          <button class="zhd-node" data-k="hypothyroid" aria-pressed="false"><b>Hypothyroidism</b><small>Low thyroid hormone</small></button>
          <button class="zhd-node" data-k="hyperthyroid" aria-pressed="false"><b>Hyperthyroidism</b><small>Excess thyroid hormone</small></button>
          <button class="zhd-node" data-k="goitre" aria-pressed="false"><b>Goitre</b><small>Enlarged thyroid · iodine link</small></button>
        </section>
        <section class="zhd-branch" style="--c:#7c3aed;--line:#ddd6fe;--bg:#f5f3ff"><h3>🧂 ADRENAL CORTEX</h3>
          <button class="zhd-node" data-k="addison" aria-pressed="false"><b>Addison's disease</b><small>Adrenocortical hyposecretion</small></button>
          <button class="zhd-node" data-k="cushing" aria-pressed="false"><b>Cushing's syndrome</b><small>Prolonged cortisol excess</small></button>
        </section>
        <section class="zhd-branch" style="--c:#c2410c;--line:#fed7aa;--bg:#fff7ed"><h3>🍬 PANCREAS & ADH</h3>
          <button class="zhd-node" data-k="diabetes" aria-pressed="false"><b>Diabetes mellitus</b><small>Insulin deficiency / resistance</small></button>
          <button class="zhd-node" data-k="di" aria-pressed="false"><b>Diabetes insipidus</b><small>ADH deficiency or renal resistance</small></button>
        </section>
      </div>
      <section class="zhd zhd-detail" aria-live="polite"><h3 id="zhd-title">Pituitary dwarfism</h3><p id="zhd-copy">Insufficient growth hormone during childhood can cause proportionate short stature. Growth hormone replacement may be used when clinically indicated.</p><div class="zhd-flow" id="zhd-tags"><span>GH deficiency</span><span>Childhood</span><span>Short stature</span></div></section>
      <div class="zhd zhd-grid">
        <article class="zhd-card"><h3>1. How disorders arise</h3><ul><li><b>Hyposecretion:</b> too little hormone is produced or released.</li><li><b>Hypersecretion:</b> excessive hormone secretion.</li><li><b>Resistance:</b> target tissues respond inadequately despite hormone being present.</li><li>Abnormal receptor signalling can also impair hormone action.</li></ul></article>
        <article class="zhd-card"><h3>2. Thyroid disorders</h3><ul><li>Hypothyroidism reduces metabolic activity; severe deficiency in early life can impair growth and brain development.</li><li>Adult hypothyroidism may cause myxoedema.</li><li>Hyperthyroidism can cause increased metabolic rate, heat intolerance, palpitations and weight loss.</li><li>Iodine deficiency can cause goitre; not every goitre is due to iodine deficiency.</li></ul></article>
        <article class="zhd-card zhd-wide"><h3>3. Quick comparison</h3><table class="zhd-table"><tr><th>Disorder</th><th>Hormone / gland</th><th>Key feature</th></tr><tr><td>Pituitary dwarfism</td><td>Low GH in childhood</td><td>Proportionate short stature</td></tr><tr><td>Gigantism</td><td>High GH before epiphyseal closure</td><td>Excessive linear growth</td></tr><tr><td>Acromegaly</td><td>High GH in adulthood</td><td>Enlargement of hands, feet and facial bones</td></tr><tr><td>Addison's disease</td><td>Low adrenal cortical hormones</td><td>Weakness, low blood pressure; pigmentation may occur in primary disease</td></tr><tr><td>Cushing's syndrome</td><td>Prolonged cortisol excess</td><td>Central weight gain, muscle weakness and metabolic effects</td></tr><tr><td>Diabetes mellitus</td><td>Insulin deficiency and/or resistance</td><td>Persistent hyperglycaemia</td></tr><tr><td>Diabetes insipidus</td><td>ADH deficiency or renal resistance</td><td>Large volumes of dilute urine and intense thirst</td></tr></table></article>
        <article class="zhd-card"><h3>4. Diabetes mellitus</h3><ul><li>Insufficient insulin secretion and/or reduced response to insulin causes persistent elevation of blood glucose.</li><li>Common features include polyuria, polydipsia and increased hunger.</li><li>Glucose may appear in urine when blood glucose exceeds the renal threshold.</li></ul></article>
        <article class="zhd-card"><h3>5. Diabetes insipidus</h3><ul><li>Results from deficient ADH secretion or reduced kidney response to ADH.</li><li>Kidneys cannot conserve water effectively, producing large volumes of dilute urine.</li><li>It is distinct from diabetes mellitus and is not caused by high blood glucose.</li></ul></article>
        <article class="zhd-card zhd-wide"><h3>🎯 NEET high-yield checkpoints</h3><ul><li>GH deficiency in childhood → pituitary dwarfism; GH excess before epiphyseal closure → gigantism; GH excess in adults → acromegaly.</li><li>Thyroid hormone deficiency lowers basal metabolic activity; excess generally raises it.</li><li>Addison's disease is associated with deficient adrenal cortical hormone production.</li><li>Cushing's syndrome is associated with prolonged glucocorticoid excess.</li><li>Diabetes mellitus involves insulin; diabetes insipidus involves ADH action.</li><li>Goitre means thyroid enlargement; its cause must be identified rather than assumed.</li></ul></article>
      </div>
      <div class="zhd zhd-memory">🧠 Memory line: GH low in child = dwarfism; GH high in child = gigantism; GH high in adult = acromegaly. Insulin = blood glucose; ADH = water balance.</div>
    `;
    const details={
      dwarf:['Pituitary dwarfism','Insufficient growth hormone during childhood can cause proportionate short stature. Other pituitary hormone deficiencies may coexist depending on the underlying cause.',['Low GH','Childhood','Proportionate short stature']],
      gigantism:['Gigantism','Excess growth hormone before epiphyseal plates close causes excessive linear growth and very tall stature.',['High GH','Before epiphyseal closure','Linear growth']],
      acromegaly:['Acromegaly','Excess growth hormone after epiphyseal closure causes enlargement of hands, feet and facial bones, along with soft-tissue and metabolic changes.',['High GH','Adult','Enlarged extremities']],
      hypothyroid:['Hypothyroidism','Low thyroid hormone reduces metabolic activity. In children, severe untreated congenital hypothyroidism can impair physical and neurological development; in adults it may cause myxoedema.',['Low T₃/T₄','Low metabolic rate']],
      hyperthyroid:['Hyperthyroidism','Excess thyroid hormone increases metabolic activity and may cause heat intolerance, sweating, palpitations, tremor and weight loss. Graves disease is a common autoimmune cause.',['High T₃/T₄','High metabolic rate']],
      goitre:['Goitre','Goitre is enlargement of the thyroid gland. Iodine deficiency can reduce thyroid hormone synthesis and stimulate thyroid growth, but goitre has several possible causes.',['Thyroid enlargement','Iodine deficiency is one cause']],
      addison:["Addison's disease",'Primary adrenal insufficiency involves deficient adrenal cortical hormones, especially cortisol and often aldosterone. Features may include fatigue, weight loss, low blood pressure and increased skin pigmentation.',['Adrenal cortex','Low cortisol','Often low aldosterone']],
      cushing:["Cushing's syndrome",'Prolonged exposure to excess glucocorticoids, especially cortisol, produces Cushingoid features such as central weight gain, rounded face, muscle weakness, easy bruising and metabolic disturbances.',['Cortisol excess','Central weight gain']],
      diabetes:['Diabetes mellitus','Insulin secretion is inadequate and/or target tissues are resistant to insulin. Persistent hyperglycaemia may produce polyuria, polydipsia and polyphagia.',['Insulin','Hyperglycaemia','Polyuria']],
      di:['Diabetes insipidus','Deficient ADH production/release (central DI) or reduced renal response to ADH (nephrogenic DI) prevents effective water conservation. It causes polyuria with dilute urine and marked thirst.',['ADH','Water balance','Dilute urine']]
    };
    sheet.querySelectorAll('.zhd-node').forEach(btn=>btn.addEventListener('click',()=>{
      sheet.querySelectorAll('.zhd-node').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      const d=details[btn.dataset.k];sheet.querySelector('#zhd-title').textContent=d[0];sheet.querySelector('#zhd-copy').textContent=d[1];
      sheet.querySelector('#zhd-tags').innerHTML=d[2].map(t=>'<span>'+t+'</span>').join('');
    }));
    main.insertBefore(sheet,main.querySelector('.foot')||null);
  }


  function maleReproductiveSystem(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      const p=hero.querySelector('p');if(p)p.textContent='The male reproductive system produces sperm, secretes male sex hormones and transports semen through a coordinated system of organs and ducts.';
      const h=hero.querySelector('h1');if(h)h.textContent='Human Male Reproductive System';
      const key=hero.querySelector('.hero-key');if(key)key.textContent='Testes • Duct system • Accessory glands • External genitalia';
    }
    const sheet=document.createElement('section');
    sheet.id='maleReproductiveSystemSheet';sheet.className='card zoo-male-repro';sheet.dataset.conceptId=route.id;
    sheet.innerHTML=`
      <style>
        .zmr{color:#172033!important;font-size:15px!important;line-height:1.65}.zmr *{box-sizing:border-box}
        .zmr-intro{padding:17px;border:1px solid #bfdbfe;border-radius:17px;background:linear-gradient(135deg,#eff6ff,#f0fdfa)}
        .zmr-intro h2{margin:4px 0;color:#1e3a8a;font-size:23px}.zmr-intro p{margin:0;color:#334155}
        .zmr-core{max-width:420px;margin:15px auto;padding:15px;text-align:center;color:#fff;background:#1e3a8a;border-radius:16px;border-bottom:5px solid #38bdf8}
        .zmr-core strong{display:block;font-size:19px}.zmr-core small{color:#dbeafe}
        .zmr-branches{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
        .zmr-branch{padding:11px;border:1px solid var(--line);border-top:5px solid var(--c);border-radius:14px;background:var(--bg);min-width:0}
        .zmr-branch h3{margin:0 0 7px;color:var(--c);font-size:14px}
        .zmr-node{display:block;width:100%;margin:6px 0;padding:9px;text-align:left;border:1px solid var(--line);border-radius:10px;background:#fff;color:#172033;font:inherit;font-size:13px;cursor:pointer}
        .zmr-node b{display:block;color:var(--c)}.zmr-node small{color:#475569}.zmr-node[aria-pressed=true]{outline:2px solid var(--c);background:#fff}
        .zmr-detail{margin-top:12px;padding:13px;border-radius:13px;border:1px solid #bfdbfe;border-left:6px solid #2563eb;background:#eff6ff}
        .zmr-detail h3{margin:0 0 5px;color:#1e40af}.zmr-detail p{margin:0;color:#1e293b}
        .zmr-flow{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.zmr-flow span{padding:5px 8px;border-radius:20px;background:#dbeafe;color:#1e40af;font-size:12px;font-weight:700}
        .zmr-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px}
        .zmr-card{padding:12px;border:1px solid #dbe3ee;border-radius:13px;background:#fff;min-width:0}
        .zmr-card h3{margin:0 0 6px;color:#1e40af;font-size:15px}.zmr-card p,.zmr-card li{font-size:13px;color:#263445}
        .zmr-card ul{margin:5px 0;padding-left:18px}.zmr-wide{grid-column:1/-1}
        .zmr-table{width:100%;border-collapse:collapse;font-size:13px}.zmr-table th,.zmr-table td{padding:8px;border:1px solid #dbe3ee;text-align:left;vertical-align:top}.zmr-table th{background:#eff6ff;color:#1e40af}
        .zmr-memory{margin-top:12px;padding:12px;border-left:5px solid #ea580c;border-radius:11px;background:#fff7ed;color:#7c2d12;font-weight:650}
        @media(max-width:620px){.zmr-branches,.zmr-grid{grid-template-columns:1fr}.zmr-intro h2{font-size:21px}}
      </style>
      <div class="zmr zmr-intro"><span style="font-size:11px;font-weight:800;letter-spacing:1px;color:#1d4ed8">HUMAN REPRODUCTION · NCERT REVISION</span><h2>Human Male Reproductive System</h2><p>Explore the organs, sperm pathway, accessory glands and their functions through this interactive concept map.</p></div>
      <div class="zmr zmr-core"><strong>♂ HUMAN MALE REPRODUCTIVE SYSTEM</strong><small>Gamete production · Hormone secretion · Sperm transport</small></div>
      <div class="zmr-branches">
        <section class="zmr-branch" style="--c:#2563eb;--line:#bfdbfe;--bg:#eff6ff"><h3>🧬 1 · TESTES</h3>
          <button class="zmr-node" data-k="location" aria-pressed="true"><b>Scrotum & location</b><small>Outside abdominal cavity · lower temperature</small></button>
          <button class="zmr-node" data-k="seminiferous" aria-pressed="false"><b>Seminiferous tubules</b><small>Site of sperm formation</small></button>
          <button class="zmr-node" data-k="sertoli" aria-pressed="false"><b>Sertoli cells</b><small>Nourish and support developing germ cells</small></button>
          <button class="zmr-node" data-k="leydig" aria-pressed="false"><b>Leydig cells</b><small>Secrete androgens</small></button>
        </section>
        <section class="zmr-branch" style="--c:#059669;--line:#a7f3d0;--bg:#ecfdf5"><h3>➡️ 2 · DUCT SYSTEM</h3>
          <button class="zmr-node" data-k="epididymis" aria-pressed="false"><b>Epididymis</b><small>Sperm maturation and storage</small></button>
          <button class="zmr-node" data-k="vas" aria-pressed="false"><b>Vasa deferentia</b><small>Transport sperm towards ejaculatory ducts</small></button>
          <button class="zmr-node" data-k="ejaculatory" aria-pressed="false"><b>Ejaculatory ducts</b><small>Join duct of seminal vesicle with vas deferens</small></button>
          <button class="zmr-node" data-k="urethra" aria-pressed="false"><b>Urethra</b><small>Common passage for urine and semen at different times</small></button>
        </section>
        <section class="zmr-branch" style="--c:#7c3aed;--line:#ddd6fe;--bg:#f5f3ff"><h3>💧 3 · ACCESSORY GLANDS</h3>
          <button class="zmr-node" data-k="seminal" aria-pressed="false"><b>Seminal vesicles</b><small>Fructose-rich secretion</small></button>
          <button class="zmr-node" data-k="prostate" aria-pressed="false"><b>Prostate gland</b><small>Adds fluid to semen</small></button>
          <button class="zmr-node" data-k="bulbourethral" aria-pressed="false"><b>Bulbourethral glands</b><small>Mucus-like lubricating secretion</small></button>
        </section>
        <section class="zmr-branch" style="--c:#c2410c;--line:#fed7aa;--bg:#fff7ed"><h3>🧍 4 · EXTERNAL ORGANS</h3>
          <button class="zmr-node" data-k="penis" aria-pressed="false"><b>Penis</b><small>Copulatory organ · urethral passage</small></button>
          <button class="zmr-node" data-k="scrotum" aria-pressed="false"><b>Scrotum</b><small>Temperature regulation for testes</small></button>
          <button class="zmr-node" data-k="semen" aria-pressed="false"><b>Semen</b><small>Sperm plus glandular secretions</small></button>
        </section>
      </div>
      <section class="zmr zmr-detail" aria-live="polite"><h3 id="zmr-title">Scrotum and testicular position</h3><p id="zmr-copy">The testes are located outside the abdominal cavity within the scrotum. The scrotum maintains the testes at a temperature about 2–2.5°C below normal internal body temperature, which supports spermatogenesis.</p><div class="zmr-flow" id="zmr-tags"><span>Scrotum</span><span>Lower temperature</span><span>Spermatogenesis</span></div></section>
      <div class="zmr zmr-grid">
        <article class="zmr-card zmr-wide"><h3>1. Sperm transport pathway</h3><p><b>Seminiferous tubules → Rete testis → Vasa efferentia → Epididymis → Vas deferens → Ejaculatory duct → Urethra → External urethral opening</b></p><p>Sperm are produced in seminiferous tubules, mature and are stored in the epididymis, then pass through the duct system during ejaculation.</p></article>
        <article class="zmr-card"><h3>2. Testicular structure</h3><ul><li>Each testis is covered by a dense fibrous covering, the tunica albuginea.</li><li>Internal septa divide it into testicular lobules.</li><li>Each lobule contains one to three highly coiled seminiferous tubules.</li><li>Interstitial spaces contain Leydig cells and blood vessels.</li></ul></article>
        <article class="zmr-card"><h3>3. Sertoli vs Leydig cells</h3><table class="zmr-table"><tr><th>Cell</th><th>Main role</th></tr><tr><td>Sertoli cells</td><td>Nourish and support developing sperm cells; respond to FSH.</td></tr><tr><td>Leydig cells</td><td>Secrete androgens, mainly testosterone; respond to LH/ICSH.</td></tr></table></article>
        <article class="zmr-card"><h3>4. Accessory glands</h3><ul><li>Paired seminal vesicles.</li><li>A prostate gland.</li><li>Paired bulbourethral glands.</li><li>Their secretions contribute to seminal plasma, which nourishes, protects and helps transport sperm.</li></ul></article>
        <article class="zmr-card"><h3>5. Seminal plasma</h3><ul><li>Rich in fructose, calcium and certain enzymes.</li><li>Fructose provides an energy source for sperm.</li><li>Seminal plasma combines with sperm to form semen.</li></ul></article>
        <article class="zmr-card zmr-wide"><h3>6. Hormonal regulation</h3><p>Hypothalamic GnRH stimulates anterior pituitary release of LH and FSH. LH (ICSH in males) acts on Leydig cells to promote androgen secretion. FSH acts on Sertoli cells and supports spermatogenesis. Testosterone and inhibin participate in feedback regulation.</p><div class="zmr-flow"><span>GnRH</span><span>LH → Leydig → Testosterone</span><span>FSH → Sertoli</span><span>Spermatogenesis</span></div></article>
        <article class="zmr-card zmr-wide"><h3>🎯 NEET high-yield checkpoints</h3><ul><li>Testes are present in the scrotum, outside the abdominal cavity.</li><li>Seminiferous tubules are the site of sperm formation.</li><li>Sertoli cells nourish developing germ cells; Leydig cells secrete androgens.</li><li>Sperm mature and are stored in the epididymis.</li><li>Seminal vesicles, prostate and bulbourethral glands are the male accessory glands.</li><li>Urethra carries urine or semen at different times, not simultaneously.</li></ul></article>
      </div>
      <div class="zmr zmr-memory">🧠 Memory line: Sertoli = support; Leydig = testosterone. Sperm route: tubules → rete testis → efferent ductules → epididymis → vas deferens → ejaculatory duct → urethra.</div>
    `;
    const details={
      location:['Scrotum and testicular position','The testes lie outside the abdominal cavity in the scrotum. The scrotum maintains a temperature about 2–2.5°C below internal body temperature, supporting sperm formation.',['Scrotum','Lower temperature','Spermatogenesis']],
      seminiferous:['Seminiferous tubules','Highly coiled tubules inside testicular lobules. Their germinal epithelium contains spermatogenic cells and Sertoli cells; spermatogenesis occurs here.',['Testicular lobules','Germinal epithelium','Sperm formation']],
      sertoli:['Sertoli cells','Sertoli cells support and nourish developing germ cells, help form the blood–testis barrier and secrete inhibin. FSH acts on Sertoli cells.',['Support','FSH-responsive','Inhibin']],
      leydig:['Leydig cells','Interstitial cells located in spaces between seminiferous tubules. They secrete androgens, mainly testosterone, in response to LH (ICSH).',['Interstitial cells','LH / ICSH','Testosterone']],
      epididymis:['Epididymis','A long, highly coiled duct on the posterior surface of each testis. Sperm mature here and are stored before transport through the vas deferens.',['Maturation','Storage']],
      vas:['Vas deferens','The duct continues from the epididymis, ascends into the abdomen through the inguinal canal and joins the duct of the seminal vesicle to form an ejaculatory duct.',['From epididymis','Ejaculatory duct']],
      ejaculatory:['Ejaculatory ducts','Each ejaculatory duct is formed by the union of the vas deferens with the duct of a seminal vesicle. It opens into the urethra.',['Vas deferens','Seminal vesicle duct','Urethra']],
      urethra:['Urethra','The urethra passes through the penis and serves as a common passage for urine and semen, which are discharged at different times.',['Urine','Semen','Different times']],
      seminal:['Seminal vesicles','Paired glands whose secretions contribute a fructose-rich component to seminal plasma. Fructose supplies energy for sperm.',['Paired glands','Fructose','Seminal plasma']],
      prostate:['Prostate gland','A single gland surrounding the proximal urethra below the urinary bladder. Its secretion contributes to seminal plasma.',['Single gland','Below bladder','Seminal plasma']],
      bulbourethral:['Bulbourethral glands','Paired glands that release a mucus-like secretion which lubricates the urethra.',['Paired glands','Mucus-like secretion','Lubrication']],
      penis:['Penis','The external male genital organ contains erectile tissue and encloses the urethra. It transfers semen into the female reproductive tract during copulation.',['Erectile tissue','Urethra','Copulatory organ']],
      scrotum:['Scrotum','A pouch of skin that houses the testes and helps maintain a temperature lower than core body temperature, which is important for spermatogenesis.',['Testes','Temperature control']],
      semen:['Semen','Semen consists of sperm suspended in seminal plasma. Secretions from accessory glands provide nutrients and a suitable medium for sperm transport.',['Sperm','Seminal plasma','Fructose']]
    };
    sheet.querySelectorAll('.zmr-node').forEach(btn=>btn.addEventListener('click',()=>{
      sheet.querySelectorAll('.zmr-node').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      const d=details[btn.dataset.k];sheet.querySelector('#zmr-title').textContent=d[0];sheet.querySelector('#zmr-copy').textContent=d[1];
      sheet.querySelector('#zmr-tags').innerHTML=d[2].map(t=>'<span>'+t+'</span>').join('');
    }));
    main.insertBefore(sheet,main.querySelector('.foot')||null);
  }


  function femaleReproductiveSystem(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      const p=hero.querySelector('p');if(p)p.textContent='The female reproductive system produces ova, secretes female sex hormones, supports fertilisation and provides the environment for development of the embryo and foetus.';
      const h=hero.querySelector('h1');if(h)h.textContent='Human Female Reproductive System';
      const key=hero.querySelector('.hero-key');if(key)key.textContent='Ovaries • Oviducts • Uterus • Vagina • External genitalia';
    }
    const sheet=document.createElement('section');
    sheet.id='femaleReproductiveSystemSheet';sheet.className='card zoo-female-repro';sheet.dataset.conceptId=route.id;
    sheet.innerHTML=`
      <style>
        .zfr{color:#172033!important;font-size:15px!important;line-height:1.65}.zfr *{box-sizing:border-box}
        .zfr-intro{padding:17px;border:1px solid #fbcfe8;border-radius:17px;background:linear-gradient(135deg,#fdf2f8,#f5f3ff)}
        .zfr-intro h2{margin:4px 0;color:#831843;font-size:23px}.zfr-intro p{margin:0;color:#334155}
        .zfr-core{max-width:430px;margin:15px auto;padding:15px;text-align:center;color:#fff;background:#831843;border-radius:16px;border-bottom:5px solid #f9a8d4}
        .zfr-core strong{display:block;font-size:19px}.zfr-core small{color:#fce7f3}
        .zfr-branches{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
        .zfr-branch{padding:11px;border:1px solid var(--line);border-top:5px solid var(--c);border-radius:14px;background:var(--bg);min-width:0}
        .zfr-branch h3{margin:0 0 7px;color:var(--c);font-size:14px}
        .zfr-node{display:block;width:100%;margin:6px 0;padding:9px;text-align:left;border:1px solid var(--line);border-radius:10px;background:#fff;color:#172033;font:inherit;font-size:13px;cursor:pointer}
        .zfr-node b{display:block;color:var(--c)}.zfr-node small{color:#475569}.zfr-node[aria-pressed=true]{outline:2px solid var(--c);background:#fff}
        .zfr-detail{margin-top:12px;padding:13px;border-radius:13px;border:1px solid #fbcfe8;border-left:6px solid #db2777;background:#fdf2f8}
        .zfr-detail h3{margin:0 0 5px;color:#9d174d}.zfr-detail p{margin:0;color:#1e293b}
        .zfr-flow{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.zfr-flow span{padding:5px 8px;border-radius:20px;background:#fce7f3;color:#9d174d;font-size:12px;font-weight:700}
        .zfr-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px}
        .zfr-card{padding:12px;border:1px solid #dbe3ee;border-radius:13px;background:#fff;min-width:0}
        .zfr-card h3{margin:0 0 6px;color:#9d174d;font-size:15px}.zfr-card p,.zfr-card li{font-size:13px;color:#263445}
        .zfr-card ul{margin:5px 0;padding-left:18px}.zfr-wide{grid-column:1/-1}
        .zfr-table{width:100%;border-collapse:collapse;font-size:13px}.zfr-table th,.zfr-table td{padding:8px;border:1px solid #dbe3ee;text-align:left;vertical-align:top}.zfr-table th{background:#fdf2f8;color:#9d174d}
        .zfr-memory{margin-top:12px;padding:12px;border-left:5px solid #ea580c;border-radius:11px;background:#fff7ed;color:#7c2d12;font-weight:650}
        @media(max-width:620px){.zfr-branches,.zfr-grid{grid-template-columns:1fr}.zfr-intro h2{font-size:21px}}
      </style>
      <div class="zfr zfr-intro"><span style="font-size:11px;font-weight:800;letter-spacing:1px;color:#be185d">HUMAN REPRODUCTION · NCERT REVISION</span><h2>Human Female Reproductive System</h2><p>Explore the reproductive organs, ovum pathway, accessory structures and hormonal coordination through this interactive mind map.</p></div>
      <div class="zfr zfr-core"><strong>♀ HUMAN FEMALE REPRODUCTIVE SYSTEM</strong><small>Oogenesis · Fertilisation · Pregnancy support</small></div>
      <div class="zfr-branches">
        <section class="zfr-branch" style="--c:#2563eb;--line:#bfdbfe;--bg:#eff6ff"><h3>🥚 1 · OVARIES</h3>
          <button class="zfr-node" data-k="ovary" aria-pressed="true"><b>Ovaries</b><small>Pair of primary female sex organs</small></button>
          <button class="zfr-node" data-k="follicle" aria-pressed="false"><b>Ovarian follicles</b><small>Oocyte development and follicular cells</small></button>
          <button class="zfr-node" data-k="hormones" aria-pressed="false"><b>Ovarian hormones</b><small>Oestrogens, progesterone, inhibin</small></button>
          <button class="zfr-node" data-k="corpus" aria-pressed="false"><b>Corpus luteum</b><small>Progesterone secretion after ovulation</small></button>
        </section>
        <section class="zfr-branch" style="--c:#059669;--line:#a7f3d0;--bg:#ecfdf5"><h3>➡️ 2 · OVIDUCTS</h3>
          <button class="zfr-node" data-k="infundibulum" aria-pressed="false"><b>Infundibulum</b><small>Funnel-shaped, fimbriae at its margin</small></button>
          <button class="zfr-node" data-k="ampulla" aria-pressed="false"><b>Ampulla</b><small>Widest part of oviduct</small></button>
          <button class="zfr-node" data-k="isthmus" aria-pressed="false"><b>Isthmus</b><small>Narrow part joining uterus</small></button>
          <button class="zfr-node" data-k="fertilisation" aria-pressed="false"><b>Fertilisation site</b><small>Ampullary–isthmic junction</small></button>
        </section>
        <section class="zfr-branch" style="--c:#7c3aed;--line:#ddd6fe;--bg:#f5f3ff"><h3>🌸 3 · UTERUS & CERVIX</h3>
          <button class="zfr-node" data-k="uterus" aria-pressed="false"><b>Uterus</b><small>Implantation and foetal development</small></button>
          <button class="zfr-node" data-k="endometrium" aria-pressed="false"><b>Endometrium</b><small>Inner lining; cyclic changes</small></button>
          <button class="zfr-node" data-k="myometrium" aria-pressed="false"><b>Myometrium</b><small>Smooth muscle layer</small></button>
          <button class="zfr-node" data-k="cervix" aria-pressed="false"><b>Cervix</b><small>Lower narrow part; cervical canal</small></button>
        </section>
        <section class="zfr-branch" style="--c:#c2410c;--line:#fed7aa;--bg:#fff7ed"><h3>🧍 4 · VAGINA & EXTERNAL GENITALIA</h3>
          <button class="zfr-node" data-k="vagina" aria-pressed="false"><b>Vagina</b><small>Copulatory canal and birth canal</small></button>
          <button class="zfr-node" data-k="vulva" aria-pressed="false"><b>Vulva</b><small>External genital structures</small></button>
          <button class="zfr-node" data-k="mammary" aria-pressed="false"><b>Mammary glands</b><small>Lactation after childbirth</small></button>
        </section>
      </div>
      <section class="zfr zfr-detail" aria-live="polite"><h3 id="zfr-title">Ovaries</h3><p id="zfr-copy">A pair of female primary sex organs located in the pelvic cavity. They produce ova and secrete steroid hormones, mainly oestrogens and progesterone.</p><div class="zfr-flow" id="zfr-tags"><span>Oogenesis</span><span>Ova</span><span>Ovarian hormones</span></div></section>
      <div class="zfr zfr-grid">
        <article class="zfr-card zfr-wide"><h3>1. Ovum pathway and fertilisation</h3><p><b>Ovary → Ovulation → Fimbriae / infundibulum → Ampulla → Ampullary–isthmic junction → Uterus</b></p><p>Fertilisation normally occurs at the ampullary–isthmic junction of the oviduct. The early embryo travels towards the uterus for implantation.</p></article>
        <article class="zfr-card"><h3>2. Ovarian structure</h3><ul><li>Each ovary is covered by a thin epithelium and has an outer cortex and inner medulla.</li><li>The cortex contains ovarian follicles at different stages of development.</li><li>Follicles contain developing oocytes surrounded by follicular cells.</li></ul></article>
        <article class="zfr-card"><h3>3. Layers of uterus</h3><table class="zfr-table"><tr><th>Layer</th><th>Feature / role</th></tr><tr><td>Perimetrium</td><td>Outer thin membranous covering.</td></tr><tr><td>Myometrium</td><td>Thick smooth muscle layer; strong contractions during childbirth.</td></tr><tr><td>Endometrium</td><td>Inner glandular lining; undergoes cyclic changes and supports implantation.</td></tr></table></article>
        <article class="zfr-card"><h3>4. External genitalia</h3><ul><li>Mons pubis, labia majora and labia minora.</li><li>Hymen and clitoris are additional structures described in NCERT.</li><li>The vestibule contains openings of the urethra and vagina.</li></ul></article>
        <article class="zfr-card"><h3>5. Mammary glands</h3><ul><li>Each breast contains glandular tissue and a variable amount of fat.</li><li>Glandular tissue is organised into lobes containing alveoli.</li><li>Alveolar cells secrete milk; it is carried through mammary ducts and lactiferous ducts.</li></ul></article>
        <article class="zfr-card zfr-wide"><h3>6. Hormonal coordination</h3><p>Hypothalamic GnRH stimulates pituitary FSH and LH secretion. FSH supports follicular growth; LH surge triggers ovulation and formation of the corpus luteum. Oestrogens and progesterone regulate reproductive-tract changes and participate in feedback.</p><div class="zfr-flow"><span>GnRH</span><span>FSH → Follicular growth</span><span>LH surge → Ovulation</span><span>Corpus luteum → Progesterone</span></div></article>
        <article class="zfr-card zfr-wide"><h3>🎯 NEET high-yield checkpoints</h3><ul><li>Ovaries are the primary female sex organs and produce ova and ovarian hormones.</li><li>Oviduct parts, from ovarian end towards uterus: infundibulum, ampulla and isthmus.</li><li>Fertilisation normally occurs at the ampullary–isthmic junction.</li><li>Endometrium is the inner uterine lining; myometrium is the muscular layer.</li><li>LH surge induces ovulation; corpus luteum secretes progesterone.</li><li>Mammary alveoli secrete milk, which passes through ducts towards the nipple.</li></ul></article>
      </div>
      <div class="zfr zfr-memory">🧠 Memory line: Infundibulum → Ampulla → Isthmus. Fertilisation = ampullary–isthmic junction. Endometrium = implantation; myometrium = contraction.</div>
    `;
    const details={
      ovary:['Ovaries','A pair of female primary sex organs in the pelvic cavity. They produce female gametes and secrete oestrogens and progesterone. Each ovary has an outer cortex and inner medulla.',['Primary sex organs','Ova','Oestrogen','Progesterone']],
      follicle:['Ovarian follicles','Ovarian follicles contain a developing oocyte surrounded by follicular cells. Follicles develop through stages; the mature Graafian follicle releases the secondary oocyte at ovulation.',['Oocyte','Follicular cells','Graafian follicle']],
      hormones:['Ovarian hormones','Ovaries secrete oestrogens and progesterone. Inhibin from granulosa/luteal cells helps regulate FSH secretion. These hormones coordinate reproductive-tract changes and feedback.',['Oestrogens','Progesterone','Inhibin']],
      corpus:['Corpus luteum','After ovulation, the ruptured follicle transforms into the corpus luteum, which secretes progesterone and supports the endometrium during the luteal phase. If pregnancy does not occur, it regresses.',['After ovulation','Progesterone','Luteal phase']],
      infundibulum:['Infundibulum','The funnel-shaped ovarian end of the oviduct bears fimbriae, which help collect the ovulated secondary oocyte.',['Funnel-shaped','Fimbriae','Oocyte collection']],
      ampulla:['Ampulla','The ampulla is the wider region of the oviduct. It joins the isthmus; the ampullary–isthmic junction is the usual site of fertilisation.',['Widest region','Fertilisation nearby']],
      isthmus:['Isthmus','The narrow, lower part of the oviduct that connects the ampulla with the uterus.',['Narrow part','Connects to uterus']],
      fertilisation:['Site of fertilisation','In humans, fertilisation normally occurs at the ampullary–isthmic junction of the oviduct. The resulting zygote undergoes cleavage as it moves towards the uterus.',['Ampullary–isthmic junction','Zygote','Cleavage']],
      uterus:['Uterus','A hollow, muscular organ in which implantation occurs and the embryo and foetus develop. Its wall has perimetrium, myometrium and endometrium.',['Implantation','Pregnancy','Three layers']],
      endometrium:['Endometrium','The inner glandular lining of the uterus. It undergoes cyclic changes under ovarian hormone influence and is the site of implantation. Its functional layer is shed during menstruation when pregnancy does not occur.',['Inner lining','Cyclic changes','Implantation']],
      myometrium:['Myometrium','The thick smooth-muscle layer of the uterus. It produces powerful contractions during childbirth.',['Smooth muscle','Uterine contractions']],
      cervix:['Cervix','The narrow lower part of the uterus. The cervical canal along with the vagina forms the birth canal.',['Lower uterus','Cervical canal','Birth canal']],
      vagina:['Vagina','A muscular tube that receives the penis during copulation, provides a passage for menstrual flow and forms the birth canal with the cervical canal.',['Copulatory canal','Menstrual flow','Birth canal']],
      vulva:['External genitalia (vulva)','The external female genital structures include mons pubis, labia majora, labia minora, hymen and clitoris. The vestibule contains the urethral and vaginal openings.',['Mons pubis','Labia','Clitoris']],
      mammary:['Mammary glands','Paired mammary glands contain glandular tissue arranged into lobes. Alveoli secrete milk, which passes through mammary tubules, ducts and lactiferous ducts.',['Alveoli','Milk secretion','Lactiferous ducts']]
    };
    sheet.querySelectorAll('.zfr-node').forEach(btn=>btn.addEventListener('click',()=>{
      sheet.querySelectorAll('.zfr-node').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      const d=details[btn.dataset.k];sheet.querySelector('#zfr-title').textContent=d[0];sheet.querySelector('#zfr-copy').textContent=d[1];
      sheet.querySelector('#zfr-tags').innerHTML=d[2].map(t=>'<span>'+t+'</span>').join('');
    }));
    main.insertBefore(sheet,main.querySelector('.foot')||null);
  }


  function gametogenesis(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      const p=hero.querySelector('p');if(p)p.textContent='Gametogenesis is the process by which diploid germ cells form haploid gametes through meiosis and cellular differentiation.';
      const h=hero.querySelector('h1');if(h)h.textContent='Gametogenesis';
      const key=hero.querySelector('.hero-key');if(key)key.textContent='Spermatogenesis • Oogenesis • Meiosis • Gamete formation';
    }
    const sheet=document.createElement('section');
    sheet.id='gametogenesisSheet';sheet.className='card zoo-gametogenesis';sheet.dataset.conceptId=route.id;
    sheet.innerHTML=`
      <style>
        .zga{color:#172033!important;font-size:15px!important;line-height:1.65}.zga *{box-sizing:border-box}
        .zga-intro{padding:17px;border:1px solid #c7d2fe;border-radius:17px;background:linear-gradient(135deg,#eef2ff,#fdf2f8)}
        .zga-intro h2{margin:4px 0;color:#312e81;font-size:23px}.zga-intro p{margin:0;color:#334155}
        .zga-core{max-width:420px;margin:15px auto;padding:15px;text-align:center;color:#fff;background:#312e81;border-radius:16px;border-bottom:5px solid #a5b4fc}
        .zga-core strong{display:block;font-size:19px}.zga-core small{color:#e0e7ff}
        .zga-branches{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
        .zga-branch{padding:11px;border:1px solid var(--line);border-top:5px solid var(--c);border-radius:14px;background:var(--bg);min-width:0}
        .zga-branch h3{margin:0 0 7px;color:var(--c);font-size:14px}
        .zga-node{display:block;width:100%;margin:6px 0;padding:9px;text-align:left;border:1px solid var(--line);border-radius:10px;background:#fff;color:#172033;font:inherit;font-size:13px;cursor:pointer}
        .zga-node b{display:block;color:var(--c)}.zga-node small{color:#475569}.zga-node[aria-pressed=true]{outline:2px solid var(--c);background:#fff}
        .zga-detail{margin-top:12px;padding:13px;border-radius:13px;border:1px solid #c7d2fe;border-left:6px solid #6366f1;background:#eef2ff}
        .zga-detail h3{margin:0 0 5px;color:#3730a3}.zga-detail p{margin:0;color:#1e293b}
        .zga-flow{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.zga-flow span{padding:5px 8px;border-radius:20px;background:#e0e7ff;color:#3730a3;font-size:12px;font-weight:700}
        .zga-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px}
        .zga-card{padding:12px;border:1px solid #dbe3ee;border-radius:13px;background:#fff;min-width:0}
        .zga-card h3{margin:0 0 6px;color:#3730a3;font-size:15px}.zga-card p,.zga-card li{font-size:13px;color:#263445}
        .zga-card ul{margin:5px 0;padding-left:18px}.zga-wide{grid-column:1/-1}
        .zga-table{width:100%;border-collapse:collapse;font-size:13px}.zga-table th,.zga-table td{padding:8px;border:1px solid #dbe3ee;text-align:left;vertical-align:top}.zga-table th{background:#eef2ff;color:#3730a3}
        .zga-memory{margin-top:12px;padding:12px;border-left:5px solid #ea580c;border-radius:11px;background:#fff7ed;color:#7c2d12;font-weight:650}
        @media(max-width:620px){.zga-branches,.zga-grid{grid-template-columns:1fr}.zga-intro h2{font-size:21px}}
      </style>
      <div class="zga zga-intro"><span style="font-size:11px;font-weight:800;letter-spacing:1px;color:#4338ca">HUMAN REPRODUCTION · NCERT REVISION</span><h2>Gametogenesis — interactive mind map</h2><p>Compare male and female gamete formation, their meiotic stages, supporting cells and hormonal regulation.</p></div>
      <div class="zga zga-core"><strong>GAMETOGENESIS</strong><small>Diploid germ cell → Meiosis → Haploid gamete</small></div>
      <div class="zga-branches">
        <section class="zga-branch" style="--c:#2563eb;--line:#bfdbfe;--bg:#eff6ff"><h3>♂ 1 · SPERMATOGENESIS</h3>
          <button class="zga-node" data-k="spermatogonia" aria-pressed="true"><b>Spermatogonia</b><small>Diploid germ cells · mitosis</small></button>
          <button class="zga-node" data-k="primarySperm" aria-pressed="false"><b>Primary spermatocyte</b><small>Enters meiosis I</small></button>
          <button class="zga-node" data-k="secondarySperm" aria-pressed="false"><b>Secondary spermatocyte</b><small>Haploid · meiosis II</small></button>
          <button class="zga-node" data-k="spermatid" aria-pressed="false"><b>Spermatid → spermatozoa</b><small>Spermiogenesis</small></button>
        </section>
        <section class="zga-branch" style="--c:#db2777;--line:#fbcfe8;--bg:#fdf2f8"><h3>♀ 2 · OOGENESIS</h3>
          <button class="zga-node" data-k="oogonia" aria-pressed="false"><b>Oogonia</b><small>Diploid · multiply in foetal life</small></button>
          <button class="zga-node" data-k="primaryOocyte" aria-pressed="false"><b>Primary oocyte</b><small>Arrested in prophase I</small></button>
          <button class="zga-node" data-k="secondaryOocyte" aria-pressed="false"><b>Secondary oocyte</b><small>Formed after meiosis I</small></button>
          <button class="zga-node" data-k="ovum" aria-pressed="false"><b>Ovum</b><small>Meiosis II completes after sperm entry</small></button>
        </section>
        <section class="zga-branch" style="--c:#059669;--line:#a7f3d0;--bg:#ecfdf5"><h3>🧪 3 · MEIOSIS & DIFFERENTIATION</h3>
          <button class="zga-node" data-k="meiosis" aria-pressed="false"><b>Meiosis I</b><small>Reduction division · 2n to n</small></button>
          <button class="zga-node" data-k="meiosis2" aria-pressed="false"><b>Meiosis II</b><small>Separates sister chromatids</small></button>
          <button class="zga-node" data-k="spermiogenesis" aria-pressed="false"><b>Spermiogenesis</b><small>Spermatid becomes sperm</small></button>
          <button class="zga-node" data-k="spermiation" aria-pressed="false"><b>Spermiation</b><small>Release into tubule lumen</small></button>
        </section>
        <section class="zga-branch" style="--c:#c2410c;--line:#fed7aa;--bg:#fff7ed"><h3>⚖️ 4 · HORMONAL CONTROL</h3>
          <button class="zga-node" data-k="gnrh" aria-pressed="false"><b>GnRH</b><small>Hypothalamus → pituitary</small></button>
          <button class="zga-node" data-k="fsh" aria-pressed="false"><b>FSH</b><small>Sertoli / follicular cell support</small></button>
          <button class="zga-node" data-k="lh" aria-pressed="false"><b>LH</b><small>Leydig cells / ovulation</small></button>
          <button class="zga-node" data-k="inhibin" aria-pressed="false"><b>Testosterone & inhibin</b><small>Support and feedback regulation</small></button>
        </section>
      </div>
      <section class="zga zga-detail" aria-live="polite"><h3 id="zga-title">Spermatogonia</h3><p id="zga-copy">Spermatogonia are diploid germ cells located near the basement membrane of seminiferous tubules. They divide by mitosis; some remain as stem cells while others differentiate into primary spermatocytes.</p><div class="zga-flow" id="zga-tags"><span>2n</span><span>Mitosis</span><span>Seminiferous tubule</span></div></section>
      <div class="zga zga-grid">
        <article class="zga-card zga-wide"><h3>1. Spermatogenesis sequence</h3><p><b>Spermatogonium (2n) → Primary spermatocyte (2n) → Meiosis I → Two secondary spermatocytes (n) → Meiosis II → Four spermatids (n) → Spermiogenesis → Four spermatozoa (n)</b></p><p>Spermatogenesis occurs in seminiferous tubules of testes and begins at puberty.</p></article>
        <article class="zga-card zga-wide"><h3>2. Oogenesis sequence</h3><p><b>Oogonium (2n) → Primary oocyte (2n; prophase I arrest) → Secondary oocyte (n) + first polar body → Meiosis II (metaphase II arrest) → Ovum (n) + second polar body after sperm entry</b></p><p>Oogenesis begins during foetal development. Usually one functional ovum is produced from each primary oocyte; polar bodies receive little cytoplasm.</p></article>
        <article class="zga-card"><h3>3. Spermatogenesis vs oogenesis</h3><table class="zga-table"><tr><th>Feature</th><th>Spermatogenesis</th><th>Oogenesis</th></tr><tr><td>Begins</td><td>At puberty</td><td>During foetal life</td></tr><tr><td>Pattern</td><td>Continuous after onset</td><td>Discontinuous, with meiotic arrests</td></tr><tr><td>Products per primary cell</td><td>Four functional sperm</td><td>One large ovum + polar bodies</td></tr><tr><td>Cytokinesis</td><td>Approximately equal</td><td>Unequal</td></tr><tr><td>Meiosis II</td><td>Completed during sperm formation</td><td>Completed after sperm entry</td></tr></table></article>
        <article class="zga-card"><h3>4. Supporting cells</h3><ul><li><b>Sertoli cells:</b> nourish and support developing male germ cells; FSH acts on them.</li><li><b>Leydig cells:</b> interstitial cells that secrete androgens in response to LH/ICSH.</li><li><b>Follicular cells:</b> surround and support the developing oocyte; granulosa cells respond to FSH.</li></ul></article>
        <article class="zga-card"><h3>5. Hormonal regulation</h3><ul><li>GnRH stimulates pituitary FSH and LH release.</li><li>In males, LH stimulates Leydig cells; FSH acts on Sertoli cells.</li><li>In females, FSH promotes follicular growth; LH surge triggers ovulation.</li><li>Testosterone, inhibin, oestrogen and progesterone participate in feedback.</li></ul></article>
        <article class="zga-card zga-wide"><h3>🎯 NEET high-yield checkpoints</h3><ul><li>Primary spermatocyte is diploid; secondary spermatocytes and spermatids are haploid.</li><li>One primary spermatocyte produces four haploid spermatids.</li><li>Spermiogenesis = transformation of spermatids into spermatozoa.</li><li>Spermiation = release of spermatozoa from Sertoli cells into the lumen of seminiferous tubules.</li><li>Primary oocytes remain arrested in prophase I; secondary oocytes are arrested in metaphase II until fertilisation.</li><li>Oogenesis involves unequal cytokinesis and polar-body formation.</li></ul></article>
      </div>
      <div class="zga zga-memory">🧠 Memory line: Spermatogenesis → 1 primary spermatocyte gives 4 sperm. Oogenesis → 1 primary oocyte gives 1 functional ovum plus polar bodies. Spermiogenesis = shaping; spermiation = release.</div>
    `;
    const details={
      spermatogonia:['Spermatogonia','Diploid germ cells located near the basement membrane of seminiferous tubules. They divide by mitosis; some remain as stem cells while others differentiate into primary spermatocytes.',['2n','Mitosis','Seminiferous tubule']],
      primarySperm:['Primary spermatocyte','A diploid cell formed from a differentiating spermatogonium. It undergoes meiosis I to form two haploid secondary spermatocytes.',['2n','Meiosis I']],
      secondarySperm:['Secondary spermatocyte','Haploid cells formed after meiosis I. Each undergoes meiosis II to produce two haploid spermatids.',['n','Meiosis II']],
      spermatid:['Spermatid and spermatozoon','Spermatids are haploid, non-motile cells. They transform into spermatozoa through spermiogenesis, involving formation of the acrosome, condensation of the nucleus and development of the tail.',['n','Spermiogenesis','Spermatozoon']],
      oogonia:['Oogonia','Diploid female germ cells multiply by mitosis during foetal development. They grow and enter meiosis to become primary oocytes.',['2n','Foetal life','Mitosis']],
      primaryOocyte:['Primary oocyte','Primary oocytes begin meiosis I during foetal life and remain arrested in prophase I. From puberty, selected oocytes resume development during ovarian cycles.',['2n','Prophase I arrest']],
      secondaryOocyte:['Secondary oocyte','Completion of meiosis I produces a large haploid secondary oocyte and a small first polar body. The secondary oocyte begins meiosis II and arrests at metaphase II.',['n','First polar body','Metaphase II arrest']],
      ovum:['Ovum formation','Meiosis II is completed after sperm entry, producing the ovum and a second polar body. This ensures the ovum retains most of the cytoplasm.',['Sperm entry','Meiosis II completion','Second polar body']],
      meiosis:['Meiosis I','The reduction division separates homologous chromosomes. A diploid primary spermatocyte forms two haploid secondary spermatocytes; a primary oocyte forms a secondary oocyte and first polar body.',['2n → n','Homologous chromosomes']],
      meiosis2:['Meiosis II','The equational division separates sister chromatids. In spermatogenesis, each secondary spermatocyte forms two spermatids. In oogenesis, completion occurs after sperm entry.',['Sister chromatids','Haploid products']],
      spermiogenesis:['Spermiogenesis','The transformation of spermatids into spermatozoa. The nucleus condenses, acrosome and tail form, and excess cytoplasm is removed.',['Spermatid → sperm','Differentiation']],
      spermiation:['Spermiation','The release of spermatozoa from Sertoli cells into the lumen of seminiferous tubules. It is distinct from spermiogenesis.',['Release','Tubule lumen']],
      gnrh:['GnRH','Gonadotropin-releasing hormone from the hypothalamus stimulates the anterior pituitary to secrete FSH and LH.',['Hypothalamus','FSH','LH']],
      fsh:['FSH','In males, FSH acts on Sertoli cells and supports spermatogenesis. In females, it promotes growth and development of ovarian follicles.',['Sertoli cells','Follicular growth']],
      lh:['LH','In males, LH (also called ICSH in this context) stimulates Leydig cells to secrete androgens. In females, the mid-cycle LH surge triggers ovulation.',['Leydig cells','Testosterone','Ovulation']],
      inhibin:['Testosterone and inhibin','Testosterone supports spermatogenesis and male reproductive functions. Inhibin from Sertoli cells provides negative feedback, particularly on FSH secretion. Ovarian inhibin also regulates FSH.',['Androgen','Negative feedback','FSH']]
    };
    sheet.querySelectorAll('.zga-node').forEach(btn=>btn.addEventListener('click',()=>{
      sheet.querySelectorAll('.zga-node').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      const d=details[btn.dataset.k];sheet.querySelector('#zga-title').textContent=d[0];sheet.querySelector('#zga-copy').textContent=d[1];
      sheet.querySelector('#zga-tags').innerHTML=d[2].map(t=>'<span>'+t+'</span>').join('');
    }));
    main.insertBefore(sheet,main.querySelector('.foot')||null);
  }


  function oogenesis(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      const p=hero.querySelector('p');if(p)p.textContent='Oogenesis is the formation and maturation of the female gamete in the ovary, involving unequal meiotic divisions and two characteristic meiotic arrests.';
      const h=hero.querySelector('h1');if(h)h.textContent='Oogenesis';
      const key=hero.querySelector('.hero-key');if(key)key.textContent='Foetal life • Prophase I arrest • Metaphase II arrest • Fertilisation';
    }
    const sheet=document.createElement('section');
    sheet.id='oogenesisSheet';sheet.className='card zoo-oogenesis';sheet.dataset.conceptId=route.id;
    sheet.innerHTML=`
      <style>
       .zoo-og{color:#172033!important;font-size:14px!important;line-height:1.65}.zoo-og *{box-sizing:border-box}
       .og-intro{padding:16px;border:1px solid #fbcfe8;border-radius:16px;background:linear-gradient(135deg,#fdf2f8,#eff6ff)}
       .og-kicker{font-size:10px;font-weight:900;letter-spacing:1px;color:#be185d}.og-intro h2{margin:5px 0;color:#831843;font-size:22px}.og-intro p{margin:0;color:#334155}
       .og-core{max-width:440px;margin:14px auto;padding:14px;border-radius:15px;background:#831843;color:#fff;text-align:center;border-bottom:5px solid #f9a8d4}
       .og-core b{display:block;font-size:18px}.og-core small{color:#fce7f3}
       .og-flow{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:7px;margin:12px 0}
       .og-flow span{padding:7px 9px;border:1px solid #fbcfe8;border-radius:20px;background:#fdf2f8;color:#9d174d;font-size:11px;font-weight:800}
       .og-map{padding:13px;border:1px solid #fbcfe8;border-radius:15px;background:#fffafd}
       .og-hub{max-width:330px;margin:0 auto 14px;padding:12px;border-radius:13px;background:#831843;color:#fff;text-align:center}
       .og-hub b{display:block;font-size:15px}.og-hub small{color:#fce7f3}
       .og-branches{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
       .og-branch{min-width:0;padding:10px;border:1px solid var(--c);border-top:5px solid var(--c);border-radius:12px;background:var(--bg)}
       .og-branch h3{margin:0 0 7px;color:var(--c);font-size:13px}
       .og-node{display:block;width:100%;margin:6px 0;padding:9px;border:1px solid #e2e8f0;border-radius:9px;background:#fff;color:#263445;text-align:left;cursor:pointer}
       .og-node b{display:block;color:var(--c);font-size:12px}.og-node small{display:block;color:#64748b;font-size:10px}
       .og-node[aria-pressed=true]{outline:2px solid var(--c);background:var(--bg)}
       .og-detail{margin-top:11px;padding:12px;border:1px solid #fbcfe8;border-left:5px solid #db2777;border-radius:11px;background:#fff}
       .og-detail b{display:block;margin-bottom:4px;color:#9d174d}.og-detail p{margin:0;color:#334155;font-size:12px}
       .og-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.og-tags span{padding:4px 8px;border-radius:20px;background:#fce7f3;color:#9d174d;font-size:10px;font-weight:800}
       .og-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}
       .og-card{min-width:0;padding:12px;border:1px solid #e2e8f0;border-top:5px solid var(--c);border-radius:13px;background:var(--bg)}
       .og-card h3{margin:0 0 7px;color:var(--c);font-size:14px}.og-card p,.og-card li{color:#263445;font-size:12px}.og-card ul{margin:5px 0;padding-left:18px}.og-wide{grid-column:1/-1}
       .og-diagram{padding:10px;border:1px solid #fbcfe8;border-radius:13px;background:#fff;overflow:hidden}.og-diagram svg{display:block;width:100%;height:auto}.og-diagram figcaption{margin-top:6px;color:#64748b;font-size:10px}
       .og-table{width:100%;border-collapse:collapse;font-size:12px}.og-table th,.og-table td{padding:8px;border:1px solid #e2e8f0;text-align:left;vertical-align:top}.og-table th{background:#fdf2f8;color:#9d174d}
       .og-note{padding:12px;border-left:5px solid #ea580c;border-radius:10px;background:#fff7ed;color:#7c2d12}
       .og-recall details{margin:7px 0;padding:10px;border:1px solid #e2e8f0;border-radius:10px;background:#fff}.og-recall summary{color:#9d174d;font-weight:800;cursor:pointer}.og-recall p{margin:6px 0 0;color:#334155;font-size:12px}
       @media(max-width:600px){.og-branches,.og-grid{grid-template-columns:1fr}.og-intro h2{font-size:20px}}
      </style>
      <div class="og-intro zoo-og"><span class="og-kicker">HUMAN REPRODUCTION · NCERT CONCEPT MAP</span><h2>Oogenesis — interactive mind map</h2><p>Follow the development of the female gamete from oogonia to the mature haploid cell. Select any branch to explore each stage, meiotic arrest and polar-body formation.</p></div>
      <div class="og-core zoo-og"><b>OOGENESIS</b><small>Ovary · begins during foetal development · unequal cytokinesis</small></div>
      <div class="og-flow zoo-og"><span>Oogonium (2n)</span><span>→</span><span>Primary oocyte (2n)</span><span>→ Meiosis I</span><span>Secondary oocyte (n) + 1st polar body</span><span>→ Meiosis II</span><span>Completion after sperm entry</span></div>
      <figure class="og-diagram og-wide">
       <svg viewBox="0 0 760 260" role="img" aria-label="Oogenesis sequence showing oogonium, primary oocyte, secondary oocyte and first polar body, then ovum and second polar body after fertilisation">
        <g font-size="13" font-weight="700" text-anchor="middle" fill="#831843">
         <text x="88" y="22">OOGONIUM</text><text x="275" y="22">PRIMARY OOCYTE</text><text x="470" y="22">SECONDARY OOCYTE</text><text x="665" y="22">OVUM / OOTID</text>
        </g>
        <g stroke="#9d174d" stroke-width="2" fill="#fce7f3">
         <circle cx="88" cy="105" r="35"/><circle cx="275" cy="105" r="48"/><circle cx="465" cy="105" r="43"/><circle cx="665" cy="105" r="38"/>
         <circle cx="525" cy="58" r="13" fill="#fbcfe8"/><circle cx="720" cy="59" r="11" fill="#fbcfe8"/>
        </g>
        <g fill="#be185d"><circle cx="88" cy="105" r="13"/><circle cx="275" cy="105" r="19"/><circle cx="465" cy="105" r="16"/><circle cx="665" cy="105" r="14"/></g>
        <g stroke="#64748b" stroke-width="2" fill="none"><path d="M128 105H215M325 105H410M512 105H615" stroke-dasharray="5 4"/></g>
        <g font-size="11" fill="#334155" text-anchor="middle"><text x="88" y="160">2n · mitosis</text><text x="275" y="170">2n · prophase I arrest</text><text x="465" y="170">n · metaphase II arrest</text><text x="665" y="160">n · after sperm entry</text></g>
        <g font-size="10" fill="#9d174d" text-anchor="middle"><text x="535" y="39">1st polar body</text><text x="714" y="39">2nd polar body</text></g>
        <g font-size="11" font-weight="700" fill="#9d174d" text-anchor="middle"><text x="370" y="215">MEIOSIS I</text><text x="565" y="215">FERTILISATION → MEIOSIS II COMPLETES</text></g>
        <g stroke="#db2777" stroke-width="1.5" fill="none"><path d="M370 198V181M565 198V181"/></g>
       </svg>
       <figcaption>Conceptual sequence only; cell sizes and polar-body positions are schematic and not to scale.</figcaption>
      </figure>
      <section class="og-map zoo-og" aria-label="Interactive oogenesis mind map">
       <div class="og-hub"><b>🌸 FEMALE GAMETE DEVELOPMENT</b><small>Ovarian germ cell · meiosis · follicular support</small></div>
       <div class="og-branches">
        <div class="og-branch" style="--c:#7c3aed;--bg:#f5f3ff"><h3>🟣 1 · FOETAL PHASE</h3>
         <button class="og-node" data-k="oogonia" aria-pressed="true"><b>Oogonia</b><small>Diploid · mitotic multiplication</small></button>
         <button class="og-node" data-k="primary" aria-pressed="false"><b>Primary oocyte</b><small>Enters meiosis I</small></button>
        </div>
        <div class="og-branch" style="--c:#2563eb;--bg:#eff6ff"><h3>🔵 2 · MEIOTIC ARRESTS</h3>
         <button class="og-node" data-k="prophase" aria-pressed="false"><b>Prophase I arrest</b><small>Diplotene / dictyate stage</small></button>
         <button class="og-node" data-k="metaphase" aria-pressed="false"><b>Metaphase II arrest</b><small>Secondary oocyte at ovulation</small></button>
        </div>
        <div class="og-branch" style="--c:#db2777;--bg:#fdf2f8"><h3>🌸 3 · MATURATION</h3>
         <button class="og-node" data-k="meiosis1" aria-pressed="false"><b>Meiosis I completes</b><small>Secondary oocyte + first polar body</small></button>
         <button class="og-node" data-k="meiosis2" aria-pressed="false"><b>Meiosis II completes</b><small>Only after sperm entry</small></button>
        </div>
        <div class="og-branch" style="--c:#0f766e;--bg:#f0fdfa"><h3>🟢 4 · FOLLICLE & SUPPORT</h3>
         <button class="og-node" data-k="follicle" aria-pressed="false"><b>Ovarian follicle</b><small>Follicular cells surround oocyte</small></button>
         <button class="og-node" data-k="polar" aria-pressed="false"><b>Polar bodies</b><small>Unequal cytokinesis</small></button>
        </div>
       </div>
       <div class="og-detail" aria-live="polite"><b id="og-title">Oogonia</b><p id="og-copy">Oogonia are diploid female germ cells that multiply by mitosis in the foetal ovary. They grow and enter meiosis to become primary oocytes.</p><div class="og-tags" id="og-tags"><span>2n</span><span>Foetal ovary</span><span>Mitosis</span></div></div>
      </section>
      <div class="og-grid zoo-og">
       <article class="og-card" style="--c:#7c3aed;--bg:#f5f3ff"><h3>1 · Multiplication and growth</h3><ul><li>Oogonia (2n) multiply by mitosis during foetal development.</li><li>They grow and replicate DNA before entering meiosis I, becoming primary oocytes (2n; 4C DNA after replication).</li><li>Primary oocytes become surrounded by follicular cells, forming primordial follicles.</li></ul></article>
       <article class="og-card" style="--c:#2563eb;--bg:#eff6ff"><h3>2 · First meiotic arrest</h3><ul><li>Primary oocytes begin meiosis I during foetal life.</li><li>They remain arrested in prophase I, specifically the diplotene (dictyate) stage.</li><li>At puberty, during ovarian cycles, selected primary oocytes resume development.</li></ul></article>
       <article class="og-card" style="--c:#db2777;--bg:#fdf2f8"><h3>3 · Meiosis I and unequal division</h3><ul><li>Usually, one selected primary oocyte completes meiosis I in a cycle, producing a large secondary oocyte and a small first polar body.</li><li>Both products are haploid (n); the secondary oocyte retains most of the cytoplasm.</li><li>The secondary oocyte begins meiosis II.</li></ul></article>
       <article class="og-card" style="--c:#0f766e;--bg:#f0fdfa"><h3>4 · Second meiotic arrest</h3><ul><li>The secondary oocyte is arrested at metaphase II.</li><li>It is released at ovulation, surrounded by the zona pellucida and corona radiata.</li><li>Meiosis II normally completes only after sperm entry (fertilisation).</li></ul></article>
       <article class="og-card og-wide" style="--c:#be185d;--bg:#fdf2f8"><h3>5 · Fertilisation and final products</h3><ul><li>Sperm entry triggers completion of meiosis II.</li><li>This yields the mature haploid female pronucleus-bearing cell (often termed ovum in simplified diagrams) and a second polar body.</li><li>The first polar body may or may not divide; polar bodies usually degenerate.</li><li>In common teaching usage, the ovulated cell is often called an ovum, but biologically it is a secondary oocyte arrested in metaphase II.</li></ul></article>
       <article class="og-card" style="--c:#a16207;--bg:#fffbeb"><h3>6 · Follicular support</h3><ul><li>Follicular cells surround and nourish the developing oocyte.</li><li>Granulosa cells and theca cells contribute to follicular development and hormone production.</li><li>FSH supports follicular growth; the mid-cycle LH surge is associated with ovulation and resumption/completion of meiosis I.</li></ul></article>
       <article class="og-card" style="--c:#475569;--bg:#f8fafc"><h3>7 · Chromosome and DNA content</h3><table class="og-table"><tr><th>Stage</th><th>Ploidy</th><th>DNA content</th></tr><tr><td>Oogonium</td><td>2n</td><td>2C</td></tr><tr><td>Primary oocyte after DNA replication</td><td>2n</td><td>4C</td></tr><tr><td>Secondary oocyte</td><td>n</td><td>2C</td></tr><tr><td>Ovum after meiosis II</td><td>n</td><td>1C</td></tr></table></article>
       <article class="og-card og-wide" style="--c:#c2410c;--bg:#fff7ed"><h3>🎯 NEET high-yield checkpoints</h3><ul><li>Oogenesis begins during foetal life, unlike spermatogenesis which begins at puberty.</li><li>Primary oocyte arrest: prophase I (diplotene / dictyate).</li><li>Secondary oocyte arrest: metaphase II.</li><li>Meiosis I produces a large secondary oocyte and first polar body by unequal cytokinesis.</li><li>Meiosis II completes after sperm entry and produces the second polar body.</li><li>One primary oocyte normally yields one functional female gamete, not four equal gametes.</li></ul></article>
      </div>
      <div class="og-note zoo-og"><b>🧠 Memory line:</b> Foetal life → primary oocyte (prophase I arrest) → meiosis I completes → secondary oocyte + first polar body → metaphase II arrest → sperm entry → meiosis II completes + second polar body.</div>
      <section class="og-recall zoo-og og-wide"><h3>📝 Active recall — tap to reveal</h3>
       <details><summary>When does oogenesis begin?</summary><p>During foetal development, before birth.</p></details>
       <details><summary>Where is the primary oocyte arrested?</summary><p>In prophase I, specifically the diplotene (dictyate) stage.</p></details>
       <details><summary>What are the products of meiosis I in oogenesis?</summary><p>A large haploid secondary oocyte and a small first polar body.</p></details>
       <details><summary>Where is the secondary oocyte arrested?</summary><p>At metaphase II, until sperm entry.</p></details>
       <details><summary>What triggers completion of meiosis II?</summary><p>Sperm entry during fertilisation.</p></details>
       <details><summary>Why are polar bodies small?</summary><p>Unequal cytokinesis preserves most of the cytoplasm in the secondary oocyte / ovum.</p></details>
      </section>
      <p class="zoo-og" style="color:#64748b;font-size:10px">Syllabus alignment: NCERT Class XII Biology — Human Reproduction; oogenesis, follicular development, meiotic arrests and fertilisation.</p>
    `;
    const details={
      oogonia:['Oogonia','Diploid female germ cells multiply by mitosis in the foetal ovary. They grow and enter meiosis I to become primary oocytes.',['2n','Foetal life','Mitosis']],
      primary:['Primary oocyte','A primary oocyte begins meiosis I during foetal development and remains arrested in prophase I (diplotene / dictyate stage) until it resumes development in a later ovarian cycle.',['2n','Prophase I','Dictyate arrest']],
      prophase:['Prophase I arrest','The primary oocyte remains paused in the diplotene (dictyate) stage of prophase I. This long arrest can last for years, until the oocyte is recruited to resume meiosis.',['Primary oocyte','Diplotene','Before birth']],
      meiosis1:['Completion of meiosis I','Usually shortly before ovulation, the primary oocyte completes meiosis I. Unequal cytokinesis produces a large haploid secondary oocyte and a small first polar body.',['n + n','Unequal cytokinesis','First polar body']],
      metaphase:['Metaphase II arrest','The secondary oocyte begins meiosis II and arrests at metaphase II. It is ovulated in this state; sperm entry is needed for meiosis II to finish.',['Secondary oocyte','Metaphase II','Ovulation']],
      meiosis2:['Completion of meiosis II','Sperm entry triggers the secondary oocyte to complete meiosis II, producing the mature female gamete and a second polar body.',['Fertilisation','Second polar body','n']],
      follicle:['Follicular support','Follicular cells surround the developing oocyte. Granulosa and theca cells support follicle growth and participate in ovarian hormone production. FSH supports follicular growth; the LH surge is associated with ovulation.',['Granulosa cells','Theca cells','FSH / LH']],
      polar:['Polar bodies','Unequal cytokinesis places most cytoplasm in the secondary oocyte and later the ovum. Polar bodies receive little cytoplasm and generally degenerate; the first polar body may or may not divide.',['First polar body','Second polar body','Unequal division']]
    };
    sheet.querySelectorAll('.og-node').forEach(btn=>btn.addEventListener('click',()=>{
      sheet.querySelectorAll('.og-node').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      const d=details[btn.dataset.k];sheet.querySelector('#og-title').textContent=d[0];sheet.querySelector('#og-copy').textContent=d[1];
      sheet.querySelector('#og-tags').innerHTML=d[2].map(t=>'<span>'+t+'</span>').join('');
    }));
    main.insertBefore(sheet,main.querySelector('.foot')||null);
  }


  function structureOfOvum(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      const p=hero.querySelector('p');if(p)p.textContent='Explore the coverings and internal structure of the human ovulated secondary oocyte, and understand how each part contributes to protection and fertilisation.';
      const h=hero.querySelector('h1');if(h)h.textContent='Structure of Ovum';
      const key=hero.querySelector('.hero-key');if(key)key.textContent='Corona radiata • Zona pellucida • Oolemma • Ooplasm';
    }
    const sheet=document.createElement('section');
    sheet.id='structureOfOvumSheet';sheet.className='card zoo-ovum-sheet';sheet.dataset.conceptId=route.id;
    sheet.innerHTML=`
      <style>
       .zov{color:#172033!important;font-size:14px!important;line-height:1.65}.zov *{box-sizing:border-box}
       .zov-intro{padding:16px;border:1px solid #f5d0fe;border-radius:16px;background:linear-gradient(135deg,#fdf4ff,#eff6ff)}
       .zov-kicker{font-size:10px;font-weight:900;letter-spacing:1px;color:#a21caf}.zov-intro h2{margin:5px 0;color:#701a75;font-size:22px}.zov-intro p{margin:0;color:#334155}
       .zov-core{max-width:460px;margin:13px auto;padding:13px;border-radius:14px;background:#701a75;color:#fff;text-align:center;border-bottom:5px solid #e879f9}
       .zov-core strong{display:block;font-size:17px}.zov-core small{color:#fae8ff}
       .zov-flow{display:flex;flex-wrap:wrap;justify-content:center;gap:7px;margin:12px 0}.zov-flow span{padding:7px 10px;border:1px solid #e9d5ff;border-radius:20px;background:#faf5ff;color:#86198f;font-size:11px;font-weight:800}
       .zov-map{padding:13px;border:1px solid #e9d5ff;border-radius:15px;background:#fffbff}
       .zov-hub{max-width:330px;margin:0 auto 14px;padding:12px;border-radius:13px;background:#701a75;color:#fff;text-align:center}.zov-hub b{display:block}.zov-hub small{color:#fae8ff}
       .zov-branches,.zov-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-top:12px}
       .zov-branch,.zov-card{min-width:0;padding:11px;border:1px solid var(--c);border-top:5px solid var(--c);border-radius:12px;background:var(--bg)}
       .zov-branch h3,.zov-card h3{margin:0 0 7px;color:var(--c);font-size:14px}
       .zov-node{display:block;width:100%;margin:6px 0;padding:9px;border:1px solid #e2e8f0;border-radius:9px;background:#fff;color:#263445;text-align:left;cursor:pointer}
       .zov-node b{display:block;color:var(--c);font-size:12px}.zov-node small{display:block;color:#64748b;font-size:10px}.zov-node[aria-pressed=true]{outline:2px solid var(--c);background:var(--bg)}
       .zov-detail{margin-top:11px;padding:12px;border:1px solid #e9d5ff;border-left:5px solid #c026d3;border-radius:11px;background:#fff}.zov-detail b{display:block;color:#86198f}.zov-detail p{margin:4px 0;color:#334155;font-size:12px}
       .zov-tags{display:flex;flex-wrap:wrap;gap:6px}.zov-tags span{padding:4px 8px;border-radius:20px;background:#fae8ff;color:#86198f;font-size:10px;font-weight:800}
       .zov-figure{padding:10px;border:1px solid #e9d5ff;border-radius:14px;background:#fff;overflow:hidden}.zov-figure svg{display:block;width:100%;height:auto}.zov-figure figcaption{color:#64748b;font-size:11px}
       .zov-wide{grid-column:1/-1}.zov-card p,.zov-card li{color:#263445;font-size:12px}.zov-card ul{margin:5px 0;padding-left:18px}
       .zov-table{width:100%;border-collapse:collapse;font-size:12px}.zov-table th,.zov-table td{padding:8px;border:1px solid #e2e8f0;text-align:left;vertical-align:top}.zov-table th{background:#faf5ff;color:#86198f}
       .zov-note{padding:12px;border-left:5px solid #ea580c;border-radius:10px;background:#fff7ed;color:#7c2d12}
       .zov-recall details{margin:7px 0;padding:10px;border:1px solid #e2e8f0;border-radius:10px;background:#fff}.zov-recall summary{color:#86198f;font-weight:800;cursor:pointer}.zov-recall p{margin:7px 0 0}
       @media(max-width:600px){.zov-grid,.zov-branches{grid-template-columns:1fr}.zov-intro h2{font-size:20px}}
      </style>
      <div class="zov zov-intro"><span class="zov-kicker">HUMAN REPRODUCTION · NCERT CONCEPT MAP</span><h2>Structure of the human ovum — interactive mind map</h2><p>Tap a coloured layer to explore its position, composition and role in fertilisation.</p></div>
      <div class="zov zov-core"><strong>HUMAN OVUM / SECONDARY OOCYTE</strong><small>Large · non-motile · haploid (n = 23) · released at ovulation</small></div>
      <div class="zov zov-flow"><span>Corona radiata</span><span>→ Zona pellucida</span><span>→ Perivitelline space</span><span>→ Oolemma</span><span>→ Ooplasm + nucleus</span></div>
      <figure class="zov-figure zov-wide">
       <svg viewBox="0 0 720 370" role="img" aria-label="Schematic cross-section of human secondary oocyte with coverings and internal structures">
        <circle cx="270" cy="180" r="145" fill="#fce7f3" stroke="#c026d3" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="270" cy="180" r="122" fill="#e9d5ff" stroke="#9333ea" stroke-width="12"/>
        <circle cx="270" cy="180" r="105" fill="#fff" stroke="#c084fc" stroke-width="3"/>
        <circle cx="270" cy="180" r="98" fill="#f5d0fe" stroke="#a21caf" stroke-width="4"/>
        <circle cx="270" cy="180" r="29" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2"/><circle cx="270" cy="180" r="9" fill="#6d28d9"/>
        <g fill="#be123c"><circle cx="345" cy="112" r="4"/><circle cx="365" cy="160" r="4"/><circle cx="350" cy="230" r="4"/><circle cx="220" cy="270" r="4"/><circle cx="195" cy="125" r="4"/></g>
        <circle cx="398" cy="53" r="17" fill="#fbcfe8" stroke="#be185d" stroke-width="2"/>
        <g fill="#334155" font-size="12" font-weight="700"><text x="475" y="48">Polar body</text><text x="475" y="92">Corona radiata</text><text x="475" y="135">Zona pellucida</text><text x="475" y="178">Perivitelline space</text><text x="475" y="221">Oolemma</text><text x="475" y="264">Ooplasm</text><text x="475" y="307">Nucleus</text><text x="475" y="350">Cortical granules</text></g>
        <g stroke-width="2" fill="none"><path d="M468 51L416 54" stroke="#be185d"/><path d="M465 95L407 75" stroke="#c026d3"/><path d="M465 138L395 128" stroke="#9333ea"/><path d="M465 181L380 181" stroke="#c084fc"/><path d="M465 224L370 220" stroke="#a21caf"/><path d="M465 267L340 253" stroke="#d946ef"/><path d="M465 310L299 192" stroke="#6d28d9"/><path d="M465 353L354 230" stroke="#be123c"/></g>
        <text x="270" y="365" text-anchor="middle" font-size="10" fill="#64748b">Schematic only · not to scale</text>
       </svg><figcaption>Outside-to-inside arrangement of the coverings and internal structures; schematic, not to scale.</figcaption>
      </figure>
      <section class="zov zov-map">
       <div class="zov-hub"><b>OVUM STRUCTURE</b><small>Protective envelopes · cell membrane · cytoplasm · genetic material</small></div>
       <div class="zov-branches">
        <div class="zov-branch" style="--c:#c026d3;--bg:#fdf4ff"><h3>01 · Outer coverings</h3><button class="zov-node" data-k="corona" aria-pressed="true"><b>Corona radiata</b><small>Outermost follicular-cell layer</small></button><button class="zov-node" data-k="zona"><b>Zona pellucida</b><small>Glycoprotein coat</small></button></div>
        <div class="zov-branch" style="--c:#7c3aed;--bg:#f5f3ff"><h3>02 · Boundary layers</h3><button class="zov-node" data-k="space"><b>Perivitelline space</b><small>Between zona and oolemma</small></button><button class="zov-node" data-k="oolemma"><b>Oolemma</b><small>Oocyte plasma membrane</small></button></div>
        <div class="zov-branch" style="--c:#0f766e;--bg:#f0fdfa"><h3>03 · Internal contents</h3><button class="zov-node" data-k="ooplasm"><b>Ooplasm</b><small>Oocyte cytoplasm</small></button><button class="zov-node" data-k="nucleus"><b>Nucleus</b><small>Haploid set; metaphase II arrest</small></button></div>
        <div class="zov-branch" style="--c:#be123c;--bg:#fff1f2"><h3>04 · Fertilisation-related</h3><button class="zov-node" data-k="cortical"><b>Cortical granules</b><small>Help prevent polyspermy</small></button><button class="zov-node" data-k="polar"><b>First polar body</b><small>Product of meiosis I</small></button></div>
       </div>
       <div class="zov-detail" aria-live="polite"><b id="zov-title">Corona radiata</b><p id="zov-copy">The corona radiata is the outermost covering of the ovulated secondary oocyte. It consists of follicular cells that remain around the oocyte after ovulation and provide protection and support.</p><div class="zov-tags" id="zov-tags"><span>Follicular cells</span><span>Outermost covering</span><span>Protection</span></div></div>
      </section>
      <div class="zov zov-grid">
       <article class="zov-card zov-wide" style="--c:#86198f;--bg:#faf5ff"><h3>Layer-by-layer comparison</h3><table class="zov-table"><thead><tr><th>Structure</th><th>Position / nature</th><th>Key role</th></tr></thead><tbody><tr><td>Corona radiata</td><td>Outermost; follicular cells</td><td>Protection and support</td></tr><tr><td>Zona pellucida</td><td>Glycoprotein coat beneath corona radiata</td><td>Sperm interaction; helps block polyspermy</td></tr><tr><td>Perivitelline space</td><td>Between zona and oolemma</td><td>Contains first polar body</td></tr><tr><td>Oolemma</td><td>Oocyte plasma membrane</td><td>Cell boundary; sperm interaction</td></tr><tr><td>Ooplasm</td><td>Internal cytoplasm</td><td>Organelles and maternal factors</td></tr></tbody></table></article>
       <article class="zov-card" style="--c:#0f766e;--bg:#f0fdfa"><h3>At ovulation</h3><ul><li>The released cell is a <b>secondary oocyte</b>, not a completed ovum.</li><li>It is arrested at <b>metaphase II</b>.</li><li>It is surrounded by zona pellucida and corona radiata.</li></ul></article>
       <article class="zov-card" style="--c:#7c3aed;--bg:#f5f3ff"><h3>After sperm entry</h3><ul><li>Meiosis II is completed.</li><li>The ovum and second polar body are formed.</li><li>Cortical-granule release helps prevent polyspermy.</li></ul></article>
       <article class="zov-card zov-wide" style="--c:#ea580c;--bg:#fff7ed"><h3>NEET high-yield distinction</h3><div class="zov-note"><b>Do not confuse the ovulated secondary oocyte with the completed ovum.</b> In humans, meiosis II finishes only after sperm entry. The first polar body forms during meiosis I; the second forms when meiosis II finishes.</div></article>
       <article class="zov-card zov-wide" style="--c:#2563eb;--bg:#eff6ff"><h3>Quick recall</h3><div class="zov-recall">
        <details><summary>What is the outermost covering?</summary><p>Corona radiata, made of follicular cells.</p></details>
        <details><summary>What is the zona pellucida made of?</summary><p>Glycoproteins; it lies just inside the corona radiata.</p></details>
        <details><summary>Where is the perivitelline space?</summary><p>Between the zona pellucida and the oocyte plasma membrane (oolemma).</p></details>
        <details><summary>At which stage is the oocyte arrested at ovulation?</summary><p>Metaphase II of meiosis.</p></details>
        <details><summary>When is meiosis II completed?</summary><p>After sperm entry, producing the ovum and second polar body.</p></details>
       </div></article>
      </div>`;
    const details={
      corona:['Corona radiata','The corona radiata is the outermost covering of the ovulated secondary oocyte. It consists of follicular cells that remain around the oocyte after ovulation and provide protection and support.',['Follicular cells','Outermost covering','Protection']],
      zona:['Zona pellucida','The zona pellucida is a thick, non-cellular glycoprotein layer immediately inside the corona radiata. It participates in sperm recognition and, after fertilisation, contributes to the block against polyspermy.',['Glycoprotein coat','Sperm interaction','Polyspermy block']],
      space:['Perivitelline space','This narrow space lies between the zona pellucida and the oocyte plasma membrane. The first polar body is commonly found in this space in the ovulated secondary oocyte.',['Between zona and oolemma','First polar body']],
      oolemma:['Oolemma','The oolemma is the plasma membrane of the oocyte. It forms the cell boundary and participates in sperm–oocyte membrane interaction during fertilisation.',['Oocyte plasma membrane','Cell boundary']],
      ooplasm:['Ooplasm','Ooplasm is the cytoplasm of the oocyte. It contains organelles, stored materials and maternal molecules that support the earliest stages after fertilisation.',['Cytoplasm','Organelles','Maternal factors']],
      nucleus:['Nucleus','The ovulated secondary oocyte has a haploid chromosome set and is arrested at metaphase II. The female pronucleus forms after completion of meiosis II following sperm entry.',['Haploid set','Metaphase II arrest']],
      cortical:['Cortical granules','Cortical granules are secretory vesicles beneath the oocyte plasma membrane. Their contents are released after oocyte activation and modify the egg coverings to reduce the chance of polyspermy.',['Sub-oolemmal vesicles','Cortical reaction','Polyspermy prevention']],
      polar:['First polar body','The first polar body is formed by unequal division of the primary oocyte at the end of meiosis I. It contains little cytoplasm and is located in the perivitelline space; it may or may not divide further.',['Meiosis I product','Little cytoplasm','Perivitelline space']]
    };
    sheet.querySelectorAll('.zov-node').forEach(btn=>btn.addEventListener('click',()=>{
      sheet.querySelectorAll('.zov-node').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      const d=details[btn.dataset.k];sheet.querySelector('#zov-title').textContent=d[0];sheet.querySelector('#zov-copy').textContent=d[1];
      sheet.querySelector('#zov-tags').innerHTML=d[2].map(t=>'<span>'+t+'</span>').join('');
    }));
    main.insertBefore(sheet,main.querySelector('.foot')||null);
  }


  function structureOfSperm(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      const p=hero.querySelector('p');
      if(p)p.textContent='A human sperm is a microscopic, motile, haploid male gamete specialised to deliver the paternal genome to the ovum.';
      const h=hero.querySelector('h1');if(h)h.textContent='Structure of Sperm';
      const key=hero.querySelector('.hero-key');if(key)key.textContent='Head • Neck • Middle piece • Tail · Haploid gamete';
    }
    const sheet=document.createElement('section');
    sheet.id='structureOfSpermSheet';sheet.className='card zoo-sperm-sheet';sheet.dataset.conceptId=route.id;
    sheet.innerHTML=`
      <style>
       .zsm{color:#172033!important;font-size:14px!important;line-height:1.65}.zsm *{box-sizing:border-box}
       .zsm-intro{padding:16px;border:1px solid #bae6fd;border-radius:16px;background:linear-gradient(135deg,#eff6ff,#f0fdf4)}
       .zsm-kicker{font-size:10px;font-weight:900;letter-spacing:1px;color:#0369a1}.zsm-intro h2{margin:5px 0;color:#123b66;font-size:22px}.zsm-intro p{margin:0;color:#334155}
       .zsm-core{max-width:460px;margin:13px auto;padding:13px;border-radius:14px;background:#173b68;color:#fff;text-align:center;border-bottom:5px solid #38bdf8}
       .zsm-core strong{display:block;font-size:17px}.zsm-core small{color:#dbeafe}
       .zsm-flow{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:7px;margin:12px 0}
       .zsm-flow span{padding:7px 10px;border:1px solid #dbeafe;border-radius:20px;background:#eff6ff;color:#1d4ed8;font-size:11px;font-weight:800}
       .zsm-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}
       .zsm-card{min-width:0;padding:12px;border:1px solid var(--line);border-top:5px solid var(--c);border-radius:13px;background:var(--bg)}
       .zsm-card h3{margin:0 0 7px;color:var(--c);font-size:14px}.zsm-card p,.zsm-card li{color:#263445;font-size:12px}.zsm-card ul{margin:5px 0;padding-left:18px}.zsm-wide{grid-column:1/-1}
       .zsm-diagram{padding:10px;border:1px solid #dbeafe;border-radius:14px;background:#fff;overflow:hidden}
       .zsm-diagram svg{display:block;width:100%;height:auto;max-height:350px}
       .zsm-diagram figcaption{margin-top:7px;color:#64748b;font-size:11px}
       .zsm-map{padding:13px;border:1px solid #dbeafe;border-radius:15px;background:#f8fbff}
       .zsm-map-hub{max-width:330px;margin:0 auto 15px;padding:12px;border-radius:13px;background:#173b68;color:#fff;text-align:center}
       .zsm-map-hub b{display:block;font-size:15px}.zsm-map-hub small{color:#dbeafe}
       .zsm-branches{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
       .zsm-branch{padding:10px;border:1px solid var(--c);border-top:5px solid var(--c);border-radius:12px;background:var(--bg);min-width:0}
       .zsm-branch h3{margin:0 0 7px;color:var(--c);font-size:13px}
       .zsm-node{display:block;width:100%;margin:6px 0;padding:9px;border:1px solid #dbe3ee;border-radius:9px;background:#fff;color:#263445;text-align:left;cursor:pointer}
       .zsm-node b{display:block;color:var(--c);font-size:12px}.zsm-node small{display:block;color:#64748b;font-size:10px}
       .zsm-node[aria-pressed="true"]{outline:2px solid var(--c);background:var(--bg)}
       .zsm-detail{margin-top:11px;padding:12px;border:1px solid #cbd5e1;border-left:5px solid #0e7490;border-radius:11px;background:#fff}
       .zsm-detail b{display:block;margin-bottom:4px;color:#0e7490}.zsm-detail p{margin:0;color:#334155;font-size:12px}
       .zsm-table{width:100%;border-collapse:collapse;font-size:12px}.zsm-table th,.zsm-table td{padding:8px;border:1px solid #dbe3ee;text-align:left;vertical-align:top}.zsm-table th{background:#eff6ff;color:#1e40af}
       .zsm-traps{padding:12px;border-left:5px solid #ea580c;border-radius:10px;background:#fff7ed;color:#7c2d12}
       .zsm-recall details{margin:7px 0;padding:10px;border:1px solid #dbe3ee;border-radius:10px;background:#fff}
       .zsm-recall summary{color:#1e40af;font-weight:800;cursor:pointer}.zsm-recall p{margin:7px 0 0;color:#334155;font-size:12px}
       @media(max-width:600px){.zsm-grid,.zsm-branches{grid-template-columns:1fr}.zsm-intro h2{font-size:20px}.zsm-card p,.zsm-card li{font-size:13px}}
      </style>
      <div class="zsm zsm-intro"><span class="zsm-kicker">HUMAN REPRODUCTION · NCERT CONCEPT MAP</span><h2>Human spermatozoon — interactive structure map</h2><p>Explore each region of the sperm and connect its structure with its role in fertilisation. Tap a coloured node to reveal the key facts.</p></div>
      <div class="zsm zsm-core"><strong>HUMAN SPERM · SPERMATOZOON</strong><small>Haploid (n = 23) · approximately 60 µm long · motile male gamete</small></div>
      <div class="zsm zsm-flow"><span>HEAD</span><span>→ NECK</span><span>→ MIDDLE PIECE</span><span>→ TAIL</span></div>
      <figure class="zsm-diagram zsm-wide">
       <svg viewBox="0 0 760 300" role="img" aria-label="Schematic labelled human sperm showing acrosome and nucleus in head, neck with centrioles, mitochondrial middle piece and long flagellar tail">
        <defs><linearGradient id="zsmHead" x1="0" x2="1"><stop offset="0" stop-color="#60a5fa"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient></defs>
        <ellipse cx="115" cy="142" rx="67" ry="83" fill="url(#zsmHead)" stroke="#1e3a8a" stroke-width="3"/>
        <path d="M60 112 Q114 39 170 112 Q140 85 115 89 Q88 88 60 112Z" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
        <ellipse cx="118" cy="157" rx="43" ry="57" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
        <rect x="181" y="131" width="23" height="22" rx="5" fill="#a78bfa" stroke="#6d28d9" stroke-width="2"/>
        <path d="M203 124 Q215 142 203 160 L293 160 Q305 142 293 124Z" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
        <g fill="none" stroke="#c2410c" stroke-width="4"><path d="M211 128q10 10 0 27m13-27q10 10 0 27m13-27q10 10 0 27m13-27q10 10 0 27m13-27q10 10 0 27m13-27q10 10 0 27"/></g>
        <path d="M293 142 C370 120 430 168 500 142 S630 120 735 145" fill="none" stroke="#0f766e" stroke-width="7" stroke-linecap="round"/>
        <g fill="#334155" font-size="15" font-weight="700"><text x="88" y="18">HEAD</text><text x="173" y="205">NECK</text><text x="216" y="230">MIDDLE PIECE</text><text x="540" y="194">TAIL / FLAGELLUM</text></g>
        <g stroke="#475569" stroke-width="1.8" fill="none"><path d="M105 27L91 65M195 184L193 154M250 207L250 166M590 180L590 145"/></g>
        <g fill="#92400e" font-size="12"><text x="18" y="278">Acrosome + haploid nucleus</text><text x="205" y="265">Mitochondrial sheath</text><text x="520" y="278">Axial filament (9 + 2)</text></g>
        <g stroke="#64748b" stroke-width="1.5" fill="none"><path d="M82 263L100 212M274 249L270 166M620 260L620 150"/></g>
       </svg>
       <figcaption>Educational schematic, not to scale. The head contains the acrosome and condensed nucleus; the middle piece contains a mitochondrial sheath around the axial filament; the tail is the flagellum.</figcaption>
      </figure>
      <section class="zsm-map zsm-wide" aria-label="Interactive sperm structure mind map">
       <div class="zsm-map-hub"><b>🧬 SPERM STRUCTURE</b><small>Four connected regions · one specialised cell</small></div>
       <div class="zsm-branches">
        <div class="zsm-branch" style="--c:#2563eb;--bg:#eff6ff"><h3>🔵 HEAD</h3>
         <button class="zsm-node" type="button" data-k="acrosome" aria-pressed="true"><b>Acrosome</b><small>Enzyme-containing cap · Golgi origin</small></button>
         <button class="zsm-node" type="button" data-k="nucleus" aria-pressed="false"><b>Nucleus</b><small>Highly condensed haploid genome</small></button>
        </div>
        <div class="zsm-branch" style="--c:#7c3aed;--bg:#f5f3ff"><h3>🟣 NECK</h3>
         <button class="zsm-node" type="button" data-k="neck" aria-pressed="false"><b>Connecting piece</b><small>Contains proximal and distal centrioles</small></button>
        </div>
        <div class="zsm-branch" style="--c:#c2410c;--bg:#fff7ed"><h3>🟠 MIDDLE PIECE</h3>
         <button class="zsm-node" type="button" data-k="mitochondria" aria-pressed="false"><b>Mitochondrial sheath</b><small>ATP supply for flagellar movement</small></button>
         <button class="zsm-node" type="button" data-k="axoneme" aria-pressed="false"><b>Axial filament</b><small>Microtubule-based core continues into tail</small></button>
        </div>
        <div class="zsm-branch" style="--c:#0f766e;--bg:#f0fdfa"><h3>🟢 TAIL</h3>
         <button class="zsm-node" type="button" data-k="tail" aria-pressed="false"><b>Flagellum</b><small>Principal piece and short end piece</small></button>
        </div>
       </div>
       <div class="zsm-detail" id="zsm-detail" aria-live="polite"><b id="zsm-title">Acrosome</b><p id="zsm-copy">The cap-like structure at the anterior part of the head, derived from the Golgi apparatus. It contains hydrolytic enzymes that help sperm pass through the egg coverings.</p></div>
      </section>
      <div class="zsm zsm-grid">
       <article class="zsm-card" style="--c:#2563eb;--bg:#eff6ff"><h3>1 · Head — genetic delivery</h3><ul><li>Contains a haploid nucleus with 23 chromosomes.</li><li>The nucleus is highly condensed, helping package and protect paternal genetic material.</li><li>The anterior acrosome is a cap-like vesicle derived from the Golgi apparatus.</li><li>Acrosomal enzymes, including acrosin and hyaluronidase, assist penetration of egg coverings during fertilisation.</li></ul></article>
       <article class="zsm-card" style="--c:#7c3aed;--bg:#f5f3ff"><h3>2 · Neck — connecting region</h3><ul><li>The short neck connects the head to the middle piece.</li><li>It contains proximal and distal centrioles.</li><li>The distal centriole contributes to organisation of the flagellar axoneme.</li></ul></article>
       <article class="zsm-card" style="--c:#c2410c;--bg:#fff7ed"><h3>3 · Middle piece — energy supply</h3><ul><li>Contains numerous mitochondria arranged in a spiral sheath around the axial filament.</li><li>Mitochondria generate ATP that supports flagellar beating and sperm motility.</li><li>Do not confuse the mitochondrial sheath with the acrosome: they occupy different regions and have different functions.</li></ul></article>
       <article class="zsm-card" style="--c:#0f766e;--bg:#f0fdfa"><h3>4 · Tail — movement</h3><ul><li>The tail is a flagellum that propels the sperm.</li><li>Its core contains an axoneme with the characteristic 9 + 2 microtubule arrangement.</li><li>The flagellum includes principal and end pieces; the principal piece forms most of its length.</li></ul></article>
       <article class="zsm-card zsm-wide" style="--c:#475569;--bg:#f8fafc"><h3>Structure → function at a glance</h3><table class="zsm-table"><tr><th>Region</th><th>Important structure</th><th>Main role</th></tr><tr><td>Head</td><td>Acrosome + haploid nucleus</td><td>Enzyme-assisted penetration + paternal genome delivery</td></tr><tr><td>Neck</td><td>Proximal and distal centrioles</td><td>Connects head and tail apparatus; distal centriole organises flagellar core</td></tr><tr><td>Middle piece</td><td>Spiral mitochondrial sheath</td><td>ATP supply for motility</td></tr><tr><td>Tail</td><td>Flagellum with 9 + 2 axoneme</td><td>Locomotion</td></tr></table></article>
       <article class="zsm-card zsm-wide" style="--c:#a16207;--bg:#fffbeb"><h3>🎯 NEET high-yield checkpoints</h3><ul><li>Human sperm is haploid: 23 chromosomes (22 autosomes + X or Y).</li><li>Acrosome is derived from the Golgi apparatus and lies over the anterior nucleus.</li><li>Mitochondria are concentrated in the middle piece, not the head.</li><li>The tail contains the flagellum; its axoneme has a 9 + 2 microtubule pattern.</li><li>One sperm carries either an X chromosome or a Y chromosome.</li><li>Sperm contributes the paternal nuclear genome; the ovum contributes almost all the zygote's cytoplasm and organelles.</li></ul></article>
       <article class="zsm-card zsm-wide" style="--c:#be123c;--bg:#fff1f2"><h3>⚠️ Common exam traps</h3><ul><li><b>Acrosome ≠ mitochondria:</b> acrosome is at the head; mitochondria are in the middle piece.</li><li><b>Spermiogenesis ≠ spermiation:</b> differentiation of spermatids versus their release from Sertoli cells.</li><li><b>Haploid ≠ diploid:</b> mature sperm has n = 23, not 2n = 46.</li><li><b>Tail ≠ whole sperm:</b> the tail provides movement; the head carries the paternal nucleus.</li></ul></article>
      </div>
      <section class="zsm zsm-recall zsm-wide"><h3>🧠 Active recall — tap to reveal</h3>
       <details><summary>Which sperm region contains the haploid nucleus?</summary><p>The head.</p></details>
       <details><summary>What is the origin and function of the acrosome?</summary><p>It is derived from the Golgi apparatus and contains enzymes that help sperm penetrate egg coverings.</p></details>
       <details><summary>Where are mitochondria concentrated?</summary><p>In the middle piece, arranged as a sheath around the axial filament.</p></details>
       <details><summary>What is the axonemal arrangement in the sperm flagellum?</summary><p>9 + 2 microtubules.</p></details>
       <details><summary>How many chromosomes are present in a mature human sperm?</summary><p>23 chromosomes: 22 autosomes and either X or Y.</p></details>
      </section>
      <div class="zsm zsm-traps"><b>One-line memory map:</b> Head = acrosome + nucleus · Neck = centrioles · Middle piece = mitochondria + ATP · Tail = flagellar movement.</div>
      <p class="zsm" style="color:#64748b;font-size:10px">Syllabus alignment: NCERT Class XII Biology, Human Reproduction — structure of spermatozoa and male gamete specialisation.</p>
    `;
    const details={
      acrosome:['Acrosome · enzyme cap','A cap-like structure at the anterior end of the sperm head. It develops from the Golgi apparatus and contains hydrolytic enzymes that help the sperm pass through the egg coverings.'],
      nucleus:['Nucleus · paternal genome','The sperm head contains a highly condensed haploid nucleus with 23 chromosomes: 22 autosomes and either an X or a Y chromosome.'],
      neck:['Neck · centrioles','The short connecting piece contains proximal and distal centrioles. The distal centriole is associated with organisation of the flagellar axoneme.'],
      mitochondria:['Middle piece · mitochondria','Numerous mitochondria form a spiral sheath around the axial filament in the middle piece. They generate ATP to support sperm movement.'],
      axoneme:['Axial filament · 9 + 2','The flagellar core is an axoneme with nine peripheral microtubule doublets surrounding two central microtubules (9 + 2 arrangement).'],
      tail:['Tail · flagellum','The flagellum propels the sperm. Its principal piece makes up most of the tail, followed by a short end piece.']
    };
    sheet.querySelectorAll('.zsm-node').forEach(btn=>btn.addEventListener('click',()=>{
      sheet.querySelectorAll('.zsm-node').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      const d=details[btn.dataset.k];sheet.querySelector('#zsm-title').textContent=d[0];sheet.querySelector('#zsm-copy').textContent=d[1];
    }));
    main.insertBefore(sheet,main.querySelector('.foot')||null);
  }

  function spermatogenesis(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){hero.style.setProperty('display','block','important');const p=hero.querySelector('p');if(p)p.textContent='Formation of spermatozoa from spermatogonia in the seminiferous tubules of the testes.';const h=hero.querySelector('h1');if(h)h.textContent='Spermatogenesis';const key=hero.querySelector('.hero-key');if(key)key.textContent='Multiplication • Growth • Maturation • Spermiogenesis • Spermiation';}
    const sheet=document.createElement('section');sheet.id='spermatogenesisSheet';sheet.className='card zoo-spermatogenesis';sheet.dataset.conceptId=route.id;
    sheet.innerHTML=`
      <style>
       .zsp{color:#172033!important;font-size:15px!important;line-height:1.65}.zsp *{box-sizing:border-box}
       .zsp-intro{padding:16px;border-radius:16px;background:linear-gradient(135deg,#eff6ff,#ecfdf5);border:1px solid #bfdbfe}
       .zsp-intro h2{margin:4px 0;color:#1e40af;font-size:23px}.zsp-intro p{margin:0;color:#334155}
       .zsp-core{max-width:520px;margin:14px auto;padding:14px;text-align:center;background:#1e3a8a;color:white;border-radius:15px}
       .zsp-core strong{display:block;font-size:18px}.zsp-flow{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:12px 0}
       .zsp-flow span{padding:8px 10px;border-radius:10px;background:#dbeafe;color:#1e3a8a;font-size:12px;font-weight:750}
       .zsp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
       .zsp-card{padding:12px;border:1px solid #dbe3ee;border-top:5px solid var(--c);border-radius:13px;background:var(--bg);min-width:0}
       .zsp-card h3{margin:0 0 7px;color:var(--c);font-size:15px}.zsp-card p,.zsp-card li{font-size:13px;color:#263445}
       .zsp-card ul{padding-left:18px;margin:5px 0}.zsp-wide{grid-column:1/-1}
       .zsp-table{width:100%;border-collapse:collapse;font-size:13px}.zsp-table th,.zsp-table td{padding:8px;border:1px solid #dbe3ee;text-align:left;vertical-align:top}.zsp-table th{background:#eff6ff;color:#1e40af}
       .zsp-note{padding:12px;margin-top:12px;border-left:5px solid #ea580c;border-radius:10px;background:#fff7ed;color:#7c2d12}
       @media(max-width:620px){.zsp-grid{grid-template-columns:1fr}.zsp-intro h2{font-size:21px}}
      </style>
      <div class="zsp zsp-intro"><span style="font-size:11px;font-weight:800;letter-spacing:1px;color:#1d4ed8">HUMAN REPRODUCTION · NCERT REVISION</span><h2>Spermatogenesis — interactive mind map</h2><p>Trace the formation of haploid sperm from diploid spermatogonia, including hormonal control and sperm structure.</p></div>
      <div class="zsp zsp-core"><strong>SPERMATOGENESIS</strong><span>Seminiferous tubules of testes · begins at puberty</span></div>
      <div class="zsp zsp-flow"><span>Spermatogonium (2n)</span><span>→</span><span>Primary spermatocyte (2n)</span><span>→ Meiosis I →</span><span>2 Secondary spermatocytes (n)</span><span>→ Meiosis II →</span><span>4 Spermatids (n)</span><span>→ Spermiogenesis →</span><span>4 Spermatozoa (n)</span></div>
      <div class="zsp zsp-grid">
       <article class="zsp-card" style="--c:#1d4ed8;--bg:#eff6ff"><h3>1 · Multiplication phase</h3><ul><li>Spermatogonia are diploid (2n) germ cells located near the basement membrane of seminiferous tubules.</li><li>They divide mitotically; some remain as stem cells while others differentiate.</li></ul></article>
       <article class="zsp-card" style="--c:#047857;--bg:#ecfdf5"><h3>2 · Growth phase</h3><ul><li>A selected spermatogonium grows and replicates its DNA.</li><li>It becomes a primary spermatocyte (2n; DNA content 4C).</li></ul></article>
       <article class="zsp-card" style="--c:#7c3aed;--bg:#f5f3ff"><h3>3 · Maturation: meiosis</h3><ul><li>Meiosis I produces two haploid secondary spermatocytes (n; 2C each).</li><li>Meiosis II produces four haploid spermatids (n; 1C each) from one primary spermatocyte.</li></ul></article>
       <article class="zsp-card" style="--c:#c2410c;--bg:#fff7ed"><h3>4 · Spermiogenesis</h3><ul><li>Spermatids differentiate into spermatozoa.</li><li>Nucleus condenses; acrosome and flagellum develop; excess cytoplasm is shed.</li></ul></article>
       <article class="zsp-card" style="--c:#0f766e;--bg:#f0fdfa"><h3>5 · Spermiation</h3><ul><li>Spermatozoa are released from Sertoli cells into the lumen of seminiferous tubules.</li><li>They pass into the tubules' duct system and acquire functional maturity during epididymal passage.</li></ul></article>
       <article class="zsp-card" style="--c:#be123c;--bg:#fff1f2"><h3>Support · Sertoli and Leydig cells</h3><ul><li>Sertoli cells nourish developing germ cells and support spermatogenesis.</li><li>Leydig (interstitial) cells secrete androgens, mainly testosterone.</li></ul></article>
       <article class="zsp-card zsp-wide" style="--c:#4338ca;--bg:#eef2ff"><h3>Hormonal regulation</h3><p>Hypothalamic GnRH stimulates anterior pituitary release of LH and FSH. LH acts on Leydig cells to stimulate androgen secretion. FSH acts on Sertoli cells; together with androgens, it supports spermatogenesis. Sertoli-cell inhibin provides negative feedback, especially on FSH.</p><div class="zsp-flow"><span>Hypothalamus · GnRH</span><span>→</span><span>Anterior pituitary</span><span>→ LH · FSH</span><span>→ Leydig · Sertoli</span><span>→ Spermatogenesis</span></div></article>
       <article class="zsp-card zsp-wide" style="--c:#0369a1;--bg:#f0f9ff"><h3>Sperm structure</h3><ul><li><b>Head:</b> haploid nucleus and acrosome containing enzymes that help sperm penetrate the ovum coverings.</li><li><b>Middle piece:</b> numerous mitochondria provide ATP for movement.</li><li><b>Tail:</b> flagellum enables motility.</li></ul></article>
       <article class="zsp-card zsp-wide" style="--c:#475569;--bg:#f8fafc"><h3>High-yield stage table</h3><table class="zsp-table"><tr><th>Cell / stage</th><th>Ploidy</th><th>Key event</th></tr><tr><td>Spermatogonium</td><td>2n</td><td>Mitosis</td></tr><tr><td>Primary spermatocyte</td><td>2n</td><td>Enters meiosis I</td></tr><tr><td>Secondary spermatocyte</td><td>n</td><td>After meiosis I</td></tr><tr><td>Spermatid</td><td>n</td><td>After meiosis II</td></tr><tr><td>Spermatozoon</td><td>n</td><td>After spermiogenesis</td></tr></table></article>
      </div>
      <div class="zsp zsp-note"><b>NEET quick recall:</b> One primary spermatocyte forms four haploid spermatids. Spermiogenesis = spermatid to spermatozoon; spermiation = release of spermatozoa from Sertoli cells.</div>`;
    main.insertBefore(sheet,main.querySelector('.foot')||null);
  }


  function menstrualCycle(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){hero.style.setProperty('display','block','important');const p=hero.querySelector('p');if(p)p.textContent='The menstrual cycle is a recurring series of ovarian and uterine changes regulated by hypothalamic and pituitary hormones.';const h=hero.querySelector('h1');if(h)h.textContent='Menstrual Cycle';const key=hero.querySelector('.hero-key');if(key)key.textContent='Menstrual • Follicular / Proliferative • Ovulation • Luteal / Secretory';}
    const sheet=document.createElement('section');sheet.id='menstrualCycleSheet';sheet.className='card zoo-menstrual-cycle';sheet.dataset.conceptId=route.id;
    sheet.innerHTML=`
      <style>
       .zmc{color:#172033!important;font-size:14px!important;line-height:1.65}.zmc *{box-sizing:border-box}
       .zmc-intro{padding:16px;border:1px solid #fbcfe8;border-radius:16px;background:linear-gradient(135deg,#fff1f2,#fdf4ff)}
       .zmc-intro h2{margin:5px 0;color:#9d174d;font-size:22px}.zmc-intro p{margin:0;color:#334155}
       .zmc-core{max-width:500px;margin:14px auto;padding:14px;border-radius:15px;background:#831843;color:#fff;text-align:center;border-bottom:5px solid #f9a8d4}
       .zmc-core strong{display:block;font-size:18px}.zmc-core small{color:#fce7f3}
       .zmc-timeline{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:13px 0}
       .zmc-phase{padding:10px 7px;border-radius:11px;text-align:center;background:var(--bg);border-top:5px solid var(--c);min-width:0}
       .zmc-phase b{display:block;color:var(--c);font-size:12px}.zmc-phase span{display:block;color:#334155;font-size:11px}
       .zmc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}
       .zmc-card{min-width:0;padding:12px;border:1px solid var(--line);border-top:5px solid var(--c);border-radius:13px;background:var(--bg)}
       .zmc-card h3{margin:0 0 7px;color:var(--c);font-size:14px}.zmc-card p,.zmc-card li{color:#263445;font-size:12px}
       .zmc-card ul{margin:5px 0;padding-left:18px}.zmc-wide{grid-column:1/-1}
       .zmc-table{width:100%;border-collapse:collapse;font-size:12px}.zmc-table th,.zmc-table td{padding:8px;border:1px solid #e2e8f0;text-align:left;vertical-align:top}.zmc-table th{background:#fff1f2;color:#9d174d}
       .zmc-map{padding:13px;border:1px solid #fbcfe8;border-radius:15px;background:#fffafd}
       .zmc-map-hub{max-width:340px;margin:0 auto 13px;padding:11px;border-radius:12px;background:#831843;color:white;text-align:center}
       .zmc-map-hub b{display:block}.zmc-branches{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
       .zmc-branch{padding:10px;border:1px solid var(--c);border-top:5px solid var(--c);border-radius:12px;background:var(--bg)}
       .zmc-branch h3{margin:0 0 6px;color:var(--c);font-size:13px}
       .zmc-node{display:block;width:100%;margin:6px 0;padding:9px;border:1px solid #e2e8f0;border-radius:9px;background:#fff;color:#263445;text-align:left;cursor:pointer}
       .zmc-node b{display:block;color:var(--c);font-size:12px}.zmc-node small{color:#64748b;font-size:10px}
       .zmc-node[aria-pressed=true]{outline:2px solid var(--c);background:var(--bg)}
       .zmc-detail{margin-top:10px;padding:12px;border:1px solid #fbcfe8;border-left:5px solid #db2777;border-radius:11px;background:#fff}
       .zmc-detail b{display:block;color:#9d174d}.zmc-detail p{margin:4px 0;color:#334155;font-size:12px}
       .zmc-tags{display:flex;flex-wrap:wrap;gap:6px}.zmc-tags span{padding:4px 8px;border-radius:20px;background:#fce7f3;color:#9d174d;font-size:10px;font-weight:800}
       .zmc-note{padding:12px;border-left:5px solid #ea580c;border-radius:10px;background:#fff7ed;color:#7c2d12}
       .zmc-recall details{margin:7px 0;padding:10px;border:1px solid #e2e8f0;border-radius:10px;background:white}
       .zmc-recall summary{color:#9d174d;font-weight:800;cursor:pointer}.zmc-recall p{margin:6px 0 0;color:#334155;font-size:12px}
       @media(max-width:620px){.zmc-grid,.zmc-branches{grid-template-columns:1fr}.zmc-timeline{grid-template-columns:repeat(2,minmax(0,1fr))}.zmc-intro h2{font-size:20px}}
      </style>
      <div class="zmc zmc-intro"><span style="font-size:10px;font-weight:900;letter-spacing:1px;color:#be185d">HUMAN REPRODUCTION · NCERT CONCEPT MAP</span><h2>Menstrual cycle — interactive mind map</h2><p>Follow ovarian events, uterine changes and hormone levels across a typical cycle. The 28-day pattern is an approximate teaching model; real cycle length varies.</p></div>
      <div class="zmc zmc-core"><strong>MENSTRUAL CYCLE</strong><small>Ovary + uterus · coordinated by GnRH, FSH, LH, oestrogen and progesterone</small></div>
      <div class="zmc-timeline">
       <div class="zmc-phase" style="--c:#be185d;--bg:#fff1f2"><b>01 · Menstrual</b><span>About days 1–5</span></div>
       <div class="zmc-phase" style="--c:#2563eb;--bg:#eff6ff"><b>02 · Follicular</b><span>About days 1–13</span></div>
       <div class="zmc-phase" style="--c:#d97706;--bg:#fffbeb"><b>03 · Ovulation</b><span>Near day 14</span></div>
       <div class="zmc-phase" style="--c:#047857;--bg:#ecfdf5"><b>04 · Luteal</b><span>About days 15–28</span></div>
      </div>
      <section class="zmc zmc-map">
       <div class="zmc-map-hub"><b>CYCLIC REPRODUCTIVE CHANGES</b><small>Ovarian cycle ↔ Uterine / endometrial cycle</small></div>
       <div class="zmc-branches">
        <div class="zmc-branch" style="--c:#2563eb;--bg:#eff6ff"><h3>🔵 Follicular phase</h3><button class="zmc-node" data-k="follicle" aria-pressed="true"><b>Follicle development</b><small>FSH supports follicular growth</small></button><button class="zmc-node" data-k="estrogen"><b>Oestrogen secretion</b><small>Growing follicles</small></button></div>
        <div class="zmc-branch" style="--c:#d97706;--bg:#fffbeb"><h3>🟠 Ovulation</h3><button class="zmc-node" data-k="surge"><b>LH surge</b><small>Triggered by sustained high oestrogen</small></button><button class="zmc-node" data-k="release"><b>Secondary oocyte released</b><small>Usually near mid-cycle</small></button></div>
        <div class="zmc-branch" style="--c:#047857;--bg:#ecfdf5"><h3>🟢 Luteal phase</h3><button class="zmc-node" data-k="corpus"><b>Corpus luteum</b><small>Forms from ruptured follicle</small></button><button class="zmc-node" data-k="progesterone"><b>Progesterone</b><small>Maintains secretory endometrium</small></button></div>
        <div class="zmc-branch" style="--c:#be185d;--bg:#fff1f2"><h3>🌸 Menstruation</h3><button class="zmc-node" data-k="shedding"><b>Endometrial shedding</b><small>When ovarian hormones fall</small></button><button class="zmc-node" data-k="noPregnancy"><b>No fertilisation / pregnancy</b><small>Corpus luteum regresses</small></button></div>
       </div>
       <div class="zmc-detail" aria-live="polite"><b id="zmc-title">Follicle development</b><p id="zmc-copy">During the follicular phase, FSH supports growth of ovarian follicles. Developing follicles secrete oestrogens, which promote proliferation of the uterine endometrium.</p><div class="zmc-tags" id="zmc-tags"><span>FSH</span><span>Follicular growth</span><span>Oestrogen</span></div></div>
      </section>
      <div class="zmc zmc-grid">
       <article class="zmc-card" style="--c:#be185d;--line:#fbcfe8;--bg:#fff1f2"><h3>1 · Menstrual phase</h3><ul><li>In a typical 28-day model, bleeding begins on day 1 and lasts around 3–5 days.</li><li>In the absence of pregnancy, the corpus luteum regresses and progesterone and oestrogen levels fall.</li><li>The functional layer of the endometrium breaks down and is shed with blood and tissue fluid.</li></ul></article>
       <article class="zmc-card" style="--c:#2563eb;--line:#bfdbfe;--bg:#eff6ff"><h3>2 · Follicular / proliferative phase</h3><ul><li>FSH stimulates growth of ovarian follicles; one usually becomes the dominant mature follicle.</li><li>Follicular cells secrete oestrogen.</li><li>Oestrogen repairs and thickens the endometrium after menstruation.</li></ul></article>
       <article class="zmc-card" style="--c:#d97706;--line:#fde68a;--bg:#fffbeb"><h3>3 · Ovulatory phase</h3><ul><li>Sustained high oestrogen from the mature follicle produces positive feedback on the hypothalamic–pituitary axis.</li><li>This causes a sharp LH surge, with a smaller FSH rise.</li><li>The LH surge induces ovulation: release of the secondary oocyte from the mature Graafian follicle.</li></ul></article>
       <article class="zmc-card" style="--c:#047857;--line:#a7f3d0;--bg:#ecfdf5"><h3>4 · Luteal / secretory phase</h3><ul><li>The ruptured follicle becomes the corpus luteum.</li><li>Corpus luteum secretes progesterone and some oestrogen.</li><li>Progesterone maintains and makes the endometrium secretory, preparing it for possible implantation.</li></ul></article>
       <article class="zmc-card zmc-wide" style="--c:#7c3aed;--line:#ddd6fe;--bg:#f5f3ff"><h3>Hormonal control pathway</h3><div class="zmc-timeline"><div class="zmc-phase" style="--c:#7c3aed;--bg:#f5f3ff"><b>Hypothalamus</b><span>GnRH</span></div><div class="zmc-phase" style="--c:#2563eb;--bg:#eff6ff"><b>Anterior pituitary</b><span>FSH + LH</span></div><div class="zmc-phase" style="--c:#d97706;--bg:#fffbeb"><b>Ovary</b><span>Oestrogen + progesterone</span></div><div class="zmc-phase" style="--c:#047857;--bg:#ecfdf5"><b>Uterus</b><span>Endometrial changes</span></div></div><p>GnRH stimulates pituitary gonadotropin secretion. FSH promotes follicular growth; LH supports ovulation and corpus-luteum formation. Ovarian steroids regulate the endometrium and feed back on the hypothalamus and pituitary.</p></article>
       <article class="zmc-card zmc-wide" style="--c:#475569;--line:#cbd5e1;--bg:#f8fafc"><h3>Ovarian events and uterine events compared</h3><table class="zmc-table"><tr><th>Approx. timing</th><th>Ovary</th><th>Uterus</th><th>Dominant hormone pattern</th></tr><tr><td>Days 1–5</td><td>Early follicular development</td><td>Menstrual shedding</td><td>Oestrogen and progesterone low</td></tr><tr><td>Days 6–13</td><td>Follicle grows; dominant follicle develops</td><td>Proliferative repair and thickening</td><td>Oestrogen rises</td></tr><tr><td>Near day 14</td><td>Ovulation</td><td>Endometrium remains proliferated</td><td>LH surge</td></tr><tr><td>Days 15–28</td><td>Corpus luteum active</td><td>Secretory endometrium</td><td>Progesterone high</td></tr></table></article>
       <article class="zmc-card" style="--c:#0f766e;--line:#99f6e4;--bg:#f0fdfa"><h3>If fertilisation does not occur</h3><ul><li>Corpus luteum degenerates.</li><li>Progesterone and oestrogen decrease.</li><li>Endometrium is shed and a new cycle begins.</li></ul></article>
       <article class="zmc-card" style="--c:#a16207;--line:#fde68a;--bg:#fffbeb"><h3>If pregnancy is established</h3><ul><li>The early embryo produces hCG after implantation.</li><li>hCG maintains the corpus luteum in early pregnancy.</li><li>Progesterone remains supported and menstruation does not occur.</li></ul></article>
       <article class="zmc-card zmc-wide" style="--c:#ea580c;--line:#fed7aa;--bg:#fff7ed"><h3>NEET high-yield distinctions</h3><div class="zmc-note"><b>LH surge triggers ovulation.</b> Progesterone from the corpus luteum maintains the secretory endometrium. Menstruation follows the fall in ovarian steroid hormones when pregnancy has not occurred. Ovulation is not guaranteed to occur on day 14 in every person or every cycle.</div></article>
       <section class="zmc-card zmc-wide zmc-recall" style="--c:#9d174d;--line:#fbcfe8;--bg:#fff"><h3>🧠 Active recall — tap to reveal</h3><details><summary>Which hormone surge triggers ovulation?</summary><p>The LH surge.</p></details><details><summary>Which hormone is dominant in the luteal phase?</summary><p>Progesterone, secreted mainly by the corpus luteum.</p></details><details><summary>What causes menstruation when pregnancy does not occur?</summary><p>Regression of the corpus luteum and the resulting fall in progesterone and oestrogen.</p></details><details><summary>What does FSH do during the follicular phase?</summary><p>It supports growth and development of ovarian follicles.</p></details><details><summary>What maintains the corpus luteum in early pregnancy?</summary><p>Human chorionic gonadotropin (hCG) from the early embryo after implantation.</p></details></section>
      </div>`;
    const details={
      follicle:['Follicle development','FSH from the anterior pituitary supports development of ovarian follicles. A dominant follicle typically matures and contains the secondary oocyte that may be released at ovulation.',['FSH','Follicular growth','Dominant follicle']],
      estrogen:['Oestrogen secretion','Growing ovarian follicles secrete oestrogens. These stimulate proliferation and thickening of the endometrium and, when sustained at high levels, contribute to the positive feedback that triggers the LH surge.',['Growing follicles','Endometrial proliferation','Positive feedback']],
      surge:['LH surge','Sustained high oestrogen from the mature follicle causes positive feedback on the hypothalamic–pituitary axis. The resulting sharp LH surge triggers ovulation.',['Positive feedback','LH peak','Ovulation']],
      release:['Ovulation','The mature Graafian follicle ruptures and releases a secondary oocyte, usually near the middle of a typical cycle. Timing varies between individuals and cycles.',['Secondary oocyte','Graafian follicle','Mid-cycle']],
      corpus:['Corpus luteum','After ovulation, the ruptured follicle is transformed into the corpus luteum. It secretes progesterone and some oestrogen during the luteal phase.',['Post-ovulatory follicle','Luteal phase','Progesterone']],
      progesterone:['Progesterone','Progesterone from the corpus luteum converts the endometrium into a secretory state and helps maintain it for possible implantation. If pregnancy does not occur, progesterone falls as the corpus luteum regresses.',['Corpus luteum','Secretory endometrium','Implantation readiness']],
      shedding:['Menstrual shedding','When the corpus luteum regresses, progesterone and oestrogen levels decline. The functional layer of the endometrium breaks down and is shed as menstrual flow.',['Hormone withdrawal','Endometrial shedding']],
      noPregnancy:['No fertilisation / pregnancy','Without pregnancy, the corpus luteum is not maintained and degenerates. Ovarian steroid levels fall, leading to menstruation and the start of another cycle.',['Corpus luteum regression','Oestrogen falls','Progesterone falls']]
    };
    sheet.querySelectorAll('.zmc-node').forEach(btn=>btn.addEventListener('click',()=>{
      sheet.querySelectorAll('.zmc-node').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      const d=details[btn.dataset.k];sheet.querySelector('#zmc-title').textContent=d[0];sheet.querySelector('#zmc-copy').textContent=d[1];sheet.querySelector('#zmc-tags').innerHTML=d[2].map(t=>'<span>'+t+'</span>').join('');
    }));
    main.insertBefore(sheet,main.querySelector('.foot')||null);
  }


  function hormonalRegulationMenstrualCycle(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){hero.style.setProperty('display','block','important');const h=hero.querySelector('h1');if(h)h.textContent='Hormonal Regulation of Menstrual Cycle';const p=hero.querySelector('p');if(p)p.textContent='Trace the hypothalamic–pituitary–ovarian axis and the feedback loops that coordinate follicular growth, ovulation and the luteal phase.';const k=hero.querySelector('.hero-key');if(k)k.textContent='GnRH → FSH / LH → ovarian hormones → feedback';}
    const sheet=document.createElement('section');sheet.className='card zhr-page';sheet.dataset.conceptId=route.id;
    sheet.innerHTML=`
    <style>
    .zhr{color:#172033;font-size:14px;line-height:1.65}.zhr *{box-sizing:border-box}.zhr-intro{padding:15px;border-radius:15px;background:linear-gradient(135deg,#eff6ff,#fdf2f8);border:1px solid #c7d2fe}.zhr-intro h2{margin:4px 0;color:#4338ca}.zhr-hub{margin:13px auto;padding:13px;max-width:430px;border-radius:14px;background:#312e81;color:#fff;text-align:center}.zhr-hub b{display:block;font-size:17px}.zhr-flow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:12px 0}.zhr-step{padding:10px 6px;border-radius:10px;background:var(--bg);border-top:4px solid var(--c);text-align:center}.zhr-step b{display:block;color:var(--c);font-size:12px}.zhr-step span{font-size:11px;color:#334155}.zhr-branches{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.zhr-branch{padding:10px;border-radius:12px;background:var(--bg);border:1px solid var(--line);border-top:5px solid var(--c)}.zhr-branch h3{margin:0 0 7px;color:var(--c);font-size:13px}.zhr-node{display:block;width:100%;margin:6px 0;padding:9px;border:1px solid #dbe3ee;border-radius:9px;background:#fff;text-align:left;cursor:pointer;color:#1e293b}.zhr-node b{display:block;color:var(--c);font-size:12px}.zhr-node small{font-size:10px;color:#64748b}.zhr-node[aria-pressed=true]{outline:2px solid var(--c);background:var(--bg)}.zhr-detail{margin-top:10px;padding:12px;border-left:5px solid #4f46e5;border-radius:10px;background:#eef2ff}.zhr-detail b{color:#3730a3}.zhr-detail p{margin:4px 0;color:#334155}.zhr-tags{display:flex;gap:6px;flex-wrap:wrap}.zhr-tags span{padding:3px 8px;border-radius:20px;background:#e0e7ff;color:#3730a3;font-size:10px;font-weight:800}.zhr-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-top:12px}.zhr-card{padding:12px;border:1px solid var(--line);border-top:4px solid var(--c);border-radius:12px;background:var(--bg)}.zhr-card h3{margin:0 0 6px;color:var(--c);font-size:13px}.zhr-card p,.zhr-card li{font-size:12px;color:#334155}.zhr-card ul{padding-left:18px;margin:4px 0}.zhr-wide{grid-column:1/-1}.zhr-table{width:100%;border-collapse:collapse;font-size:12px}.zhr-table td,.zhr-table th{padding:7px;border:1px solid #dbe3ee;text-align:left;vertical-align:top}.zhr-table th{background:#eef2ff;color:#3730a3}.zhr-note{padding:11px;border-left:5px solid #ea580c;border-radius:9px;background:#fff7ed;color:#7c2d12}@media(max-width:620px){.zhr-flow{grid-template-columns:repeat(2,minmax(0,1fr))}.zhr-branches,.zhr-grid{grid-template-columns:1fr}}
    </style>
    <div class="zhr zhr-intro"><small><b>HUMAN REPRODUCTION · HORMONE CONTROL</b></small><h2>Hormonal regulation — interactive mind map</h2><p>Hormones coordinate the ovarian cycle with cyclic changes in the endometrium. Explore the control pathway, feedback switches and phase-wise hormone pattern.</p></div>
    <div class="zhr zhr-hub"><b>HYPOTHALAMUS–PITUITARY–OVARIAN AXIS</b><small>Pulse signal → gonadotropins → ovarian steroids → feedback</small></div>
    <div class="zhr-flow">
      <div class="zhr-step" style="--c:#7c3aed;--bg:#f5f3ff"><b>Hypothalamus</b><span>GnRH</span></div>
      <div class="zhr-step" style="--c:#2563eb;--bg:#eff6ff"><b>Anterior pituitary</b><span>FSH + LH</span></div>
      <div class="zhr-step" style="--c:#db2777;--bg:#fdf2f8"><b>Ovary</b><span>Oestrogen + progesterone</span></div>
      <div class="zhr-step" style="--c:#047857;--bg:#ecfdf5"><b>Target</b><span>Ovary + endometrium</span></div>
    </div>
    <section class="zhr zhr-branches">
      <div class="zhr-branch" style="--c:#2563eb;--line:#bfdbfe;--bg:#eff6ff"><h3>🔵 FOLLICULAR PHASE</h3><button class="zhr-node" data-k="fsh" aria-pressed="true"><b>FSH</b><small>Follicle recruitment and growth</small></button><button class="zhr-node" data-k="estrogen"><b>Oestrogen rises</b><small>Granulosa / growing follicle</small></button><button class="zhr-node" data-k="negative"><b>Negative feedback</b><small>Moderate steroid levels restrain FSH / LH</small></button></div>
      <div class="zhr-branch" style="--c:#d97706;--line:#fde68a;--bg:#fffbeb"><h3>🟠 OVULATORY SWITCH</h3><button class="zhr-node" data-k="positive"><b>Positive feedback</b><small>Sustained high oestrogen</small></button><button class="zhr-node" data-k="lh"><b>LH surge</b><small>Sharp rise; smaller FSH rise</small></button><button class="zhr-node" data-k="ovulation"><b>Ovulation</b><small>Rupture of mature Graafian follicle</small></button></div>
      <div class="zhr-branch" style="--c:#047857;--line:#a7f3d0;--bg:#ecfdf5"><h3>🟢 LUTEAL PHASE</h3><button class="zhr-node" data-k="corpus"><b>Corpus luteum</b><small>Forms after ovulation</small></button><button class="zhr-node" data-k="progesterone"><b>Progesterone</b><small>Secretory endometrium</small></button><button class="zhr-node" data-k="feedback"><b>Negative feedback</b><small>FSH and LH are suppressed</small></button></div>
      <div class="zhr-branch" style="--c:#be185d;--line:#fbcfe8;--bg:#fff1f2"><h3>🌸 IF NO PREGNANCY</h3><button class="zhr-node" data-k="regression"><b>Corpus luteum regresses</b><small>No embryonic hCG rescue</small></button><button class="zhr-node" data-k="withdrawal"><b>Steroid withdrawal</b><small>Progesterone + oestrogen fall</small></button><button class="zhr-node" data-k="menses"><b>Menstruation</b><small>Functional endometrium shed</small></button></div>
      <div class="zhr-detail zhr-wide" aria-live="polite"><b id="zhr-title">FSH — follicular growth</b><p id="zhr-copy">FSH from the anterior pituitary supports the growth and maturation of ovarian follicles. Developing follicles produce oestrogen.</p><div class="zhr-tags" id="zhr-tags"><span>Anterior pituitary</span><span>Follicles</span><span>Oestrogen</span></div></div>
    </section>
    <div class="zhr zhr-grid">
      <article class="zhr-card zhr-wide" style="--c:#4338ca;--line:#c7d2fe;--bg:#eef2ff"><h3>Feedback regulation — the key concept</h3><ul><li><b>Most of the cycle:</b> ovarian oestrogen and progesterone exert negative feedback on the hypothalamus and anterior pituitary, limiting GnRH / gonadotropin output.</li><li><b>Pre-ovulatory switch:</b> sustained high oestrogen from the mature dominant follicle switches to positive feedback, producing the sharp LH surge and a smaller FSH surge.</li><li><b>After ovulation:</b> corpus-luteum progesterone (with oestrogen) restores negative feedback and supports the secretory endometrium.</li></ul></article>
      <article class="zhr-card" style="--c:#2563eb;--line:#bfdbfe;--bg:#eff6ff"><h3>FSH — follicle stimulating hormone</h3><ul><li>Secreted by anterior pituitary.</li><li>Stimulates growth and maturation of ovarian follicles.</li><li>Growing follicles secrete oestrogen.</li></ul></article>
      <article class="zhr-card" style="--c:#d97706;--line:#fde68a;--bg:#fffbeb"><h3>LH — luteinising hormone</h3><ul><li>Anterior pituitary hormone.</li><li>Mid-cycle LH surge triggers ovulation.</li><li>Promotes formation and function of corpus luteum.</li></ul></article>
      <article class="zhr-card" style="--c:#db2777;--line:#fbcfe8;--bg:#fdf2f8"><h3>Oestrogen</h3><ul><li>Mainly secreted by growing ovarian follicles.</li><li>Promotes proliferative growth of endometrium.</li><li>Sustained high pre-ovulatory level causes positive feedback.</li></ul></article>
      <article class="zhr-card" style="--c:#047857;--line:#a7f3d0;--bg:#ecfdf5"><h3>Progesterone</h3><ul><li>Secreted mainly by corpus luteum after ovulation.</li><li>Promotes and maintains secretory endometrium.</li><li>With oestrogen, exerts negative feedback during luteal phase.</li></ul></article>
      <article class="zhr-card zhr-wide" style="--c:#475569;--line:#cbd5e1;--bg:#f8fafc"><h3>Phase-wise hormone pattern</h3><table class="zhr-table"><tr><th>Phase</th><th>FSH / LH</th><th>Ovarian hormones</th><th>Major event</th></tr><tr><td>Early follicular</td><td>FSH supports follicles; LH at basal level</td><td>Oestrogen and progesterone low initially</td><td>Follicular recruitment</td></tr><tr><td>Late follicular</td><td>Gonadotropins respond to feedback; LH surge develops</td><td>Oestrogen rises markedly</td><td>Positive feedback switch</td></tr><tr><td>Ovulation</td><td>Sharp LH surge; smaller FSH surge</td><td>Oestrogen high before surge</td><td>Oocyte released</td></tr><tr><td>Luteal</td><td>FSH and LH restrained</td><td>Progesterone high; oestrogen moderate</td><td>Secretory endometrium</td></tr><tr><td>Late luteal, no pregnancy</td><td>Feedback restraint lifts as steroids fall</td><td>Progesterone and oestrogen decline</td><td>Menstruation follows</td></tr></table></article>
      <article class="zhr-card" style="--c:#0f766e;--line:#99f6e4;--bg:#f0fdfa"><h3>When pregnancy begins</h3><p>After implantation, embryonic hCG supports the corpus luteum in early pregnancy. Progesterone secretion is maintained until placental steroid production becomes sufficient.</p></article>
      <article class="zhr-card" style="--c:#a16207;--line:#fde68a;--bg:#fffbeb"><h3>NEET high-yield points</h3><ul><li>FSH → follicular growth.</li><li>LH surge → ovulation.</li><li>Corpus luteum → progesterone.</li><li>Progesterone → secretory endometrium.</li><li>Fall in ovarian steroids → menstruation.</li></ul></article>
      <article class="zhr-card zhr-wide" style="--c:#0f766e;--line:#99f6e4;--bg:#f0fdfa"><h3>🧠 Active recall — tap to reveal</h3><details><summary>Which pituitary hormone triggers ovulation?</summary><p>The LH surge.</p></details><details><summary>What causes the LH surge?</summary><p>Sustained high oestrogen from the mature follicle produces positive feedback on the hypothalamic–pituitary axis.</p></details><details><summary>Which hormone dominates the luteal phase?</summary><p>Progesterone from the corpus luteum.</p></details><details><summary>What causes menstruation if pregnancy does not occur?</summary><p>Corpus-luteum regression and the resulting fall in progesterone and oestrogen.</p></details></article>
    </div>`;
    const d={
      fsh:['FSH — follicle growth','Anterior-pituitary FSH supports recruitment and growth of ovarian follicles. Growing follicles then secrete oestrogen.',['FSH','Follicular phase','Follicle maturation']],
      estrogen:['Oestrogen — proliferative signal','Oestrogen from growing follicles stimulates repair and proliferation of the endometrium. At sustained high pre-ovulatory levels, it switches to positive feedback.',['Ovarian follicle','Endometrium','Feedback']],
      negative:['Negative feedback','At low-to-moderate levels, ovarian steroids restrain hypothalamic GnRH and pituitary gonadotropin secretion. This helps regulate FSH and LH during most of the cycle.',['GnRH','FSH','LH']],
      positive:['Positive feedback — pre-ovulatory switch','Sustained high oestrogen from the mature follicle produces positive feedback on the hypothalamic–pituitary axis, leading to the LH surge.',['High oestrogen','Positive feedback','LH surge']],
      lh:['LH surge','A sharp mid-cycle rise in LH, accompanied by a smaller FSH rise, triggers ovulation and supports luteinisation of the ruptured follicle.',['Anterior pituitary','Mid-cycle','Ovulation']],
      ovulation:['Ovulation','The LH surge induces rupture of the mature Graafian follicle and release of the secondary oocyte. Ovulation is near mid-cycle in a typical 28-day model, but timing varies.',['Graafian follicle','Secondary oocyte','LH']],
      corpus:['Corpus luteum','The ruptured follicle transforms into the corpus luteum, which secretes progesterone and some oestrogen during the luteal phase.',['Luteal phase','Progesterone','Oestrogen']],
      progesterone:['Progesterone','Secreted mainly by the corpus luteum, progesterone promotes and maintains a secretory endometrium suitable for possible implantation.',['Corpus luteum','Secretory endometrium']],
      feedback:['Luteal negative feedback','Progesterone together with oestrogen suppresses GnRH and gonadotropin secretion, limiting new follicular recruitment during the luteal phase.',['Progesterone','Oestrogen','Negative feedback']],
      regression:['Corpus-luteum regression','If pregnancy does not occur, the corpus luteum regresses because it is not maintained by embryonic hCG.',['No hCG rescue','Luteolysis']],
      withdrawal:['Ovarian steroid withdrawal','Regression of the corpus luteum causes progesterone and oestrogen levels to fall, removing hormonal support for the functional endometrium.',['Progesterone falls','Oestrogen falls']],
      menses:['Menstruation','The fall in ovarian steroid hormones causes breakdown and shedding of the functional layer of the endometrium. A new cycle begins.',['Hormone withdrawal','Endometrial shedding']]
    };
    sheet.querySelectorAll('.zhr-node').forEach(btn=>btn.addEventListener('click',()=>{sheet.querySelectorAll('.zhr-node').forEach(n=>n.setAttribute('aria-pressed',String(n===btn)));const x=d[btn.dataset.k];sheet.querySelector('#zhr-title').textContent=x[0];sheet.querySelector('#zhr-copy').textContent=x[1];sheet.querySelector('#zhr-tags').innerHTML=x[2].map(t=>'<span>'+t+'</span>').join('');}));
    main.insertBefore(sheet,main.querySelector('.foot')||null);
  }


  function fertilisation(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){hero.style.setProperty('display','block','important');const h=hero.querySelector('h1');if(h)h.textContent='Fertilisation';const p=hero.querySelector('p');if(p)p.textContent='Follow sperm transport, capacitation, acrosomal reaction, membrane fusion and formation of the diploid zygote.';const k=hero.querySelector('.hero-key');if(k)k.textContent='Ampullary–isthmic junction • Acrosome reaction • Syngamy';}
    const sheet=document.createElement('section');sheet.className='card zoo-fert-page';sheet.dataset.conceptId=route.id;
    sheet.innerHTML=`
    <style>
    .zft{color:#172033;font-size:14px;line-height:1.65}.zft *{box-sizing:border-box}.zft-intro{padding:14px;border:1px solid #bfdbfe;border-radius:15px;background:linear-gradient(135deg,#eff6ff,#fdf2f8)}.zft-intro h2{margin:4px 0;color:#1d4ed8;font-size:21px}.zft-hub{max-width:440px;margin:12px auto;padding:13px;border-radius:14px;background:#1e3a8a;color:#fff;text-align:center}.zft-hub b{display:block;font-size:17px}.zft-flow{display:grid;grid-template-columns:1fr;gap:8px;margin:12px 0}.zft-step{display:grid;grid-template-columns:36px minmax(0,1fr);gap:9px;align-items:center;padding:10px;border:1px solid var(--line);border-left:5px solid var(--c);border-radius:11px;background:var(--bg)}.zft-num{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--c);color:white;font-weight:900}.zft-step b{display:block;color:var(--c);font-size:13px}.zft-step small{display:block;color:#475569;font-size:11px}.zft-grid{display:grid;grid-template-columns:1fr;gap:9px;margin-top:12px}.zft-card{min-width:0;padding:12px;border:1px solid var(--line);border-top:4px solid var(--c);border-radius:12px;background:var(--bg)}.zft-card h3{margin:0 0 6px;color:var(--c);font-size:14px}.zft-card p,.zft-card li{font-size:12px;color:#334155}.zft-card ul{padding-left:18px;margin:5px 0}.zft-node{display:block;width:100%;margin:6px 0;padding:10px;border:1px solid #dbeafe;border-radius:10px;background:#fff;text-align:left;color:#1e293b;cursor:pointer}.zft-node b{display:block;color:#1d4ed8;font-size:12px}.zft-node small{color:#64748b;font-size:11px}.zft-node[aria-pressed=true]{outline:2px solid #2563eb;background:#eff6ff}.zft-detail{margin-top:10px;padding:12px;border-left:5px solid #2563eb;border-radius:10px;background:#eff6ff}.zft-detail b{color:#1e40af}.zft-detail p{margin:4px 0;color:#334155;font-size:12px}.zft-tags{display:flex;flex-wrap:wrap;gap:5px}.zft-tags span{padding:3px 8px;border-radius:20px;background:#dbeafe;color:#1e40af;font-size:10px;font-weight:800}.zft-table-wrap{overflow-x:auto;max-width:100%}.zft-table{width:100%;min-width:440px;border-collapse:collapse;font-size:12px}.zft-table td,.zft-table th{padding:8px;border:1px solid #dbe3ee;text-align:left;vertical-align:top}.zft-table th{background:#eff6ff;color:#1e40af}.zft-note{padding:11px;border-left:5px solid #ea580c;border-radius:9px;background:#fff7ed;color:#7c2d12}.zft-recall details{margin:7px 0;padding:10px;border:1px solid #dbe3ee;border-radius:9px;background:white}.zft-recall summary{font-weight:800;color:#1e40af;cursor:pointer}.zft-recall p{font-size:12px;color:#334155}@media(min-width:680px){.zft-flow{grid-template-columns:repeat(2,minmax(0,1fr))}.zft-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.zft-wide{grid-column:1/-1}.zft-intro h2{font-size:24px}}@media(max-width:380px){.zft-intro h2{font-size:19px}.zft-step{padding:9px}.zft-card{padding:10px}}
    </style>
    <div class="zft zft-intro"><small><b>HUMAN REPRODUCTION · MOBILE-FIRST CONCEPT MAP</b></small><h2>Fertilisation in Humans</h2><p>Fertilisation is the fusion of a haploid male gamete and a haploid female gamete to form a diploid zygote. In humans, it normally occurs at the ampullary–isthmic junction of the oviduct.</p></div>
    <div class="zft zft-hub"><b>SPERM (n) + SECONDARY OOCYTE (n)</b><small>Gamete recognition → fusion → diploid zygote (2n)</small></div>
    <div class="zft zft-flow">
      <div class="zft-step" style="--c:#2563eb;--line:#bfdbfe;--bg:#eff6ff"><span class="zft-num">1</span><div><b>Site of fertilisation</b><small>Ampullary–isthmic junction of the fallopian tube.</small></div></div>
      <div class="zft-step" style="--c:#7c3aed;--line:#ddd6fe;--bg:#f5f3ff"><span class="zft-num">2</span><div><b>Sperm transport and capacitation</b><small>Sperm travel through female reproductive tract and undergo functional maturation (capacitation).</small></div></div>
      <div class="zft-step" style="--c:#d97706;--line:#fde68a;--bg:#fffbeb"><span class="zft-num">3</span><div><b>Acrosomal reaction</b><small>Enzymes released from the acrosome help sperm penetrate the egg coverings.</small></div></div>
      <div class="zft-step" style="--c:#db2777;--line:#fbcfe8;--bg:#fdf2f8"><span class="zft-num">4</span><div><b>Membrane fusion</b><small>Sperm and secondary-oocyte plasma membranes fuse; sperm contents enter the oocyte.</small></div></div>
      <div class="zft-step" style="--c:#047857;--line:#a7f3d0;--bg:#ecfdf5"><span class="zft-num">5</span><div><b>Completion of meiosis II</b><small>Sperm entry triggers the secondary oocyte to complete meiosis II, producing the ovum and second polar body.</small></div></div>
      <div class="zft-step" style="--c:#be185d;--line:#fbcfe8;--bg:#fff1f2"><span class="zft-num">6</span><div><b>Block to polyspermy</b><small>Cortical reaction modifies the zona pellucida and helps prevent entry of additional sperm.</small></div></div>
      <div class="zft-step" style="--c:#0f766e;--line:#99f6e4;--bg:#f0fdfa"><span class="zft-num">7</span><div><b>Syngamy and zygote</b><small>Male and female haploid genetic material combine, restoring diploidy (2n).</small></div></div>
    </div>
    <section class="zft zft-card" style="--c:#4338ca;--line:#c7d2fe;--bg:#eef2ff"><h3>🧠 Tap a stage to revise</h3><div class="zft-grid">
      <button class="zft-node" data-k="site" aria-pressed="true"><b>📍 Ampullary–isthmic junction</b><small>Where fertilisation normally takes place</small></button>
      <button class="zft-node" data-k="capacitation"><b>✨ Capacitation</b><small>Functional maturation of sperm</small></button>
      <button class="zft-node" data-k="acrosome"><b>🔓 Acrosomal reaction</b><small>Penetration of egg coverings</small></button>
      <button class="zft-node" data-k="fusion"><b>🔗 Membrane fusion</b><small>Sperm–oocyte membrane interaction</small></button>
      <button class="zft-node" data-k="meiosis"><b>🧬 Meiosis II completion</b><small>Secondary oocyte becomes ovum</small></button>
      <button class="zft-node" data-k="cortical"><b>🛡️ Cortical reaction</b><small>Prevents polyspermy</small></button>
      <button class="zft-node" data-k="zygote"><b>🌱 Zygote formation</b><small>Diploid chromosome complement</small></button>
    </div><div class="zft-detail" aria-live="polite"><b id="zft-title">Site of fertilisation</b><p id="zft-copy">Fertilisation normally occurs at the ampullary–isthmic junction of the fallopian tube. The oocyte and sperm must be present in this region at the same time.</p><div class="zft-tags" id="zft-tags"><span>Oviduct</span><span>Ampulla</span><span>Isthmus</span></div></div></section>
    <div class="zft zft-grid">
      <article class="zft-card" style="--c:#2563eb;--line:#bfdbfe;--bg:#eff6ff"><h3>Male gamete contribution</h3><ul><li>Delivers the paternal haploid set of chromosomes.</li><li>Acrosome contains enzymes involved in penetration of egg coverings.</li><li>Entry of sperm triggers events that allow the oocyte to complete meiosis II.</li></ul></article>
      <article class="zft-card" style="--c:#be185d;--line:#fbcfe8;--bg:#fff1f2"><h3>Female gamete at fertilisation</h3><ul><li>The cell released at ovulation is a secondary oocyte arrested at metaphase II.</li><li>It is surrounded by zona pellucida and corona radiata.</li><li>It completes meiosis II after sperm entry.</li></ul></article>
      <article class="zft-card zft-wide" style="--c:#475569;--line:#cbd5e1;--bg:#f8fafc"><h3>Key terms compared</h3><div class="zft-table-wrap"><table class="zft-table"><tr><th>Term</th><th>Meaning</th></tr><tr><td>Capacitation</td><td>Functional changes sperm undergo in the female reproductive tract that enable fertilising ability.</td></tr><tr><td>Acrosomal reaction</td><td>Release of acrosomal contents that assist penetration of egg coverings.</td></tr><tr><td>Polyspermy</td><td>Entry of more than one sperm; normally prevented by oocyte activation and zona changes.</td></tr><tr><td>Syngamy</td><td>Union of male and female haploid genetic material to restore diploidy.</td></tr><tr><td>Zygote</td><td>The diploid cell formed after fertilisation.</td></tr></table></div></article>
      <article class="zft-card zft-wide" style="--c:#ea580c;--line:#fed7aa;--bg:#fff7ed"><h3>🎯 NEET quick recall</h3><div class="zft-note"><b>Remember:</b> Fertilisation site = ampullary–isthmic junction. Ovulated cell = secondary oocyte (metaphase II). Sperm entry triggers completion of meiosis II. Fusion of haploid genetic material restores diploidy (2n).</div></article>
      <article class="zft-card zft-wide zft-recall" style="--c:#0f766e;--line:#99f6e4;--bg:#f0fdfa"><h3>Active recall — tap to reveal</h3><details><summary>Where does fertilisation normally occur?</summary><p>At the ampullary–isthmic junction of the fallopian tube.</p></details><details><summary>Which cell is released at ovulation?</summary><p>A secondary oocyte arrested at metaphase II.</p></details><details><summary>What triggers completion of meiosis II?</summary><p>Entry of a sperm into the secondary oocyte.</p></details><details><summary>What is polyspermy?</summary><p>Entry of more than one sperm into the oocyte; normal protective reactions prevent it.</p></details><details><summary>What is the chromosome state of the zygote?</summary><p>Diploid (2n), with maternal and paternal haploid sets.</p></details></article>
    </div>`;
    const info={
      site:['Site of fertilisation','Fertilisation normally occurs at the ampullary–isthmic junction of the fallopian tube.',['Oviduct','Ampulla','Isthmus']],
      capacitation:['Capacitation','Sperm undergo functional and membrane changes within the female reproductive tract. These changes enable the sperm to respond to the egg coverings and acquire fertilising capacity.',['Female tract','Sperm maturation']],
      acrosome:['Acrosomal reaction','When sperm interacts with the egg coverings, the acrosome releases enzymes that assist penetration through the corona radiata and zona pellucida.',['Acrosome','Enzymes','Zona pellucida']],
      fusion:['Membrane fusion','The plasma membrane of the sperm fuses with the oocyte plasma membrane. Sperm contents enter the oocyte and activate events leading to completion of meiosis II.',['Sperm membrane','Oolemma','Oocyte activation']],
      meiosis:['Completion of meiosis II','The ovulated secondary oocyte is arrested at metaphase II. Sperm entry triggers completion of meiosis II, producing the mature ovum and the second polar body.',['Metaphase II','Ovum','Second polar body']],
      cortical:['Cortical reaction and block to polyspermy','Oocyte activation causes cortical granule contents to modify the zona pellucida, helping prevent additional sperm from entering.',['Cortical granules','Zona reaction','Monospermy']],
      zygote:['Zygote formation','The maternal and paternal haploid genetic material unite, restoring the diploid chromosome number. The resulting zygote begins cleavage.',['n + n','2n','Cleavage']]
    };
    sheet.querySelectorAll('.zft-node').forEach(btn=>btn.addEventListener('click',()=>{sheet.querySelectorAll('.zft-node').forEach(n=>n.setAttribute('aria-pressed',String(n===btn)));const d=info[btn.dataset.k];sheet.querySelector('#zft-title').textContent=d[0];sheet.querySelector('#zft-copy').textContent=d[1];sheet.querySelector('#zft-tags').innerHTML=d[2].map(t=>'<span>'+t+'</span>').join('');}));
    main.insertBefore(sheet,main.querySelector('.foot')||null);
  }


  function cleavageBlastocyst(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){hero.style.setProperty('display','block','important');const h=hero.querySelector('h1');if(h)h.textContent='Cleavage and Blastocyst Formation';const p=hero.querySelector('p');if(p)p.textContent='Follow early embryonic development from zygote cleavage through morula formation, blastocyst differentiation and hatching.';const k=hero.querySelector('.hero-key');if(k)k.textContent='Zygote → 2 / 4 / 8 cells → Morula → Blastocyst';}
    const sheet=document.createElement('section');sheet.className='card zoo-cleavage-page';sheet.dataset.conceptId=route.id;
    sheet.innerHTML=`
    <style>
    .zcb{color:#172033;font-size:14px;line-height:1.65}.zcb *{box-sizing:border-box}.zcb-intro{padding:14px;border:1px solid #bfdbfe;border-radius:15px;background:linear-gradient(135deg,#eff6ff,#f5f3ff)}.zcb-intro h2{margin:4px 0;color:#1d4ed8;font-size:21px}.zcb-hub{max-width:430px;margin:12px auto;padding:13px;border-radius:14px;background:#1e3a8a;color:#fff;text-align:center}.zcb-hub b{display:block;font-size:17px}.zcb-flow{display:grid;grid-template-columns:1fr;gap:8px;margin:12px 0}.zcb-step{display:grid;grid-template-columns:36px minmax(0,1fr);gap:9px;align-items:center;padding:10px;border:1px solid var(--line);border-left:5px solid var(--c);border-radius:11px;background:var(--bg)}.zcb-num{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--c);color:#fff;font-weight:900}.zcb-step b{display:block;color:var(--c);font-size:13px}.zcb-step small{display:block;color:#475569;font-size:11px}.zcb-grid{display:grid;grid-template-columns:1fr;gap:9px;margin-top:12px}.zcb-card{min-width:0;padding:12px;border:1px solid var(--line);border-top:4px solid var(--c);border-radius:12px;background:var(--bg)}.zcb-card h3{margin:0 0 6px;color:var(--c);font-size:14px}.zcb-card p,.zcb-card li{font-size:12px;color:#334155}.zcb-card ul{padding-left:18px;margin:5px 0}.zcb-wide{grid-column:1/-1}.zcb-node{display:block;width:100%;margin:6px 0;padding:10px;border:1px solid #dbeafe;border-radius:10px;background:#fff;text-align:left;color:#1e293b;cursor:pointer}.zcb-node b{display:block;color:#1d4ed8;font-size:12px}.zcb-node small{color:#64748b;font-size:11px}.zcb-node[aria-pressed=true]{outline:2px solid #2563eb;background:#eff6ff}.zcb-detail{margin-top:10px;padding:12px;border-left:5px solid #2563eb;border-radius:10px;background:#eff6ff}.zcb-detail b{color:#1e40af}.zcb-detail p{margin:4px 0;color:#334155;font-size:12px}.zcb-tags{display:flex;flex-wrap:wrap;gap:5px}.zcb-tags span{padding:3px 8px;border-radius:20px;background:#dbeafe;color:#1e40af;font-size:10px;font-weight:800}.zcb-table-wrap{overflow-x:auto;max-width:100%}.zcb-table{width:100%;min-width:420px;border-collapse:collapse;font-size:12px}.zcb-table td,.zcb-table th{padding:8px;border:1px solid #dbe3ee;text-align:left;vertical-align:top}.zcb-table th{background:#eff6ff;color:#1e40af}.zcb-note{padding:11px;border-left:5px solid #ea580c;border-radius:9px;background:#fff7ed;color:#7c2d12}.zcb-recall details{margin:7px 0;padding:10px;border:1px solid #dbe3ee;border-radius:9px;background:#fff}.zcb-recall summary{font-weight:800;color:#1e40af;cursor:pointer}.zcb-recall p{font-size:12px;color:#334155}@media(min-width:680px){.zcb-flow{grid-template-columns:repeat(2,minmax(0,1fr))}.zcb-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.zcb-intro h2{font-size:24px}}@media(max-width:380px){.zcb-intro h2{font-size:19px}.zcb-step,.zcb-card{padding:9px}}
    </style>
    <div class="zcb zcb-intro"><small><b>HUMAN REPRODUCTION · EMBRYONIC DEVELOPMENT</b></small><h2>Cleavage and Blastocyst Formation</h2><p>After fertilisation, the zygote undergoes rapid mitotic divisions as it moves through the oviduct. Cell number increases while the overall conceptus remains approximately the same size during early cleavage.</p></div>
    <div class="zcb zcb-hub"><b>ZYGOTE (2n)</b><small>Repeated mitotic cleavage → morula → blastocyst</small></div>
    <div class="zcb zcb-flow">
      <div class="zcb-step" style="--c:#2563eb;--line:#bfdbfe;--bg:#eff6ff"><span class="zcb-num">1</span><div><b>Cleavage begins</b><small>Rapid mitotic divisions of the zygote form smaller blastomeres.</small></div></div>
      <div class="zcb-step" style="--c:#7c3aed;--line:#ddd6fe;--bg:#f5f3ff"><span class="zcb-num">2</span><div><b>2-cell and 4-cell stages</b><small>Successive divisions increase blastomere number without substantial growth in total embryo size.</small></div></div>
      <div class="zcb-step" style="--c:#d97706;--line:#fde68a;--bg:#fffbeb"><span class="zcb-num">3</span><div><b>8-cell stage</b><small>Blastomeres continue dividing; compaction begins around this stage.</small></div></div>
      <div class="zcb-step" style="--c:#db2777;--line:#fbcfe8;--bg:#fdf2f8"><span class="zcb-num">4</span><div><b>Morula (8–16 blastomeres)</b><small>A solid ball of blastomeres forms as the embryo continues towards the uterus.</small></div></div>
      <div class="zcb-step" style="--c:#047857;--line:#a7f3d0;--bg:#ecfdf5"><span class="zcb-num">5</span><div><b>Blastocyst formation</b><small>Fluid enters to form the blastocoel; cells differentiate into trophoblast and inner cell mass.</small></div></div>
      <div class="zcb-step" style="--c:#be185d;--line:#fbcfe8;--bg:#fff1f2"><span class="zcb-num">6</span><div><b>Zona pellucida is shed</b><small>The blastocyst hatches from the zona pellucida before implantation.</small></div></div>
    </div>
    <section class="zcb zcb-card" style="--c:#4338ca;--line:#c7d2fe;--bg:#eef2ff"><h3>🧠 Tap a stage to explore</h3><div class="zcb-grid">
      <button class="zcb-node" data-k="cleavage" aria-pressed="true"><b>🔬 Cleavage</b><small>Mitotic divisions; smaller blastomeres</small></button>
      <button class="zcb-node" data-k="blastomeres"><b>🧩 Blastomeres</b><small>Cells formed by cleavage</small></button>
      <button class="zcb-node" data-k="compaction"><b>🔒 Compaction</b><small>Cell adhesion and tighter arrangement</small></button>
      <button class="zcb-node" data-k="morula"><b>🟣 Morula</b><small>Solid 8–16 cell stage</small></button>
      <button class="zcb-node" data-k="blastocoel"><b>💧 Blastocoel</b><small>Fluid-filled cavity</small></button>
      <button class="zcb-node" data-k="trophoblast"><b>🌱 Trophoblast</b><small>Outer cell layer</small></button>
      <button class="zcb-node" data-k="icm"><b>🧬 Inner cell mass</b><small>Embryo-forming cell group</small></button>
      <button class="zcb-node" data-k="hatching"><b>🐣 Hatching</b><small>Zona pellucida is shed</small></button>
    </div><div class="zcb-detail" aria-live="polite"><b id="zcb-title">Cleavage</b><p id="zcb-copy">Cleavage consists of rapid mitotic divisions of the zygote. The resulting blastomeres become progressively smaller because the early embryo does not grow substantially between these divisions.</p><div class="zcb-tags" id="zcb-tags"><span>Mitosis</span><span>Blastomeres</span><span>Early embryo</span></div></div></section>
    <div class="zcb zcb-grid">
      <article class="zcb-card" style="--c:#2563eb;--line:#bfdbfe;--bg:#eff6ff"><h3>Cleavage and blastomeres</h3><ul><li>Cleavage is a series of rapid mitotic divisions after fertilisation.</li><li>Each daughter cell is called a blastomere.</li><li>Cell number rises while individual blastomere size decreases.</li></ul></article>
      <article class="zcb-card" style="--c:#7c3aed;--line:#ddd6fe;--bg:#f5f3ff"><h3>Morula</h3><ul><li>Typically described as a solid mass of 8–16 blastomeres.</li><li>It continues moving towards the uterus.</li><li>It precedes formation of the blastocyst cavity.</li></ul></article>
      <article class="zcb-card" style="--c:#047857;--line:#a7f3d0;--bg:#ecfdf5"><h3>Blastocyst</h3><ul><li>Contains a fluid-filled cavity called the blastocoel.</li><li>Outer cell layer is the trophoblast.</li><li>Inner cell mass (embryoblast) gives rise to the embryo proper.</li></ul></article>
      <article class="zcb-card" style="--c:#be185d;--line:#fbcfe8;--bg:#fff1f2"><h3>Hatching and implantation</h3><ul><li>The blastocyst sheds the zona pellucida (hatching).</li><li>Hatching allows interaction between trophoblast and endometrium.</li><li>Implantation follows when the blastocyst attaches to and embeds in the uterine lining.</li></ul></article>
      <article class="zcb-card zcb-wide" style="--c:#475569;--line:#cbd5e1;--bg:#f8fafc"><h3>Stage comparison</h3><div class="zcb-table-wrap"><table class="zcb-table"><tr><th>Stage</th><th>Key feature</th></tr><tr><td>Zygote</td><td>Single diploid cell formed after fertilisation.</td></tr><tr><td>2–8 cell</td><td>Cleavage stages; blastomeres divide mitotically.</td></tr><tr><td>Morula</td><td>Solid mass of about 8–16 blastomeres.</td></tr><tr><td>Blastocyst</td><td>Blastocoel, trophoblast and inner cell mass.</td></tr></table></div></article>
      <article class="zcb-card zcb-wide" style="--c:#ea580c;--line:#fed7aa;--bg:#fff7ed"><h3>🎯 NEET quick recall</h3><div class="zcb-note"><b>Remember:</b> Cleavage = mitotic divisions; blastomeres = cleavage cells; morula = solid 8–16 cell mass; blastocyst = trophoblast + inner cell mass + blastocoel; hatching = loss of zona pellucida before implantation.</div></article>
      <article class="zcb-card zcb-wide zcb-recall" style="--c:#0f766e;--line:#99f6e4;--bg:#f0fdfa"><h3>Active recall — tap to reveal</h3><details><summary>What is cleavage?</summary><p>Rapid mitotic divisions of the zygote that produce smaller blastomeres.</p></details><details><summary>What is a morula?</summary><p>A solid ball of about 8–16 blastomeres.</p></details><details><summary>Which two cell groups form the blastocyst?</summary><p>The outer trophoblast and the inner cell mass, surrounding the blastocoel.</p></details><details><summary>What is the blastocoel?</summary><p>The fluid-filled cavity of the blastocyst.</p></details><details><summary>What is blastocyst hatching?</summary><p>Shedding of the zona pellucida before implantation.</p></details></article>
    </div>`;
    const info={
      cleavage:['Cleavage','Cleavage is a series of rapid mitotic divisions of the zygote. The embryo is partitioned into smaller blastomeres without substantial increase in overall size.',['Mitosis','Zygote','Blastomeres']],
      blastomeres:['Blastomeres','Blastomeres are the cells produced by cleavage. Each successive division increases cell number and reduces the average size of each cell.',['Cleavage cells','Cell number rises']],
      compaction:['Compaction','Around the 8-cell stage, blastomeres become more closely associated and form a compact cell mass. This supports the organisation of the early embryo.',['8-cell stage','Cell adhesion']],
      morula:['Morula','The morula is a solid ball of approximately 8–16 blastomeres. It develops before the fluid-filled blastocyst cavity appears.',['Solid cell mass','8–16 blastomeres']],
      blastocoel:['Blastocoel','Fluid accumulates within the developing embryo to create the blastocoel, the cavity characteristic of the blastocyst.',['Fluid-filled cavity','Blastocyst']],
      trophoblast:['Trophoblast','The trophoblast is the outer cell layer of the blastocyst. It contributes to implantation and later forms important extra-embryonic tissues, including the fetal component of the placenta.',['Outer cell layer','Implantation']],
      icm:['Inner cell mass','The inner cell mass (embryoblast) is the group of cells that gives rise to the embryo proper.',['Embryoblast','Embryo proper']],
      hatching:['Blastocyst hatching','The blastocyst sheds the zona pellucida before implantation. This permits direct interaction between the trophoblast and uterine endometrium.',['Zona pellucida','Before implantation']]
    };
    sheet.querySelectorAll('.zcb-node').forEach(btn=>btn.addEventListener('click',()=>{sheet.querySelectorAll('.zcb-node').forEach(n=>n.setAttribute('aria-pressed',String(n===btn)));const d=info[btn.dataset.k];sheet.querySelector('#zcb-title').textContent=d[0];sheet.querySelector('#zcb-copy').textContent=d[1];sheet.querySelector('#zcb-tags').innerHTML=d[2].map(t=>'<span>'+t+'</span>').join('');}));
    main.insertBefore(sheet,main.querySelector('.foot')||null);
  }

  function implantation(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      const h=hero.querySelector('h1');if(h)h.textContent='Implantation';
      const p=hero.querySelector('p');if(p)p.textContent='Trace the NCERT sequence from zygote to blastocyst, then learn how the blastocyst attaches to the uterine lining and how early pregnancy is supported.';
      const k=hero.querySelector('.hero-key');if(k)k.textContent='Cleavage → morula → blastocyst → implantation';
    }
    const sheet=document.createElement('section');
    sheet.className='card zoo-implantation-v3';sheet.dataset.conceptId=route.id;
    sheet.innerHTML=`
      <style>
      .zi3{color:#202b43;font-size:14px;line-height:1.6}.zi3 *{box-sizing:border-box}
      .zi3 .eyebrow{font-size:9px;letter-spacing:1.1px;font-weight:950;color:#64748b}
      .zi3 .panel{margin:11px 0;padding:14px;border:1px solid #e5eaf2;border-radius:17px;background:#fff}
      .zi3 .intro{background:linear-gradient(135deg,#eff8ff,#f5f2ff 58%,#fff4f1);border-color:#dce7fb}
      .zi3 h2{margin:3px 0 7px;font-size:19px;line-height:1.25;color:#29365a}
      .zi3 h3{margin:0 0 6px;font-size:13px;color:#34446d}
      .zi3 p{margin:4px 0;color:#58657a;font-size:12px}
      .zi3 .chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
      .zi3 .chip{padding:5px 9px;border-radius:20px;background:#fff;border:1px solid #dce4f2;color:#46547a;font-size:10px;font-weight:850}
      .zi3 .flow{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-top:11px}
      .zi3 .flowitem{padding:10px;border:1px solid #dfe6f2;border-radius:12px;background:#fff;min-width:0}
      .zi3 .flowitem b{display:block;color:#3b4b76;font-size:11px}.zi3 .flowitem small{display:block;color:#738097;font-size:10px}
      .zi3 .flowitem em{display:block;color:#6558bb;font-size:9px;font-style:normal;font-weight:900;margin-top:3px}
      .zi3 .arrow{text-align:center;color:#8a83c9;font-size:13px;font-weight:900}
      .zi3 .timeline{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin-top:12px}
      .zi3 .phase{min-width:0;padding:10px 6px;border:1px solid #dbe3f0;border-radius:12px;background:#fff;text-align:center;cursor:pointer}
      .zi3 .phase b{display:block;color:#3c4d79;font-size:10px}.zi3 .phase small{display:block;color:#788398;font-size:9px}
      .zi3 .phase.active,.zi3 .phase[aria-pressed=true]{border-color:#7768e8;background:#eeecff;box-shadow:0 0 0 2px #7768e822}
      .zi3 .phase-detail{margin-top:9px;padding:12px;border-radius:12px;background:#f4f3ff;border-left:4px solid #7768e8}
      .zi3 .phase-detail b{color:#4b3ca8;font-size:13px}.zi3 .phase-detail p{color:#46516b}
      .zi3 .mapgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
      .zi3 .mapnode{padding:10px;border:1px solid #e0e6f1;border-radius:12px;background:#fbfcff;text-align:left;cursor:pointer;min-width:0}
      .zi3 .mapnode strong{display:block;color:#34446e;font-size:11px}.zi3 .mapnode span{display:block;color:#7a8498;font-size:9px}
      .zi3 .mapnode[aria-pressed=true]{border-color:#7667e8;background:#f1efff;box-shadow:inset 0 0 0 1px #7667e8}
      .zi3 .minddetail{margin-top:9px;padding:12px;border-radius:12px;background:#f8f7ff;border:1px solid #e5e0ff}
      .zi3 .minddetail b{color:#4b3ca8}.zi3 .minddetail p{color:#4b5870}
      .zi3 .cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
      .zi3 .mini{padding:11px;border:1px solid #e7eaf1;border-radius:13px;background:#fff}
      .zi3 .mini .ico{font-size:19px}.zi3 .mini b{display:block;margin:4px 0;color:#34446e;font-size:12px}.zi3 .mini p{font-size:11px}
      .zi3 .sequence{display:grid;gap:7px}
      .zi3 .seqrow{display:grid;grid-template-columns:28px minmax(0,1fr);gap:8px;align-items:start;padding:9px;border-radius:11px;background:#f8fafc}
      .zi3 .seqrow i{display:grid;place-items:center;width:25px;height:25px;border-radius:9px;background:#e9e7ff;color:#5547bb;font-style:normal;font-weight:950;font-size:10px}
      .zi3 .seqrow b{display:block;color:#34446e;font-size:12px}.zi3 .seqrow span{display:block;color:#68758a;font-size:11px}
      .zi3 .compare{width:100%;border-collapse:collapse;font-size:11px}.zi3 .compare th,.zi3 .compare td{padding:8px 7px;text-align:left;vertical-align:top;border-bottom:1px solid #e8ebf2}.zi3 .compare th{background:#f4f3ff;color:#5144a4}
      .zi3 .tip{padding:12px;border:1px solid #ccebdd;border-radius:13px;background:#effbf5;color:#176747;font-size:11px}
      .zi3 details{padding:10px 0;border-top:1px solid #e8ebf2}.zi3 summary{cursor:pointer;color:#3d4b70;font-size:12px;font-weight:850}.zi3 details p{padding:5px 0 0 2px;color:#087b60}
      .zi3 .quiz button{display:block;width:100%;text-align:left;padding:9px;margin:6px 0;border:1px solid #dfe5ef;border-radius:10px;background:#fff;color:#34446e;font-size:11px;cursor:pointer}
      .zi3 .quiz button.correct{border-color:#54b58b;background:#effbf5}.zi3 .quiz button.wrong{border-color:#e3a2a2;background:#fff4f4}
      .zi3 .feedback{font-size:11px;font-weight:800;margin-top:6px;min-height:18px}
      @media(min-width:560px){.zi3 .flow{grid-template-columns:repeat(4,minmax(0,1fr))}.zi3 .timeline{grid-template-columns:repeat(6,minmax(0,1fr))}.zi3 .cards{grid-template-columns:repeat(4,minmax(0,1fr))}.zi3 .mapgrid{grid-template-columns:repeat(4,minmax(0,1fr))}}
      @media(max-width:360px){.zi3 .mapgrid,.zi3 .cards{grid-template-columns:1fr}.zi3 .timeline{grid-template-columns:repeat(2,minmax(0,1fr))}}
      </style>
      <div class="zi3">
        <section class="panel intro">
          <div class="eyebrow">HUMAN REPRODUCTION · NCERT CORE</div>
          <h2>From fertilisation to a uterine implant</h2>
          <p>Implantation is the attachment and embedding of the blastocyst into the uterine endometrium. It occurs after cleavage and blastocyst formation.</p>
          <div class="chips"><span class="chip">📍 Uterine endometrium</span><span class="chip">🧬 Blastocyst stage</span><span class="chip">⏳ About 6–7 days after fertilisation</span></div>
        </section>
        <section class="panel">
          <div class="eyebrow">NCERT DEVELOPMENTAL SEQUENCE</div><h2>Zygote → morula → blastocyst</h2>
          <p>Cleavage is a series of mitotic divisions without an overall increase in the size of the developing embryo.</p>
          <div class="flow">
            <div class="flowitem"><b>1 · Zygote</b><small>Diploid cell formed after fertilisation.</small><em>Single cell</em></div>
            <div class="flowitem"><b>2 · Cleavage</b><small>Repeated mitotic divisions form blastomeres.</small><em>2 → 4 → 8 cells</em></div>
            <div class="flowitem"><b>3 · Morula</b><small>A solid ball of cells formed after further cleavage.</small><em>8–16 blastomeres</em></div>
            <div class="flowitem"><b>4 · Blastocyst</b><small>Fluid-filled cavity forms; cells become organised into two groups.</small><em>Ready to implant</em></div>
          </div>
          <div class="tip" style="margin-top:10px"><b>Remember:</b> The morula is a solid cell mass; the blastocyst has a fluid-filled blastocoel and differentiated cell groups.</div>
        </section>
        <section class="panel">
          <div class="eyebrow">BLASTOCYST STRUCTURE</div><h2>Two important cell populations</h2>
          <div class="cards">
            <article class="mini"><div class="ico">🌱</div><b>Trophoblast</b><p>Outer layer of the blastocyst. It participates in attachment and contributes to the fetal part of the placenta.</p></article>
            <article class="mini"><div class="ico">🧬</div><b>Inner cell mass</b><p>Cluster of cells inside the blastocyst that develops into the embryo proper.</p></article>
            <article class="mini"><div class="ico">💧</div><b>Blastocoel</b><p>Fluid-filled cavity within the blastocyst.</p></article>
            <article class="mini"><div class="ico">🥚</div><b>Zona pellucida</b><p>Protective coat around the early embryo; it is shed during hatching before implantation.</p></article>
          </div>
        </section>
        <section class="panel">
          <div class="eyebrow">IMPLANTATION · INTERACTIVE TIMELINE</div><h2>How the blastocyst embeds</h2>
          <p>Tap each stage to reveal what happens. Arrival and hatching precede the three attachment phases.</p>
          <div class="timeline" id="zi3-timeline">
            <button class="phase active" aria-pressed="true" data-phase="0"><b>01 · Arrival</b><small>Uterus</small></button>
            <button class="phase" aria-pressed="false" data-phase="1"><b>02 · Hatching</b><small>Zona shed</small></button>
            <button class="phase" aria-pressed="false" data-phase="2"><b>03 · Apposition</b><small>Align</small></button>
            <button class="phase" aria-pressed="false" data-phase="3"><b>04 · Adhesion</b><small>Attach</small></button>
            <button class="phase" aria-pressed="false" data-phase="4"><b>05 · Invasion</b><small>Embed</small></button>
            <button class="phase" aria-pressed="false" data-phase="5"><b>06 · Support</b><small>hCG</small></button>
          </div>
          <div class="phase-detail" id="zi3-phase-detail"><b>Arrival — blastocyst reaches the uterus</b><p>After cleavage in the oviduct, the developing embryo reaches the uterine cavity as a blastocyst.</p></div>
        </section>
        <section class="panel">
          <div class="eyebrow">EXPLORE THE CONCEPT</div><h2>🧠 Implantation mind map</h2>
          <p>Select a node to revise its role.</p>
          <div class="mapgrid" id="zi3-map">
            <button class="mapnode" data-node="blastocyst" aria-pressed="true"><strong>🫧 Blastocyst</strong><span>Implanting stage</span></button>
            <button class="mapnode" data-node="zona" aria-pressed="false"><strong>🥚 Zona pellucida</strong><span>Shed at hatching</span></button>
            <button class="mapnode" data-node="endo" aria-pressed="false"><strong>🌸 Endometrium</strong><span>Implantation site</span></button>
            <button class="mapnode" data-node="troph" aria-pressed="false"><strong>🌱 Trophoblast</strong><span>Outer layer</span></button>
            <button class="mapnode" data-node="cyto" aria-pressed="false"><strong>🧩 Cytotrophoblast</strong><span>Cellular layer</span></button>
            <button class="mapnode" data-node="sync" aria-pressed="false"><strong>🔬 Syncytiotrophoblast</strong><span>Invasive layer</span></button>
            <button class="mapnode" data-node="hcg" aria-pressed="false"><strong>🧪 hCG</strong><span>Supports corpus luteum</span></button>
            <button class="mapnode" data-node="cl" aria-pressed="false"><strong>🟡 Corpus luteum</strong><span>Progesterone</span></button>
          </div>
          <div class="minddetail" id="zi3-minddetail"><b>Blastocyst</b><p>The blastocyst is the stage that implants. Its outer trophoblast participates in attachment and invasion; its inner cell mass develops into the embryo proper.</p></div>
        </section>
        <section class="panel">
          <div class="eyebrow">THE THREE ATTACHMENT PHASES</div><h2>Apposition vs adhesion vs invasion</h2>
          <div style="overflow-x:auto"><table class="compare"><thead><tr><th>Phase</th><th>What happens?</th><th>Recall</th></tr></thead><tbody>
            <tr><td><b>Apposition</b></td><td>Initial, relatively loose positioning against the receptive endometrial epithelium.</td><td>Align</td></tr>
            <tr><td><b>Adhesion</b></td><td>More stable attachment of the blastocyst to the endometrial surface.</td><td>Attach</td></tr>
            <tr><td><b>Invasion</b></td><td>Trophoblastic tissue penetrates the endometrium and embeds the blastocyst.</td><td>Embed</td></tr>
          </tbody></table></div>
        </section>
        <section class="panel">
          <div class="eyebrow">TROPHOBLAST & EARLY PREGNANCY</div><h2>How pregnancy is supported</h2>
          <div class="sequence">
            <div class="seqrow"><i>1</i><div><b>Cytotrophoblast</b><span>Inner cellular layer of the trophoblast, made up of distinct mononuclear cells.</span></div></div>
            <div class="seqrow"><i>2</i><div><b>Syncytiotrophoblast</b><span>Outer multinucleated invasive layer; it penetrates the endometrium and produces hCG.</span></div></div>
            <div class="seqrow"><i>3</i><div><b>hCG</b><span>Human chorionic gonadotropin supports the corpus luteum during early pregnancy.</span></div></div>
            <div class="seqrow"><i>4</i><div><b>Corpus luteum</b><span>Continues progesterone secretion, helping maintain the endometrium in early pregnancy.</span></div></div>
          </div>
        </section>
        <section class="panel">
          <div class="eyebrow">WHAT FOLLOWS IMPLANTATION?</div><h2>Chorionic villi and placenta formation</h2>
          <p>After implantation, the trophoblast develops projections called chorionic villi. These villi, together with uterine tissue, contribute to formation of the placenta.</p>
          <div class="tip" style="margin-top:9px"><b>NCERT connection:</b> The placenta acts as the interface for exchange of nutrients, oxygen and waste products between the mother and developing foetus. It also functions as an endocrine tissue.</div>
        </section>
        <section class="panel">
          <div class="eyebrow">NEET QUICK RECALL</div><h2>🎯 Check your understanding</h2>
          <div class="quiz" id="zi3-quiz">
            <div class="q" data-answer="b"><b>1. Which stage normally implants in the uterus?</b><button data-choice="a">A. Zygote</button><button data-choice="b">B. Blastocyst</button><button data-choice="c">C. Unfertilised ovum</button><div class="feedback" aria-live="polite"></div></div>
            <div class="q" data-answer="c"><b>2. A morula typically contains:</b><button data-choice="a">A. 2–4 blastomeres</button><button data-choice="b">B. 32–64 blastomeres</button><button data-choice="c">C. 8–16 blastomeres</button><div class="feedback" aria-live="polite"></div></div>
            <div class="q" data-answer="a"><b>3. Which blastocyst cell group forms the embryo proper?</b><button data-choice="a">A. Inner cell mass</button><button data-choice="b">B. Trophoblast</button><button data-choice="c">C. Zona pellucida</button><div class="feedback" aria-live="polite"></div></div>
            <div class="q" data-answer="b"><b>4. Which trophoblast layer is chiefly invasive?</b><button data-choice="a">A. Cytotrophoblast</button><button data-choice="b">B. Syncytiotrophoblast</button><button data-choice="c">C. Inner cell mass</button><div class="feedback" aria-live="polite"></div></div>
            <div class="q" data-answer="c"><b>5. hCG helps maintain which structure in early pregnancy?</b><button data-choice="a">A. Zona pellucida</button><button data-choice="b">B. Graafian follicle</button><button data-choice="c">C. Corpus luteum</button><div class="feedback" aria-live="polite"></div></div>
          </div>
          <div class="tip" id="zi3-score" style="margin-top:9px">Answer all five questions to check your score.</div>
        </section>
        <p style="text-align:center;color:#8792a4;font-size:10px">SkillUp · Understand • Remember • Revise</p>
      </div>`;
    const phaseData=[
      ['Arrival — blastocyst reaches the uterus','After cleavage in the oviduct, the developing embryo reaches the uterine cavity as a blastocyst.'],
      ['Hatching — zona pellucida is shed','The blastocyst escapes its zona pellucida. This allows the trophoblast to interact directly with the endometrial surface.'],
      ['Apposition — initial positioning','The blastocyst makes an initial, relatively loose alignment with the receptive endometrial epithelium.'],
      ['Adhesion — stable attachment','Attachment becomes stronger, securing the blastocyst to the uterine lining.'],
      ['Invasion — embedding','The syncytiotrophoblast penetrates endometrial tissue and helps embed the blastocyst in the uterine lining.'],
      ['Support — hCG and corpus luteum','Trophoblastic hCG supports the corpus luteum, which continues progesterone secretion to help maintain the endometrium.']
    ];
    sheet.querySelectorAll('.phase').forEach(btn=>btn.addEventListener('click',()=>{
      const n=Number(btn.dataset.phase),d=phaseData[n];
      sheet.querySelectorAll('.phase').forEach(x=>{const active=x===btn;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active));});
      const detail=sheet.querySelector('#zi3-phase-detail');
      const b=document.createElement('b');b.textContent=d[0];
      const p=document.createElement('p');p.textContent=d[1];
      detail.replaceChildren(b,p);
    }));
    const nodeData={
      blastocyst:['Blastocyst','The blastocyst is the stage that implants. It contains a fluid-filled blastocoel, an outer trophoblast and an inner cell mass.'],
      zona:['Zona pellucida','The protective glycoprotein coat around the early embryo is shed during hatching, allowing trophoblast contact with the endometrium.'],
      endo:['Endometrium','The uterine endometrium is the normal implantation site. Ovarian hormones prepare it to become receptive and help maintain it in early pregnancy.'],
      troph:['Trophoblast','The outer cell layer of the blastocyst. It participates in implantation and contributes to the fetal part of the placenta.'],
      cyto:['Cytotrophoblast','The inner cellular trophoblast layer, composed of distinct mononuclear cells.'],
      sync:['Syncytiotrophoblast','The outer multinucleated invasive layer. It penetrates the endometrium and secretes hCG.'],
      hcg:['Human chorionic gonadotropin (hCG)','A hormone produced by trophoblastic tissue. It supports the corpus luteum in early pregnancy and is detected by pregnancy tests.'],
      cl:['Corpus luteum','Supported by hCG in early pregnancy. It continues progesterone secretion, helping maintain the uterine endometrium.']
    };
    sheet.querySelectorAll('.mapnode').forEach(btn=>btn.addEventListener('click',()=>{
      const d=nodeData[btn.dataset.node];
      sheet.querySelectorAll('.mapnode').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));
      const detail=sheet.querySelector('#zi3-minddetail');
      const b=document.createElement('b');b.textContent=d[0];
      const p=document.createElement('p');p.textContent=d[1];
      detail.replaceChildren(b,p);
    }));
    const questions=[...sheet.querySelectorAll('.quiz .q')];
    questions.forEach(q=>q.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>{
      const correct=btn.dataset.choice===q.dataset.answer;
      q.querySelectorAll('button').forEach(x=>{x.classList.remove('correct','wrong');x.disabled=true;if(x.dataset.choice===q.dataset.answer)x.classList.add('correct');});
      if(!correct)btn.classList.add('wrong');
      q.dataset.done='true';q.dataset.correct=String(correct);
      q.querySelector('.feedback').textContent=correct?'Correct — well done.':'Not quite. The correct answer is highlighted.';
      const done=questions.filter(x=>x.dataset.done==='true').length;
      if(done===questions.length){
        const score=questions.filter(x=>x.dataset.correct==='true').length;
        sheet.querySelector('#zi3-score').textContent='Your score: '+score+'/5. '+(score===5?'Excellent revision!':score>=3?'Good work — revise the highlighted concepts.':'Review the NCERT sequence and try again in your revision.');
      }else sheet.querySelector('#zi3-score').textContent='Answered '+done+' of 5 questions.';
    })));
    main.insertBefore(sheet,main.querySelector('.foot')||null);
  }

  function stis(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      hero.querySelector('h1').textContent='STIs';
      hero.querySelector('.eyebrow').textContent='ZOOLOGY · REPRODUCTIVE HEALTH';
      hero.querySelector('p').textContent='Sexually transmitted infections: connect the pathogen, transmission, early detection and prevention.';
      hero.querySelector('.hero-key').textContent='15 revision bytes · 24 recall cards · 4 NEET traps';
    }
    document.title='STIs | SkillUp Zoology';
    const facts=[
      ['Meaning','Sexually transmitted infections (STIs) are infections spread mainly through sexual contact.'],
      ['Terminology','STD and venereal disease (VD) are older terms; an STI can exist without apparent disease.'],
      ['Gonorrhoea','Bacterial infection caused by Neisseria gonorrhoeae.'],
      ['Syphilis','Bacterial infection caused by Treponema pallidum.'],
      ['Chlamydiasis','Bacterial infection caused by Chlamydia trachomatis.'],
      ['Trichomoniasis','Caused by the protozoan parasite Trichomonas vaginalis.'],
      ['Genital herpes','Caused by herpes simplex virus (HSV).'],
      ['Genital warts','Caused by certain types of human papillomavirus (HPV).'],
      ['Hepatitis B','HBV infection primarily affects the liver; it can also spread via infected blood.'],
      ['HIV and AIDS','HIV weakens immune defences; AIDS is an advanced stage of untreated HIV infection.'],
      ['Other transmission routes','HIV and HBV can also spread through contaminated blood, shared contaminated needles or from a pregnant person to their baby.'],
      ['Early signs','Possible signs include itching, unusual discharge, mild discomfort or swelling; signs alone cannot diagnose infection.'],
      ['Silent infections','Infections may go unnoticed because symptoms are absent or mild. Early testing matters.'],
      ['Complications','Certain untreated STIs may lead to pelvic inflammatory disease (PID), infertility, ectopic pregnancy or adverse pregnancy outcomes; some HPV types cause cancer.'],
      ['Prevention and care','Health education, vaccination against HPV and hepatitis B, barrier protection, safe blood and early medical assessment reduce risk. Bacterial STIs and trichomoniasis are generally curable with appropriate treatment; HIV, HSV and chronic HBV require medical management.']
    ];
    const recall=[
      ['What does STI stand for?','Sexually transmitted infection.'],
      ['What does VD stand for?','Venereal disease.'],
      ['Name three bacterial STIs.','Gonorrhoea, syphilis and chlamydiasis.'],
      ['Causative agent of gonorrhoea?','Neisseria gonorrhoeae.'],
      ['Causative agent of syphilis?','Treponema pallidum.'],
      ['Causative agent of chlamydiasis?','Chlamydia trachomatis.'],
      ['Which STI in the NCERT list is protozoan?','Trichomoniasis.'],
      ['Organism causing trichomoniasis?','Trichomonas vaginalis.'],
      ['What causes genital herpes?','Herpes simplex virus (HSV).'],
      ['What causes genital warts?','Certain types of human papillomavirus (HPV).'],
      ['Which STI virus mainly affects the liver?','Hepatitis B virus (HBV).'],
      ['What virus can cause AIDS?','Human immunodeficiency virus (HIV).'],
      ['Is AIDS identical to HIV infection?','No. AIDS is an advanced stage of HIV infection.'],
      ['Can HIV and HBV spread via infected blood?','Yes.'],
      ['Can infection pass from a pregnant person to their baby?','Yes; this is possible with some STIs, including HIV and HBV.'],
      ['Can a person have an STI without symptoms?','Yes; symptom-free infections occur.'],
      ['Name possible early warning signs.','Itching, unusual discharge, mild discomfort or swelling.'],
      ['What does PID stand for?','Pelvic inflammatory disease.'],
      ['Can untreated STIs contribute to infertility?','Yes, particularly infections that cause PID.'],
      ['What is an ectopic pregnancy?','Implantation outside the uterine cavity.'],
      ['Which two viral STIs have preventive vaccines?','Hepatitis B and HPV.'],
      ['Are bacterial STIs generally curable?','Yes, with appropriate medical treatment.'],
      ['Are antibiotics a cure for HIV or herpes?','No. They do not cure viral infections.'],
      ['Why is early detection important?','It enables appropriate care, reduces complications and helps limit transmission.']
    ];
    const traps=[
      ['All STIs are bacterial.','False — viruses and protozoan parasites can also cause STIs.'],
      ['No symptoms means no infection.','False — some infections are asymptomatic.'],
      ['HIV and hepatitis B spread only by sexual contact.','False — infected blood and parent-to-child transmission are also possible.'],
      ['Genital herpes and genital warts are caused by the same virus.','False — herpes is associated with HSV; warts with HPV.']
    ];
    const groups=[
      ['Bacteria','bacteria',[facts[2],facts[3],facts[4]]],
      ['Viruses','viruses',[facts[6],facts[7],facts[8],facts[9]]],
      ['Protozoan','protozoan',[facts[5]]],
      ['Health and prevention','health',[facts[10],facts[12],facts[13],facts[14]]]
    ];
    const sheet=document.createElement('section');
    sheet.id='sti-page';sheet.className='card zoo-sti-sheet';sheet.dataset.conceptId=route.id;
    const element=(tag,cls,label)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(label)e.textContent=label;return e;};
    const panel=(heading)=>{const p=element('section','sti-panel');p.append(element('h2','',heading));sheet.append(p);return p;};
    const mapPanel=panel('Interactive mind map');
    const map=element('div','sum-map sti-map');map.dataset.topic='STIs';map.setAttribute('role','region');map.setAttribute('aria-label','STIs mind map');
    const hub=element('div','sti-hub','STIs · Pathogens and reproductive health');
    const tree=element('div','sti-branches');
    const detail=element('div','sti-map-detail');detail.setAttribute('aria-live','polite');
    const buttons=[];
    groups.forEach(([title,cls,items])=>{
      const branch=element('section','sti-branch '+cls);branch.append(element('h3','',title));
      items.forEach(([label,fact])=>{
        const b=element('button','sti-node',label);b.type='button';b.setAttribute('aria-pressed','false');
        b.addEventListener('click',()=>{
          buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
          detail.replaceChildren(element('strong','',label),element('p','',fact));
        });
        buttons.push(b);branch.append(b);
      });tree.append(branch);
    });
    map.append(hub,tree,detail);mapPanel.append(map);buttons[0].click();
    const bytes=panel('15 NEET revision bytes');
    const grid=element('div','sti-grid');
    facts.forEach(([label,fact])=>{const a=element('article','sti-byte');a.append(element('h3','',label),element('p','',fact));grid.append(a);});bytes.append(grid);
    const rec=panel('24 active recall cards');rec.append(element('p','sti-help','Think of the answer, then tap to reveal it.'));
    const count=element('p','sti-count','0 / 24 revealed');count.setAttribute('aria-live','polite');rec.append(count);
    const cards=element('div','sti-recall');
    recall.forEach(([q,a])=>{const d=element('details','sti-recall-card');d.append(element('summary','',q),element('p','',a));d.addEventListener('toggle',()=>{count.textContent=cards.querySelectorAll('details[open]').length+' / 24 revealed';});cards.append(d);});rec.append(cards);
    const trapPanel=panel('4 NEET traps');traps.forEach(([q,a])=>{const d=element('article','sti-trap');d.append(element('h3','',q),element('p','',a));trapPanel.append(d);});
    const note=element('p','sti-source','Study reference: NCERT Class XII Biology, Reproductive Health (STIs). Symptoms alone cannot confirm infection; seek advice from a qualified healthcare professional.');
    sheet.append(note);
    const foot=element('nav','learning-links sti-footer');foot.setAttribute('aria-label','Lesson footer navigation');
    for(const [file,label] of [['zoology-home.html','Zoology pathway'],['zoology-quicklearn.html','Quick Learn'],['zoology-mcq.html','Practice']]){
      const a=element('a','',label);a.href='/'+file+(file==='zoology-home.html'?'':'?'+new URLSearchParams({concept:route.topic,conceptId:route.id}));foot.append(a);
    }
    sheet.append(foot);main.insertBefore(sheet,main.querySelector('.foot')||null);
    // Keep the existing header and XP/streak elements; point Back at the same practice concept.
    const back=document.getElementById('backQuiz');if(back)back.href='/zoology-mcq.html?'+new URLSearchParams({concept:route.topic,conceptId:route.id});
  }

  function mtp(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      hero.querySelector('h1').textContent='Medical Termination of Pregnancy (MTP)';
      hero.querySelector('.eyebrow').textContent='ZOOLOGY · REPRODUCTIVE HEALTH';
      hero.querySelector('p').textContent='Revise the meaning, reproductive-health context, key distinctions and responsibilities associated with MTP.';
      hero.querySelector('.hero-key').textContent='NCERT concept mind map';
    }
    document.title='MTP | SkillUp Zoology';
    const branches=[
      ['Definition','MTP means ending an established pregnancy intentionally before full term. It is also called induced abortion.'],
      ['Reproductive health','MTP is discussed in the reproductive-health chapter alongside contraception, infertility care and prevention of reproductive infections.'],
      ['Medical context','The textbook discusses medical concerns involving the health of the pregnant person or foetus, and unintended pregnancy, as contexts in which MTP may be considered.'],
      ['MTP vs miscarriage','MTP is an intentional termination; miscarriage refers to pregnancy loss that occurs spontaneously.'],
      ['MTP vs contraception','Contraception aims to prevent pregnancy. MTP concerns a pregnancy that already exists. The concepts are not interchangeable.'],
      ['Safety and ethics','Medical risks vary with the individual and stage of pregnancy. Qualified healthcare, informed consent and applicable safeguards are important. Sex-selective practices are a separate ethical concern.']
    ];
    const create=(tag,cls,label)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(label)e.textContent=label;return e;};
    const sheet=create('section','card zoo-mtp-sheet');sheet.id='mtp-sheet';sheet.dataset.conceptId=route.id;
    const map=create('div','sum-map');map.dataset.topic='MTP';map.dataset.subject='zoology';map.setAttribute('role','region');map.setAttribute('aria-label','MTP interactive concept mind map');
    const head=create('div','sum-map-head');
    head.append(create('h2','sum-map-heading','Interactive mind map'),create('p','sum-map-caption','Tap a branch to expand or collapse its explanation.'));
    const graph=create('div','sum-map-graph');
    const hub=create('div','sum-map-hub');hub.append(create('strong','sum-map-title','MTP'),create('span','sum-map-kicker','REPRODUCTIVE HEALTH'));
    const tree=create('div','sum-map-tree');tree.setAttribute('role','list');
    branches.forEach(([label,fact],i)=>{
      const node=create('div','sum-map-node');node.dataset.branch=String(i);node.setAttribute('role','listitem');
      const details=create('details','sum-map-detail');details.open=true;
      details.append(create('summary','sum-map-label',label),create('p','sum-map-fact',fact));node.append(details);tree.append(node);
    });
    graph.append(hub,tree);map.append(head,graph);sheet.append(map);
    const source=create('p','mtp-source','Study reference: NCERT Class XII Biology · Reproductive Health. Educational overview, not personal medical advice.');
    sheet.append(source);
    main.insertBefore(sheet,main.querySelector('.foot')||null);
    const back=document.getElementById('backQuiz');if(back)back.href='/zoology-mcq.html?'+new URLSearchParams({concept:route.topic,conceptId:route.id});
  }


  
  function healthAndDisease(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      hero.querySelector('h1').textContent='Health and Disease';
      hero.querySelector('.eyebrow').textContent='ZOOLOGY · HUMAN HEALTH AND DISEASE';
      hero.querySelector('p').textContent='Understand health, pathogens, disease transmission and the immune system through connected visual revision.';
      hero.querySelector('.hero-key').textContent='Concept map · Disease table · Active recall';
    }
    document.title='Health and Disease | SkillUp Zoology';
    const sheet=document.createElement('section');
    sheet.id='healthDiseaseSheet';sheet.className='card zoo-health-sheet';sheet.dataset.conceptId=route.id;
    const create=(tag,cls,label)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(label)e.textContent=label;return e;};
    const panel=(heading)=>{const p=create('section','zoo-health-panel');p.append(create('h2','',heading));sheet.append(p);return p;};
    const intro=panel('1. Meaning of health and disease');
    intro.append(create('p','muted','Health is a state of physical, mental and social well-being, not merely the absence of disease. Disease is a disturbance of normal body structure or function that produces characteristic signs, symptoms or both.'));
    const tiles=create('div','zoo-health-tiles');
    [
      ['Physical health','Normal body functions, fitness, nutrition and freedom from significant illness.'],
      ['Mental health','Emotional and psychological well-being, coping ability and clear thinking.'],
      ['Social well-being','Healthy relationships, supportive communities and safe living conditions.'],
      ['Disease','A condition that disrupts normal structure or function; causes may be infectious or non-infectious.']
    ].forEach(([title,body])=>{const t=create('article','zoo-health-tile');t.append(create('h3','',title),create('p','',body));tiles.append(t);});
    intro.append(tiles);
    const mapPanel=panel('2. Interactive mind map');
    mapPanel.append(create('p','muted','Select a branch to reveal its key ideas.'));
    const map=create('div','zoo-health-map');map.setAttribute('role','region');map.setAttribute('aria-label','Health and disease interactive concept map');
    const hub=create('div','zoo-health-hub','HEALTH & DISEASE');
    const branchData=[
      ['Causes',['Infectious: pathogens such as viruses, bacteria, fungi, protozoans and helminths.','Non-infectious: genetic, metabolic, nutritional, environmental and lifestyle-related conditions.']],
      ['Transmission',['Direct contact, droplets and aerosols, contaminated food or water, blood and vectors.','Transmission route depends on the pathogen; not every infection spreads in the same way.']],
      ['Body defence',['Innate immunity acts rapidly and non-specifically.','Acquired immunity recognises specific antigens and can form immunological memory.']],
      ['Prevention',['Hand hygiene, safe food and water, sanitation, ventilation and vector control.','Vaccination, early diagnosis and appropriate treatment reduce disease burden.']],
      ['Public health',['Health education, access to healthcare and community-level prevention.','Surveillance and timely public-health action help limit outbreaks.']]
    ];
    const branches=create('div','zoo-health-branches');
    const detail=create('div','zoo-health-detail');detail.setAttribute('aria-live','polite');detail.textContent='Choose a branch above to explore the idea.';
    branchData.forEach(([label,items],index)=>{
      const b=create('button','zoo-health-branch',label);b.type='button';b.setAttribute('aria-pressed','false');
      b.addEventListener('click',()=>{
        branches.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
        detail.replaceChildren();
        const heading=create('h3','',label);detail.append(heading);
        const ul=create('ul','');items.forEach(x=>ul.append(create('li','',x)));detail.append(ul);
      });
      branches.append(b);
    });
    map.append(hub,branches,detail);mapPanel.append(map);
    const pathogens=panel('3. Pathogens and important human diseases');
    pathogens.append(create('p','muted','A pathogen is a disease-causing biological agent. A vector carries a pathogen between hosts. Disease names, causative agents and transmission routes are high-yield distinctions.'));
    const tableWrap=create('div','zoo-health-table-wrap');
    const table=create('table','zoo-health-table');
    const thead=create('thead','');const headRow=create('tr','');
    ['Disease','Causative agent','Transmission / key point'].forEach(x=>headRow.append(create('th','',x)));
    thead.append(headRow);table.append(thead);
    const tbody=create('tbody','');
    [
      ['Typhoid','Salmonella Typhi (bacterium)','Contaminated food or water; intestinal infection.'],
      ['Malaria','Plasmodium species (protozoan)','Infected female Anopheles mosquito is the vector.'],
      ['Pneumonia','Commonly bacteria or viruses','Infection of alveoli; may cause fluid accumulation and breathing difficulty.'],
      ['Common cold','Several viruses, especially rhinoviruses','Respiratory secretions and close contact; usually affects upper respiratory tract.'],
      ['Amoebiasis','Entamoeba histolytica (protozoan)','Faeco-oral spread through contaminated food or water.'],
      ['Ascariasis','Ascaris lumbricoides (helminth)','Ingestion of eggs from contaminated food, water or soil.'],
      ['Filariasis','Filarial worms, e.g. Wuchereria bancrofti','Mosquito-borne transmission; may affect lymphatic vessels.'],
      ['Ringworm','Dermatophyte fungi','Contagious skin infection; can spread by contact or shared items.'],
      ['Dengue','Dengue virus','Primarily transmitted by infected Aedes mosquitoes.'],
      ['Chikungunya','Chikungunya virus','Primarily transmitted by infected Aedes mosquitoes.']
    ].forEach(row=>{const tr=create('tr','');row.forEach(cell=>tr.append(create('td','',cell)));tbody.append(tr);});
    table.append(tbody);tableWrap.append(table);pathogens.append(tableWrap);
    const immunity=panel('4. Immunity: innate and acquired');
    const imGrid=create('div','zoo-health-compare');
    [
      ['Innate immunity','Present from birth; rapid and broad response.','Examples: skin, mucous membranes, phagocytes, inflammation and complement.'],
      ['Acquired immunity','Antigen-specific response that develops after exposure or vaccination.','B lymphocytes produce antibodies; T lymphocytes coordinate responses or destroy infected cells.']
    ].forEach(([title,desc,examples])=>{const c=create('article','zoo-health-compare-card');c.append(create('h3','',title),create('p','',desc),create('p','',examples));imGrid.append(c);});
    immunity.append(imGrid);
    const antibodies=panel('5. Antigens, antibodies and immune memory');
    antibodies.append(create('p','muted','An antigen is a molecule recognised by immune receptors. Antibodies (immunoglobulins) are proteins secreted by plasma cells derived from activated B lymphocytes.'));
    const flow=create('div','zoo-health-flow');
    ['Antigen enters the body','Specific lymphocytes recognise the antigen','B cells can differentiate into plasma cells','Plasma cells secrete antibodies','Memory cells support a faster secondary response'].forEach((x,i)=>{const step=create('div','zoo-health-step',x);flow.append(step);if(i<4)flow.append(create('span','zoo-health-arrow','↓'));});
    antibodies.append(flow);
    const vaccination=panel('6. Vaccination and immunisation');
    vaccination.append(create('p','muted','Vaccines expose the immune system to a safe form or component of an antigen, or instructions to make an antigen, so immune memory can develop without causing the intended disease in the usual way.'));
    vaccination.append(create('div','zoo-health-callout','Primary response: first exposure; usually slower. Secondary response: memory-cell response; typically faster and stronger. Vaccination prepares immune memory before later exposure.'));
    const recall=panel('7. NEET high-yield recall');
    const recallItems=[
      ['Define health.','A state of physical, mental and social well-being.'],
      ['What is a pathogen?','A biological agent capable of causing disease.'],
      ['Which mosquito transmits malaria?','The infected female Anopheles mosquito.'],
      ['Causative agent of typhoid?','Salmonella Typhi.'],
      ['Causative agent of amoebiasis?','Entamoeba histolytica.'],
      ['What causes ringworm?','Dermatophyte fungi.'],
      ['Where does malaria parasite develop in humans?','In liver cells and then red blood cells, in sequence.'],
      ['What is innate immunity?','Inborn, rapid, non-specific defence.'],
      ['What is acquired immunity?','Antigen-specific immunity with potential memory.'],
      ['Which cells secrete antibodies?','Plasma cells derived from B lymphocytes.'],
      ['What is an antigen?','A structure specifically recognised by immune receptors.'],
      ['Why is the secondary response faster?','Memory lymphocytes respond rapidly on re-exposure.']
    ];
    recallItems.forEach(([q,a],i)=>{const item=create('details','zoo-health-recall');const summary=create('summary','',q);item.append(summary,create('p','',a));recall.append(item);});
    const traps=panel('8. Common exam traps');
    const trapList=create('ul','zoo-health-traps');
    [
      'Health is broader than simply being free from infection.',
      'A vector transmits a pathogen; the vector is not necessarily the causative organism.',
      'Malaria is protozoan, dengue is viral, typhoid is bacterial and ringworm is fungal.',
      'Innate immunity is non-specific; acquired immunity is antigen-specific.',
      'Antibodies are secreted by plasma cells, not red blood cells.',
      'Vaccination develops immune memory; it is not a treatment for every active infection.'
    ].forEach(x=>trapList.append(create('li','',x)));
    traps.append(trapList);
    main.insertBefore(sheet,main.querySelector('.foot')||null);
    const back=document.getElementById('backQuiz');
    if(back)back.href='/zoology-mcq.html?'+new URLSearchParams({concept:route.topic,conceptId:route.id});
  }


  function innateImmunity(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      hero.querySelector('h1').textContent='Innate Immunity';
      hero.querySelector('.eyebrow').textContent='ZOOLOGY · HUMAN HEALTH AND DISEASE';
      hero.querySelector('p').textContent='Explore the inborn, non-specific defence system through its four barriers, immune cells and first-response sequence.';
      hero.querySelector('.hero-key').textContent='Four barriers · First and second line defence · Active recall';
    }
    document.title='Innate Immunity | SkillUp Zoology';
    const sheet=document.createElement('section');
    sheet.id='innateImmunitySheet';sheet.className='card zoo-innate-sheet';sheet.dataset.conceptId=route.id;
    const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n;};
    const section=(heading)=>{const n=el('section','zoo-innate-panel');n.append(el('h2','',heading));sheet.append(n);return n;};
    const intro=section('1. Definition and key features');
    intro.append(el('p','muted','Innate immunity is the inborn, non-specific resistance to infection present from birth. It acts rapidly and does not depend on previous exposure to a particular pathogen.'));
    const tags=el('div','zoo-innate-tags');
    ['Present from birth','Non-specific response','Rapid action','No antigen-specific memory'].forEach(t=>tags.append(el('span','zoo-innate-tag',t)));
    intro.append(tags);
    const map=section('2. Four types of innate immune barriers');
    map.append(el('p','muted','Tap each barrier to reveal its components and protective action.'));
    const cards=el('div','zoo-innate-cards');
    const barriers=[
      ['1 · Physical / anatomical','Skin','Forms a tough external barrier that prevents the entry of microorganisms.'],
      ['1 · Physical / anatomical','Mucous membranes','Line respiratory, gastrointestinal and urogenital passages; mucus traps microbes.'],
      ['2 · Physiological','Acid, temperature and secretions','Stomach acid, body temperature and antimicrobial secretions inhibit pathogen growth.'],
      ['3 · Cellular','Phagocytes','Neutrophils and macrophages engulf and destroy invading microbes by phagocytosis.'],
      ['4 · Cytokine','Interferons','Virus-infected cells release interferons that help protect neighbouring cells from viral infection.']
    ];
    barriers.forEach(([type,title,body])=>{
      const d=el('details','zoo-innate-card');const sum=el('summary','',title+' · '+type);d.append(sum,el('p','',body));cards.append(d);
    });
    map.append(cards);
    const flow=section('3. How innate defence responds');
    const steps=el('div','zoo-innate-flow');
    ['A pathogen encounters the body','Physical and chemical barriers try to prevent entry','If microbes enter, phagocytes and other innate defences respond','Inflammatory signals recruit additional defence cells','The innate response helps contain infection and supports adaptive immunity'].forEach((t,i)=>{
      steps.append(el('div','zoo-innate-step',t));if(i<4)steps.append(el('div','zoo-innate-arrow','↓'));
    });
    flow.append(steps);
    const cells=section('4. Important cells and molecules');
    const table=el('div','zoo-innate-table-wrap');const tbl=el('table','zoo-innate-table');
    const head=el('thead','');const tr=el('tr','');
    ['Component','Main function'].forEach(t=>tr.append(el('th','',t)));head.append(tr);tbl.append(head);
    const body=el('tbody','');
    [
      ['Neutrophils','Rapidly recruited phagocytes that engulf and destroy microbes.'],
      ['Macrophages','Tissue phagocytes; remove microbes and cell debris and release signalling molecules.'],
      ['Natural killer (NK) cells','Kill certain virus-infected and abnormal cells.'],
      ['Mast cells','Release histamine and other mediators that contribute to inflammation.'],
      ['Complement proteins','Help mark microbes, promote inflammation and damage some microbial membranes.'],
      ['Interferons','Cytokines that help neighbouring cells establish an antiviral state.']
    ].forEach(([a,b])=>{const row=el('tr','');row.append(el('td','',a),el('td','',b));body.append(row);});
    tbl.append(body);table.append(tbl);cells.append(table);
    const inflammation=section('5. Inflammatory response');
    inflammation.append(el('p','muted','Inflammation is a local protective response to infection or tissue injury. It helps contain the cause of damage and brings immune components to the affected area.'));
    const signs=el('div','zoo-innate-signs');
    [['Redness','Increased local blood flow'],['Heat','Increased local blood flow'],['Swelling','Increased vascular permeability and fluid movement'],['Pain','Inflammatory mediators and tissue pressure stimulate nerve endings']].forEach(([a,b])=>{const c=el('div','zoo-innate-sign');c.append(el('strong','',a),el('span','',b));signs.append(c);});
    inflammation.append(signs);
    const compare=section('6. Innate vs acquired immunity');
    const cmp=el('div','zoo-innate-compare');
    [
      ['Innate immunity','Inborn; non-specific; rapid; no antigen-specific memory.'],
      ['Acquired immunity','Develops after antigen exposure; specific; involves B and T lymphocytes; forms memory.']
    ].forEach(([a,b])=>{const c=el('article','zoo-innate-compare-card');c.append(el('h3','',a),el('p','',b));cmp.append(c);});
    compare.append(cmp);
    const recall=section('7. Quick recall');
    [
      ['What is innate immunity?','Inborn, non-specific resistance to infection.'],
      ['Name the four barrier types.','Physical, physiological, cellular and cytokine barriers.'],
      ['Which barrier includes skin and mucous membranes?','Physical (anatomical) barrier.'],
      ['Which cells perform phagocytosis?','Neutrophils and macrophages are major phagocytes.'],
      ['What is the role of interferons?','They help protect neighbouring cells against viral infection.'],
      ['Name two features that distinguish innate from acquired immunity.','Innate immunity is non-specific and lacks antigen-specific memory; acquired immunity is specific and can form memory.']
    ].forEach(([q,a])=>{const d=el('details','zoo-innate-recall');d.append(el('summary','',q),el('p','',a));recall.append(d);});
    const traps=section('8. Exam checkpoints');
    const ul=el('ul','zoo-innate-traps');
    ['Innate immunity is present from birth; it is not produced only after infection.','Interferons are cytokines, not antibodies.','Phagocytosis is a cellular defence mechanism.','Inflammation is a protective response, although excessive inflammation can damage tissues.','Innate and acquired immunity cooperate; they are not completely separate systems.'].forEach(t=>ul.append(el('li','',t)));
    traps.append(ul);
    main.insertBefore(sheet,main.querySelector('.foot')||null);
    const back=document.getElementById('backQuiz');
    if(back)back.href='/zoology-mcq.html?'+new URLSearchParams({concept:route.topic,conceptId:route.id});
  }

  function acquiredImmunity(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      hero.querySelector('h1').textContent='Acquired Immunity';
      hero.querySelector('.eyebrow').textContent='ZOOLOGY · HUMAN HEALTH AND DISEASE';
      hero.querySelector('p').textContent='Learn how antigen-specific defence develops, how B and T lymphocytes work, and why immune memory makes later responses faster.';
      hero.querySelector('.hero-key').textContent='Specificity · B and T cells · Active and passive immunity · Memory';
    }
    document.title='Acquired Immunity | SkillUp Zoology';
    const sheet=document.createElement('section');sheet.id='acquiredImmunitySheet';sheet.className='card zoo-acquired-sheet';sheet.dataset.conceptId=route.id;
    const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n;};
    const section=(heading)=>{const n=el('section','zoo-acquired-panel');n.append(el('h2','',heading));sheet.append(n);return n;};
    const intro=section('1. What is acquired immunity?');
    intro.append(el('p','muted','Acquired (adaptive) immunity is antigen-specific defence that develops during an individual’s lifetime after exposure to an antigen or through transfer of ready-made antibodies. It is mediated mainly by B and T lymphocytes.'));
    const tags=el('div','zoo-acquired-tags');
    ['Antigen-specific','B and T lymphocytes','Immunological memory','Primary and secondary response'].forEach(x=>tags.append(el('span','zoo-acquired-tag',x)));intro.append(tags);
    const features=section('2. Defining features');
    const grid=el('div','zoo-acquired-grid');
    [['Specificity','Recognises particular antigens through specific receptors and antibodies.'],['Diversity','Can recognise a very large variety of different antigens.'],['Memory','Memory cells enable a faster, stronger response after repeat exposure.'],['Self / non-self discrimination','Normally distinguishes the body’s own components from foreign antigens; failures can contribute to autoimmunity.']].forEach(([a,b])=>{const c=el('article','zoo-acquired-card');c.append(el('h3','',a),el('p','',b));grid.append(c);});features.append(grid);
    const types=section('3. Two arms of acquired immunity');
    const arms=el('div','zoo-acquired-grid');
    const hum=el('article','zoo-acquired-card');hum.append(el('h3','','Humoral immunity'),el('p','','Mediated by B lymphocytes. When activated, B cells can differentiate into plasma cells that secrete antibodies into body fluids.'),el('p','zoo-acquired-note','Mainly protects against extracellular microbes and their toxins.'));
    const cell=el('article','zoo-acquired-card');cell.append(el('h3','','Cell-mediated immunity'),el('p','','Mediated by T lymphocytes. Helper T cells coordinate immune responses; cytotoxic T cells can kill infected or abnormal host cells.'),el('p','zoo-acquired-note','Important against intracellular pathogens and infected cells.'));
    arms.append(hum,cell);types.append(arms);
    const flow=section('4. How B-cell and T-cell responses work');
    const steps=el('div','zoo-acquired-flow');
    ['An antigen enters the body','Antigen is recognised; antigen-presenting cells can activate helper T cells','Specific B and T lymphocytes become activated and multiply','Plasma cells produce antibodies; effector T cells perform cellular defence','Some activated lymphocytes persist as memory cells'].forEach((x,i)=>{steps.append(el('div','zoo-acquired-step',x));if(i<4)steps.append(el('div','zoo-acquired-arrow','↓'));});flow.append(steps);
    const tableSec=section('5. Important lymphocytes and products');
    const wrap=el('div','zoo-acquired-table-wrap'),tbl=el('table','zoo-acquired-table'),thead=el('thead',''),hr=el('tr','');
    ['Cell / product','Role'].forEach(x=>hr.append(el('th','',x)));thead.append(hr);tbl.append(thead);
    const tb=el('tbody','');
    [['B lymphocyte','Recognises antigen and can differentiate into plasma cells and memory B cells.'],['Plasma cell','Secretes large quantities of a specific antibody.'],['Memory B cell','Persists after initial exposure and supports a rapid secondary antibody response.'],['Helper T cell (CD4⁺)','Coordinates immune responses through signalling and help to other immune cells.'],['Cytotoxic T cell (CD8⁺)','Kills infected or abnormal host cells displaying the relevant antigen.'],['Memory T cell','Persists and responds rapidly on subsequent exposure to the same antigen.'],['Antibody','Immunoglobulin that binds a specific antigen; may neutralise, agglutinate or help mark targets for elimination.']].forEach(([a,b])=>{const tr=el('tr','');tr.append(el('td','',a),el('td','',b));tb.append(tr);});tbl.append(tb);wrap.append(tbl);tableSec.append(wrap);
    const classes=section('6. Types of acquired immunity: active and passive');
    const typ=el('div','zoo-acquired-grid');
    const active=el('article','zoo-acquired-card');active.append(el('h3','','Active immunity'),el('p','','The person’s own immune system responds to an antigen and produces antibodies and memory cells.'),el('ul',''));active.querySelector('ul').append(el('li','','Natural: develops after infection.'),el('li','','Artificial: develops after vaccination.'));active.append(el('p','zoo-acquired-note','Usually develops more slowly, but is generally longer-lasting because memory cells form.'));
    const passive=el('article','zoo-acquired-card');passive.append(el('h3','','Passive immunity'),el('p','','Preformed antibodies are transferred to a person; the recipient does not make the antibodies through that transfer.'),el('ul',''));passive.querySelector('ul').append(el('li','','Natural: maternal antibodies, including IgG across the placenta and IgA in colostrum / breast milk.'),el('li','','Artificial: administration of antibody preparations such as antiserum or immunoglobulin.'));passive.append(el('p','zoo-acquired-note','Acts rapidly but is temporary; immunological memory is not generated by the transferred antibodies themselves.'));
    typ.append(active,passive);classes.append(typ);
    const compare=section('7. Active vs passive immunity');
    const cwrap=el('div','zoo-acquired-table-wrap'),ct=el('table','zoo-acquired-table'),ch=el('thead',''),cr=el('tr','');
    ['Feature','Active','Passive'].forEach(x=>cr.append(el('th','',x)));ch.append(cr);ct.append(ch);const cb=el('tbody','');
    [['Source of protection','Person’s own immune response','Transferred preformed antibodies'],['Onset','Usually slower','Usually immediate / rapid'],['Memory cells','Usually formed','Not formed by antibody transfer'],['Duration','Usually longer-lasting','Temporary'],['Examples','Infection; vaccination','Maternal antibodies; antiserum / immunoglobulin']].forEach(row=>{const tr=el('tr','');row.forEach(x=>tr.append(el('td','',x)));cb.append(tr);});ct.append(cb);cwrap.append(ct);compare.append(cwrap);
    const recall=section('8. Primary and secondary immune responses');
    recall.append(el('p','muted','The first encounter with an antigen produces a primary response. A later encounter with the same antigen activates memory cells and produces a faster, stronger secondary response.'));
    const response=el('div','zoo-acquired-grid');
    [['Primary response','Longer lag phase; antibody level rises more slowly and usually reaches a lower peak.'],['Secondary response','Shorter lag phase; antibody production is faster and greater, commonly with higher-affinity antibodies.']].forEach(([a,b])=>{const c=el('article','zoo-acquired-card');c.append(el('h3','',a),el('p','',b));response.append(c);});recall.append(response);
    const traps=section('9. Exam checkpoints');
    const ul=el('ul','zoo-acquired-traps');
    ['Humoral immunity is mediated by B lymphocytes and antibodies.','Cell-mediated immunity is mediated by T lymphocytes; cytotoxic T cells kill infected host cells.','Active immunity involves the person’s own immune response and usually forms memory.','Passive immunity transfers ready-made antibodies; it is rapid but temporary.','Colostrum is rich in IgA; maternal IgG can cross the placenta.','The secondary response is faster and stronger because of memory cells.'].forEach(x=>ul.append(el('li','',x)));traps.append(ul);
    const quiz=section('10. Quick check · 8 questions');quiz.append(el('p','muted','Select one answer for instant feedback.'),el('div','zoo-acquired-score','Answered: 0 / 8 · Correct: 0'));
    const qs=[
      ['Acquired immunity is primarily:',['Non-specific and present only at birth','Antigen-specific defence developed during life','A physical barrier','A type of inflammation'],1,'Acquired immunity is antigen-specific and involves B and T lymphocytes.'],
      ['Humoral immunity is mainly mediated by:',['B lymphocytes','Red blood cells','Platelets','Neutrophils'],0,'B cells can become plasma cells that secrete antibodies.'],
      ['Cell-mediated immunity is mainly mediated by:',['Antibodies alone','T lymphocytes','Mucus','Complement only'],1,'T lymphocytes coordinate responses and cytotoxic T cells kill infected cells.'],
      ['Which cell secretes antibodies?',['Plasma cell','Cytotoxic T cell','Neutrophil','Mast cell'],0,'Activated B lymphocytes can differentiate into antibody-secreting plasma cells.'],
      ['Vaccination usually produces:',['Artificial active immunity','Natural passive immunity','Artificial passive immunity','Innate immunity only'],0,'Vaccines stimulate the recipient’s own immune response.'],
      ['Antibodies transferred from mother to infant provide:',['Passive immunity','Active immunity','Cell-mediated immunity only','No immunity'],0,'Maternal antibodies are transferred ready-made and provide passive protection.'],
      ['A secondary immune response is usually:',['Slower and weaker','Faster and stronger','Absent after vaccination','Non-specific'],1,'Memory lymphocytes support a faster, stronger response after repeat exposure.'],
      ['Which statement about passive immunity is correct?',['It always forms memory cells','It is temporary and involves preformed antibodies','It requires the recipient to produce all antibodies','It is always slower than active immunity'],1,'Transferred antibodies act rapidly but do not themselves establish immunological memory.']
    ];
    let answered=0,correct=0;const score=quiz.querySelector('.zoo-acquired-score');
    qs.forEach((q,i)=>{const box=el('div','zoo-acquired-question');box.append(el('h3','',(i+1)+'. '+q[0]));const fb=el('p','zoo-acquired-feedback','');fb.hidden=true;
      q[1].forEach((v,j)=>{const b=el('button','zoo-acquired-option',String.fromCharCode(65+j)+'. '+v);b.type='button';b.addEventListener('click',()=>{if(box.dataset.done)return;box.dataset.done='1';answered++;const ok=j===q[2];if(ok)correct++;b.classList.add(ok?'is-correct':'is-wrong');if(!ok)box.querySelectorAll('button')[q[2]].classList.add('is-correct');fb.hidden=false;fb.textContent=(ok?'Correct. ':'Review: ')+q[3];box.querySelectorAll('button').forEach(x=>x.disabled=true);score.textContent='Answered: '+answered+' / 8 · Correct: '+correct;});box.append(b);});box.append(fb);quiz.append(box);
    });
    main.insertBefore(sheet,main.querySelector('.foot')||null);
    const back=document.getElementById('backQuiz');if(back)back.href='/zoology-mcq.html?'+new URLSearchParams({concept:route.topic,conceptId:route.id});
  }



  function primarySecondaryImmuneResponse(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      const heading=hero.querySelector('h1,h2');
      if(heading){heading.textContent='Primary and Secondary Immune Response';}
      hero.querySelector('.eyebrow').textContent='ZOOLOGY · HUMAN HEALTH AND DISEASE';
      hero.querySelector('p').textContent='Compare the first encounter with an antigen and the rapid, amplified response that follows re-exposure. Understand how memory B and T cells create immunological memory.';
      hero.querySelector('.hero-key').textContent='First exposure · Memory cells · Booster response · Antibody titre';
    }
    document.title='Primary and Secondary Immune Response | SkillUp Zoology';
    const sheet=document.createElement('section');sheet.id='primarySecondaryImmuneSheet';sheet.className='card zoo-acquired-sheet';sheet.dataset.conceptId=route.id;
    const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
    const section=heading=>{const n=el('section','zoo-acquired-panel');n.append(el('h2','',heading));sheet.append(n);return n;};
    const intro=section('1. What are primary and secondary immune responses?');
    intro.append(el('p','muted','Acquired immunity is pathogen-specific and has memory. The primary response follows the first exposure to a particular antigen. A subsequent exposure to the same antigen triggers a secondary (anamnestic) response, which is typically faster, stronger and longer-lasting.'));
    const tags=el('div','zoo-acquired-tags');['Primary = first exposure','Secondary = repeat exposure','Memory lymphocytes','Anamnestic response'].forEach(x=>tags.append(el('span','zoo-acquired-tag',x)));intro.append(tags);
    const compare=section('2. Primary vs secondary response');
    const wrap=el('div','zoo-acquired-table-wrap'),tbl=el('table','zoo-acquired-table'),thead=el('thead',''),hr=el('tr','');
    ['Feature','Primary response','Secondary response'].forEach(x=>hr.append(el('th','',x)));thead.append(hr);tbl.append(thead);
    const tb=el('tbody','');
    [['Exposure','First encounter with an antigen','Second or later encounter with the same antigen'],['Lag phase','Longer; activation and clonal expansion take time','Shorter; memory cells respond rapidly'],['Antibody production','Slower and usually lower','Rapid and much greater'],['Antibody level','Usually reaches a lower peak and declines','Usually reaches a higher peak and remains elevated longer'],['Main responding cells','Naive antigen-specific B and T cells','Memory B and T cells, with rapid effector-cell generation'],['Biological outcome','Generates effector cells and establishes memory','Rapid recall response; additional memory cells may also form']].forEach(row=>{const tr=el('tr','');row.forEach(x=>tr.append(el('td','',x)));tb.append(tr);});tbl.append(tb);wrap.append(tbl);compare.append(wrap);
    const graph=section('3. Read the response graph');
    graph.append(el('p','muted','Schematic only — compare the relative lag, peak and duration. The second exposure is to the same antigen.'));
    const chart=el('div','zoo-acquired-card');chart.style.cssText='padding:12px;overflow:hidden';
    chart.innerHTML='<svg viewBox="0 0 640 300" role="img" aria-label="Schematic graph showing a small, delayed primary antibody response and a faster, higher secondary response" style="width:100%;height:auto;display:block"><line x1="58" y1="18" x2="58" y2="252" stroke="#334155" stroke-width="2"/><line x1="58" y1="252" x2="615" y2="252" stroke="#334155" stroke-width="2"/><line x1="75" y1="220" x2="600" y2="220" stroke="#e2e8f0" stroke-dasharray="4 5"/><line x1="75" y1="165" x2="600" y2="165" stroke="#e2e8f0" stroke-dasharray="4 5"/><line x1="75" y1="110" x2="600" y2="110" stroke="#e2e8f0" stroke-dasharray="4 5"/><text x="15" y="145" transform="rotate(-90 15 145)" font-size="13" fill="#111">Antibody level</text><text x="310" y="286" font-size="13" fill="#111">Time →</text><path d="M78 246 C110 245 125 240 145 215 S180 176 205 194 S250 238 300 246" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/><path d="M300 246 C325 245 335 180 365 95 S415 38 455 48 S520 100 590 112" fill="none" stroke="#16804a" stroke-width="4" stroke-linecap="round"/><line x1="90" y1="252" x2="90" y2="230" stroke="#111" stroke-width="2"/><line x1="305" y1="252" x2="305" y2="230" stroke="#111" stroke-width="2"/><text x="90" y="270" text-anchor="middle" font-size="11" fill="#111">1st exposure</text><text x="305" y="270" text-anchor="middle" font-size="11" fill="#111">2nd exposure</text><text x="172" y="165" font-size="13" fill="#1d4ed8" font-weight="700">Primary</text><text x="438" y="30" font-size="13" fill="#166534" font-weight="700">Secondary</text></svg><p style="font-size:12px;margin:8px 0 0;color:#475569">The curves are conceptual, not measured data. A secondary response is faster and higher because antigen-specific memory cells were formed after the first encounter.</p>';
    graph.append(chart);
    const mechanism=section('4. How immunological memory develops');
    const flow=el('div','zoo-acquired-flow');
    ['First exposure: antigen is recognised by specific naive lymphocytes','Clonal selection and expansion: matching B and T cells multiply','Effector phase: plasma cells secrete antibodies; effector T cells act','Memory phase: long-lived memory B and T cells remain','Repeat exposure: memory cells rapidly expand and generate effector cells'];
    const steps=['First exposure: antigen is recognised by specific naive lymphocytes','Clonal selection and expansion: matching B and T cells multiply','Effector phase: plasma cells secrete antibodies; effector T cells act','Memory phase: long-lived memory B and T cells remain','Repeat exposure: memory cells rapidly expand and generate effector cells'];
    steps.forEach((x,i)=>{flow.append(el('div','zoo-acquired-step',x));if(i<steps.length-1)flow.append(el('div','zoo-acquired-arrow','↓'));});mechanism.append(flow);
    const cells=section('5. Cells responsible for the recall response');
    const grid=el('div','zoo-acquired-grid');
    [['Memory B cells','Recognise the same antigen on re-exposure. They rapidly proliferate and can form antibody-secreting plasma cells.'],['Memory T cells','Persist after the first response and respond more rapidly when the same antigen is encountered again.'],['Plasma cells','Effector B-lineage cells that release large amounts of antigen-specific antibodies.'],['Helper T cells','Support B-cell activation and coordinate other immune responses.']].forEach(([a,b])=>{const c=el('article','zoo-acquired-card');c.append(el('h3','',a),el('p','',b));grid.append(c);});cells.append(grid);
    const booster=section('6. Booster dose and immunisation');
    booster.append(el('p','muted','A booster dose re-exposes the immune system to an antigen from a vaccine. It can reactivate antigen-specific memory cells and strengthen the protective response. The timing and number of doses depend on the vaccine and immunisation schedule.'));
    const note=el('p','zoo-acquired-note','Important: the secondary response is specific to the antigen previously encountered. Exposure to an unrelated antigen does not automatically trigger the same memory response.');booster.append(note);
    const traps=section('7. High-yield exam checkpoints');
    const ul=el('ul','zoo-acquired-traps');
    ['Primary response follows the first exposure to an antigen and is usually of low intensity.','Secondary response is also called the anamnestic or memory response.','Memory B and T lymphocytes are responsible for the faster recall response.','The secondary antibody response has a shorter lag phase and a higher, more sustained antibody level.','A booster dose can stimulate existing immunological memory.','The response is antigen-specific: memory for one antigen does not mean memory for every pathogen.'].forEach(x=>ul.append(el('li','',x)));traps.append(ul);
    const quiz=section('8. Quick check · 8 questions');quiz.append(el('p','muted','Choose one option for instant feedback.'),el('div','zoo-acquired-score','Answered: 0 / 8 · Correct: 0'));
    const qs=[
      ['The primary immune response occurs after:',['The first exposure to a particular antigen','Every unrelated infection','Transfer of ready-made antibodies only','A booster dose only'],0,'Primary response follows the first encounter with that antigen.'],
      ['The secondary response is also called:',['Anamnestic response','Inflammatory response','Innate response','Allergic barrier'],0,'Anamnestic means a recall or memory response.'],
      ['Which cells are central to immunological memory?',['Memory B and T lymphocytes','Red blood cells','Platelets','Neutrophils only'],0,'Antigen-specific memory B and T cells support recall responses.'],
      ['Compared with the primary response, the secondary response usually has:',['A shorter lag phase','A longer lag phase','No antigen specificity','No antibody production'],0,'Memory cells respond rapidly after re-exposure.'],
      ['The antibody level in a typical secondary humoral response is:',['Higher and more sustained','Always lower','Identical in every case','Absent'],0,'The secondary response is usually greater and lasts longer.'],
      ['A booster vaccine dose mainly aims to:',['Reactivate antigen-specific immune memory','Remove all lymphocytes','Prevent clonal expansion','Replace antibodies with red cells'],0,'A booster re-exposes the immune system to the vaccine antigen.'],
      ['A memory response is generally specific to:',['The antigen previously encountered','Every possible antigen','Only bacterial toxins','Only allergens'],0,'Adaptive immune memory is antigen-specific.'],
      ['Which event helps explain the strong secondary response?',['Rapid expansion of memory lymphocytes','Loss of all B cells','Reduced antigen recognition','Suppression of antibody formation'],0,'Memory lymphocytes rapidly expand and generate effector cells.']
    ];
    let answered=0,correct=0;const score=quiz.querySelector('.zoo-acquired-score');
    qs.forEach((q,i)=>{const box=el('div','zoo-acquired-question');box.append(el('h3','',(i+1)+'. '+q[0]));const fb=el('p','zoo-acquired-feedback','');fb.hidden=true;
      q[1].forEach((v,j)=>{const b=el('button','zoo-acquired-option',String.fromCharCode(65+j)+'. '+v);b.type='button';b.addEventListener('click',()=>{if(box.dataset.done)return;box.dataset.done='1';answered++;const ok=j===q[2];if(ok)correct++;b.classList.add(ok?'is-correct':'is-wrong');if(!ok)box.querySelectorAll('button')[q[2]].classList.add('is-correct');fb.hidden=false;fb.textContent=(ok?'Correct. ':'Review: ')+q[3];box.querySelectorAll('button').forEach(x=>x.disabled=true);score.textContent='Answered: '+answered+' / 8 · Correct: '+correct;});box.append(b);});box.append(fb);quiz.append(box);});
    main.insertBefore(sheet,main.querySelector('.foot')||null);
    const back=document.getElementById('backQuiz');if(back)back.href='/zoology-mcq.html?'+new URLSearchParams({concept:route.topic,conceptId:route.id});
  }


  function vaccinationAndImmunisation(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      const heading=hero.querySelector('h1,h2');
      if(heading){heading.textContent='Vaccination and Immunisation';}
      hero.querySelector('.eyebrow').textContent='ZOOLOGY · HUMAN HEALTH AND DISEASE';
      hero.querySelector('p').textContent='Learn how vaccines safely expose the immune system to antigens, generate immune memory and prepare the body for future encounters with a pathogen.';
      hero.querySelector('.hero-key').textContent='Vaccine principle · Active immunity · Memory B and T cells · Passive immunisation';
    }
    document.title='Vaccination and Immunisation | SkillUp Zoology';
    const sheet=document.createElement('section');sheet.id='vaccinationImmunisationSheet';sheet.className='card zoo-acquired-sheet';sheet.dataset.conceptId=route.id;
    const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
    const section=heading=>{const n=el('section','zoo-acquired-panel');n.append(el('h2','',heading));sheet.append(n);return n;};
    const intro=section('1. Vaccination and immunisation');
    intro.append(el('p','muted','Vaccination is the administration of a vaccine. Immunisation is the process of developing protection against a disease, usually after vaccination or sometimes by receiving ready-made antibodies. Vaccines expose the immune system to selected antigenic material without requiring the person to undergo the full disease.'));
    const tags=el('div','zoo-acquired-tags');['Antigen exposure','Active immune response','Memory B cells','Memory T cells'].forEach(x=>tags.append(el('span','zoo-acquired-tag',x)));intro.append(tags);
    const principle=section('2. Principle of vaccination: immunological memory');
    const flow=el('div','zoo-acquired-flow');
    ['Vaccine introduces antigenic material','Specific B and T lymphocytes recognise the antigen','Selected lymphocytes activate and multiply','Effector cells act; antibodies may neutralise the antigen','Memory B and T cells remain','Later exposure triggers a faster, stronger secondary response'].forEach((x,i)=>{flow.append(el('div','zoo-acquired-step',x));if(i<5)flow.append(el('div','zoo-acquired-arrow','↓'));});principle.append(flow);
    principle.append(el('p','zoo-acquired-note','Key NCERT principle: vaccination works because the immune system can remember a previously encountered antigen.'));
    const tableSec=section('3. Active vs passive immunisation');
    const wrap=el('div','zoo-acquired-table-wrap'),tbl=el('table','zoo-acquired-table'),thead=el('thead',''),hr=el('tr','');
    ['Feature','Active immunisation','Passive immunisation'].forEach(x=>hr.append(el('th','',x)));thead.append(hr);tbl.append(thead);
    const tb=el('tbody','');
    [['Protection comes from','The recipient’s own immune response','Ready-made antibodies transferred to the recipient'],['Onset','Usually takes time to develop','Usually rapid / immediate'],['Memory cells','Usually generated','Not generated by the transferred antibodies themselves'],['Duration','Usually longer-lasting','Temporary; antibodies are gradually removed'],['Examples','Vaccination; immunity after natural infection','Maternal antibodies; antitoxin; anti-snake venom'],['Use','Prevention and longer-term protection','Rapid, short-term protection when urgently needed']].forEach(row=>{const tr=el('tr','');row.forEach(x=>tr.append(el('td','',x)));tb.append(tr);});tbl.append(tb);wrap.append(tbl);tableSec.append(wrap);
    const examples=section('4. Examples you should remember');
    const grid=el('div','zoo-acquired-grid');
    [['Artificial active','Vaccination stimulates the recipient’s own B and T lymphocytes and can establish immune memory.'],['Natural active','An immune response develops after natural infection; this may also create memory cells.'],['Natural passive','Maternal IgG crosses the placenta; IgA in colostrum and breast milk helps protect the infant.'],['Artificial passive','Preformed antibodies are administered, for example antitoxin in selected cases of tetanus exposure or antivenom for snake envenomation.']].forEach(([a,b])=>{const c=el('article','zoo-acquired-card');c.append(el('h3','',a),el('p','',b));grid.append(c);});examples.append(grid);
    const types=section('5. Vaccine preparations: broad categories');
    const tgrid=el('div','zoo-acquired-grid');
    [['Live attenuated','Contains a weakened form of the pathogen that can replicate to a limited extent.'],['Inactivated','Contains a pathogen that has been killed or inactivated and cannot replicate.'],['Subunit / recombinant','Contains selected antigenic components; recombinant hepatitis B vaccine is a textbook example.'],['Toxoid','Contains an inactivated toxin that stimulates protection against the toxin.'],['Conjugate','Links a polysaccharide antigen to a protein carrier to improve the immune response, especially in young children.'],['Nucleic-acid platforms · extension','mRNA or DNA instructions enable host cells to produce an antigen that stimulates an immune response.']].forEach(([a,b])=>{const c=el('article','zoo-acquired-card');c.append(el('h3','',a),el('p','',b));tgrid.append(c);});types.append(tgrid);
    types.append(el('p','zoo-acquired-note','Exam scope note: the central textbook concept is antigen exposure followed by antibody production and formation of memory B and T cells. The platform categories are useful supporting knowledge; not every category is equally emphasised in the core NCERT passage.'));
    const recombinant=section('6. Recombinant vaccine production');
    recombinant.append(el('p','muted','Recombinant DNA technology can be used to produce antigenic proteins of a pathogen in suitable host cells such as bacteria or yeast. The purified antigen is then used in a vaccine. The NCERT example is the hepatitis B vaccine produced using yeast.'));
    const compare=section('7. Vaccination is not the same as passive immunisation');
    compare.append(el('p','muted','A vaccine usually stimulates active immunity and immune memory. By contrast, antitoxin and antivenom supply preformed antibodies and provide passive protection. Passive antibody treatment can act quickly, but it does not create the same long-term memory response as vaccination.'));
    const traps=section('8. High-yield exam checkpoints');
    const ul=el('ul','zoo-acquired-traps');
    ['Vaccination is based on the memory property of the immune system.','Vaccines contain antigenic material such as pathogen proteins or weakened / inactivated pathogens.','Vaccination generally induces artificial active immunity.','Memory B and T cells help produce a rapid response on subsequent exposure to the same antigen.','Hepatitis B vaccine is an NCERT example of a recombinant vaccine produced using yeast.','Antitoxin and antivenom contain preformed antibodies and are examples of passive immunisation.','Colostrum is rich in IgA; maternal IgG can cross the placenta.'].forEach(x=>ul.append(el('li','',x)));traps.append(ul);
    const quiz=section('9. Quick check · 8 questions');quiz.append(el('p','muted','Choose one answer for instant feedback.'),el('div','zoo-acquired-score','Answered: 0 / 8 · Correct: 0'));
    const qs=[
      ['The principle of vaccination is based mainly on:',['Immunological memory','Loss of all lymphocytes','Destruction of bone marrow','Inhibition of antibody production'],0,'Vaccination prepares immune memory for later exposure.'],
      ['Vaccination usually produces which type of immunity?',['Artificial active','Natural passive','Artificial passive','Innate only'],0,'The vaccine stimulates the recipient’s own immune response.'],
      ['Which cells are generated to support a faster response on re-exposure?',['Memory B and T cells','Red blood cells','Platelets','Only neutrophils'],0,'Memory B and T cells recognise the same antigen on later exposure.'],
      ['A recombinant hepatitis B vaccine is produced using:',['Antigenic protein made through recombinant technology','Live hepatitis B virus only','Ready-made human antibodies','Snake venom'],0,'The textbook example uses recombinant antigen production in yeast.'],
      ['Antivenom provides protection mainly by:',['Supplying preformed antibodies','Generating vaccine memory first','Stimulating red cell production','Producing new pathogens'],0,'Antivenom supplies antibodies that bind components of snake venom.'],
      ['Which is an example of natural passive immunity?',['IgA received through colostrum','Vaccination','Recovery after infection','A booster dose'],0,'Colostrum transfers ready-made maternal IgA to the infant.'],
      ['Compared with vaccination, passive immunisation generally:',['Acts rapidly but is temporary','Always creates long-lasting memory','Requires the recipient to produce all antibodies','Has a longer lag phase'],0,'Transferred antibodies can act quickly but do not themselves establish immune memory.'],
      ['A later encounter with the same pathogen can trigger:',['A faster secondary response','No immune response','Only innate barriers','Loss of memory cells'],0,'Antigen-specific memory cells support a faster, stronger recall response.']
    ];
    let answered=0,correct=0;const score=quiz.querySelector('.zoo-acquired-score');
    qs.forEach((q,i)=>{const box=el('div','zoo-acquired-question');box.append(el('h3','',(i+1)+'. '+q[0]));const fb=el('p','zoo-acquired-feedback','');fb.hidden=true;
      q[1].forEach((v,j)=>{const b=el('button','zoo-acquired-option',String.fromCharCode(65+j)+'. '+v);b.type='button';b.addEventListener('click',()=>{if(box.dataset.done)return;box.dataset.done='1';answered++;const ok=j===q[2];if(ok)correct++;b.classList.add(ok?'is-correct':'is-wrong');if(!ok)box.querySelectorAll('button')[q[2]].classList.add('is-correct');fb.hidden=false;fb.textContent=(ok?'Correct. ':'Review: ')+q[3];box.querySelectorAll('button').forEach(x=>x.disabled=true);score.textContent='Answered: '+answered+' / 8 · Correct: '+correct;});box.append(b);});box.append(fb);quiz.append(box);});
    main.insertBefore(sheet,main.querySelector('.foot')||null);
    const back=document.getElementById('backQuiz');if(back)back.href='/zoology-mcq.html?'+new URLSearchParams({concept:route.topic,conceptId:route.id});
  }

  function antigensAndAntibodies(main) {
    removeLegacy(main);
    const hero=main.querySelector('.hero');
    if(hero){
      hero.style.setProperty('display','block','important');
      const heading=hero.querySelector('h1,h2');
      if(heading){heading.textContent='Antigens and Antibodies';}
      hero.querySelector('.eyebrow').textContent='ZOOLOGY · HUMAN HEALTH AND DISEASE';
      hero.querySelector('p').textContent='Understand antigen recognition, antibody structure, immunoglobulin classes and the major antigen–antibody reactions.';
      hero.querySelector('.hero-key').textContent='Antigens · H₂L₂ antibody · Five immunoglobulin classes · Antigen–antibody reactions';
    }
    document.title='Antigens and Antibodies | SkillUp Zoology';
    const sheet=document.createElement('section');sheet.id='antigensAntibodiesSheet';sheet.className='card zoo-ag-sheet';sheet.dataset.conceptId=route.id;
    const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n;};
    const section=(heading)=>{const n=el('section','zoo-ag-panel');n.append(el('h2','',heading));sheet.append(n);return n;};
    const intro=section('1. What are antigens?');
    intro.append(el('p','muted','An antigen is a substance or molecular structure specifically recognised by antibodies or lymphocyte receptors. An immunogen is an antigen that can induce an immune response. Many antigens are proteins or complex molecules on the surface of microbes or other cells.'));
    const tags=el('div','zoo-ag-tags');['Specific recognition','Epitope = antigenic determinant','Paratope = antibody binding site','Immunogen can induce a response'].forEach(x=>tags.append(el('span','zoo-ag-tag',x)));intro.append(tags);
    const terms=section('2. Important antigen-related terms');
    const termGrid=el('div','zoo-ag-grid');
    [['Epitope','The specific part of an antigen recognised by an antibody or an antigen receptor. Also called an antigenic determinant.'],['Paratope','The antigen-binding region of an antibody that recognises an epitope.'],['Immunogen','A substance capable of initiating an immune response.'],['Hapten','A small molecule that can bind specifically to an antibody but usually becomes immunogenic only when attached to a carrier protein.'],['Adjuvant','A substance added to a vaccine formulation to enhance the immune response to its antigen.'],['Antigen-presenting cell (APC)','A cell such as a dendritic cell, macrophage or B cell that processes antigen and presents peptide fragments with MHC molecules to T cells.']].forEach(([a,b])=>{const c=el('article','zoo-ag-card');c.append(el('h3','',a),el('p','',b));termGrid.append(c);});terms.append(termGrid);
    const structure=section('3. Structure of an antibody');
    structure.append(el('p','muted','Antibodies (immunoglobulins, Ig) are antigen-binding proteins. A typical monomeric antibody has a flexible Y-shaped structure made of four polypeptide chains: two identical heavy chains and two identical light chains, linked by disulphide bonds.'));
    const diagram=el('div','zoo-ag-diagram');
    diagram.innerHTML='<svg viewBox="0 0 340 210" role="img" aria-label="Simplified Y-shaped antibody showing two antigen-binding arms, heavy chains and light chains"><path d="M170 180 L170 116 L88 34 M170 116 L252 34" fill="none" stroke="#256b9a" stroke-width="15" stroke-linecap="round"/><path d="M145 91 L72 18 M195 91 L268 18" fill="none" stroke="#e0a33a" stroke-width="9" stroke-linecap="round"/><path d="M170 116 L170 180" fill="none" stroke="#256b9a" stroke-width="15" stroke-linecap="round"/><circle cx="72" cy="18" r="5" fill="#256b9a"/><circle cx="268" cy="18" r="5" fill="#256b9a"/><g fill="#18384f" font-size="11" font-weight="700"><text x="170" y="201" text-anchor="middle">Fc region</text><text x="170" y="13" text-anchor="middle">Antigen-binding sites</text><text x="16" y="104">Light chain</text><text x="251" y="103">Heavy chain</text></g><g stroke="#64748b" stroke-width="1"><path d="M82 91 L46 91 M258 91 L293 91 M170 171 L170 184"/></g></svg>';
    structure.append(diagram);
    const parts=el('div','zoo-ag-grid');
    [['Two heavy chains','Longer chains form the inner arms and the stem of the Y.'],['Two light chains','Shorter chains lie along the outer parts of the two arms.'],['Variable regions','At the tips of the Y; form the antigen-binding sites and provide specificity.'],['Constant regions','More conserved regions; help determine antibody class and effector function.'],['Fab region','The two antigen-binding arms; bind the specific epitope.'],['Fc region','The stem; interacts with Fc receptors and complement components.']].forEach(([a,b])=>{const c=el('article','zoo-ag-card');c.append(el('h3','',a),el('p','',b));parts.append(c);});structure.append(parts);
    const classes=section('4. Five major classes of immunoglobulins');
    const wrap=el('div','zoo-ag-table-wrap'),tbl=el('table','zoo-ag-table'),thead=el('thead',''),hr=el('tr','');
    ['Class','Main location / role','High-yield point'].forEach(x=>hr.append(el('th','',x)));thead.append(hr);tbl.append(thead);const tb=el('tbody','');
    [['IgG','Blood and tissue fluids; major antibody in secondary response.','Most abundant in serum; crosses the placenta.'],['IgA','Mucosal secretions, saliva, tears and milk.','Secretory IgA protects mucosal surfaces; abundant in colostrum.'],['IgM','Mainly blood; often first antibody produced in a primary response.','Usually pentameric when secreted; effective at agglutination.'],['IgE','Associated with mast cells and basophils.','Important in allergic reactions and defence against certain parasites.'],['IgD','Mainly on the surface of naïve B lymphocytes.','Functions as a B-cell antigen receptor.']].forEach(row=>{const tr=el('tr','');row.forEach(x=>tr.append(el('td','',x)));tb.append(tr);});tbl.append(tb);wrap.append(tbl);classes.append(wrap);
    const reaction=section('5. How antigen and antibody bind');
    reaction.append(el('p','muted','The variable region of an antibody binds a matching epitope. The interaction is specific and reversible, relying on non-covalent forces such as hydrogen bonds, electrostatic interactions, van der Waals forces and hydrophobic interactions.'));
    const seq=el('div','zoo-ag-flow');['Matching antigen epitope','Specific antibody paratope recognises the epitope','Antigen–antibody complex forms','Binding can neutralise the target or mark it for removal'].forEach((x,i)=>{seq.append(el('div','zoo-ag-step',x));if(i<3)seq.append(el('div','zoo-ag-arrow','↓'));});reaction.append(seq);
    const reactions=section('6. Major antigen–antibody reactions');
    const reactionGrid=el('div','zoo-ag-grid');
    [['Neutralisation','Antibodies bind toxins or viruses and block their harmful action or attachment to host cells.'],['Agglutination','Antibodies cross-link particulate antigens, such as bacteria or red blood cells, causing visible clumping.'],['Precipitation','Antibodies cross-link soluble antigens to form larger, insoluble antigen–antibody complexes.'],['Opsonisation','Antibodies coat a pathogen and make it easier for phagocytes to recognise and engulf it.'],['Complement activation','Certain antibody–antigen complexes activate the classical complement pathway, which can promote inflammation, opsonisation and lysis.']].forEach(([a,b])=>{const c=el('article','zoo-ag-card');c.append(el('h3','',a),el('p','',b));reactionGrid.append(c);});reactions.append(reactionGrid);
    const exam=section('7. Applications and exam connections');
    const ul=el('ul','zoo-ag-traps');
    ['ABO blood grouping is based on antigen–antibody agglutination reactions.','Many diagnostic tests use specific antigen–antibody binding to detect an antigen or an antibody in a sample.','Neutralising antibodies can block toxins or prevent viruses from attaching to host cells.','Opsonisation enhances phagocytosis; it does not itself mean the pathogen has already been engulfed.','An antigen is not necessarily an immunogen: a hapten may bind an antibody but needs a carrier to induce an immune response.'].forEach(x=>ul.append(el('li','',x)));exam.append(ul);
    const recall=section('8. Quick recall');
    [['What is an epitope?','The antigenic determinant recognised by an antibody or lymphocyte receptor.'],['What is a paratope?','The antigen-binding site of an antibody.'],['What is the antibody chain composition?','Two identical heavy chains and two identical light chains (H₂L₂).'],['Which immunoglobulin crosses the placenta?','IgG.'],['Which immunoglobulin is abundant in colostrum?','IgA.'],['Which antibody is commonly produced first in a primary response?','IgM.'],['What is agglutination?','Antibody-mediated clumping of particulate antigens.']].forEach(([q,a])=>{const d=el('details','zoo-ag-recall');d.append(el('summary','',q),el('p','',a));recall.append(d);});
    const quiz=section('9. Quick check · 8 questions');quiz.append(el('p','muted','Choose one option for instant feedback.'),el('div','zoo-ag-score','Answered: 0 / 8 · Correct: 0'));
    const qs=[
      ['The specific region of an antigen recognised by an antibody is the:',['Paratope','Epitope','Fc region','Constant region'],1,'An epitope is the antigenic determinant; the paratope is the antibody site that binds it.'],
      ['A typical antibody monomer contains:',['Four heavy chains','Two heavy and two light chains','Two light chains only','One heavy and one light chain'],1,'The standard structure is H₂L₂.'],
      ['Which immunoglobulin crosses the placenta?',['IgM','IgA','IgG','IgE'],2,'IgG is the class that crosses the placenta.'],
      ['The first antibody commonly produced in a primary response is:',['IgM','IgE','IgD','IgA'],0,'IgM is usually the first antibody class secreted in a primary response.'],
      ['Antibody-mediated clumping of particulate antigens is called:',['Precipitation','Agglutination','Neutralisation','Opsonisation'],1,'Agglutination produces clumps of particulate antigens.'],
      ['Which antibody is abundant in colostrum and mucosal secretions?',['IgD','IgE','IgA','IgM'],2,'Secretory IgA protects mucosal surfaces and is abundant in colostrum.'],
      ['Opsonisation mainly helps to:',['Prevent all antibody production','Enhance phagocytosis','Create new antigens','Stop lymphocyte formation'],1,'Opsonins coat targets and improve their recognition and uptake by phagocytes.'],
      ['A hapten usually becomes immunogenic when it:',['Binds a carrier protein','Changes into an antibody','Enters a red blood cell','Binds complement alone'],0,'A hapten generally needs a carrier molecule to induce an immune response.']
    ];
    let answered=0,correct=0;const score=quiz.querySelector('.zoo-ag-score');
    qs.forEach((q,i)=>{const box=el('div','zoo-ag-question');box.append(el('h3','',(i+1)+'. '+q[0]));const fb=el('p','zoo-ag-feedback','');fb.hidden=true;
      q[1].forEach((v,j)=>{const b=el('button','zoo-ag-option',String.fromCharCode(65+j)+'. '+v);b.type='button';b.addEventListener('click',()=>{if(box.dataset.done)return;box.dataset.done='1';answered++;const ok=j===q[2];if(ok)correct++;b.classList.add(ok?'is-correct':'is-wrong');if(!ok)box.querySelectorAll('button')[q[2]].classList.add('is-correct');fb.hidden=false;fb.textContent=(ok?'Correct. ':'Review: ')+q[3];box.querySelectorAll('button').forEach(x=>x.disabled=true);score.textContent='Answered: '+answered+' / 8 · Correct: '+correct;});box.append(b);});box.append(fb);quiz.append(box);});
    main.insertBefore(sheet,main.querySelector('.foot')||null);
    const back=document.getElementById('backQuiz');if(back)back.href='/zoology-mcq.html?'+new URLSearchParams({concept:route.topic,conceptId:route.id});
  }


  // Evolution lessons already mount their own topic-specific sections before this
  // deferred controller runs. Register and enhance those exact roots instead of
  // hiding them or rebuilding their existing interactive questions.
  const evolutionLessons = {
    'Speciation': {id:'su-speciation', branches:[
      ['Species formation','Speciation is the formation of distinct species from ancestral populations.'],
      ['Reduced gene flow','Isolation limits gene exchange; mutation, natural selection and genetic drift drive divergence.'],
      ['Allopatric speciation','A physical geographic barrier separates populations and reduces gene flow.'],
      ['Sympatric speciation','Reproductive isolation develops without geographic separation; polyploidy can contribute in plants.'],
      ['Prezygotic barriers','Habitat, temporal, behavioural, mechanical and gametic barriers reduce successful fertilisation.'],
      ['Postzygotic barriers','Hybrid inviability, sterility and breakdown act after fertilisation.']
    ]},
    'Natural Selection and Fitness': {id:'su-selection-fitness', branches:[
      ['Heritable variation','Individuals differ; inherited variation is the raw material on which selection acts.'],
      ['Differential reproduction','Individuals with advantageous heritable traits leave more offspring in a given environment.'],
      ['Biological fitness','Fitness means reproductive contribution to subsequent generations, not strength alone.'],
      ['Selection patterns','Stabilising favours intermediates; directional favours one extreme; disruptive favours both extremes.'],
      ['Examples','Industrial melanism and antibiotic resistance illustrate changing frequency of heritable variants under selection.'],
      ['Population change','Natural selection acts on individual phenotypes; evolution is a population-level change over generations.']
    ]},
    'Human Evolution': {id:'su-human-evolution', branches:[
      ['Common ancestry','Humans and living apes share ancestors; human evolution is branching, not a ladder of living species.'],
      ['Early hominins','Australopithecines were bipedal early hominins; fossils reveal a mosaic of ancestral and derived traits.'],
      ['Homo habilis','Early Homo is associated with stone tools and brain enlargement compared with earlier hominins.'],
      ['Homo erectus','A later early Homo form with larger brain size and dispersal beyond Africa.'],
      ['Neanderthals','An extinct human lineage lived alongside other humans; they were not a necessary universal ancestor of modern humans.'],
      ['Homo sapiens','Modern humans originated in Africa and dispersed widely; culture and technology developed over time.']
    ]}
  };
  function evolution(main, lesson) {
    const sheet = document.getElementById(lesson.id);
    // The production SEO pass demotes dynamic HTML template h1 tags to h2.
    // Identify the actual topic heading by its hero location and exact title,
    // not the build-dependent heading level.
    const heading=sheet?.querySelector('.hero h1,.hero h2');
    if (!sheet || sheet.parentElement !== main || !heading ||
        normalize(heading.textContent) !== normalize(route.topic) ||
        sheet.querySelectorAll('.quizq').length !== 8) return false;
    if(heading.tagName==='H2'){
      const title=document.createElement('h1');title.textContent=heading.textContent;
      heading.replaceWith(title);
    }
    removeLegacy(main);
    sheet.style.setProperty('display','block','important');
    sheet.dataset.conceptId=route.id;
    sheet.classList.add('zoo-evolution-sheet');
    const create=(tag,cls,label)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(label)e.textContent=label;return e;};
    const map=create('div','sum-map zoo-evolution-map');
    map.dataset.topic=route.topic;map.dataset.subject='zoology';
    map.setAttribute('role','region');map.setAttribute('aria-label',route.topic+' mind map');
    const head=create('div','sum-map-head');head.append(create('h2','sum-map-heading','Interactive mind map'),
      create('p','sum-map-caption','Select a branch to expand or collapse its explanation.'));
    const graph=create('div','sum-map-graph');
    const hub=create('div','sum-map-hub');hub.append(create('span','sum-map-kicker','EVOLUTION'),create('strong','sum-map-title',route.topic));
    const tree=create('div','sum-map-tree');tree.setAttribute('role','list');
    lesson.branches.forEach(([label,fact],i)=>{
      const node=create('div','sum-map-node');node.dataset.branch=String(i);node.setAttribute('role','listitem');
      const detail=create('details','sum-map-detail');detail.open=true;
      detail.append(create('summary','sum-map-label',label),create('p','sum-map-fact',fact));
      node.append(detail);tree.append(node);
    });
    graph.append(hub,tree);map.append(head,graph);
    const hero=sheet.querySelector('.hero');
    if(hero)hero.after(map);else sheet.prepend(map);
    const footer=create('nav','learning-links zoo-evolution-footer');footer.setAttribute('aria-label','Lesson footer navigation');
    const query='?'+new URLSearchParams({concept:route.topic,conceptId:route.id});
    for(const [file,label] of [['zoology-home.html','Zoology pathway'],['zoology-quicklearn.html','Quick Learn'],['zoology-mcq.html','Practice']]){
      const a=create('a','',label);a.href='/'+file+(file==='zoology-home.html'?'':query);footer.append(a);
    }
    sheet.append(footer);
    const back=document.getElementById('backQuiz');if(back)back.href='/zoology-mcq.html'+query;
    return true;
  }


  function malaria(main) {
    removeLegacy(main);
    const sheet=el('section','zoo-acquired-sheet');
    sheet.id='malariaSheet';sheet.dataset.conceptId=route.id;
    const hero=el('div','zoo-acquired-hero');
    hero.append(el('p','zoo-acquired-kicker','HUMAN HEALTH AND DISEASE'),el('h1','','Malaria'),
      el('p','zoo-acquired-lead','A protozoan infection transmitted by an infected female Anopheles mosquito. Follow the parasite through two hosts and connect red blood cell rupture with recurring fever.'));
    sheet.append(hero);
    const section=(title)=>{const x=el('section','zoo-acquired-section');x.append(el('h2','',title));sheet.append(x);return x;};
    const intro=section('1. Cause, vector and important species');
    intro.append(el('p','','Malaria is caused by protozoan parasites of the genus Plasmodium. The vector is the infected female Anopheles mosquito. The parasite requires two hosts: human and mosquito.'));
    const grid=el('div','zoo-acquired-grid');
    [['Causative agent','Plasmodium species'],['Vector','Infected female Anopheles mosquito'],['Infective stage for humans','Sporozoite'],['Infective stage for mosquito','Gametocytes in human blood'],['Most severe NCERT example','Plasmodium falciparum'],['Key symptom link','Haemozoin released when infected RBCs rupture']].forEach(([a,b])=>{const c=el('article','zoo-acquired-card');c.append(el('h3','',a),el('p','',b));grid.append(c);});
    [['P. vivax','A common human malaria species; some parasites can persist as dormant liver hypnozoites.'],['P. falciparum','Can cause severe or life-threatening malaria; classically linked with malignant malaria in NCERT.'],['P. malariae','Another species that infects humans.'],['P. ovale and P. knowlesi','Additional recognised human-infecting species.']].forEach(([a,b])=>{const c=el('article','zoo-acquired-card');c.append(el('h3','',a),el('p','',b));grid.append(c);});
    intro.append(grid);
    const life=section('2. Life cycle of Plasmodium');
    life.append(el('p','','Human host: asexual multiplication in liver cells and red blood cells. Mosquito host: sexual reproduction and formation of sporozoites.'));
    const flow=el('div','zoo-acquired-flow');
    [['1 · Mosquito to human','An infected female Anopheles injects sporozoites while taking a blood meal.'],['2 · Liver stage','Sporozoites travel to the liver and multiply inside liver cells.'],['3 · RBC stage','Released merozoites enter red blood cells, develop and multiply asexually.'],['4 · RBC rupture','Infected RBCs burst, releasing merozoites and haemozoin; fresh RBCs become infected.'],['5 · Gametocytes','Some blood-stage parasites differentiate into male and female gametocytes.'],['6 · Human to mosquito','Another female Anopheles ingests gametocytes during a blood meal.'],['7 · Mosquito gut','Fertilisation and further development occur in the mosquito gut; an ookinete and oocyst develop.'],['8 · Sporozoites return','Sporozoites form, migrate to salivary glands and can infect the next human host.']].forEach(([a,b],i)=>{const c=el('article','zoo-acquired-step');c.append(el('h3','',a),el('p','',b));flow.append(c);if(i<7)flow.append(el('div','zoo-acquired-arrow','↓'));});
    life.append(flow);
    const key=section('3. Why does malaria cause chills and fever?');
    key.append(el('p','','When infected red blood cells rupture, they release merozoites and the toxic pigment haemozoin. Haemozoin is associated with the characteristic chills and high fever described in the NCERT account. Fever periodicity varies with the Plasmodium species and infection; do not treat one fixed interval as universal.'));
    const compare=section('4. High-yield stages and host comparison');
    const table=el('div','zoo-acquired-table-wrap'),tbl=el('table','zoo-acquired-table'),thead=el('thead',''),tr=el('tr','');
    ['Feature','Human host','Female Anopheles host'].forEach(x=>tr.append(el('th','',x)));thead.append(tr);tbl.append(thead);
    const body=el('tbody','');
    [['Main reproduction','Asexual multiplication','Sexual reproduction and sporogony'],['Major sites','Liver cells and RBCs','Gut and salivary glands'],['Stage transmitted onward','Gametocytes in blood','Sporozoites in saliva'],['Role in cycle','Intermediate host','Definitive host and vector']].forEach(row=>{const r=el('tr','');row.forEach(x=>r.append(el('td','',x)));body.append(r);});
    tbl.append(body);table.append(tbl);compare.append(table);
    const symptoms=section('5. Symptoms, diagnosis and prevention');
    symptoms.append(el('p','','Common features include fever, chills, headache, body aches, sweating and fatigue. Severe malaria may involve impaired consciousness, seizures, breathing difficulty, jaundice or other organ complications.'));
    const cards=el('div','zoo-acquired-grid');
    [['Diagnosis','Prompt testing is important. Diagnosis commonly uses blood-film microscopy or rapid diagnostic tests.'],['Prevent mosquito bites','Use insecticide-treated bed nets, repellents, protective clothing and window screens.'],['Reduce mosquito breeding','Remove stagnant water around homes and follow local vector-control guidance.'],['Treatment','Malaria requires prompt assessment and species-appropriate antimalarial treatment by a qualified clinician. Do not self-medicate.']].forEach(([a,b])=>{const c=el('article','zoo-acquired-card');c.append(el('h3','',a),el('p','',b));cards.append(c);});symptoms.append(cards);
    const recall=section('6. Quick recall');
    [['Causative organism?','Plasmodium.'],['Vector?','Infected female Anopheles mosquito.'],['Human-infective stage?','Sporozoite.'],['Stage taken up by mosquito?','Male and female gametocytes.'],['Where does asexual multiplication occur in humans?','Liver cells and red blood cells.'],['What is haemozoin linked with?','Chills and high fever following infected RBC rupture.'],['Which species is highlighted as the most serious in NCERT?','Plasmodium falciparum.']].forEach(([q,a])=>{const d=el('details','zoo-acquired-recall');d.append(el('summary','',q),el('p','',a));recall.append(d);});
    const quiz=section('7. Quick check · 8 questions');quiz.append(el('p','zoo-acquired-muted','Choose one option for instant feedback.'),el('div','zoo-acquired-score','Answered: 0 / 8 · Correct: 0'));
    const qs=[
      ['Malaria is caused by:',['A bacterium','A protozoan of genus Plasmodium','A virus','A fungus'],1,'Plasmodium is a protozoan parasite.'],
      ['The vector of human malaria is:',['Male Anopheles','Female Anopheles','Aedes male','Housefly'],1,'The infected female Anopheles transmits malaria.'],
      ['The infective stage injected into humans is:',['Merozoite','Gametocyte','Sporozoite','Ookinete'],2,'Sporozoites are injected from mosquito salivary glands.'],
      ['After entering humans, sporozoites first reach the:',['Lungs','Liver','Kidneys','Spleen only'],1,'They travel to liver cells and multiply.'],
      ['Asexual multiplication occurs in human:',['Liver cells and RBCs','Mosquito gut only','Salivary glands','Intestinal lumen'],0,'The human stages include liver and red blood cells.'],
      ['Haemozoin is released in association with:',['Platelet formation','Rupture of infected RBCs','Antibody secretion','Mosquito egg laying'],1,'RBC rupture releases haemozoin and is linked with chills and fever.'],
      ['The mosquito takes up which stage from infected human blood?',['Sporozoites','Gametocytes','Liver schizonts','Oocysts'],1,'Gametocytes are ingested by a feeding female mosquito.'],
      ['The most serious species highlighted in NCERT is:',['P. falciparum','P. malariae','P. vivax','P. ovale'],0,'NCERT identifies P. falciparum as the most serious and potentially fatal form.']
    ];
    let answered=0,correct=0;const score=quiz.querySelector('.zoo-acquired-score');
    qs.forEach((q,i)=>{const box=el('div','zoo-acquired-question');box.append(el('h3','',(i+1)+'. '+q[0]));const fb=el('p','zoo-acquired-feedback','');fb.hidden=true;
      q[1].forEach((v,j)=>{const b=el('button','zoo-acquired-option',String.fromCharCode(65+j)+'. '+v);b.type='button';b.addEventListener('click',()=>{if(box.dataset.done)return;box.dataset.done='1';answered++;const ok=j===q[2];if(ok)correct++;b.classList.add(ok?'is-correct':'is-wrong');if(!ok)box.querySelectorAll('button')[q[2]].classList.add('is-correct');fb.hidden=false;fb.textContent=(ok?'Correct. ':'Review: ')+q[3];box.querySelectorAll('button').forEach(x=>x.disabled=true);score.textContent='Answered: '+answered+' / 8 · Correct: '+correct;});box.append(b);});box.append(fb);quiz.append(box);});
    main.insertBefore(sheet,main.querySelector('.foot')||null);
    const back=document.getElementById('backQuiz');if(back)back.href='/zoology-mcq.html?'+new URLSearchParams({concept:route.topic,conceptId:route.id});
  }


  function plasmodiumLifeCycle(main) {
    removeLegacy(main);
    const sheet=el('section','zoo-acquired-sheet');
    sheet.id='plasmodiumLifeCycleSheet';sheet.dataset.conceptId=route.id;
    const hero=el('div','zoo-acquired-hero');
    hero.append(el('p','zoo-acquired-kicker','HUMAN HEALTH AND DISEASE'),el('h1','','Plasmodium Life Cycle'),el('p','zoo-acquired-lead','Trace the malaria parasite through two hosts: asexual multiplication in humans and sexual reproduction in the female Anopheles mosquito.'));
    sheet.append(hero);
    const section=title=>{const x=el('section','zoo-acquired-section');x.append(el('h2','',title));sheet.append(x);return x;};
    const overview=section('1. The two-host cycle at a glance'),chips=el('div','zoo-acquired-grid');
    [['Human','Intermediate host in the NCERT life-cycle description; asexual stages occur in liver cells and RBCs.'],['Female Anopheles','Definitive host and vector; sexual reproduction and sporogony occur in the mosquito.'],['Infective stage to human','Sporozoite, delivered during the bite of an infected mosquito.'],['Stage infective to mosquito','Gametocytes, taken up from the blood of an infected human.']].forEach(([a,b])=>{const c=el('article','zoo-acquired-card');c.append(el('h3','',a),el('p','',b));chips.append(c);});overview.append(chips);
    const human=section('2. Human host · asexual phase'),hflow=el('div','zoo-acquired-flow');
    [['1 · Sporozoites enter','An infected female Anopheles injects sporozoites while feeding. These travel through the blood to the liver.'],['2 · Liver stage','Sporozoites enter liver cells and multiply asexually, forming many merozoites. Infected liver cells rupture and release them.'],['3 · Red blood cell invasion','Merozoites enter red blood cells and develop through ring / trophozoite and schizont stages.'],['4 · RBC rupture and reinfection','Infected RBCs rupture, releasing merozoites that invade more RBCs. Haemozoin is released during this process and is associated with chills and fever.'],['5 · Gametocyte formation','Some blood-stage parasites differentiate into male microgametocytes and female macrogametocytes. These are taken up by a mosquito.']].forEach(([a,b],i)=>{const c=el('article','zoo-acquired-step');c.append(el('h3','',a),el('p','',b));hflow.append(c);if(i<4)hflow.append(el('div','zoo-acquired-arrow','↓'));});human.append(hflow);
    const mosquito=section('3. Female Anopheles · sexual phase and sporogony'),mflow=el('div','zoo-acquired-flow');
    [['6 · Gametocytes ingested','A female Anopheles takes a blood meal and ingests male and female gametocytes.'],['7 · Gamete formation and fertilisation','In the mosquito gut, the male gametocyte forms motile microgametes; the female forms a macrogamete. Fusion produces a zygote.'],['8 · Ookinete and oocyst','The zygote elongates into a motile ookinete, which penetrates the gut wall and develops into an oocyst.'],['9 · Sporozoite formation','Sporogony inside the oocyst produces numerous sporozoites. The oocyst ruptures and releases them.'],['10 · Salivary glands','Sporozoites migrate to the mosquito salivary glands. During a later bite, they can enter another human and restart the cycle.']].forEach(([a,b],i)=>{const c=el('article','zoo-acquired-step');c.append(el('h3','',a),el('p','',b));mflow.append(c);if(i<4)mflow.append(el('div','zoo-acquired-arrow','↓'));});mosquito.append(mflow);
    const cmp=section('4. Compare the hosts'),wrap=el('div','zoo-acquired-table-wrap'),tbl=el('table','zoo-acquired-table'),thead=el('thead',''),hr=el('tr','');
    ['Feature','Human','Female Anopheles'].forEach(x=>hr.append(el('th','',x)));thead.append(hr);tbl.append(thead);const tb=el('tbody','');
    [['Major phase','Asexual multiplication (schizogony)','Sexual reproduction and sporogony'],['Important sites','Liver cells and red blood cells','Gut wall and salivary glands'],['Stage received','Sporozoites','Gametocytes'],['Stage passed onward','Gametocytes in blood','Sporozoites in saliva']].forEach(row=>{const tr=el('tr','');row.forEach(x=>tr.append(el('td','',x)));tb.append(tr);});tbl.append(tb);wrap.append(tbl);cmp.append(wrap);
    const checkpoints=section('5. Exam checkpoints and common confusions'),ul=el('ul','zoo-acquired-traps');
    ['Sporozoite = infective stage for humans; it is present in the mosquito salivary glands.','Gametocytes = stages taken up by the mosquito from human blood.','Fertilisation occurs in the mosquito gut, not in human blood.','The zygote develops into an ookinete; the ookinete penetrates the gut wall and forms an oocyst.','Sporozoites develop in the oocyst and then migrate to the salivary glands.','Asexual stages occur in humans; sexual reproduction occurs in the female Anopheles mosquito.','Rupture of infected RBCs releases merozoites and haemozoin; this is associated with malaria fever and chills.'].forEach(x=>ul.append(el('li','',x)));checkpoints.append(ul);
    const recall=section('6. Quick recall');
    [['What enters a human during an infected mosquito bite?','Sporozoites.'],['Where do sporozoites first multiply?','In liver cells.'],['Which stage invades red blood cells?','Merozoites.'],['Which stages are taken up by the mosquito?','Male and female gametocytes.'],['Where does fertilisation occur?','In the gut of the female Anopheles mosquito.'],['What is the ookinete?','The motile, elongated zygote that penetrates the mosquito gut wall.'],['Where are sporozoites formed and stored before transmission?','They form in the oocyst and migrate to the mosquito salivary glands.']].forEach(([q,a])=>{const d=el('details','zoo-acquired-recall');d.append(el('summary','',q),el('p','',a));recall.append(d);});
    const quiz=section('7. Quick check · 8 questions');quiz.append(el('p','zoo-acquired-muted','Choose one option for instant feedback.'),el('div','zoo-acquired-score','Answered: 0 / 8 · Correct: 0'));
    const qs=[
      ['The stage injected into a human by an infected female Anopheles is:',['Merozoite','Sporozoite','Gametocyte','Ookinete'],1,'Sporozoites are transmitted from the mosquito salivary glands.'],
      ['The first major site of asexual multiplication in humans is the:',['Liver','Mosquito gut','Salivary gland','Large intestine'],0,'Sporozoites travel to liver cells and multiply there.'],
      ['Merozoites mainly invade:',['Neurons','Red blood cells','Platelets','Mosquito eggs'],1,'Merozoites enter RBCs for further asexual development.'],
      ['The stages taken up by a mosquito from infected human blood are:',['Sporozoites','Oocysts','Gametocytes','Ookinetes'],2,'Male and female gametocytes are ingested during a blood meal.'],
      ['Fertilisation takes place in the:',['Human liver','Human RBC','Female mosquito gut','Mosquito salivary gland'],2,'Gametes fuse in the mosquito gut.'],
      ['The motile zygote that penetrates the mosquito gut wall is the:',['Ookinete','Merozoite','Sporozoite','Trophozoite'],0,'The zygote elongates into an ookinete.'],
      ['Sporozoites develop inside the:',['RBC','Oocyst','Liver sinusoid','Gametocyte'],1,'Sporogony produces sporozoites inside the oocyst.'],
      ['Which statement is correct?',['Sexual reproduction occurs in humans','Gametocytes infect humans directly','Sporozoites migrate to mosquito salivary glands','Fertilisation occurs in human liver'],2,'Sporozoites migrate to salivary glands and are transmitted at the next bite.']
    ];
    let answered=0,correct=0;const score=quiz.querySelector('.zoo-acquired-score');
    qs.forEach((q,i)=>{const box=el('div','zoo-acquired-question');box.append(el('h3','',(i+1)+'. '+q[0]));const fb=el('p','zoo-acquired-feedback','');fb.hidden=true;
      q[1].forEach((v,j)=>{const b=el('button','zoo-acquired-option',String.fromCharCode(65+j)+'. '+v);b.type='button';b.addEventListener('click',()=>{if(box.dataset.done)return;box.dataset.done='1';answered++;const ok=j===q[2];if(ok)correct++;b.classList.add(ok?'is-correct':'is-wrong');if(!ok)box.querySelectorAll('button')[q[2]].classList.add('is-correct');fb.hidden=false;fb.textContent=(ok?'Correct. ':'Review: ')+q[3];box.querySelectorAll('button').forEach(x=>x.disabled=true);score.textContent='Answered: '+answered+' / 8 · Correct: '+correct;});box.append(b);});box.append(fb);quiz.append(box);});
    main.insertBefore(sheet,main.querySelector('.foot')||null);
    const back=document.getElementById('backQuiz');if(back)back.href='/zoology-mcq.html?'+new URLSearchParams({concept:route.topic,conceptId:route.id});
  }


  function filariasis(main) {
    removeLegacy(main);
    const sheet=el('section','zoo-acquired-sheet');
    sheet.id='filariasisSheet';sheet.dataset.conceptId=route.id;
    const hero=el('div','zoo-acquired-hero');
    hero.append(el('p','zoo-acquired-kicker','HUMAN HEALTH AND DISEASE'),el('h1','','Filariasis (Lymphatic Filariasis)'),el('p','zoo-acquired-lead','Understand how mosquito-borne filarial worms damage lymphatic vessels and can cause elephantiasis. Focus on the parasite, transmission, affected organs and prevention.'));
    sheet.append(hero);
    const section=title=>{const x=el('section','zoo-acquired-section');x.append(el('h2','',title));sheet.append(x);return x;};
    const overview=section('1. What is filariasis?');
    const grid=el('div','zoo-acquired-grid');
    [['Disease','A parasitic, mosquito-borne helminth infection of the lymphatic system.'],['Causative worms','NCERT highlights Wuchereria bancrofti and Wuchereria malayi (now generally called Brugia malayi).'],['Main site','Adult worms live in lymphatic vessels and lymph nodes, commonly affecting the lower limbs.'],['Major chronic outcome','Lymphatic damage can cause persistent swelling (lymphoedema) and, in advanced cases, elephantiasis.']].forEach(([a,b])=>{const c=el('article','zoo-acquired-card');c.append(el('h3','',a),el('p','',b));grid.append(c);});overview.append(grid);
    const agents=section('2. Causative organisms and vector');
    agents.append(el('p','','Lymphatic filariasis is caused by thread-like parasitic nematodes. Wuchereria bancrofti causes most cases worldwide; Brugia malayi and Brugia timori also cause the disease. Different mosquito genera can transmit these parasites depending on the region. The NCERT description emphasises female mosquito vectors; Culex is an important vector in many urban settings.'));
    const facts=el('ul','zoo-acquired-traps');
    ['Wuchereria bancrofti — the major causative species globally.','Brugia malayi — another important causative species.','Vector — infected female mosquitoes; Culex is commonly associated with urban transmission, while other genera may transmit in different settings.','The mosquito is the vector; the adult worms establish in the human lymphatic system.'].forEach(x=>facts.append(el('li','',x)));agents.append(facts);
    const transmission=section('3. Transmission and development in the human host');
    const flow=el('div','zoo-acquired-flow');
    [['1 · Infected mosquito bites','A mosquito takes a blood meal from an infected person and ingests circulating microfilariae.'],['2 · Development in mosquito','The microfilariae develop through larval stages inside the mosquito and become infective third-stage (L3) larvae.'],['3 · Infective larvae enter a person','During a later bite, infective larvae are deposited on the skin and enter through the bite wound.'],['4 · Adult worms develop','Larvae migrate to lymphatic vessels and mature into adult male and female worms.'],['5 · Microfilariae enter blood','Adult female worms release microfilariae, which circulate in the blood and can be taken up by another mosquito.']].forEach(([a,b],i)=>{const c=el('article','zoo-acquired-step');c.append(el('h3','',a),el('p','',b));flow.append(c);if(i<4)flow.append(el('div','zoo-acquired-arrow','↓'));});transmission.append(flow);
    const pathology=section('4. How does elephantiasis develop?');
    pathology.append(el('p','','Adult worms and the inflammation associated with infection impair lymphatic drainage. Lymph accumulates in tissues, producing persistent swelling. Long-standing lymphoedema can lead to thickening and hardening of the skin and underlying tissues, a severe manifestation commonly called elephantiasis.'));
    const organs=el('div','zoo-acquired-grid');
    [['Lower limbs','A commonly affected site; chronic swelling may become marked.'],['Genital organs','May also be affected; hydrocele and other genital swelling can occur.'],['Lymphatic vessels','Chronic inflammation and impaired lymph flow are central to the disease process.']].forEach(([a,b])=>{const c=el('article','zoo-acquired-card');c.append(el('h3','',a),el('p','',b));organs.append(c);});pathology.append(organs);
    const clinical=section('5. Clinical features and diagnosis');
    const clinicalGrid=el('div','zoo-acquired-grid');
    [['Often silent initially','Many infected people have no obvious symptoms, despite ongoing lymphatic damage.'],['Acute inflammatory episodes','Fever and painful inflammation of lymph nodes or lymphatic vessels may occur.'],['Chronic manifestations','Lymphoedema, elephantiasis and hydrocele are important chronic outcomes.'],['Diagnosis','Clinical assessment and laboratory tests may be used; blood tests for microfilariae are often timed according to their periodicity.']].forEach(([a,b])=>{const c=el('article','zoo-acquired-card');c.append(el('h3','',a),el('p','',b));clinicalGrid.append(c);});clinical.append(clinicalGrid);
    const prevention=section('6. Prevention and control');
    const pgrid=el('div','zoo-acquired-grid');
    [['Prevent mosquito bites','Use mosquito nets, repellents, window screens and protective clothing.'],['Control mosquito breeding','Remove stagnant water and improve environmental sanitation and vector control.'],['Community programmes','Mass drug administration in endemic areas helps interrupt transmission; follow official local health guidance.'],['Care of lymphoedema','Hygiene, skin care, exercise and limb care can help prevent complications; seek clinical advice for swelling or fever.']].forEach(([a,b])=>{const c=el('article','zoo-acquired-card');c.append(el('h3','',a),el('p','',b));pgrid.append(c);});prevention.append(pgrid);
    const recall=section('7. Quick recall');
    [['Causative organisms highlighted by NCERT?','Wuchereria bancrofti and Wuchereria malayi (now Brugia malayi).'],['What type of pathogen causes filariasis?','A parasitic nematode (filarial worm).'],['How is it transmitted?','Through the bite of an infected female mosquito.'],['Where do adult worms live?','Mainly in lymphatic vessels and lymph nodes.'],['What causes elephantiasis?','Chronic lymphatic damage and impaired lymph drainage leading to persistent tissue swelling.'],['What are microfilariae?','Immature offspring of adult worms that circulate in the blood and are taken up by mosquitoes.'],['Name two chronic manifestations.','Lymphoedema / elephantiasis and hydrocele or other genital swelling.']].forEach(([q,a])=>{const d=el('details','zoo-acquired-recall');d.append(el('summary','',q),el('p','',a));recall.append(d);});
    const quiz=section('8. Quick check · 8 questions');quiz.append(el('p','zoo-acquired-muted','Choose one option for instant feedback.'),el('div','zoo-acquired-score','Answered: 0 / 8 · Correct: 0'));
    const qs=[
      ['Filariasis is caused by:',['Protozoan parasites','Filarial nematodes','Bacteria','Fungi'],1,'Filarial worms are parasitic nematodes.'],
      ['Which species causes most lymphatic filariasis cases worldwide?',['Wuchereria bancrofti','Ascaris lumbricoides','Taenia solium','Plasmodium falciparum'],0,'Wuchereria bancrofti is responsible for most cases.'],
      ['The disease is transmitted mainly by:',['Houseflies','Contaminated water','Infected female mosquitoes','Direct skin contact'],2,'Infected female mosquitoes transmit infective larvae.'],
      ['Adult filarial worms mainly inhabit the:',['Alveoli','Lymphatic vessels','Stomach','Large intestine'],1,'Adult worms establish in lymphatic vessels and lymph nodes.'],
      ['Microfilariae are:',['Adult male worms','Immature offspring circulating in blood','Mosquito eggs','Bacterial spores'],1,'Microfilariae circulate in blood and are ingested by mosquitoes.'],
      ['Elephantiasis is associated with:',['Excess insulin','Chronic lymphatic obstruction and swelling','RBC destruction','Liver cirrhosis'],1,'Impaired lymph drainage causes persistent swelling and tissue changes.'],
      ['Which structure may also be affected in chronic filariasis?',['Genital organs','Lens of eye only','Pancreatic islets','Thyroid follicles'],0,'Genital organs may be affected; hydrocele is one manifestation.'],
      ['An important prevention measure is:',['Sharing towels','Mosquito-bite prevention and vector control','Avoiding all fruits','Taking antibiotics routinely'],1,'Bite prevention and mosquito control reduce transmission.']
    ];
    let answered=0,correct=0;const score=quiz.querySelector('.zoo-acquired-score');
    qs.forEach((q,i)=>{const box=el('div','zoo-acquired-question');box.append(el('h3','',(i+1)+'. '+q[0]));const fb=el('p','zoo-acquired-feedback','');fb.hidden=true;
      q[1].forEach((v,j)=>{const b=el('button','zoo-acquired-option',String.fromCharCode(65+j)+'. '+v);b.type='button';b.addEventListener('click',()=>{if(box.dataset.done)return;box.dataset.done='1';answered++;const ok=j===q[2];if(ok)correct++;b.classList.add(ok?'is-correct':'is-wrong');if(!ok)box.querySelectorAll('button')[q[2]].classList.add('is-correct');fb.hidden=false;fb.textContent=(ok?'Correct. ':'Review: ')+q[3];box.querySelectorAll('button').forEach(x=>x.disabled=true);score.textContent='Answered: '+answered+' / 8 · Correct: '+correct;});box.append(b);});box.append(fb);quiz.append(box);});
    main.insertBefore(sheet,main.querySelector('.foot')||null);
    const back=document.getElementById('backQuiz');if(back)back.href='/zoology-mcq.html?'+new URLSearchParams({concept:route.topic,conceptId:route.id});
  }


  function ascariasis(main) {
    removeLegacy(main);
    const sheet=el('section','zoo-acquired-sheet');
    sheet.id='ascariasisSheet';sheet.dataset.conceptId=route.id;
    const hero=el('div','zoo-acquired-hero');
    hero.append(el('p','zoo-acquired-kicker','HUMAN HEALTH AND DISEASE'),el('h1','','Ascariasis'),el('p','zoo-acquired-lead','Learn how the intestinal roundworm Ascaris infects humans, completes its life cycle and causes disease. Revise transmission, larval migration, symptoms and prevention.'));
    sheet.append(hero);
    const section=title=>{const x=el('section','zoo-acquired-section');x.append(el('h2','',title));sheet.append(x);return x;};
    const intro=section('1. What is ascariasis?'),grid=el('div','zoo-acquired-grid');
    [['Disease','A helminthic infection of the human intestine caused by a parasitic roundworm.'],['Causative organism','Ascaris lumbricoides, commonly called the giant intestinal roundworm.'],['Site of adult worms','Adults usually live in the lumen of the small intestine.'],['Transmission','Ingestion of infective eggs through contaminated food, water or soil; it is not usually spread directly from person to person.']].forEach(([a,b])=>{const c=el('article','zoo-acquired-card');c.append(el('h3','',a),el('p','',b));grid.append(c);});intro.append(grid);
    const morphology=section('2. Causative organism · Ascaris lumbricoides');
    morphology.append(el('p','','Ascaris is a large, cylindrical, unsegmented nematode. It has separate male and female worms (dioecious). The female is generally longer than the male; the male has a curved posterior end. Adult worms inhabit the small intestine, where they reproduce and produce eggs that pass out with faeces.'));
    const bullets=el('ul','zoo-acquired-traps');
    ['Phylum: Nematoda (roundworms).','Body is elongated, cylindrical and unsegmented.','Sexes are separate; sexual dimorphism is present.','Eggs are passed in faeces and can contaminate soil, water and food.'].forEach(x=>bullets.append(el('li','',x)));morphology.append(bullets);
    const life=section('3. Life cycle and mode of transmission'),flow=el('div','zoo-acquired-flow');
    [['1 · Eggs leave the host','Adult female worms in the small intestine produce eggs. Eggs pass out of the body with faeces.'],['2 · Eggs become infective in soil','Under suitable warm, moist conditions, fertilised eggs embryonate in the environment and develop into infective eggs containing larvae.'],['3 · Eggs are ingested','A person swallows infective eggs on contaminated vegetables, food, water or hands.'],['4 · Larvae hatch in the intestine','Larvae hatch in the small intestine, penetrate the intestinal wall and enter the circulation.'],['5 · Larval migration','Larvae migrate through the liver and heart to the lungs. They enter the alveoli, move up the bronchi and trachea to the throat, and are swallowed.'],['6 · Adults mature in the intestine','After being swallowed, larvae return to the small intestine and mature into adult worms. Females produce eggs, completing the cycle.']].forEach(([a,b],i)=>{const c=el('article','zoo-acquired-step');c.append(el('h3','',a),el('p','',b));flow.append(c);if(i<5)flow.append(el('div','zoo-acquired-arrow','↓'));});life.append(flow);
    const effects=section('4. Symptoms and effects on the body'),sym=el('div','zoo-acquired-grid');
    [['NCERT-listed symptoms','Internal bleeding, muscular pain, fever, anaemia and blockage of the intestinal passage are highlighted in NCERT.'],['During larval lung migration','Some people develop cough, wheezing, breathlessness or transient eosinophilic lung inflammation.'],['Heavy infection','A large worm burden can contribute to malnutrition, poor growth or intestinal obstruction.'],['Other complications','Worm migration can occasionally obstruct the bile or pancreatic ducts and cause complications.']].forEach(([a,b])=>{const c=el('article','zoo-acquired-card');c.append(el('h3','',a),el('p','',b));sym.append(c);});effects.append(sym);
    const diagnosis=section('5. Diagnosis and treatment');
    diagnosis.append(el('p','','Diagnosis is commonly made by detecting characteristic Ascaris eggs in a stool sample. Adult worms may sometimes be passed in stool or vomit. Clinicians may use imaging or other investigations if complications are suspected. Effective antihelminthic medicines are available; treatment and follow-up should be guided by a qualified healthcare professional.'));
    const prevent=section('6. Prevention and control'),pg=el('div','zoo-acquired-grid');
    [['Safe food and water','Wash vegetables and fruits thoroughly; drink safe water and protect food from contamination.'],['Hand hygiene','Wash hands with soap after using the toilet and before preparing or eating food.'],['Sanitation','Use toilets and safe disposal of faeces to prevent soil contamination.'],['Community measures','Health education, sanitation improvements and appropriate deworming programmes reduce transmission.']].forEach(([a,b])=>{const c=el('article','zoo-acquired-card');c.append(el('h3','',a),el('p','',b));pg.append(c);});prevent.append(pg);
    const recall=section('7. Quick recall');
    [['Causative organism?','Ascaris lumbricoides.'],['Type of parasite?','A nematode (roundworm).'],['Where do adult worms live?','Usually in the small intestine.'],['How do humans become infected?','By swallowing infective eggs from contaminated food, water, soil or hands.'],['Where do larvae migrate after hatching?','Through the intestinal wall, liver and heart to the lungs, then up the airways and are swallowed.'],['How is ascariasis commonly diagnosed?','Detection of eggs in a stool sample.'],['Name a serious complication of heavy infection.','Intestinal obstruction.']].forEach(([q,a])=>{const d=el('details','zoo-acquired-recall');d.append(el('summary','',q),el('p','',a));recall.append(d);});
    const quiz=section('8. Quick check · 8 questions');quiz.append(el('p','zoo-acquired-muted','Choose one option for instant feedback.'),el('div','zoo-acquired-score','Answered: 0 / 8 · Correct: 0'));
    const qs=[
      ['Ascariasis is caused by:',['Entamoeba histolytica','Ascaris lumbricoides','Wuchereria bancrofti','Plasmodium vivax'],1,'Ascaris lumbricoides is the intestinal roundworm.'],
      ['Ascaris belongs to which group?',['Nematoda','Annelida','Platyhelminthes','Arthropoda'],0,'Ascaris is a nematode or roundworm.'],
      ['Adult Ascaris worms usually inhabit the:',['Stomach','Small intestine','Lungs','Large intestine only'],1,'Adult worms live in the small intestine.'],
      ['Humans acquire infection mainly by:',['Mosquito bite','Skin penetration by adult worms','Swallowing infective eggs','Inhaling adult worms'],2,'Infective eggs are swallowed from contaminated food, water or hands.'],
      ['After hatching, larvae migrate to the:',['Lungs via liver and heart','Brain directly','Kidneys only','Skin surface'],0,'Larvae migrate through liver and heart to the lungs.'],
      ['After reaching the throat, larvae:',['Are coughed out as the normal cycle','Are swallowed and return to the intestine','Become eggs in the lungs','Enter the blood again to reach the skin'],1,'Larvae ascend the airways, are swallowed and mature in the intestine.'],
      ['A common laboratory method for diagnosis is:',['Stool examination for eggs','ECG','Urine glucose test','Skin prick test'],0,'Characteristic eggs can be detected in stool.'],
      ['A possible complication of heavy ascariasis is:',['Intestinal obstruction','Night blindness','Sickle-cell anaemia','Diabetes mellitus'],0,'A heavy worm burden may obstruct the intestine.']
    ];
    let answered=0,correct=0;const score=quiz.querySelector('.zoo-acquired-score');
    qs.forEach((q,i)=>{const box=el('div','zoo-acquired-question');box.append(el('h3','',(i+1)+'. '+q[0]));const fb=el('p','zoo-acquired-feedback','');fb.hidden=true;
      q[1].forEach((v,j)=>{const b=el('button','zoo-acquired-option',String.fromCharCode(65+j)+'. '+v);b.type='button';b.addEventListener('click',()=>{if(box.dataset.done)return;box.dataset.done='1';answered++;const ok=j===q[2];if(ok)correct++;b.classList.add(ok?'is-correct':'is-wrong');if(!ok)box.querySelectorAll('button')[q[2]].classList.add('is-correct');fb.hidden=false;fb.textContent=(ok?'Correct. ':'Review: ')+q[3];box.querySelectorAll('button').forEach(x=>x.disabled=true);score.textContent='Answered: '+answered+' / 8 · Correct: '+correct;});box.append(b);});box.append(fb);quiz.append(box);});
    main.insertBefore(sheet,main.querySelector('.foot')||null);
    const back=document.getElementById('backQuiz');if(back)back.href='/zoology-mcq.html?'+new URLSearchParams({concept:route.topic,conceptId:route.id});
  }

  // Curated topic-specific mind maps; never infer content from an unrelated legacy sheet.
  const healthMaps = {
  "Ascariasis": [
    [
      "Cause and host",
      "Ascaris lumbricoides is a parasitic nematode; adult worms live mainly in the small intestine."
    ],
    [
      "Transmission",
      "Swallowing embryonated eggs from faecally contaminated food, water, soil or hands."
    ],
    [
      "Larval migration",
      "Egg hatches in intestine → larva migrates through liver and lungs → ascends airways → is swallowed."
    ],
    [
      "Adult stage",
      "Larvae mature in the small intestine; adult females release eggs that leave in faeces."
    ],
    [
      "Clinical features",
      "Heavy infection may cause intestinal blockage; NCERT also lists fever, anaemia, muscular pain and internal bleeding."
    ],
    [
      "Prevention",
      "Sanitation, handwashing and safe food and water interrupt faecal–oral transmission."
    ]
  ],
  "Filariasis": [
    [
      "Causative worms",
      "Wuchereria bancrofti and Brugia malayi (historically Wuchereria malayi) are lymphatic filarial nematodes."
    ],
    [
      "Vector",
      "An infected female mosquito transmits infective third-stage larvae."
    ],
    [
      "Human stage",
      "Larvae develop into adult worms in lymphatic vessels; adult females produce microfilariae."
    ],
    [
      "Mosquito stage",
      "A mosquito ingests circulating microfilariae; these develop into infective larvae."
    ],
    [
      "Elephantiasis",
      "Chronic inflammation and impaired lymph drainage can produce persistent swelling, notably of limbs or genital tissues."
    ],
    [
      "Prevention",
      "Prevent mosquito bites and reduce vector breeding; community programmes help interrupt transmission."
    ]
  ],
  "Plasmodium Life Cycle": [
    [
      "Human entry",
      "Female Anopheles injects sporozoites; they travel to the liver."
    ],
    [
      "Liver schizogony",
      "Asexual multiplication in hepatocytes yields merozoites."
    ],
    [
      "RBC cycle",
      "Merozoites enter erythrocytes; repeated multiplication and rupture release merozoites and haemozoin."
    ],
    [
      "Mosquito uptake",
      "Some blood-stage parasites become gametocytes; a mosquito ingests them."
    ],
    [
      "Fertilisation and oocyst",
      "Gametes fuse in the mosquito gut → zygote → ookinete → oocyst at the gut wall."
    ],
    [
      "Sporogony",
      "Sporozoites form in the oocyst and migrate to salivary glands; the next bite restarts the cycle."
    ]
  ],
  "Malaria": [
    [
      "Pathogen",
      "Plasmodium is a protozoan parasite; P. falciparum may cause severe malaria."
    ],
    [
      "Vector",
      "Infected female Anopheles mosquito. Humans are the intermediate host; the mosquito is the definitive host."
    ],
    [
      "Human infection",
      "Sporozoites enter humans, multiply in liver cells and produce merozoites that invade RBCs."
    ],
    [
      "Characteristic fever",
      "Rupture of infected erythrocytes releases haemozoin and other parasite material, linked with recurring chills and fever."
    ],
    [
      "Return to mosquito",
      "A mosquito ingests gametocytes; sexual reproduction and development occur in the mosquito."
    ],
    [
      "Prevention and diagnosis",
      "Mosquito-bite prevention and vector control reduce infection; blood films or rapid diagnostic tests can detect malaria."
    ]
  ],
  "Vaccination and Immunisation": [
    [
      "Vaccination",
      "Administration of antigenic material or instructions that stimulate a protective immune response."
    ],
    [
      "Artificial active immunity",
      "The recipient makes their own immune response and can develop antigen-specific memory."
    ],
    [
      "Primary response",
      "First antigen encounter activates naive lymphocytes and produces effector and memory cells."
    ],
    [
      "Booster response",
      "Repeat antigen exposure can rapidly activate memory cells, producing a stronger response."
    ],
    [
      "Passive immunity",
      "Ready-made antibodies provide immediate but generally short-lived protection without establishing the recipient’s own memory."
    ],
    [
      "NEET examples",
      "Vaccination is artificial active immunity; maternal IgG and colostrum IgA are natural passive immunity."
    ]
  ],
  "Primary and Secondary Immune Response": [
    [
      "First exposure",
      "Naive antigen-specific B and T lymphocytes are activated; a primary response develops."
    ],
    [
      "Primary pattern",
      "Longer lag, usually lower antibody peak; IgM is often the first antibody class produced."
    ],
    [
      "Memory formation",
      "Some activated B and T cells become long-lived antigen-specific memory lymphocytes."
    ],
    [
      "Repeat exposure",
      "Memory cells rapidly generate effector cells; the secondary response is anamnestic."
    ],
    [
      "Secondary pattern",
      "Usually shorter lag, higher antibody titre and longer persistence; class-switched antibodies often predominate."
    ],
    [
      "Vaccination",
      "Vaccines establish memory; boosters can reactivate it for a faster protective response."
    ]
  ],
  "Antigens and Antibodies": [
    [
      "Antigen and epitope",
      "An antigen is recognised by immune receptors; the epitope is the specific part recognised."
    ],
    [
      "Antibody origin",
      "Activated B lymphocytes differentiate into plasma cells that secrete antibodies."
    ],
    [
      "Structure",
      "A typical antibody monomer has two heavy and two light chains (H₂L₂), with antigen-binding tips."
    ],
    [
      "Specific binding",
      "The paratope of an antibody binds a matching epitope; Fc regions help recruit effector functions."
    ],
    [
      "Immunoglobulin classes",
      "IgM: early response; IgG: placental transfer; IgA: mucosal secretions; IgE: allergy; IgD: B-cell receptor."
    ],
    [
      "Antibody actions",
      "Neutralisation, agglutination, opsonisation and complement activation help defend against pathogens."
    ]
  ]
};
  const healthRenderers = {
    'Ascariasis': [ascariasis,'ascariasisSheet'],
    'Filariasis': [filariasis,'filariasisSheet'],
    'Plasmodium Life Cycle': [plasmodiumLifeCycle,'plasmodiumLifeCycleSheet'],
    'Malaria': [malaria,'malariaSheet'],
    'Vaccination and Immunisation': [vaccinationAndImmunisation,'vaccinationImmunisationSheet'],
    'Primary and Secondary Immune Response': [primarySecondaryImmuneResponse,'primarySecondaryImmuneSheet'],
    'Antigens and Antibodies': [antigensAndAntibodies,'antigensAntibodiesSheet']
  };
  function renderHealth(main) {
    const [mount,id] = healthRenderers[route.topic];
    mount(main);
    const sheet = document.getElementById(id);
    if (!sheet || sheet.parentElement !== main || sheet.dataset.conceptId !== route.id) return false;
    sheet.classList.add('zoo-health-revision');
    sheet.style.setProperty('display','block','important');
    const embeddedHero = sheet.querySelector('.zoo-acquired-hero');
    if (embeddedHero) {
      hide(main.querySelector(':scope > .hero'));
      embeddedHero.classList.add('hero');
      const heading=embeddedHero.querySelector('h1,h2');
      if(heading)heading.textContent=route.topic;
    }
    const map=el('div','sum-map zoo-health-map');
    map.dataset.topic=route.topic;map.dataset.subject='zoology';
    map.setAttribute('role','region');map.setAttribute('aria-label',route.topic+' mind map');
    const head=el('div','sum-map-head');
    head.append(el('h2','sum-map-heading','Interactive mind map'),el('p','sum-map-caption','Select any branch to expand or collapse its explanation.'));
    const graph=el('div','sum-map-graph');
    const hub=el('div','sum-map-hub');
    hub.append(el('span','sum-map-kicker','HUMAN HEALTH AND DISEASE'),el('strong','sum-map-title',route.topic));
    const tree=el('div','sum-map-tree');tree.setAttribute('role','list');
    healthMaps[route.topic].forEach(([label,fact],i)=>{
      const node=el('div','sum-map-node');node.dataset.branch=String(i);node.setAttribute('role','listitem');
      const detail=el('details','sum-map-detail');detail.open=true;
      detail.append(el('summary','sum-map-label',label),el('p','sum-map-fact',fact));
      node.append(detail);tree.append(node);
    });
    graph.append(hub,tree);map.append(head,graph);
    if(embeddedHero)embeddedHero.after(map);else sheet.prepend(map);
    const footer=el('nav','learning-links zoo-health-footer');
    footer.setAttribute('aria-label','Lesson footer navigation');
    const query='?'+new URLSearchParams({concept:route.topic,conceptId:route.id});
    for (const [file,label] of [['zoology-home.html','Zoology pathway'],['zoology-quicklearn.html','Quick Learn'],['zoology-mcq.html','Practice']]) {
      const a=el('a','',label);a.href='/'+file+(file==='zoology-home.html'?'':query);footer.append(a);
    }
    sheet.append(footer);
    document.title=route.topic+' | Cheat Sheet | SkillUp';
    return sheet.querySelectorAll('.zoo-acquired-question,.zoo-ag-question').length === 8;
  }

  function run() {
    const main = document.querySelector('main');if(!main)return;
    if(!route){unavailable(main,'Choose a valid concept from the Zoology pathway.');return;}
    if(name !== route.topic || id !== route.id) {
      const canonical = new URL(location.href);
      canonical.searchParams.set('concept',route.topic);canonical.searchParams.set('conceptId',route.id);
      location.replace(canonical.href);return;
    }
    for(const [section,owner] of Object.entries(fallbackOwners))if(owner!==route.topic)hide(document.getElementById(section));
    if(!isPublished(route)){unavailable(main,'This concept has no published cheat-sheet lesson yet. Use its existing practice or Quick Learn links if available.');return;}
    if(route.topic === 'Pancreas and Islets')pancreas(main);
    if(route.topic === 'Pineal and Thymus')pinealThymus(main);
    if(route.topic === 'Hypothalamus')hypothalamus(main);
    if(route.topic === 'Hormone Action')hormoneAction(main);
    if(route.topic === 'Hormonal Disorders')hormonalDisorders(main);
    if(route.topic === 'Human Male Reproductive System')maleReproductiveSystem(main);
    if(route.topic === 'Human Female Reproductive System')femaleReproductiveSystem(main);
    if(route.topic === 'Gametogenesis')gametogenesis(main);
    if(route.topic === 'Spermatogenesis')spermatogenesis(main);
    if(route.topic === 'Structure of Sperm')structureOfSperm(main);
    if(route.topic === 'Oogenesis')oogenesis(main);
    if(route.topic === 'Structure of Ovum')structureOfOvum(main);
    if(route.topic === 'Menstrual Cycle')menstrualCycle(main);
    if(route.topic === 'Hormonal Regulation of Menstrual Cycle')hormonalRegulationMenstrualCycle(main);
    if(route.topic === 'Fertilisation')fertilisation(main);
    if(route.topic === 'Cleavage and Blastocyst Formation')cleavageBlastocyst(main);
    if(route.topic === 'Implantation')implantation(main);
    if(route.topic === 'STIs')stis(main);
    if(route.topic === 'MTP')mtp(main);
    if(route.topic === 'Health and Disease')healthAndDisease(main);
    if(route.topic === 'Innate Immunity')innateImmunity(main);
    if(route.topic === 'Acquired Immunity')acquiredImmunity(main);
    if(route.unit === 'Human Health and Disease' && Object.hasOwn(healthRenderers,route.topic)){
      if(!renderHealth(main)){
        unavailable(main,'This concept’s lesson could not load. Please use Quick Learn or Practice.');return;
      }
    }
    if(route.unit === 'Evolution' && Object.hasOwn(evolutionLessons,route.topic)){
      if(!evolution(main,evolutionLessons[route.topic])){
        unavailable(main,'This concept’s lesson could not load. Please use Quick Learn or Practice.');return;
      }
    }
    // Only visible, substantive educational sections count, never a title, navigation or empty placeholder.
    const content = [...main.children].filter(el => !el.matches(skip) && visible(el) &&
      (el.querySelector('h2,h3,h4,article,figure,table,svg') || el.matches('article,section')) &&
      bodyText(el).length >= 100);
    if(!content.length){unavailable(main,'This concept has no published cheat-sheet lesson yet. Use its existing practice or Quick Learn links if available.');return;}
    content.forEach(el=>el.dataset.zooRevisionContent=route.id);
    repairStudyLinks(main);
    setStatus('ready');
  }
  function start(){
    run();
    const main=document.querySelector('main');
    if(!main||!root.dataset.zooRevisionState)return;
    function reconcile(){
      const state=root.dataset.zooRevisionState;
      if(state==='missing'||state==='invalid'){
        unavailable(main,unavailableReason);
      }else if(state==='ready'){
        repairStudyLinks(main);
      }
    }
    // Old inline lessons mount at DOMContentLoaded/load (some in a timer),
    // and may replace the existing main or rewrite its study actions.
    // Reconcile after each relevant mutation rather than rerendering a lesson
    // or restarting quiz state. All writes above are idempotent.
    const observer=new MutationObserver(records=>{
      if(records.some(r=>r.target===main || r.type==='childList' ||
        (r.target instanceof Element && r.target.matches('a[href],nav,.learning-links,#zooRevisionUnavailable'))))reconcile();
    });
    observer.observe(main,{childList:true,subtree:true,attributes:true,attributeFilter:['href','class','style','hidden']});
    window.addEventListener('load',()=>{reconcile();setTimeout(reconcile,0);},{once:true});
    window.addEventListener('pagehide',()=>observer.disconnect(),{once:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
