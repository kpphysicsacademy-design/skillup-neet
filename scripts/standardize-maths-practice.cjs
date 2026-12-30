/* Assemble all Maths topic pages from verified local URLs. Preserves engine and lesson markup. */
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const version='20261231-maths-study-v2';
const apply=process.argv.includes('--apply');
const files=fs.readdirSync(root).sort();
const fileSet=new Set(files);
const archive='maths-chord-properties-class9-quiz-archive.html'; // Active Chord Properties destination in Maths Path.
const isQuiz=f=>/^maths-.+-(quiz|practice)\.html$/i.test(f)||f===archive;
const quizzes=files.filter(isQuiz);
const studies=files.filter(f=>/^maths-.+-(learn|simulator)\.html$/i.test(f));
const registry={}, studyRegistry={}, reverse={};
const bare=href=>href?.split(/[?#]/)[0].replace(/^\.?\//,'');
function localModeLink(href,mode){
  if(!href||/^(?:[a-z]+:|\/\/)/i.test(href))return null;
  const f=bare(href);
  return /^maths-[^/]+\.html$/.test(f)&&fileSet.has(f)&&(mode==='quiz'?isQuiz(f):f.endsWith('-'+mode+'.html'))?href.replace(/&amp;/g,'&'):null;
}
function source(page){
  const filename=path.join(root,page),html=fs.readFileSync(filename,'utf8');
  if(!/<\/head\s*>/i.test(html))throw Error('Missing head element: '+page);
  const markup=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<!--[\s\S]*?-->/g,'');
  const anchors=Array.from(markup.matchAll(/<a\b[^>]*?\bhref\s*=\s*["']([^"']+)["']/gi),m=>m[1]);
  return {filename,html,markup,anchors};
}
function inject(page,src,study){
  if(!apply)return;
  let output=src.html.replace(/<!-- maths-(?:practice|study)-standard:start -->[\s\S]*?<!-- maths-(?:practice|study)-standard:end -->\s*/g,'');
  output=output.replace(/(<script\b[^>]*?\bsrc=["'])(\/?(?:shared-nav|maths-standard-header)\.js)(?:\?[^"']*)?(["'])/gi,'$1$2?v='+version+'$3');
  const kind=study?'study':'practice';
  const injection='<!-- maths-'+kind+'-standard:start -->\n<link rel="stylesheet" href="/assets/maths-'+kind+'.css?v='+version+'">\n<script defer src="/assets/maths-'+kind+'.js?v='+version+'"></script>\n<!-- maths-'+kind+'-standard:end -->\n';
  output=output.replace(/<\/head\s*>/i,injection+'$&');
  if(output!==src.html)fs.writeFileSync(src.filename,output);
}
for(const page of quizzes){
  const src=source(page);
  const integrated=['tabquiz','tablearn','tabsimulator'].every(id=>new RegExp("\\bid=[\"']"+id+"[\"']").test(src.markup));
  const route={};
  if(integrated)route.integrated=true;
  else for(const mode of ['learn','simulator']){
    const link=src.anchors.map(h=>localModeLink(h,mode)).find(Boolean);
    const sibling=page.replace(/-(?:quiz|practice)\.html$/,'-'+mode+'.html');
    if(link)route[mode]=link;
    else if(sibling!==page&&fileSet.has(sibling))route[mode]=sibling;
    if(route[mode]) (reverse[bare(route[mode])]||=[]).push(page);
  }
  registry[page]=route;
  inject(page,src,false);
}
for(const page of studies){
  const src=source(page);
  const mode=page.endsWith('-learn.html')?'learn':'simulator';
  const other=mode==='learn'?'simulator':'learn';
  const match=(k)=>src.anchors.map(h=>localModeLink(h,k)).filter(Boolean);
  const qlinks=match('quiz');
  const exact=page.replace(/-(learn|simulator)\.html$/,'-quiz.html');
  const related=reverse[page]||[];
  // Preserve an explicit topic backlink. Where a shared lab has several backlinks,
  // prefer its exact basename; otherwise use the first verified existing entry.
  const unique=new Set(qlinks.map(bare));
  const quiz=(unique.size>1?qlinks.find(h=>bare(h)===exact):null)||qlinks[0]||(fileSet.has(exact)?exact:null)||(related.length===1?related[0]:null);
  const sibling=page.replace(/-(learn|simulator)\.html$/,'-'+other+'.html');
  const target=match(other)[0]||localModeLink(registry[bare(quiz)]?.[other],other)||(fileSet.has(sibling)?sibling:null);
  const route={mode};
  if(quiz)route.quiz=quiz;
  if(target)route[other]=target;
  if(related.length>1){
    route.contexts={};
    for(const q of related){
      const context={quiz:qlinks.find(h=>bare(h)===q)||q};
      if(registry[q][other])context[other]=registry[q][other];
      route.contexts[q]=context;
      const contextModes=registry[q].contextModes||=[];
      contextModes.push(mode);
    }
  }
  studyRegistry[page]=route;
  inject(page,src,true);
}
if(!quizzes.length||!studies.length)throw Error('Maths topic inventory is empty');
const standalone=Object.values(registry).filter(r=>!r.integrated);
const report={routes:quizzes.length,integrated:quizzes.length-standalone.length,standalone:standalone.length,missingLearn:standalone.filter(r=>!r.learn).length,missingSimulator:standalone.filter(r=>!r.simulator).length,
learnPages:studies.filter(f=>f.endsWith('-learn.html')).length,simulatorPages:studies.filter(f=>f.endsWith('-simulator.html')).length,
studyMissingQuiz:Object.values(studyRegistry).filter(r=>!r.quiz).length,studyMissingOther:Object.values(studyRegistry).filter(r=>!r[r.mode==='learn'?'simulator':'learn']).length};
if(apply){
 fs.writeFileSync(path.join(root,'assets','maths-practice-routes.json'),JSON.stringify(registry,null,2)+'\n');
 fs.writeFileSync(path.join(root,'assets','maths-study-routes.json'),JSON.stringify(studyRegistry,null,2)+'\n');
}
console.log('Maths topic routes:',JSON.stringify(report));
