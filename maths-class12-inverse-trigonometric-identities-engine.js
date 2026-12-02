/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-inverse-trigonometric-identities","title":"Inverse Trigonometric Identities","chapter":"Inverse Trigonometric Functions","cards":[["Complementary and negative arguments","arcsin x + arccos x = π/2 for |x|≤1. arctan x + arccot x = π/2 for real x. Arcsin and arctan are odd; arccos(−x)=π−arccos x."],["Reciprocal identities","arcsec x = arccos(1/x), arccsc x = arcsin(1/x) for |x|≥1. For x≠0, arctan x + arctan(1/x) = sign(x)π/2."],["Tangent addition and principal corrections","arctan x ± arctan y = atan2(x±y,1∓xy). A plain arctan of the quotient requires ±π correction when the denominator is negative, and a signed π/2 when it is zero. Composite inverse identities require the principal branch."]]}];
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
function build(id){if(id!=="class12-inverse-trigonometric-identities")throw Error('Unknown topic');return [{"q":"Evaluate sin⁻¹(−1) + cos⁻¹(−1).","o":["π/2","0","π","−π/2"],"a":0,"why":"Complementary identity on [−1,1]."},{"q":"Evaluate tan⁻¹(−1) + cot⁻¹(−1).","o":["0","π/2","π","−π/2"],"a":1,"why":"NCERT complementary identity for real arguments."},{"q":"Evaluate sin⁻¹(−1/2) + cos⁻¹(−1/2).","o":["0","π","π/2","−π/2"],"a":2,"why":"Complementary identity on [−1,1]."},{"q":"Evaluate tan⁻¹(−1/2) + cot⁻¹(−1/2).","o":["0","π","−π/2","π/2"],"a":3,"why":"NCERT complementary identity for real arguments."},{"q":"Evaluate sin⁻¹(0) + cos⁻¹(0).","o":["π/2","0","π","−π/2"],"a":0,"why":"Complementary identity on [−1,1]."},{"q":"Evaluate tan⁻¹(0) + cot⁻¹(0).","o":["0","π/2","π","−π/2"],"a":1,"why":"NCERT complementary identity for real arguments."},{"q":"Evaluate sin⁻¹(1/2) + cos⁻¹(1/2).","o":["0","π","π/2","−π/2"],"a":2,"why":"Complementary identity on [−1,1]."},{"q":"Evaluate tan⁻¹(1/2) + cot⁻¹(1/2).","o":["0","π","−π/2","π/2"],"a":3,"why":"NCERT complementary identity for real arguments."},{"q":"Evaluate sin⁻¹(1) + cos⁻¹(1).","o":["π/2","0","π","−π/2"],"a":0,"why":"Complementary identity on [−1,1]."},{"q":"Evaluate tan⁻¹(1) + cot⁻¹(1).","o":["0","π/2","π","−π/2"],"a":1,"why":"NCERT complementary identity for real arguments."},{"q":"Evaluate tan⁻¹(2) + tan⁻¹(1/2).","o":["0","π","π/2","−π/2"],"a":2,"why":"Both angles are positive and complementary."},{"q":"Evaluate tan⁻¹(−2) + tan⁻¹(−1/2).","o":["0","π","π/2","−π/2"],"a":3,"why":"Both angles are negative."},{"q":"Which expression equals sec⁻¹(2)?","o":["cos⁻¹(1/2)","sin⁻¹(1/2)","tan⁻¹(2)","cos⁻¹(2)"],"a":0,"why":"Use the reciprocal cosine definition."},{"q":"Which expression equals cosec⁻¹(−2)?","o":["cos⁻¹(−1/2)","sin⁻¹(−1/2)","sin⁻¹(2)","sin⁻¹(1/2)"],"a":1,"why":"Use the reciprocal sine definition."},{"q":"Evaluate tan⁻¹(3) + tan⁻¹(1/3).","o":["0","π","π/2","−π/2"],"a":2,"why":"Both angles are positive and complementary."},{"q":"Evaluate tan⁻¹(−3) + tan⁻¹(−1/3).","o":["0","π","π/2","−π/2"],"a":3,"why":"Both angles are negative."},{"q":"Which expression equals sec⁻¹(3)?","o":["cos⁻¹(1/3)","sin⁻¹(1/3)","tan⁻¹(3)","cos⁻¹(3)"],"a":0,"why":"Use the reciprocal cosine definition."},{"q":"Which expression equals cosec⁻¹(−3)?","o":["cos⁻¹(−1/3)","sin⁻¹(−1/3)","sin⁻¹(3)","sin⁻¹(1/3)"],"a":1,"why":"Use the reciprocal sine definition."},{"q":"Evaluate tan⁻¹(4) + tan⁻¹(1/4).","o":["0","π","π/2","−π/2"],"a":2,"why":"Both angles are positive and complementary."},{"q":"Evaluate tan⁻¹(−4) + tan⁻¹(−1/4).","o":["0","π","π/2","−π/2"],"a":3,"why":"Both angles are negative."},{"q":"Which expression equals sec⁻¹(4)?","o":["cos⁻¹(1/4)","sin⁻¹(1/4)","tan⁻¹(4)","cos⁻¹(4)"],"a":0,"why":"Use the reciprocal cosine definition."},{"q":"Which expression equals cosec⁻¹(−4)?","o":["cos⁻¹(−1/4)","sin⁻¹(−1/4)","sin⁻¹(4)","sin⁻¹(1/4)"],"a":1,"why":"Use the reciprocal sine definition."},{"q":"Evaluate tan⁻¹(5) + tan⁻¹(1/5).","o":["0","π","π/2","−π/2"],"a":2,"why":"Both angles are positive and complementary."},{"q":"Evaluate tan⁻¹(−5) + tan⁻¹(−1/5).","o":["0","π","π/2","−π/2"],"a":3,"why":"Both angles are negative."},{"q":"Which expression equals sec⁻¹(5)?","o":["cos⁻¹(1/5)","sin⁻¹(1/5)","tan⁻¹(5)","cos⁻¹(5)"],"a":0,"why":"Use the reciprocal cosine definition."},{"q":"Which expression equals cosec⁻¹(−5)?","o":["cos⁻¹(−1/5)","sin⁻¹(−1/5)","sin⁻¹(5)","sin⁻¹(1/5)"],"a":1,"why":"Use the reciprocal sine definition."},{"q":"Evaluate tan⁻¹(6) + tan⁻¹(1/6).","o":["0","π","π/2","−π/2"],"a":2,"why":"Both angles are positive and complementary."},{"q":"Evaluate tan⁻¹(−6) + tan⁻¹(−1/6).","o":["0","π","π/2","−π/2"],"a":3,"why":"Both angles are negative."},{"q":"Which expression equals sec⁻¹(6)?","o":["cos⁻¹(1/6)","sin⁻¹(1/6)","tan⁻¹(6)","cos⁻¹(6)"],"a":0,"why":"Use the reciprocal cosine definition."},{"q":"Which expression equals cosec⁻¹(−6)?","o":["cos⁻¹(−1/6)","sin⁻¹(−1/6)","sin⁻¹(6)","sin⁻¹(1/6)"],"a":1,"why":"Use the reciprocal sine definition."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();const names=['Sine + cosine complement','Tangent + cotangent complement','Negative arcsin','Negative arccos','Negative arctan','Arcsec reciprocal','Arccsc reciprocal','Arctan reciprocal sum','Arctan addition','Arctan subtraction','Arcsin(sin θ)','Arccos(cos θ)','Arctan(tan θ)'];names.forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});for(const [name,value] of [['x (or θ in radians)',.5],['y',2]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=value;l.append(i);root.append(l)}const inputs=[...root.querySelectorAll('input')],P=Math.PI;function pair(m,x,y){switch(m){case 0:return [Math.asin(x)+Math.acos(x),Math.abs(x)<=1?P/2:NaN];case 1:return [Math.atan(x)+Math.atan2(1,x),P/2];case 2:return [Math.asin(-x),-Math.asin(x)];case 3:return [Math.acos(-x),P-Math.acos(x)];case 4:return [Math.atan(-x),-Math.atan(x)];case 5:return Math.abs(x)>=1?[Math.acos(1/x),Math.atan2(Math.sqrt(x*x-1),Math.sign(x))]:[NaN,NaN];case 6:return Math.abs(x)>=1?[Math.asin(1/x),Math.atan2(Math.sign(x),Math.sqrt(x*x-1))]:[NaN,NaN];case 7:return x===0?[NaN,NaN]:[Math.atan(x)+Math.atan(1/x),Math.sign(x)*P/2];case 8:case 9:{const z=m===8?y:-y;return [Math.atan(x)+Math.atan(z),Math.atan2(x+z,1-x*z)]}case 10:{const z=((x+P/2)%(2*P)+2*P)%(2*P)-P/2;return [Math.asin(Math.sin(x)),z>P/2?P-z:z]}case 11:{const z=((x%(2*P))+2*P)%(2*P);return [Math.acos(Math.cos(x)),z>P?2*P-z:z]}default:{const z=((x+P/2)%P+P)%P-P/2;return Math.abs(Math.cos(x))<1e-12?[NaN,NaN]:[Math.atan(Math.tan(x)),z]}}}function draw(){out.replaceChildren();const [x,y]=inputs.map(i=>Number(i.value)),m=Number(mode.value),line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(inputs.some(i=>!i.value.trim())||![x,y].every(v=>Number.isFinite(v)&&Math.abs(v)<=100)){line('Enter finite values between −100 and 100.');return}const [l,r]=pair(m,x,y),fmt=v=>Number.isFinite(v)?Number(v.toPrecision(12)):'undefined';line(names[m]);line('Left side: '+fmt(l)+' radians');line('Right side: '+fmt(r)+' radians');if(Number.isFinite(l)&&Number.isFinite(r)){const d=Math.abs(l-r);line('Absolute residual: '+d.toExponential(3)+' — '+(d<1e-9?'consistent':'mismatch'));line('Degrees: '+fmt(l*180/P))}else line('Outside real domain or excluded angle.');if(m===8||m===9){const z=m===8?y:-y,num=x+z,den=1-x*z;line('Numerator: '+fmt(num)+'; denominator: '+fmt(den));line('Principal correction: '+(den<0?(num>=0?'+π':'−π'):den===0?'signed π/2':'none'))}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 240');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Identity left and right side comparison');const el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))q.setAttribute(k,v);svg.append(q);return q};el('line',{x1:10,y1:120,x2:310,y2:120,stroke:'#94a3b8'});el('line',{x1:160,y1:10,x2:160,y2:230,stroke:'#94a3b8'});for(const [j,color] of [[0,'#2563eb'],[1,'#16a34a']]){let path='',prev=null;for(let i=0;i<=800;i++){const z=-4+i/100,v=pair(m,z,y)[j];if(!Number.isFinite(v)){prev=null;continue}path+=(prev===null||Math.abs(v-prev)>1?'M':'L')+(160+37.5*z)+' '+(120-32*v)+' ';prev=v}el('path',{d:path,fill:'none',stroke:color,'stroke-width':j===0?4:2,'stroke-dasharray':j===1?'4 3':'none'})}out.append(svg);line('Blue solid: left side; green dashed: right side. x window ±4; y held fixed.')}mode.onchange=draw;root.oninput=draw;$('simCalculate').onclick=draw;draw()}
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
w.SkillUpClass12InverseTrigIdentities={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
