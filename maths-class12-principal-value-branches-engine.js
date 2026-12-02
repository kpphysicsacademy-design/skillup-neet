/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-principal-value-branches","title":"Principal Value Branches","chapter":"Inverse Trigonometric Functions","cards":[["Principal branches","arcsin: [−π/2,π/2]; arccos: [0,π]; arctan: (−π/2,π/2). Restrict the original functions to these intervals to make them invertible."],["Reciprocal inverse functions","NCERT convention: arccot has range (0,π); arcsec has range [0,π] excluding π/2; arccsc has range [−π/2,π/2] excluding 0. Arcsec and arccsc require |x|≥1."],["Exact values and verification","Use the standard angles 0, π/6, π/4, π/3, π/2 and their reflections. Convert radians to degrees by multiplying by 180/π. Check the original trigonometric function at the principal angle."]]}];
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
function build(id){if(id!=="class12-principal-value-branches")throw Error('Unknown topic');return [{"q":"Find the principal value of sin⁻¹(-1).","o":["−π/2","0","π/6","π/4"],"a":0,"why":"The angle −π/2 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of sin⁻¹(−1/2).","o":["0","−π/6","π/6","π/4"],"a":1,"why":"The angle −π/6 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of sin⁻¹(0).","o":["π/6","π/4","0","π/3"],"a":2,"why":"The angle 0 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of sin⁻¹(1/2).","o":["0","π/4","π/3","π/6"],"a":3,"why":"The angle π/6 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of sin⁻¹(1).","o":["π/2","0","π/6","π/4"],"a":0,"why":"The angle π/2 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of cos⁻¹(−1).","o":["0","π","π/6","π/4"],"a":1,"why":"The angle π lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of cos⁻¹(−1/2).","o":["0","π/6","2π/3","π/4"],"a":2,"why":"The angle 2π/3 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of cos⁻¹(0).","o":["0","π/6","π/4","π/2"],"a":3,"why":"The angle π/2 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of cos⁻¹(1/2).","o":["π/3","0","π/6","π/4"],"a":0,"why":"The angle π/3 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of cos⁻¹(1).","o":["π/6","0","π/4","π/3"],"a":1,"why":"The angle 0 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of tan⁻¹(−√3).","o":["0","π/6","−π/3","π/4"],"a":2,"why":"The angle −π/3 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of tan⁻¹(−1).","o":["0","π/6","π/4","−π/4"],"a":3,"why":"The angle −π/4 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of tan⁻¹(0).","o":["0","π/6","π/4","π/3"],"a":0,"why":"The angle 0 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of tan⁻¹(1).","o":["0","π/4","π/6","π/3"],"a":1,"why":"The angle π/4 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of tan⁻¹(√3).","o":["0","π/6","π/3","π/4"],"a":2,"why":"The angle π/3 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of cot⁻¹(−√3).","o":["0","π/6","π/4","5π/6"],"a":3,"why":"The angle 5π/6 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of cot⁻¹(−1).","o":["3π/4","0","π/6","π/4"],"a":0,"why":"The angle 3π/4 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of cot⁻¹(0).","o":["0","π/2","π/6","π/4"],"a":1,"why":"The angle π/2 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of cot⁻¹(1).","o":["0","π/6","π/4","π/3"],"a":2,"why":"The angle π/4 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of cot⁻¹(√3).","o":["0","π/4","π/3","π/6"],"a":3,"why":"The angle π/6 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of sec⁻¹(−2).","o":["2π/3","0","π/6","π/4"],"a":0,"why":"The angle 2π/3 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of sec⁻¹(−1).","o":["0","π","π/6","π/4"],"a":1,"why":"The angle π lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of sec⁻¹(1).","o":["π/6","π/4","0","π/3"],"a":2,"why":"The angle 0 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of sec⁻¹(√2).","o":["0","π/6","π/3","π/4"],"a":3,"why":"The angle π/4 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of sec⁻¹(2).","o":["π/3","0","π/6","π/4"],"a":0,"why":"The angle π/3 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of csc⁻¹(−2).","o":["0","−π/6","π/6","π/4"],"a":1,"why":"The angle −π/6 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of csc⁻¹(−1).","o":["0","π/6","−π/2","π/4"],"a":2,"why":"The angle −π/2 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of csc⁻¹(1).","o":["0","π/6","π/4","π/2"],"a":3,"why":"The angle π/2 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of csc⁻¹(√2).","o":["π/4","0","π/6","π/3"],"a":0,"why":"The angle π/4 lies in the prescribed principal branch and gives the stated trigonometric value."},{"q":"Find the principal value of csc⁻¹(2).","o":["0","π/6","π/4","π/3"],"a":1,"why":"The angle π/6 lies in the prescribed principal branch and gives the stated trigonometric value."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();const names=['arcsin','arccos','arctan','arccot','arcsec','arccsc'],domains=['[−1,1]','[−1,1]','ℝ','ℝ','|x| ≥ 1','|x| ≥ 1'],ranges=['[−π/2,π/2]','[0,π]','(−π/2,π/2)','(0,π)','[0,π] excluding π/2','[−π/2,π/2] excluding 0'];names.forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;modes.append(o)});const l=document.createElement('label'),input=document.createElement('input');l.textContent='Input x';input.type='number';input.step='any';input.value='0.5';l.append(input);root.append(l);const preset=document.createElement('select');preset.setAttribute('aria-label','Standard input');const vals=[['Custom',null],['−2',-2],['−√3',-Math.sqrt(3)],['−√2',-Math.sqrt(2)],['−1',-1],['−1/√2',-Math.SQRT1_2],['−1/2',-.5],['0',0],['1/2',.5],['1/√2',Math.SQRT1_2],['1',1],['√2',Math.sqrt(2)],['√3',Math.sqrt(3)],['2',2],['1/√3',1/Math.sqrt(3)],['2/√3',2/Math.sqrt(3)]];vals.forEach(([label,v],i)=>{const o=document.createElement('option');o.value=i;o.textContent=label;preset.append(o)});root.append(preset);const P=Math.PI,fn=(m,x)=>m===0?Math.asin(x):m===1?Math.acos(x):m===2?Math.atan(x):m===3?Math.atan2(1,x):m===4?Math.acos(1/x):Math.asin(1/x),forward=(m,y)=>m===0?Math.sin(y):m===1?Math.cos(y):m===2?Math.tan(y):m===3?Math.cos(y)/Math.sin(y):m===4?1/Math.cos(y):1/Math.sin(y),valid=(m,x)=>Number.isFinite(x)&&(m<2?Math.abs(x)<=1:m<4?true:Math.abs(x)>=1);function draw(){out.replaceChildren();const m=Number(modes.value),x=Number(input.value),line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};line(names[m]+' domain: '+domains[m]);line('Principal range / original restricted domain: '+ranges[m]);if(input.value.trim()&&valid(m,x)){const y=fn(m,x),deg=y*180/P;line('Radians: '+y.toPrecision(12)+'; degrees: '+deg.toPrecision(12));const angles=[-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,8,9,10,12];const k=angles.find(k=>Math.abs(y-k*P/12)<1e-12);if(k!==undefined){const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),g=gcd(k,12),p=k/g,q=12/g;line('Exact standard angle: '+(p===0?'0':(p<0?'−':'')+(Math.abs(p)===1?'':Math.abs(p))+'π'+(q===1?'':'/'+q)))}const residual=Math.abs(forward(m,y)-x);line('Forward substitution residual: '+residual.toExponential(3)+'; '+(residual<=1e-9*Math.max(1,Math.abs(x))?'consistent':'numerical precision limit'))}else line('Input outside real domain or missing.');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 240');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Inverse trigonometric principal branch graph');const el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))q.setAttribute(k,v);svg.append(q);return q};el('line',{x1:10,y1:120,x2:310,y2:120,stroke:'#94a3b8'});el('line',{x1:160,y1:10,x2:160,y2:230,stroke:'#94a3b8'});let path='',prev=false;for(let i=0;i<=600;i++){const z=-3+i/100;if(!valid(m,z)){prev=false;continue}const y=fn(m,z);path+=(prev?'L':'M')+(160+50*z)+' '+(120-32*y)+' ';prev=true}el('path',{d:path,fill:'none',stroke:'#2563eb','stroke-width':2});if(input.value.trim()&&valid(m,x)&&Math.abs(x)<=3)el('circle',{cx:160+50*x,cy:120-32*fn(m,x),r:4,fill:'#16a34a'});out.append(svg);line('Graph window: x from −3 to 3; vertical values in radians.')}preset.onchange=()=>{const v=vals[Number(preset.value)][1];if(v!==null)input.value=String(v);draw()};input.oninput=()=>{preset.value='0';draw()};modes.onchange=draw;$('simCalculate').onclick=draw;draw()}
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
w.SkillUpClass12PrincipalValueBranches={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
