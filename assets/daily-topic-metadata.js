/* Curated from the versioned daily curriculum's actual question-bank provenance.
 * Existing saved answers are enriched at read time only when subject, source and SHA all match.
 * Unrecognized sources retain their supplied chapter, without invented concept labels. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.PraxioDailyTopics=api})(typeof window!=="undefined"?window:this,function(){
"use strict";
const banks=[
  {
    "subject": "Physics",
    "slug": "kinematics",
    "source": "question-banks/kinematics-question-bank.js",
    "sha": "e7751f04f39b74595c8b15df0bbb003f027d5181",
    "title": "Kinematics",
    "level": "Chapter"
  },
  {
    "subject": "Physics",
    "slug": "physics-dimensional-analysis",
    "source": "question-banks/physics-dimensional-analysis-question-bank.js",
    "sha": "d84ee07af83195f0bc30e92d290e8dc8babda2ec",
    "title": "Dimensional Analysis",
    "level": "Concept"
  },
  {
    "subject": "Physics",
    "slug": "photoelectric-effect",
    "source": "question-banks/photoelectric-effect-question-bank.js",
    "sha": "81ef16af531a32e22ae2a79dcc4e1867d9b6b503",
    "title": "Photoelectric Effect",
    "level": "Concept"
  },
  {
    "subject": "Physics",
    "slug": "bohr-energy-levels",
    "source": "question-banks/bohr-energy-levels-question-bank.js",
    "sha": "a6f96b9f4b04b2f5928aee2890bfecfb259a9dfb",
    "title": "Bohr Energy Levels",
    "level": "Concept"
  },
  {
    "subject": "Chemistry",
    "slug": "mole-concept",
    "source": "question-banks/mole-concept-question-bank.js",
    "sha": "3dacf92d3cce0b3e711e95728e0e11a27d73aff5",
    "title": "Mole Concept",
    "level": "Concept"
  },
  {
    "subject": "Chemistry",
    "slug": "stoichiometry",
    "source": "question-banks/stoichiometry-question-bank.js",
    "sha": "b0b291b2668dd50abf25ad0d0067bd6836c6301a",
    "title": "Stoichiometry",
    "level": "Concept"
  },
  {
    "subject": "Chemistry",
    "slug": "chemical-equations",
    "source": "question-banks/chemical-equations-question-bank.js",
    "sha": "b31dc1d40e3cedda07f9fffb0c1d06a87ef42fab",
    "title": "Chemical Equations",
    "level": "Concept"
  },
  {
    "subject": "Chemistry",
    "slug": "redox-reactions",
    "source": "question-banks/redox-reactions-question-bank.js",
    "sha": "03c553f469783d848e90b92f9d5c3e3f9753fc1f",
    "title": "Redox Reactions",
    "level": "Concept"
  },
  {
    "subject": "Chemistry",
    "slug": "atomic-mass",
    "source": "question-banks/atomic-mass-question-bank.js",
    "sha": "913b6b381f08d2f28732eb0576871ec568c58bb9",
    "title": "Atomic Mass",
    "level": "Concept"
  },
  {
    "subject": "Botany",
    "slug": "algae",
    "source": "question-banks/algae-question-bank.js",
    "sha": "0513fa6118b18092ab27a1724a901903d68f6d1d",
    "title": "Algae",
    "level": "Concept"
  },
  {
    "subject": "Botany",
    "slug": "aestivation",
    "source": "question-banks/aestivation-question-bank.js",
    "sha": "8326b751aae817babc830dfd9e201c863d8c9c46",
    "title": "Aestivation",
    "level": "Concept"
  },
  {
    "subject": "Botany",
    "slug": "abscisic-acid",
    "source": "question-banks/abscisic-acid-question-bank.js",
    "sha": "c9d5a466f5561b7747d514172e115c27906fce37",
    "title": "Abscisic Acid",
    "level": "Concept"
  },
  {
    "subject": "Botany",
    "slug": "active-transport",
    "source": "question-banks/active-transport-question-bank.js",
    "sha": "215504e1fc6028040abe6d919578bb185f99ced2",
    "title": "Active Transport",
    "level": "Concept"
  },
  {
    "subject": "Zoology",
    "slug": "adrenal-gland",
    "source": "question-banks/adrenal-gland-question-bank.js",
    "sha": "8ae886e1cd7bf3bc59257180696c8c386ec9aa31",
    "title": "Adrenal Gland",
    "level": "Concept"
  },
  {
    "subject": "Zoology",
    "slug": "alimentary-canal",
    "source": "question-banks/alimentary-canal-question-bank.js",
    "sha": "e91eaa14389e053bd590abacb826eafc40bb48d7",
    "title": "Alimentary Canal",
    "level": "Concept"
  },
  {
    "subject": "Zoology",
    "slug": "acquired-immunity",
    "source": "question-banks/acquired-immunity-question-bank.js",
    "sha": "b839d151a6fda286471437c24bbdd29fe9ece114",
    "title": "Acquired Immunity",
    "level": "Concept"
  },
  {
    "subject": "Zoology",
    "slug": "actin-and-myosin",
    "source": "question-banks/actin-and-myosin-question-bank.js",
    "sha": "911c24ecf319c1432f95055202ee62f28c1b95c1",
    "title": "Actin and Myosin",
    "level": "Concept"
  },
  {
    "subject": "Mathematics",
    "slug": "algebra-of-complex-numbers",
    "source": "question-banks/algebra-of-complex-numbers-question-bank.js",
    "sha": "238d8da757223097819b51a479ecd0c8df742056",
    "title": "Algebra of Complex Numbers",
    "level": "Concept"
  },
  {
    "subject": "Mathematics",
    "slug": "algebra-of-functions",
    "source": "question-banks/algebra-of-functions-question-bank.js",
    "sha": "c50ef4f23f3392a5b52a2a166ce6a05256d22f4f",
    "title": "Algebra of Functions",
    "level": "Concept"
  },
  {
    "subject": "Mathematics",
    "slug": "algebra-of-sets",
    "source": "question-banks/algebra-of-sets-question-bank.js",
    "sha": "4abcd37b9acec0fdef3bda7ad7804536a0f81b50",
    "title": "Algebra of Sets",
    "level": "Concept"
  },
  {
    "subject": "Mathematics",
    "slug": "absolute-value-function",
    "source": "question-banks/absolute-value-function-question-bank.js",
    "sha": "26ef41f201a3ec9fcf3c69def7439faed50fc019",
    "title": "Absolute Value Function",
    "level": "Concept"
  }
];
const numericals=[
  {
    "subject": "Physics",
    "question": "Speed in m/s for 100 m in 20 s",
    "chapter": "kinematics",
    "concept": "Speed"
  },
  {
    "subject": "Physics",
    "question": "Force in N on 2 kg at 3 m/s²",
    "chapter": "laws-of-motion",
    "concept": "Newton's Second Law"
  },
  {
    "subject": "Physics",
    "question": "Work in J by 4 N over 5 m parallel to force",
    "chapter": "work-energy-power",
    "concept": "Work"
  },
  {
    "subject": "Physics",
    "question": "Current in A through 6 Ω at 12 V",
    "chapter": "current-electricity",
    "concept": "Ohm's Law"
  },
  {
    "subject": "Physics",
    "question": "Distance in metres at constant speed 2 m/s for 7 s?",
    "chapter": "kinematics",
    "concept": "Uniform Motion"
  },
  {
    "subject": "Physics",
    "question": "Distance in metres at constant speed 3 m/s for 7 s?",
    "chapter": "kinematics",
    "concept": "Uniform Motion"
  },
  {
    "subject": "Physics",
    "question": "Distance in metres at constant speed 4 m/s for 7 s?",
    "chapter": "kinematics",
    "concept": "Uniform Motion"
  },
  {
    "subject": "Physics",
    "question": "Distance in metres at constant speed 5 m/s for 7 s?",
    "chapter": "kinematics",
    "concept": "Uniform Motion"
  },
  {
    "subject": "Chemistry",
    "question": "Moles in 18 g water (molar mass 18 g/mol)",
    "chapter": "mole-concept",
    "concept": "Mole Concept"
  },
  {
    "subject": "Chemistry",
    "question": "Protons in carbon atom (atomic number 6)",
    "chapter": "atomic-structure",
    "concept": "Atomic Number"
  },
  {
    "subject": "Chemistry",
    "question": "pH of 0.001 M HCl assuming complete dissociation",
    "chapter": "ionic-equilibrium",
    "concept": "pH"
  },
  {
    "subject": "Chemistry",
    "question": "Molar mass of O₂ in g/mol (O=16)",
    "chapter": "mole-concept",
    "concept": "Molar Mass"
  },
  {
    "subject": "Chemistry",
    "question": "Number of moles in 88 g CO₂ (molar mass 44 g/mol)?",
    "chapter": "mole-concept",
    "concept": "Mole Concept"
  },
  {
    "subject": "Chemistry",
    "question": "Number of moles in 132 g CO₂ (molar mass 44 g/mol)?",
    "chapter": "mole-concept",
    "concept": "Mole Concept"
  },
  {
    "subject": "Chemistry",
    "question": "Number of moles in 176 g CO₂ (molar mass 44 g/mol)?",
    "chapter": "mole-concept",
    "concept": "Mole Concept"
  },
  {
    "subject": "Chemistry",
    "question": "Number of moles in 220 g CO₂ (molar mass 44 g/mol)?",
    "chapter": "mole-concept",
    "concept": "Mole Concept"
  },
  {
    "subject": "Mathematics",
    "question": "Value of 5²",
    "chapter": "powers",
    "concept": "Powers and Exponents"
  },
  {
    "subject": "Mathematics",
    "question": "Derivative of x³ at x=2",
    "chapter": "differentiation",
    "concept": "Derivative of a Power"
  },
  {
    "subject": "Mathematics",
    "question": "Sum of integers 1 through 10",
    "chapter": "sequences-and-series",
    "concept": "Arithmetic Series"
  },
  {
    "subject": "Mathematics",
    "question": "Number of permutations of 4 distinct objects",
    "chapter": "permutations",
    "concept": "Permutations"
  },
  {
    "subject": "Mathematics",
    "question": "Value of 2² + 3?",
    "chapter": "powers",
    "concept": "Powers and Exponents"
  },
  {
    "subject": "Mathematics",
    "question": "Value of 3² + 3?",
    "chapter": "powers",
    "concept": "Powers and Exponents"
  },
  {
    "subject": "Mathematics",
    "question": "Value of 4² + 3?",
    "chapter": "powers",
    "concept": "Powers and Exponents"
  },
  {
    "subject": "Mathematics",
    "question": "Value of 5² + 3?",
    "chapter": "powers",
    "concept": "Powers and Exponents"
  }
];
const subjectRoutes={Physics:"physics-home-fast.html",Chemistry:"chemistry-home.html",Botany:"botany-home.html",Zoology:"zoology-home.html",Mathematics:"maths-home.html"};
// Exact, reviewed destinations. Unknown subjects/topics never become guessed URLs.
const revisionRoutes=[
  {
    "subject": "Physics",
    "title": "Kinematics",
    "id": "physics:kinematics",
    "path": null,
    "bullets": [
      "Describe motion using position, displacement, velocity and acceleration; displacement includes direction.",
      "For constant acceleration use v = u + at, s = ut + ½at² and v² = u² + 2as.",
      "On a position–time graph, slope is velocity; on a velocity–time graph, slope is acceleration and signed area is displacement."
    ],
    "example": "A body starting from rest at 2 m/s² for 4 s reaches 8 m/s and travels 16 m."
  },
  {
    "subject": "Physics",
    "title": "Dimensional Analysis",
    "id": "physics:physics-dimensional-analysis",
    "path": "physics-dimensional-analysis-learn.html"
  },
  {
    "subject": "Physics",
    "title": "Photoelectric Effect",
    "id": "physics:photoelectric-effect",
    "path": "physics-photoelectric-effect.html?view=learn"
  },
  {
    "subject": "Physics",
    "title": "Bohr Energy Levels",
    "id": "physics:bohr-energy-levels",
    "path": "physics-bohr-model.html?view=learn"
  },
  {
    "subject": "Chemistry",
    "title": "Mole Concept",
    "id": "chemistry:mole-concept",
    "path": "chemistry-mole-concept-cheat-sheet.html"
  },
  {
    "subject": "Chemistry",
    "title": "Stoichiometry",
    "id": "chemistry:stoichiometry",
    "path": "chemistry-stoichiometry-cheat-sheet.html"
  },
  {
    "subject": "Chemistry",
    "title": "Chemical Equations",
    "id": "chemistry:chemical-equations",
    "path": "chemistry-chemical-equations-cheat-sheet.html"
  },
  {
    "subject": "Chemistry",
    "title": "Redox Reactions",
    "id": "chemistry:redox-reactions",
    "path": null,
    "practice": "chemistry-mcq.html?concept=Redox%20Reactions&micro=redox-reactions",
    "bullets": [
      "Oxidation is loss of electrons or increase in oxidation number; reduction is the reverse.",
      "The oxidizing agent is reduced, and the reducing agent is oxidized.",
      "Balance electron loss and gain before balancing charge and atoms."
    ],
    "example": "Zn + Cu²⁺ → Zn²⁺ + Cu: zinc is oxidized and copper ions are reduced."
  },
  {
    "subject": "Chemistry",
    "title": "Atomic Mass",
    "id": "chemistry:atomic-mass",
    "path": "chemistry-atomic-mass-cheat-sheet.html"
  },
  {
    "subject": "Botany",
    "title": "Algae",
    "id": "botany:algae",
    "path": "botany-topic-cheat-sheet.html?concept=Algae"
  },
  {
    "subject": "Botany",
    "title": "Aestivation",
    "id": "botany:aestivation",
    "path": "botany-topic-cheat-sheet.html?concept=Aestivation"
  },
  {
    "subject": "Botany",
    "title": "Abscisic Acid",
    "id": "botany:abscisic-acid",
    "path": null,
    "practice": "botany-mcq.html?concept=Abscisic%20Acid",
    "bullets": [
      "Abscisic acid (ABA) is a plant hormone involved in stress tolerance and seed dormancy.",
      "During water deficit, ABA signaling helps close stomata and reduce water loss.",
      "ABA often opposes growth-promoting signals, but its effects depend on tissue and conditions."
    ],
    "example": "A drought-stressed plant increases ABA signaling; guard cells lose turgor and stomata close."
  },
  {
    "subject": "Botany",
    "title": "Active Transport",
    "id": "botany:active-transport",
    "path": null,
    "practice": "botany-mcq.html?concept=Active%20Transport",
    "bullets": [
      "Active transport moves solutes against their electrochemical gradient using energy.",
      "Primary active transport directly uses energy such as ATP; secondary transport uses a stored ion gradient.",
      "Transport proteins are selective; the plasma membrane is not freely permeable to every solute."
    ],
    "example": "A plant root proton pump uses ATP to create a gradient that can drive nutrient uptake."
  },
  {
    "subject": "Zoology",
    "title": "Adrenal Gland",
    "id": "zoology:adrenal-gland",
    "path": "zoology-topic-cheat-sheet.html?concept=Adrenal%20Gland&conceptId=zoo-Neural%2520and%2520Chemical%2520Coordination--Adrenal%2520Gland"
  },
  {
    "subject": "Zoology",
    "title": "Alimentary Canal",
    "id": "zoology:alimentary-canal",
    "path": null,
    "bullets": [
      "The human alimentary canal extends from mouth to anus: mouth, pharynx, oesophagus, stomach, small intestine, large intestine, rectum and anus.",
      "Digestion begins mechanically in the mouth; the small intestine is the main site of nutrient absorption.",
      "The large intestine absorbs water and electrolytes; accessory glands supply digestive secretions."
    ],
    "example": "Food moves from the stomach into the duodenum, where bile and pancreatic secretions assist digestion."
  },
  {
    "subject": "Zoology",
    "title": "Acquired Immunity",
    "id": "zoology:acquired-immunity",
    "path": "zoology-topic-cheat-sheet.html?concept=Acquired%20Immunity&conceptId=zoo-Human%2520Health%2520and%2520Disease--Acquired%2520Immunity"
  },
  {
    "subject": "Zoology",
    "title": "Actin and Myosin",
    "id": "zoology:actin-and-myosin",
    "path": "zoology-topic-cheat-sheet.html?concept=Actin%20and%20Myosin&conceptId=zoo-Locomotion%2520and%2520Movement--Actin%2520and%2520Myosin"
  },
  {
    "subject": "Mathematics",
    "title": "Algebra of Complex Numbers",
    "id": "mathematics:algebra-of-complex-numbers",
    "path": null,
    "practice": "maths-class11-algebra-of-complex-numbers-class11-quiz.html",
    "bullets": [
      "A complex number is z = a + bi where i² = −1.",
      "Add/subtract real and imaginary components separately; multiply using i² = −1.",
      "Divide by multiplying numerator and denominator by the conjugate of the denominator."
    ],
    "example": "(2 + 3i) + (4 − i) = 6 + 2i."
  },
  {
    "subject": "Mathematics",
    "title": "Algebra of Functions",
    "id": "mathematics:algebra-of-functions",
    "path": null,
    "bullets": [
      "For functions f and g, (f + g)(x) = f(x) + g(x), (fg)(x) = f(x)g(x).",
      "The quotient f/g is defined only where both functions exist and g(x) ≠ 0.",
      "Composition (f ∘ g)(x) = f(g(x)); it differs from multiplication."
    ],
    "example": "If f(x) = x + 2 and g(x) = 2x, then (f ∘ g)(3) = 8."
  },
  {
    "subject": "Mathematics",
    "title": "Algebra of Sets",
    "id": "mathematics:algebra-of-sets",
    "path": null,
    "practice": "maths-class11-union-intersection-difference-and-complement-class11-quiz.html",
    "bullets": [
      "Union contains elements in either set; intersection contains common elements.",
      "A − B contains elements in A but not B; complement requires a specified universal set.",
      "De Morgan’s laws relate complements, unions and intersections."
    ],
    "example": "For A = {1,2,3} and B = {2,3,4}, A ∩ B = {2,3} and A ∪ B = {1,2,3,4}."
  },
  {
    "subject": "Mathematics",
    "title": "Absolute Value Function",
    "id": "mathematics:absolute-value-function",
    "path": null,
    "bullets": [
      "|x| is the distance of x from zero: |x| = x for x ≥ 0 and −x for x < 0.",
      "The graph is V-shaped and symmetric about the y-axis.",
      "For a ≥ 0, |x| ≤ a means −a ≤ x ≤ a."
    ],
    "example": "Solve |x − 2| = 3: x = 5 or x = −1."
  },
  {
    "subject": "Physics",
    "title": "Speed",
    "id": "physics:speed",
    "path": "physics-speed-learn.html"
  },
  {
    "subject": "Physics",
    "title": "Newton's Second Law",
    "id": "physics:newton-s-second-law",
    "path": "physics-newtons-second-law-learn.html"
  },
  {
    "subject": "Physics",
    "title": "Work",
    "id": "physics:work",
    "path": "physics-work-learn.html"
  },
  {
    "subject": "Physics",
    "title": "Ohm's Law",
    "id": "physics:ohm-s-law",
    "path": "physics-ohms-law.html?view=learn"
  },
  {
    "subject": "Physics",
    "title": "Uniform Motion",
    "id": "physics:uniform-motion",
    "path": "physics-uniform-motion-learn.html"
  },
  {
    "subject": "Chemistry",
    "title": "Atomic Number",
    "id": "chemistry:atomic-number",
    "path": null,
    "bullets": [
      "Atomic number Z equals the number of protons in the nucleus.",
      "A neutral atom has Z electrons; ions have a different electron count.",
      "Isotopes of the same element have the same Z but different neutron counts."
    ],
    "example": "Carbon has Z = 6; carbon-12 has six neutrons, while carbon-14 has eight."
  },
  {
    "subject": "Chemistry",
    "title": "pH",
    "id": "chemistry:ph",
    "path": null,
    "bullets": [
      "pH = −log₁₀(aH⁺); for dilute ideal solutions, hydrogen-ion activity is approximated by concentration.",
      "At 25 °C, pH 7 is neutral in water; lower values are acidic and higher values are basic.",
      "Every unit change in pH corresponds to a tenfold change in hydrogen-ion activity."
    ],
    "example": "For ideal dilute 0.001 M HCl, [H⁺] ≈ 10⁻³ M and pH ≈ 3."
  },
  {
    "subject": "Chemistry",
    "title": "Molar Mass",
    "id": "chemistry:molar-mass",
    "path": "chemistry-molar-mass-cheat-sheet.html"
  },
  {
    "subject": "Mathematics",
    "title": "Powers and Exponents",
    "id": "mathematics:powers-and-exponents",
    "path": null,
    "practice": "maths-class7-powers-integer-exponents-quiz.html",
    "bullets": [
      "For nonzero a, a⁰ = 1 and a⁻ⁿ = 1/aⁿ.",
      "Use aᵐ × aⁿ = aᵐ⁺ⁿ and (aᵐ)ⁿ = aᵐⁿ where the expressions are defined.",
      "Evaluate powers before addition or subtraction."
    ],
    "example": "5² + 3 = 25 + 3 = 28."
  },
  {
    "subject": "Mathematics",
    "title": "Derivative of a Power",
    "id": "mathematics:derivative-of-a-power",
    "path": null,
    "practice": "maths-class11-basic-derivatives-class11-quiz.html",
    "bullets": [
      "The derivative is the instantaneous rate of change of a function.",
      "For integer n, d(xⁿ)/dx = nxⁿ⁻¹ where defined.",
      "Use linearity to differentiate sums and constant multiples."
    ],
    "example": "For f(x) = x³, f′(x) = 3x², so f′(2) = 12."
  },
  {
    "subject": "Mathematics",
    "title": "Arithmetic Series",
    "id": "mathematics:arithmetic-series",
    "path": null,
    "practice": "maths-class11-arithmetic-progression-class11-quiz.html",
    "bullets": [
      "An arithmetic progression has common difference d and nth term aₙ = a + (n − 1)d.",
      "The sum of the first n terms is Sₙ = n(a + aₙ)/2.",
      "Equivalently, Sₙ = n[2a + (n − 1)d]/2."
    ],
    "example": "1 + 2 + … + 10 = 10(1 + 10)/2 = 55."
  },
  {
    "subject": "Mathematics",
    "title": "Permutations",
    "id": "mathematics:permutations",
    "path": null,
    "practice": "maths-class11-permutations-class11-quiz.html",
    "bullets": [
      "A permutation is an arrangement in which order matters.",
      "Arrange r distinct items chosen from n distinct items in n!/(n − r)! ways.",
      "All n distinct objects can be arranged in n! ways."
    ],
    "example": "Four distinct objects can be arranged in 4! = 24 ways."
  }
];
const label=x=>typeof x==="string"?x.trim().slice(0,120):"";
const slug=x=>x.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const findBank=(subject,source,sha)=>banks.find(x=>x.subject===subject&&x.source===source&&x.sha===sha);
function bankFields(subject,row){
 const match=findBank(subject,row.source,row.source_sha);
 const chapter=label(row.chapter);
 if(!match||chapter&&chapter!==match.slug)return chapter?{chapter}:{};
 return {chapter:match.slug,chapter_title:match.title,...(match.level==="Concept"?{concept:match.title,concept_id:subject.toLowerCase()+":"+match.slug}:{}),topic_metadata_version:1};
}
function numericalFields(subject,question){
 const match=numericals.find(x=>x.subject===subject&&x.question===question);
 return match?{chapter:match.chapter,concept:match.concept,concept_id:subject.toLowerCase()+":"+slug(match.concept),topic_metadata_version:1}:{};
}
function savedFields(row){
 if(!row||typeof row!=="object")return {};
 // Prefer explicit concept metadata. Otherwise match the original versioned source.
 const concept=label(row.concept)||label(row.topic);
 if(concept)return {concept,concept_id:label(row.concept_id),chapter:label(row.chapter),chapter_title:label(row.chapter_title)};
 const match=bankFields(label(row.subject),row);
 return match.chapter?match:{};
}
function matchRoute(subject,conceptId,topic){
 const s=label(subject).toLowerCase(),id=label(conceptId).toLowerCase(),title=label(topic).toLowerCase();
 return revisionRoutes.find(r=>r.subject.toLowerCase()===s&&(!title||r.title.toLowerCase()===title)&&(id?r.id===id:r.title.toLowerCase()===title))||null;
}
function lessonFor(id){return revisionRoutes.find(r=>r.id===id&&!r.path)||null}
function routeDetails(subject,conceptId,topic,level){
 const r=level==="Subject only"?null:matchRoute(subject,conceptId,topic);
 if(r)return {target:r.path||"study-topic.html?topic="+encodeURIComponent(r.id),exact:true};
 return {target:Object.hasOwn(subjectRoutes,subject)?subjectRoutes[subject]:"learn.html",exact:false};
}
function routeFor(subject,conceptId,topic,level){return routeDetails(subject,conceptId,topic,level).target}
return {bankFields,numericalFields,savedFields,routeFor,routeDetails,lessonFor};
});
