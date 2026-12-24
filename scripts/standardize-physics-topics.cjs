#!/usr/bin/env node
/**
 * Assemble the public Physics pages from their existing content/engines.
 * One preparation step, one stylesheet, one navigation adapter.
 * Do not rewrite question banks, event handlers, storage keys, or auth code.
 */
'use strict';
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const routes=require('../assets/skillup-physics-routes.js');
const ROOT=path.resolve(__dirname,'..');
const VERSION='20261224-physics-central-v1';
const THEME='assets/skillup-physics-topic.css';
const SHELL='assets/skillup-physics-shell.js';
const MODE=['learn','simulator','practice'];
const suffix=/(?:-(learn|simulator|simulate|practice|quiz|legacy-practice))?\.html$/i;
const NON_TOPIC=new Set(['physics-home.html','physics-home-fast.html','physics-concept.html','physics-path-concept-3.html','physics-chapter-test.html','physics-learning-quiz.html','physics-master-quiz.html','physics-unit1-mastery-checkpoint.html']);
const normalizeMode=s=>/^(?:sim|simulate|simulation|simulator)$/i.test(s||'')?'simulator':/^(?:quiz|legacy-practice|practice)$/i.test(s||'')?'practice':/^learn$/i.test(s||'')?'learn':null;
const cap=s=>s.replace(/\b(?:si|shm|ac|dc|emf|rms|em|led|lc|rc|rlc|uv)\b/gi,w=>w.toUpperCase()).replace(/(^|[ -])([a-z])/g,(_,a,b)=>a+b.toUpperCase());
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const markup=s=>s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<!--[\s\S]*?-->/g,'');
const attr=(s,k)=>s.match(new RegExp('(?:^|\\s)'+k+'\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s>]+))','i'))?.slice(1).find(v=>v!==undefined);
const hasId=(s,id)=>new RegExp('\\bid=["\']'+id+'["\']','i').test(s);
const stem=file=>file.replace(suffix,'');
const labelFor=file=>cap(stem(file).replace(/^physics-/,'').replace(/-/g,' '));
function htmlText(s){return s.replace(/<svg\b[\s\S]*?<\/svg>/gi,'').replace(/<[^>]+>/g,' ').replace(/&(?:nbsp|amp);/gi,' ').replace(/\s+/g,' ').trim()}
function getModeLinks(html,files){
 const result={};
 // Only anchors in recognized mode navigation, not lesson links or site menus.
 const navs=[...html.matchAll(/<nav\b([^>]*)>([\s\S]*?)<\/nav>/gi),...html.matchAll(/<div\b([^>]*(?:class|id)=["'][^"']*(?:study-tabs|page-tabs|topic-tabs|module-nav|mode-nav|elastic-nav|law-nav)[^"']*["'][^>]*)>([\s\S]*?)<\/div>/gi)];
 for(const nav of navs){
  const picked={};
  for(const a of nav[2].matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)){
   const t=htmlText(a[2]),m=normalizeMode(t.replace(/[^A-Za-z]/g,'')),href=attr(a[1],'href');
   if(!m||!href||/^(?:https?:|\/\/|#|javascript:)/i.test(href))continue;
   const target=href.split(/[?#]/)[0].replace(/^\.?\//,'');
   if(files.has(target))picked[m]=href;
  }
  if(Object.keys(picked).length>=2)Object.assign(result,picked);
 }
 return result;
}
function inspect(file,raw,files){
 const html=markup(raw),body=html.match(/<body\b([^>]*)>/i),main=html.match(/<main\b[^>]*>/i);
 if(!body)return {file,kind:'unsupported',reason:'no body'};
 const modeAttr=attr(body[1],'data-unit-design');
 const quiz=(hasId(html,'question')&&hasId(html,'options'))||hasId(html,'quiz');
 const hasModule=/\bid=["'](?:moduleNav|elasticNav|energyNav|dimensionNav|moduleTabs|topicTabs|modeTabs|studyTabs|moduleTitle|elasticTitle|thermalTitle|thermalMain)["']/i.test(html)||/\bdata-(?:elastic|energy)-page=/i.test(html);
 const hasPanels=/\bid=["'][^"']*learn[^"']*panel["']/i.test(html)&&/\bid=["'][^"']*sim(?:ulator)?[^"']*panel["']/i.test(html);
 const hasButtons=/<button\b[^>]*\bdata-(?:tab|page|module|mode|panel|thermal)=/i.test(html);
 const links=getModeLinks(html,files);
 const explicit=normalizeMode(file.match(suffix)?.[1]);
 let kind=modeAttr||((hasModule||(hasPanels&&hasButtons))?'combined':explicit|| (quiz?'practice':(/\bid=["'](?:simulatorPanel|simPanel)["']/i.test(html)?'simulator':'learn')));
 if(!main&&/<(?:div|section)\b[^>]*class=["'][^"']*\bwrap\b/i.test(html))return {file,kind,links,quiz,main:false,legacyWrap:true,already:!!modeAttr,raw};
 if(!main)return {file,kind:'unsupported',reason:'no main or legacy content wrapper',quiz};
 return {file,kind,links,quiz,main:true,already:!!modeAttr,raw};
}
function loadCurriculum(root){
 const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'physics-400-concepts-base.js'),'utf8'),ctx);
 const units=ctx.window.SKILLUP_PHYSICS_400;
 if(units.length!==20||units.some(u=>u[2].length!==20))throw Error('Expected 20 units of 20 concepts');
 return units.flatMap(([,_unit,concepts],i)=>concepts.map((concept,j)=>({unit:i+1,position:j+1,concept,entry:routes.resolve(concept)})));
}
function inventory(root=ROOT){
 const files=new Set(fs.readdirSync(root).filter(f=>/^physics-.*\.html$/i.test(f)));
 const curriculum=loadCurriculum(root),missing=curriculum.filter(row=>!row.entry||!files.has(row.entry));
 if(missing.length)throw Error('Missing curriculum destinations: '+JSON.stringify(missing));
 const groups=new Map();
 for(const row of curriculum){
  const key=stem(row.entry);if(!groups.has(key))groups.set(key,{title:cap(row.concept),primary:row.entry,concepts:[],pages:[]});
  groups.get(key).concepts.push(row);
 }
 // Include all legacy individual-topic modes, as well as the 400 linked entries.
 for(const file of files){
  if(NON_TOPIC.has(file))continue;
  const key=stem(file);if(!groups.has(key))groups.set(key,{title:labelFor(file),primary:null,concepts:[],pages:[]});
  groups.get(key).pages.push(inspect(file,fs.readFileSync(path.join(root,file),'utf8'),files));
 }
 const output=[],review=[];
 for(const group of groups.values()){
  const picks={};
  const combinedTarget=group.pages.find(p=>p.kind==='combined'&&p.file===group.primary)?.file||group.pages.find(p=>p.kind==='combined')?.file;
  for(const m of MODE){
   const candidates=group.pages.filter(p=>p.kind===m);
   picks[m]=candidates.find(p=>p.file===group.primary)?.file||
     candidates.find(p=>p.file===stem(p.file)+'-'+m+'.html')?.file||
     candidates[0]?.file;
  }
  for(const page of group.pages){
   if(page.kind==='unsupported'){review.push({file:page.file,reason:page.reason});continue}
   const alternatives={};
   if(page.kind!=='combined'){
    for(const m of MODE.filter(m=>m!==page.kind)){
     // Preserve already-wired learning destinations; only complete the missing link.
     const original=page.links[m],target=original?.split(/[?#]/)[0].replace(/^\.?\//,'');
     if(target&&target!==page.file&&files.has(target))alternatives[m]=original;
     else if(picks[m]&&picks[m]!==page.file)alternatives[m]=picks[m];
     else if(combinedTarget&&combinedTarget!==page.file)alternatives[m]=combinedTarget+'?mode='+m;
    }
    if(Object.keys(alternatives).length!==2&&!page.already)review.push({file:page.file,reason:'missing independent mode destination',mode:page.kind,available:Object.keys(alternatives)});
   }
   output.push({...page,title:group.title,primary:group.primary,alternatives,canonical:group.concepts.length>0,entry:curriculum.some(r=>r.entry===page.file)});
  }
 }
 const duplicates=Object.entries(curriculum.reduce((a,r)=>((a[r.entry]??=[]).push({unit:r.unit,concept:r.concept}),a),{})).filter(([,v])=>v.length>1);
 return {curriculum,pages:output,review,duplicates,files:files.size};
}
function render(page){
 const raw=page.raw;
 // Unit 1 is already fully standardized and regression-qualified. Leave it untouched.
 if(page.already||/\bdata-physics-central=/.test(raw))return raw;
 const design=page.kind, hasTwo=Object.keys(page.alternatives).length===2;
 const mark=' data-unit-design="'+design+'" data-physics-central="v1" data-physics-title="'+esc(page.title)+'"'+(hasTwo?' data-physics-split="true"':'')+Object.entries(page.alternatives).map(([key,value])=>' data-physics-'+key+'-url="'+esc(value)+'"').join('');
 let result=raw.replace(/<body\b([^>]*)>/i,(_,attrs)=>'<body'+attrs+mark+'>');
 const assets='<link rel="stylesheet" href="'+THEME+'?v='+VERSION+'">\n<script defer src="'+SHELL+'?v='+VERSION+'"></script>\n';
 result=result.replace(/<\/head>/i,assets+'</head>');
 if(!result.includes(assets))throw Error('Cannot install shared assets: '+page.file);
 if(page.kind!=='combined'&&hasTwo&&page.main){
  const mode=page.kind==='simulator'?'Simulator':cap(page.kind);
  const title='<h1 data-unit-heading="true" data-physics-generated="title">'+esc(page.title)+' <span class="unit-mode-title">· '+mode+'</span></h1>';
  const nav='<nav data-unit-nav="true" data-physics-generated="navigation" aria-label="Learning modes">'+MODE.filter(m=>m!==page.kind).map(m=>'<a data-unit-mode="'+m+'" href="'+esc(page.alternatives[m])+'">'+cap(m)+'</a>').join('')+'</nav>';
  result=result.replace(/<main\b[^>]*>/i,m=>m+'\n'+title+'\n'+nav+'\n');
 }
 return result;
}
function run(root=ROOT,apply=false){
 const report=inventory(root),summary={units:20,concepts:report.curriculum.length,uniqueEntries:new Set(report.curriculum.map(r=>r.entry)).size,topicFiles:report.pages.length,unitOneAlreadyStandard:report.pages.filter(p=>p.already).length,combined:report.pages.filter(p=>p.kind==='combined').length,split:report.pages.filter(p=>p.kind!=='combined').length,reviewCount:report.review.length,sharedDestinations:report.duplicates};
 if(apply){
  for(const page of report.pages){
   const generated=render(page);
   if(generated!==page.raw){
    // Preserve all existing scripts byte-for-byte, except the new shared shell include.
    const before=[...page.raw.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/gi)].map(m=>m[0]);
    const after=[...generated.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/gi)].map(m=>m[0]).filter(s=>!s.includes(SHELL+'?v='));
    if(JSON.stringify(before)!==JSON.stringify(after))throw Error('Legacy script changed: '+page.file);
    fs.writeFileSync(path.join(root,page.file),generated);
   }
  }
  summary.standardized=report.pages.length;
 }
 return {summary,review:report.review,rows:report.curriculum,pages:report.pages.map(({raw,...p})=>p)};
}
if(require.main===module){
 const apply=process.argv.includes('--apply');
 const output=run(ROOT,apply);
 console.log(JSON.stringify({summary:output.summary,review:output.review},null,2));
 const index=process.argv.indexOf('--report');
 if(index>=0)fs.writeFileSync(process.argv[index+1],JSON.stringify(output,null,2));
}
module.exports={inventory,render,run,inspect,getModeLinks,stem,normalizeMode};
