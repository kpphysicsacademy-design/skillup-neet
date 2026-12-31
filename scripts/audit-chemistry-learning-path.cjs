'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const root=process.cwd();
const read=p=>fs.readFileSync(p,'utf8');
const home=read('chemistry-home.html'),quiz=read('chemistry-mcq.html'),quick=read('chemistry-quicklearn.html');
const sandbox={window:{}};
vm.runInNewContext(read('chemistry-1062-concepts-base.js'),sandbox,{timeout:10000});
const concepts=sandbox.window.SKILLUP_CHEMISTRY_PROGRESSIVE;
assert(Array.isArray(concepts)&&concepts.length===515,'Expected 515 Chemistry concepts');
const slug=v=>String(v).toLowerCase().trim().replace(/&/g,' and ').replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
const issues=[];
for(const x of concepts){
 const id=slug(x.id||x.title||x.base);
 if(!fs.existsSync('question-banks/'+id+'-question-bank.js'))issues.push('Missing bank '+id);
}
for(const [name,html] of [['home',home],['quiz',quiz],['quicklearn',quick]]){
 for(const ref of [...html.matchAll(/(?:href|src)="([^"#?]+)(?:[?#][^"]*)?"/g)].map(m=>m[1])){
  if(/^(?:https?:|\/|mailto:|tel:|data:)/.test(ref)||ref.includes("'+")||ref.includes("+'"))continue;
  if(!fs.existsSync(ref))issues.push(name+' missing local resource '+ref);
 }
}
for(const file of ['chemistry-home.html','chemistry-mcq.html','chemistry-quicklearn.html']){
 const html=read(file);
 for(const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)){
  if(!m[1].trim())continue;
  try{new vm.Script(m[1],{filename:file});}catch(e){issues.push(file+' inline script syntax: '+e.message);}
 }
}
// The home page links every concept to its existing quiz using both the title and stable micro ID.
// Its controls are now expandable units, instant search and a unit filter; the browser gate checks actual links and interactions.
for(const id of ['path','q','unitFilter','toggleUnits','resetFilters','chemistryUnits','chemistryConcepts']){
 if(!home.includes('id="'+id+'"'))issues.push('Home control missing: '+id);
}
if(!home.includes("'chemistry-mcq.html?concept='+encodeURIComponent(x.c)+'&micro='+encodeURIComponent(x.id)"))issues.push('Home concept route no longer preserves concept and micro parameters');
if(new Set(concepts.map(x=>x.id)).size!==concepts.length)issues.push('Duplicate Chemistry micro IDs');
if(new Set(concepts.map(x=>x.u)).size!==20)issues.push('Expected 20 Chemistry units');
if(!quiz.includes("params.get('micro')||")||!quiz.includes("const embedded=rawConcept.match("))issues.push('Quiz parameter parsing or malformed URL recovery broken');
if(!quick.includes("typeof item.answer==='number'"))issues.push('QuickLearn numeric answers unsupported');
console.log(JSON.stringify({concepts:concepts.length,issues},null,2));
if(issues.length)process.exitCode=1;
