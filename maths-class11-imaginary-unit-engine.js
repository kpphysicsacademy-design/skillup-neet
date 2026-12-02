/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-imaginary-unit","title":"Imaginary Unit","chapter":"Complex Numbers and Quadratic Equations","cards":[["Imaginary unit","i² = −1. A pure imaginary number bi has real part zero and imaginary coefficient b."],["Cyclic powers","i⁰=1, i¹=i, i²=−1, i³=−i, i⁴=1. Reduce any integer exponent modulo 4, including negative exponents. Simplify each power separately, then collect real and imaginary coefficients."],["Negative square roots","For a>0, the principal square root of −a is i√a. The equation z²=−a has two roots ±i√a. Pure imaginary numbers lie on the vertical imaginary axis."]]}];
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
function build(id){if(id!=="class11-imaginary-unit")throw Error('Unknown topic');return [{"q":"Simplify i^6.","o":["−1","1","i","−i"],"a":0,"why":"Powers of i repeat every four; reduce the exponent modulo 4."},{"q":"Find the principal square root of −4.","o":["−2i","2i","2","-2"],"a":1,"why":"The principal square root of a negative real number −a is i√a."},{"q":"What is the imaginary coefficient of −2i?","o":["2","0","-2","3"],"a":2,"why":"In a+bi, the imaginary coefficient is b."},{"q":"Simplify i^9.","o":["1","−1","−i","i"],"a":3,"why":"Powers of i repeat every four; reduce the exponent modulo 4."},{"q":"Find the principal square root of −9.","o":["3i","−3i","3","-3"],"a":0,"why":"The principal square root of a negative real number −a is i√a."},{"q":"What is the imaginary coefficient of −3i?","o":["3","-3","0","4"],"a":1,"why":"In a+bi, the imaginary coefficient is b."},{"q":"Simplify i^12.","o":["i","−1","1","−i"],"a":2,"why":"Powers of i repeat every four; reduce the exponent modulo 4."},{"q":"Find the principal square root of −16.","o":["−4i","4","-4","4i"],"a":3,"why":"The principal square root of a negative real number −a is i√a."},{"q":"What is the imaginary coefficient of −4i?","o":["-4","4","0","5"],"a":0,"why":"In a+bi, the imaginary coefficient is b."},{"q":"Simplify i^15.","o":["1","−i","i","−1"],"a":1,"why":"Powers of i repeat every four; reduce the exponent modulo 4."},{"q":"Find the principal square root of −25.","o":["−5i","5","5i","-5"],"a":2,"why":"The principal square root of a negative real number −a is i√a."},{"q":"What is the imaginary coefficient of −5i?","o":["5","0","6","-5"],"a":3,"why":"In a+bi, the imaginary coefficient is b."},{"q":"Simplify i^18.","o":["−1","1","i","−i"],"a":0,"why":"Powers of i repeat every four; reduce the exponent modulo 4."},{"q":"Find the principal square root of −36.","o":["−6i","6i","6","-6"],"a":1,"why":"The principal square root of a negative real number −a is i√a."},{"q":"What is the imaginary coefficient of −6i?","o":["6","0","-6","7"],"a":2,"why":"In a+bi, the imaginary coefficient is b."},{"q":"Simplify i^21.","o":["1","−1","−i","i"],"a":3,"why":"Powers of i repeat every four; reduce the exponent modulo 4."},{"q":"Find the principal square root of −49.","o":["7i","−7i","7","-7"],"a":0,"why":"The principal square root of a negative real number −a is i√a."},{"q":"What is the imaginary coefficient of −7i?","o":["7","-7","0","8"],"a":1,"why":"In a+bi, the imaginary coefficient is b."},{"q":"Simplify i^24.","o":["i","−1","1","−i"],"a":2,"why":"Powers of i repeat every four; reduce the exponent modulo 4."},{"q":"Find the principal square root of −64.","o":["−8i","8","-8","8i"],"a":3,"why":"The principal square root of a negative real number −a is i√a."},{"q":"What is the imaginary coefficient of −8i?","o":["-8","8","0","9"],"a":0,"why":"In a+bi, the imaginary coefficient is b."},{"q":"Simplify i^27.","o":["1","−i","i","−1"],"a":1,"why":"Powers of i repeat every four; reduce the exponent modulo 4."},{"q":"Find the principal square root of −81.","o":["−9i","9","9i","-9"],"a":2,"why":"The principal square root of a negative real number −a is i√a."},{"q":"What is the imaginary coefficient of −9i?","o":["9","0","10","-9"],"a":3,"why":"In a+bi, the imaginary coefficient is b."},{"q":"Simplify i^30.","o":["−1","1","i","−i"],"a":0,"why":"Powers of i repeat every four; reduce the exponent modulo 4."},{"q":"Find the principal square root of −100.","o":["−10i","10i","10","-10"],"a":1,"why":"The principal square root of a negative real number −a is i√a."},{"q":"What is the imaginary coefficient of −10i?","o":["10","0","-10","11"],"a":2,"why":"In a+bi, the imaginary coefficient is b."},{"q":"Simplify i^33.","o":["1","−1","−i","i"],"a":3,"why":"Powers of i repeat every four; reduce the exponent modulo 4."},{"q":"Find the principal square root of −121.","o":["11i","−11i","11","-11"],"a":0,"why":"The principal square root of a negative real number −a is i√a."},{"q":"What is the imaginary coefficient of −11i?","o":["11","-11","0","12"],"a":1,"why":"In a+bi, the imaginary coefficient is b."}];}
function boot(){
 const id=document.body.dataset.topic,cfg=byId[id];
 if(!cfg)throw Error('Unknown topic '+id);
 const questions=build(id),$=x=>document.getElementById(x);
 document.title=cfg.title+' | SkillUp Maths';
 $('title').textContent=cfg.title;$('chapter').textContent='CLASS 11 · '+cfg.chapter;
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();const label=document.createElement('label'),input=document.createElement('input');input.type='number';input.step='any';input.value=2;label.append(input);root.append(label);const extra=[];for(const [name,value] of [['Real constant a',3],['Coefficient b',2],['Coefficient c',4],['Second exponent q',3]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=value;l.append(i);root.append(l);extra.push(l)}['Powers of i','Square root of −a','Pure imaginary bi','Simplify a + biⁿ + ci^q'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){out.replaceChildren();const m=Number(modes.value),n=Number(input.value),[a,b,c,q]=extra.map(l=>Number(l.lastChild.value));for(const l of extra)l.hidden=m!==3;label.firstChild===input?label.insertBefore(document.createTextNode('Value: '),input):null;label.firstChild.textContent=['Integer exponent n: ','Nonnegative magnitude a: ','Imaginary coefficient b: ','First integer exponent n: '][m];if(!input.value.trim()||!Number.isFinite(n)||Math.abs(n)>1000000||((m===0||m===3)&&!Number.isInteger(n))||(m===3&&(extra.some(l=>!l.lastChild.value.trim())||![a,b,c,q].every(x=>Number.isFinite(x)&&Math.abs(x)<=1000000)||!Number.isInteger(q)))||(m===1&&n<0)){out.textContent='Enter a valid value (integer exponent, nonnegative root magnitude, or real coefficient).';return}const r=((n%4)+4)%4,xy=[[1,0],[0,1],[-1,0],[0,-1]],v=m===0?xy[r]:m===3?[a+b*xy[r][0]+c*xy[((q%4)+4)%4][0],b*xy[r][1]+c*xy[((q%4)+4)%4][1]]:[0,m===1?Math.sqrt(n):n],fmt=x=>Number(x.toFixed(6)),p=document.createElement('p');p.textContent=m===0?'n mod 4 = '+r+'; i^n = '+['1','i','−1','−i'][r]:m===1?'Principal root = '+fmt(v[1])+'i; roots of z² = −a: ±'+fmt(v[1])+'i':m===3?'Reduced powers: i^n = '+['1','i','−1','−i'][r]+', i^q = '+['1','i','−1','−i'][((q%4)+4)%4]+'; simplified = '+fmt(v[0])+(v[1]<0?' − ':' + ')+fmt(Math.abs(v[1]))+'i':'Real part = 0; imaginary coefficient = '+fmt(n);out.append(p);if(m===1&&Number.isInteger(n)){let factor=1,rad=n;if(n>0){for(let j=Math.floor(Math.sqrt(n));j>=2;j--){if(n%(j*j)===0){factor=j;rad=n/(j*j);break}}}const exact=document.createElement('p');exact.textContent='Exact principal root: '+(n===0?'0':(factor===1?'':factor)+(rad===1?'':'√'+rad)+'i');out.append(exact)}const verify=document.createElement('p');if(m===1){const residual=Math.abs(v[1]*v[1]-n);verify.textContent='Square of principal root = '+fmt(-v[1]*v[1])+'; residual = '+residual.toExponential(3)+'; '+(residual<=1e-9*Math.max(1,n)?'Numerically verified':'Mismatch')}else if(m===0||m===3){const angle=x=>((x%4)+4)%4*Math.PI/2,real=m===0?Math.cos(angle(n)):a+b*Math.cos(angle(n))+c*Math.cos(angle(q)),imag=m===0?Math.sin(angle(n)):b*Math.sin(angle(n))+c*Math.sin(angle(q)),err=Math.hypot(real-v[0],imag-v[1]);verify.textContent='Independent rotation check: ('+fmt(real)+', '+fmt(imag)+'); residual = '+err.toExponential(3)+'; '+(err<=1e-8*Math.max(1,Math.abs(a),Math.abs(b),Math.abs(c))?'Numerically verified':'Mismatch')}else verify.textContent='Pure imaginary number: real part is zero.';out.append(verify);const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),scale=Math.max(1,Math.abs(v[0]),Math.abs(v[1]))*1.2,X=x=>150+x/scale*100,Y=y=>125-y/scale*100;svg.setAttribute('viewBox','0 0 300 250');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Complex plane showing the resulting number');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z};el('line',{x1:25,y1:125,x2:275,y2:125,stroke:'#64748b'});el('line',{x1:150,y1:10,x2:150,y2:240,stroke:'#64748b'});el('text',{x:270,y:118,'font-size':12,'text-anchor':'end',fill:'currentColor'}).textContent='Re';el('text',{x:158,y:20,'font-size':12,fill:'currentColor'}).textContent='Im';if(m===0)el('circle',{cx:150,cy:125,r:100/scale,fill:'none',stroke:'#94a3b8'});el('line',{x1:150,y1:125,x2:X(v[0]),y2:Y(v[1]),stroke:'#2563eb','stroke-width':3});el('circle',{cx:X(v[0]),cy:Y(v[1]),r:5,fill:'#2563eb'});if(m===1&&n>0)el('circle',{cx:X(0),cy:Y(-v[1]),r:4,fill:'#94a3b8'});out.append(svg);const detail=document.createElement('p');detail.textContent='Coordinates: ('+fmt(v[0])+', '+fmt(v[1])+')';out.append(detail);}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Imaginary={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
