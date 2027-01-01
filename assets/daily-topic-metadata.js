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
const directRoutes={"physics:physics-dimensional-analysis":"physics-dimensional-analysis-learn.html"};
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
function routeFor(subject,conceptId){return directRoutes[conceptId]||subjectRoutes[subject]||"learn.html"}
return {bankFields,numericalFields,savedFields,routeFor};
});
