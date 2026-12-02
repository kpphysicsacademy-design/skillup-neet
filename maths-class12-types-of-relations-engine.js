/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-types-of-relations","title":"Types of Relations","chapter":"Relations and Functions","cards":[["Relations on a set","A relation R on A is a subset of A×A. Empty contains no pairs, universal contains every pair, identity contains exactly (a,a) for every a."],["Reflexive, symmetric and antisymmetric","Reflexive requires every diagonal pair. Symmetric requires each reverse pair. Antisymmetric prohibits distinct elements from being related in both directions."],["Transitivity and verification","If (a,b) and (b,c) belong to R, transitivity requires (a,c). A relation matrix represents membership; check all triples, including repeated elements."]]}];
const byId=Object.fromEntries(configs.map(x=>[x.id,x]));
const triples=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,12,15]];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(a,b)=>{const g=gcd(a,b);return b/g===1?String(a/g):(a/g)+'/'+(b/g)};
function question(q,correct,wrong,why,seed){
  const answer=String(correct);
  const opts=[answer,...wrong.map(String)].filter((x,i,a)=>a.indexOf(x)===i);
  if(opts.length!==4)throw Error('Non-distinct options: '+q);
  const position=seed%4;const ordered=opts.slice(1);ordered.splice(position,0,answer);
  return {q:q,o:ordered,a:position,why:why};
}
function build(id){if(id!=="class12-types-of-relations")throw Error('Unknown topic');return [{"q":"How many ordered pairs are in the universal relation on a set of 2 elements?","o":["4","2","3","5"],"a":0,"why":"The universal relation is A×A, with n² pairs."},{"q":"How many pairs are in the identity relation on a set of 2 elements?","o":["4","2","0","3"],"a":1,"why":"Identity contains exactly one diagonal pair per element."},{"q":"How many relations on a set of 2 elements are possible?","o":["4","4","16","15"],"a":2,"why":"Each of n² ordered pairs can independently be included or excluded."},{"q":"On A={1,…,2}, R={(1,2)}. Which property fails?","o":["Antisymmetry","Transitivity","Being a subset of A×A","Symmetry"],"a":3,"why":"The reverse pair (2,1) is absent; no composable pairs exist."},{"q":"On A={1,…,2}, which relation is reflexive and antisymmetric?","o":["Identity relation","Empty relation","Universal relation","R={(1,2),(2,1)}"],"a":0,"why":"Identity contains all diagonal pairs and no distinct mutual pairs."},{"q":"On A={1,…,2}, R={(1,2),(2,1)}. Which pair is required by transitivity?","o":["(1,2) only","(1,1)","(2,1) only","No additional pair"],"a":1,"why":"The chain 1→2→1 requires (1,1)."},{"q":"How many ordered pairs are in the universal relation on a set of 3 elements?","o":["3","8","9","10"],"a":2,"why":"The universal relation is A×A, with n² pairs."},{"q":"How many pairs are in the identity relation on a set of 3 elements?","o":["9","0","4","3"],"a":3,"why":"Identity contains exactly one diagonal pair per element."},{"q":"How many relations on a set of 3 elements are possible?","o":["512","9","8","511"],"a":0,"why":"Each of n² ordered pairs can independently be included or excluded."},{"q":"On A={1,…,3}, R={(1,2)}. Which property fails?","o":["Antisymmetry","Symmetry","Transitivity","Being a subset of A×A"],"a":1,"why":"The reverse pair (2,1) is absent; no composable pairs exist."},{"q":"On A={1,…,3}, which relation is reflexive and antisymmetric?","o":["Empty relation","Universal relation","Identity relation","R={(1,2),(2,1)}"],"a":2,"why":"Identity contains all diagonal pairs and no distinct mutual pairs."},{"q":"On A={1,…,3}, R={(1,2),(2,1)}. Which pair is required by transitivity?","o":["(1,2) only","(2,1) only","No additional pair","(1,1)"],"a":3,"why":"The chain 1→2→1 requires (1,1)."},{"q":"How many ordered pairs are in the universal relation on a set of 4 elements?","o":["16","4","15","17"],"a":0,"why":"The universal relation is A×A, with n² pairs."},{"q":"How many pairs are in the identity relation on a set of 4 elements?","o":["16","4","0","5"],"a":1,"why":"Identity contains exactly one diagonal pair per element."},{"q":"How many relations on a set of 4 elements are possible?","o":["16","16","65536","65535"],"a":2,"why":"Each of n² ordered pairs can independently be included or excluded."},{"q":"On A={1,…,4}, R={(1,2)}. Which property fails?","o":["Antisymmetry","Transitivity","Being a subset of A×A","Symmetry"],"a":3,"why":"The reverse pair (2,1) is absent; no composable pairs exist."},{"q":"On A={1,…,4}, which relation is reflexive and antisymmetric?","o":["Identity relation","Empty relation","Universal relation","R={(1,2),(2,1)}"],"a":0,"why":"Identity contains all diagonal pairs and no distinct mutual pairs."},{"q":"On A={1,…,4}, R={(1,2),(2,1)}. Which pair is required by transitivity?","o":["(1,2) only","(1,1)","(2,1) only","No additional pair"],"a":1,"why":"The chain 1→2→1 requires (1,1)."},{"q":"How many ordered pairs are in the universal relation on a set of 5 elements?","o":["5","24","25","26"],"a":2,"why":"The universal relation is A×A, with n² pairs."},{"q":"How many pairs are in the identity relation on a set of 5 elements?","o":["25","0","6","5"],"a":3,"why":"Identity contains exactly one diagonal pair per element."},{"q":"How many relations on a set of 5 elements are possible?","o":["33554432","25","32","33554431"],"a":0,"why":"Each of n² ordered pairs can independently be included or excluded."},{"q":"On A={1,…,5}, R={(1,2)}. Which property fails?","o":["Antisymmetry","Symmetry","Transitivity","Being a subset of A×A"],"a":1,"why":"The reverse pair (2,1) is absent; no composable pairs exist."},{"q":"On A={1,…,5}, which relation is reflexive and antisymmetric?","o":["Empty relation","Universal relation","Identity relation","R={(1,2),(2,1)}"],"a":2,"why":"Identity contains all diagonal pairs and no distinct mutual pairs."},{"q":"On A={1,…,5}, R={(1,2),(2,1)}. Which pair is required by transitivity?","o":["(1,2) only","(2,1) only","No additional pair","(1,1)"],"a":3,"why":"The chain 1→2→1 requires (1,1)."},{"q":"How many ordered pairs are in the universal relation on a set of 6 elements?","o":["36","6","35","37"],"a":0,"why":"The universal relation is A×A, with n² pairs."},{"q":"How many pairs are in the identity relation on a set of 6 elements?","o":["36","6","0","7"],"a":1,"why":"Identity contains exactly one diagonal pair per element."},{"q":"How many relations on a set of 6 elements are possible?","o":["36","64","68719476736","68719476735"],"a":2,"why":"Each of n² ordered pairs can independently be included or excluded."},{"q":"On A={1,…,6}, R={(1,2)}. Which property fails?","o":["Antisymmetry","Transitivity","Being a subset of A×A","Symmetry"],"a":3,"why":"The reverse pair (2,1) is absent; no composable pairs exist."},{"q":"On A={1,…,6}, which relation is reflexive and antisymmetric?","o":["Identity relation","Empty relation","Universal relation","R={(1,2),(2,1)}"],"a":0,"why":"Identity contains all diagonal pairs and no distinct mutual pairs."},{"q":"On A={1,…,6}, R={(1,2),(2,1)}. Which pair is required by transitivity?","o":["(1,2) only","(1,1)","(2,1) only","No additional pair"],"a":1,"why":"The chain 1→2→1 requires (1,1)."}];}
function boot(){
 const id=document.body.dataset.topic,cfg=byId[id];
 if(!cfg)throw Error('Unknown topic '+id);
 const questions=build(id),$=x=>document.getElementById(x);
 document.title=cfg.title+' | SkillUp Maths';
 $('title').textContent=cfg.title;$('chapter').textContent='CLASS 12 · '+cfg.chapter;
 const state={index:0,chosen:null,locked:false,answers:[],wrong:[],score:0,streak:0,partial:false,finished:false,owner:null,sessionValid:false,epoch:0,mode:'quiz'};
 const original=questions.slice();let active=original.slice();let adapter=null,auth=null;
 function key(){return 'skillup.maths.attempt.v1:'+encodeURIComponent(state.owner)+':'+id}
 function authOk(){return state.sessionValid&&auth?.auth?.currentUser?.uid===state.owner&&state.epoch===0}
 function saveAttempt(){if(!authOk()||state.partial)return;try{sessionStorage.setItem(key(),JSON.stringify({index:state.index,answers:state.answers.slice()}))}catch(_){}}
 function clearAttempt(){if(!authOk())return;try{sessionStorage.removeItem(key())}catch(_){}}
 function mode(name){state.mode=name;for(const key of ['quiz','learn','simulator']){$(key+'Panel').hidden=key!==name;$('tab'+key).setAttribute('aria-pressed',String(key===name));$('tab'+key).hidden=key===name}if(name==='learn')makeLearn();if(name==='simulator')makeSimulator()}
 for(const name of ['quiz','learn','simulator'])$('tab'+name).addEventListener('click',()=>mode(name));
 function makeLearn(){const root=$('learnCards');root.replaceChildren();cfg.cards.forEach(([heading,content])=>{const card=document.createElement('article');card.className='card';const h=document.createElement('h2');h.textContent=heading;const p=document.createElement('p');p.textContent=content;card.append(h,p);root.append(card)})}
 function render(){
  if(state.finished)return;
  const item=active[state.index];state.chosen=null;state.locked=false;
  $('questionCount').textContent='Question '+(state.index+1)+' of '+active.length;
  $('numericProgress').textContent=state.index+' / '+active.length;
  $('bar').style.width=(state.index/active.length*100)+'%';
  $('progress').setAttribute('aria-valuenow',String(Math.round(state.index/active.length*100)));
  $('question').textContent=item.q;$('options').replaceChildren();
  $('feedback').textContent='';$('feedback').hidden=true;$('check').hidden=false;$('check').disabled=true;$('next').hidden=true;
  item.o.forEach((v,j)=>{const b=document.createElement('button');b.type='button';b.className='option';const a=document.createElement('span');a.className='letter';a.textContent='ABCD'[j];const label=document.createElement('span');label.textContent=v;b.append(a,label);
   b.addEventListener('click',()=>{if(state.locked||(state.owner&&!authOk()))return;state.chosen=j;[...$('options').children].forEach(x=>x.classList.remove('selected'));b.classList.add('selected');$('check').disabled=false;});
   $('options').append(b)});
  $('xp').textContent=String(state.score*10);$('streak').textContent=String(state.streak);
 }
 function check(){
  if(state.chosen===null||state.locked||(state.owner&&!authOk()))return;
  state.locked=true;const item=active[state.index],correct=state.chosen===item.a;
  state.answers[state.index]=state.chosen;saveAttempt();
  [...$('options').children].forEach((b,j)=>{b.disabled=true;if(j===item.a)b.classList.add('correct');if(j===state.chosen&&!correct)b.classList.add('wrong')});
  if(correct){state.score++;state.streak++}else{state.streak=0;state.wrong.push(item)}
  $('feedback').textContent=(correct?'Correct. ':'Not quite. Correct answer: '+item.o[item.a]+'. ')+item.why;
  $('feedback').hidden=false;$('check').hidden=true;$('next').hidden=false;$('xp').textContent=String(state.score*10);$('streak').textContent=String(state.streak);
 }
 $('check').addEventListener('click',check);
 $('next').addEventListener('click',()=>{
  if(!state.locked||(state.owner&&!authOk()))return;
  state.index++;saveAttempt();
  if(state.index<active.length){render();return}
  state.finished=true;clearAttempt();$('quizQuestions').hidden=true;$('completion').hidden=false;$('bar').style.width='100%';$('progress').setAttribute('aria-valuenow','100');
  $('questionCount').textContent='Quiz complete';$('numericProgress').textContent=active.length+' / '+active.length;
  $('score').textContent=state.score+' / '+active.length;
  $('completionNote').textContent=state.partial?'Practice only — full quiz progress unchanged.':'Full attempt completed. Sign in to save your result.';
  $('retryWrong').hidden=state.wrong.length===0;
  if(!state.partial){if(authOk()&&adapter){adapter($('completion'),state.score,active.length,false)}else $('completionNote').textContent='Progress service unavailable; result not confirmed saved.'}
 });
 function restart(onlyWrong){if(state.owner&&!authOk())return;
  const previous=state.wrong.slice();state.partial=onlyWrong;state.finished=false;state.answers=[];state.index=0;state.chosen=null;state.locked=false;state.score=0;state.streak=0;state.wrong=[];active=onlyWrong?previous:original.slice();
  $('completion').hidden=true;$('quizQuestions').hidden=false;render();saveAttempt();mode('quiz')
 }
 $('retryAll').addEventListener('click',()=>restart(false));$('retryWrong').addEventListener('click',()=>restart(true));
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Empty','Universal','Identity','Less than or equal','Custom'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;modes.append(o)});const label=document.createElement('label'),input=document.createElement('input');label.textContent='Set size';input.type='number';input.min=1;input.max=6;input.value=3;label.append(input);root.append(label);let pairs=new Set(),size=3;const key=(a,b)=>a+','+b;function reset(){const n=Number(input.value);if(!Number.isInteger(n)||n<1||n>6){out.textContent='Enter a set size from 1 to 6.';return}size=n;pairs=new Set();const m=Number(modes.value);for(let a=1;a<=n;a++)for(let b=1;b<=n;b++)if(m===1||m===2&&a===b||m===3&&a<=b)pairs.add(key(a,b));draw()}function draw(){out.replaceChildren();const n=size,has=(a,b)=>pairs.has(key(a,b)),line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};let reflexive=null,symmetric=null,anti=null,trans=null;for(let a=1;a<=n;a++){if(!has(a,a))reflexive??=key(a,a);for(let b=1;b<=n;b++){if(has(a,b)&&!has(b,a))symmetric??=key(a,b);if(a!==b&&has(a,b)&&has(b,a))anti??=key(a,b);for(let c=1;c<=n;c++)if(has(a,b)&&has(b,c)&&!has(a,c))trans??=a+'→'+b+'→'+c}}line('R = {'+[...pairs].map(v=>'('+v+')').join(', ')+'}');line('Empty: '+(pairs.size===0)+'; Universal: '+(pairs.size===n*n)+'; Identity: '+(pairs.size===n&&!reflexive));for(const [name,witness] of [['Reflexive',reflexive],['Symmetric',symmetric],['Antisymmetric',anti],['Transitive',trans]])line(name+': '+(witness===null?'Yes':'No — counterexample '+witness));line('Tap matrix cells to toggle ordered pairs.');const table=document.createElement('table');table.style.width='100%';for(let a=0;a<=n;a++){const tr=document.createElement('tr');for(let b=0;b<=n;b++){const td=document.createElement(a===0||b===0?'th':'td');if(a===0||b===0)td.textContent=a||b||'R';else{const btn=document.createElement('button');btn.type='button';btn.textContent=has(a,b)?'1':'0';btn.style.width='100%';btn.style.minHeight='32px';btn.setAttribute('aria-label','Pair '+a+','+b);btn.setAttribute('aria-pressed',String(has(a,b)));btn.style.background=has(a,b)?'#dcfce7':'#fff';btn.onclick=()=>{modes.value='4';const k=key(a,b);if(pairs.has(k))pairs.delete(k);else pairs.add(k);draw()};td.append(btn)}tr.append(td)}table.append(tr)}out.append(table);const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 260');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Mapping diagram for relation');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z},y=i=>30+(i-1)*200/Math.max(1,n-1);for(let a=1;a<=n;a++)for(let b=1;b<=n;b++)if(has(a,b))el('line',{x1:58,y1:y(a),x2:262,y2:y(b),stroke:'#2563eb','stroke-width':1.5});for(let i=1;i<=n;i++)for(const x of [42,278]){el('circle',{cx:x,cy:y(i),r:15,fill:'#dbeafe',stroke:'#64748b'});el('text',{x,y:y(i)+4,'text-anchor':'middle',fill:'#111827'}).textContent=i}out.append(svg);line('Exact verification: checked '+n+' diagonal positions, '+n*n+' ordered pairs and '+n*n*n+' triples.')}modes.onchange=reset;input.oninput=reset;$('simCalculate').onclick=draw;reset()}
 async function initialize(){
  auth=w.SkillUpAuth;
  if(!auth?.getSession||!auth?.auth){$('saveInfo').textContent='Practice mode; authenticated progress service unavailable.';render();return}
  try{
   const session=await auth.getSession();state.owner=session?.user?.uid||null;state.sessionValid=!!state.owner&&auth.auth.currentUser?.uid===state.owner;
   if(state.sessionValid){adapter=typeof w.bindMathsQuizProgress==='function'?w.bindMathsQuizProgress(id):null;$('saveInfo').textContent='Signed in — full attempts can be saved.';auth.auth.onAuthStateChanged(u=>{if(u?.uid!==state.owner){state.epoch++;state.sessionValid=false;$('saveInfo').textContent='Account changed. Reload before continuing.';[...$('quizPanel').querySelectorAll('button')].forEach(b=>b.disabled=true)}});
    const raw=sessionStorage.getItem(key());if(raw){const a=JSON.parse(raw);if(Number.isInteger(a.index)&&a.index>=0&&a.index<active.length&&Array.isArray(a.answers)&&a.answers.length>=a.index&&a.answers.length<=a.index+1&&a.answers.every(x=>Number.isInteger(x)&&x>=0&&x<4)){
     state.index=a.index;state.answers=a.answers.slice();
     for(let j=0;j<a.index;j++){const item=active[j];if(a.answers[j]===item.a){state.score++;state.streak++}else{state.streak=0;state.wrong.push(item)}}
    }}
   }else $('saveInfo').textContent='Practice mode; sign in before starting to save progress.';
  }catch(e){$('saveInfo').textContent='Sign-in unavailable. Practice continues without saving.'}
  render();
  if(state.answers.length===state.index+1){const btn=$('options').children[state.answers[state.index]];if(btn){btn.click();check()}}
 }
 mode('quiz');initialize();
}
w.SkillUpClass12TypesOfRelations={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
