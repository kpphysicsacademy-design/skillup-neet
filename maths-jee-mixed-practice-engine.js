/* Isolated JEE mixed assessment core. No database writes except via existing progress adapter. */
(function(root){
'use strict';
const modes=['quiz','learn','simulator'];
const numeric=v=>{if(typeof v==='number')return Number.isFinite(v)?v:NaN;if(typeof v!=='string'||!v.trim())return NaN;const s=v.trim();if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s))return NaN;const n=Number(s);return Number.isFinite(n)?n:NaN};
const indices=(a,n)=>Array.isArray(a)&&a.length>0&&new Set(a).size===a.length&&a.every(x=>Number.isInteger(x)&&x>=0&&x<n);
function validate(q){
 if(!q||typeof q.q!=='string'||!q.q.trim())throw Error('Invalid question');
 if(q.type==='numeric'){if(!Number.isFinite(q.answer)||!Number.isFinite(q.tolerance??0)||(q.tolerance??0)<0)throw Error('Invalid numeric key');return;}
 if(q.type==='matching'){if(!Array.isArray(q.left)||!Array.isArray(q.right)||q.left.length<2||q.left.length!==q.right.length||!indices(q.answer,q.right.length)||q.answer.length!==q.left.length)throw Error('Invalid matching key');return;}
 if(!['single','multiple'].includes(q.type)||!Array.isArray(q.options)||q.options.length<2||new Set(q.options).size!==q.options.length)throw Error('Invalid options');
 if(q.type==='single'?!indices([q.answer],q.options.length):!indices(q.answer,q.options.length))throw Error('Invalid selection key');
}
function correct(q,a){validate(q);switch(q.type){
 case 'single':return a===q.answer;
 case 'multiple':return indices(a,q.options.length)&&a.length===q.answer.length&&a.every(x=>q.answer.includes(x));
 case 'numeric':return Math.abs(numeric(a)-q.answer)<=(q.tolerance??0);
 case 'matching':return indices(a,q.right.length)&&a.length===q.answer.length&&a.every((x,i)=>x===q.answer[i]);
 }}
function createAttempt({questions,seconds=null,clock=Date.now}){
 if(!Array.isArray(questions)||!questions.length)throw Error('Empty bank');questions=JSON.parse(JSON.stringify(questions));questions.forEach(validate);
 if(seconds!==null&&(!Number.isSafeInteger(seconds)||seconds<=0))throw Error('Invalid duration');
 const deadline=seconds===null?null:clock()+seconds*1000;
 let index=0,mode='quiz',draft=null,finished=false;const answers=new Map();
 function expired(){return deadline!==null&&clock()>=deadline}
 function finish(){finished=true;return snapshot()}
 function snapshot(){return {index,mode,draft:JSON.parse(JSON.stringify(draft)),answered:answers.size,total:questions.length,score:[...answers].filter(([i,a])=>correct(questions[i],a)).length,finished:finished||expired(),remaining:deadline===null?null:Math.max(0,Math.ceil((deadline-clock())/1000))}}
 function active(){if(finished||expired())throw Error('Attempt closed')}
 return {snapshot,finish,question:()=>JSON.parse(JSON.stringify(questions[index])),setMode(m){if(!modes.includes(m))throw Error('Invalid mode');mode=m;return snapshot()},select(a){active();if(mode!=='quiz'||answers.has(index))throw Error('Question locked');draft=JSON.parse(JSON.stringify(a));return snapshot()},submit(){active();if(mode!=='quiz'||answers.has(index)||draft===null)throw Error('No unlocked answer');const q=questions[index];const valid=q.type==='numeric'?Number.isFinite(numeric(draft)):q.type==='single'?indices([draft],q.options.length):q.type==='multiple'?indices(draft,q.options.length):indices(draft,q.right.length)&&draft.length===q.left.length;if(!valid)throw Error('Invalid response');answers.set(index,draft);return correct(q,draft)},next(){active();if(mode!=='quiz'||!answers.has(index))throw Error('Submit first');if(index===questions.length-1)return finish();index++;draft=null;return snapshot()}};
}
async function bindProgress(topic,api=root.SkillUpAuth,service=root.SkillUpMathsProgress){
 if(!/^jee-mixed-[a-z0-9-]+$/.test(topic))throw Error('Invalid mixed topic');
 if(!api?.auth||!api.getSession||!service?.create)return {save:async()=>false,dispose(){}};
 let changed=false,owner=null,adapter=null,submitted=false,busy=false;
 const unsubscribe=api.auth.onAuthStateChanged(u=>{if(owner&&u?.uid!==owner)changed=true});
 try{const s=await api.getSession();owner=s?.user?.uid||null;if(owner&&api.auth.currentUser?.uid===owner)adapter=service.create(topic,api);else changed=true}catch(e){unsubscribe();throw e}
 const valid=()=>!!adapter&&!changed&&api.auth.currentUser?.uid===owner;
 return {async save(attempt,partial=false){if(partial||!valid()||busy)return false;const s=attempt.snapshot();if(!s.finished||s.answered!==s.total)return false;busy=true;try{if(!valid())return false;if(submitted)return await adapter.flush();submitted=true;await adapter.complete(s.score,s.total);return valid()}finally{busy=false}},dispose(){changed=true;unsubscribe();adapter?.dispose()}};
}
const api={numeric,validate,correct,createAttempt,bindProgress};if(typeof module==='object'&&module.exports)module.exports=api;else root.SkillUpJeeMixed=api;
})(typeof window==='undefined'?globalThis:window);
