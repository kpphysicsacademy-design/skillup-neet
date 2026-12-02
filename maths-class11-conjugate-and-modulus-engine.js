/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-conjugate-and-modulus","title":"Conjugate and Modulus","chapter":"Complex Numbers and Quadratic Equations","cards":[["Complex conjugate","For z=a+bi, its conjugate is a−bi. This reflects z across the real axis; conjugating twice returns z."],["Modulus","|z|=√(a²+b²), the distance from the origin. The conjugate has the same modulus. Distance between z and w is |z−w|. The triangle inequality states |z+w|≤|z|+|w|."],["Conjugate properties","z times its conjugate equals |z|²=a²+b². Conjugation preserves sums and products, and quotients when the divisor is nonzero."]]}];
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
function build(id){if(id!=="class11-conjugate-and-modulus")throw Error('Unknown topic');return [{"q":"Find the conjugate of 2 + 3i.","o":["2 − 3i","2 + 3i","−2 + 3i","−2 − 3i"],"a":0,"why":"Reverse the sign of the imaginary coefficient."},{"q":"Find the modulus of 2 + 3i to three decimal places.","o":["4.606","3.606","2.606","5.606"],"a":1,"why":"Use √(a²+b²)."},{"q":"For z = 2 + 3i, find z multiplied by its conjugate.","o":["14","12","13","15"],"a":2,"why":"The product is a²+b², the square of the modulus."},{"q":"Find the conjugate of 3 + 3i.","o":["3 + 3i","−3 + 3i","−3 − 3i","3 − 3i"],"a":3,"why":"Reverse the sign of the imaginary coefficient."},{"q":"Find the modulus of 3 + 3i to three decimal places.","o":["4.243","5.243","3.243","6.243"],"a":0,"why":"Use √(a²+b²)."},{"q":"For z = 3 + 3i, find z multiplied by its conjugate.","o":["19","18","17","20"],"a":1,"why":"The product is a²+b², the square of the modulus."},{"q":"Find the conjugate of 4 + 3i.","o":["4 + 3i","−4 + 3i","4 − 3i","−4 − 3i"],"a":2,"why":"Reverse the sign of the imaginary coefficient."},{"q":"Find the modulus of 4 + 3i to three decimal places.","o":["6.000","4.000","7.000","5.000"],"a":3,"why":"Use √(a²+b²)."},{"q":"For z = 4 + 3i, find z multiplied by its conjugate.","o":["25","26","24","27"],"a":0,"why":"The product is a²+b², the square of the modulus."},{"q":"Find the conjugate of 5 + 3i.","o":["5 + 3i","5 − 3i","−5 + 3i","−5 − 3i"],"a":1,"why":"Reverse the sign of the imaginary coefficient."},{"q":"Find the modulus of 5 + 3i to three decimal places.","o":["6.831","4.831","5.831","7.831"],"a":2,"why":"Use √(a²+b²)."},{"q":"For z = 5 + 3i, find z multiplied by its conjugate.","o":["35","33","36","34"],"a":3,"why":"The product is a²+b², the square of the modulus."},{"q":"Find the conjugate of 6 + 3i.","o":["6 − 3i","6 + 3i","−6 + 3i","−6 − 3i"],"a":0,"why":"Reverse the sign of the imaginary coefficient."},{"q":"Find the modulus of 6 + 3i to three decimal places.","o":["7.708","6.708","5.708","8.708"],"a":1,"why":"Use √(a²+b²)."},{"q":"For z = 6 + 3i, find z multiplied by its conjugate.","o":["46","44","45","47"],"a":2,"why":"The product is a²+b², the square of the modulus."},{"q":"Find the conjugate of 7 + 3i.","o":["7 + 3i","−7 + 3i","−7 − 3i","7 − 3i"],"a":3,"why":"Reverse the sign of the imaginary coefficient."},{"q":"Find the modulus of 7 + 3i to three decimal places.","o":["7.616","8.616","6.616","9.616"],"a":0,"why":"Use √(a²+b²)."},{"q":"For z = 7 + 3i, find z multiplied by its conjugate.","o":["59","58","57","60"],"a":1,"why":"The product is a²+b², the square of the modulus."},{"q":"Find the conjugate of 8 + 3i.","o":["8 + 3i","−8 + 3i","8 − 3i","−8 − 3i"],"a":2,"why":"Reverse the sign of the imaginary coefficient."},{"q":"Find the modulus of 8 + 3i to three decimal places.","o":["9.544","7.544","10.544","8.544"],"a":3,"why":"Use √(a²+b²)."},{"q":"For z = 8 + 3i, find z multiplied by its conjugate.","o":["73","74","72","75"],"a":0,"why":"The product is a²+b², the square of the modulus."},{"q":"Find the conjugate of 9 + 3i.","o":["9 + 3i","9 − 3i","−9 + 3i","−9 − 3i"],"a":1,"why":"Reverse the sign of the imaginary coefficient."},{"q":"Find the modulus of 9 + 3i to three decimal places.","o":["10.487","8.487","9.487","11.487"],"a":2,"why":"Use √(a²+b²)."},{"q":"For z = 9 + 3i, find z multiplied by its conjugate.","o":["91","89","92","90"],"a":3,"why":"The product is a²+b², the square of the modulus."},{"q":"Find the conjugate of 10 + 3i.","o":["10 − 3i","10 + 3i","−10 + 3i","−10 − 3i"],"a":0,"why":"Reverse the sign of the imaginary coefficient."},{"q":"Find the modulus of 10 + 3i to three decimal places.","o":["11.440","10.440","9.440","12.440"],"a":1,"why":"Use √(a²+b²)."},{"q":"For z = 10 + 3i, find z multiplied by its conjugate.","o":["110","108","109","111"],"a":2,"why":"The product is a²+b², the square of the modulus."},{"q":"Find the conjugate of 11 + 3i.","o":["11 + 3i","−11 + 3i","−11 − 3i","11 − 3i"],"a":3,"why":"Reverse the sign of the imaginary coefficient."},{"q":"Find the modulus of 11 + 3i to three decimal places.","o":["11.402","12.402","10.402","13.402"],"a":0,"why":"Use √(a²+b²)."},{"q":"For z = 11 + 3i, find z multiplied by its conjugate.","o":["131","130","129","132"],"a":1,"why":"The product is a²+b², the square of the modulus."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();for(const [name,value] of [['Real coefficient a',3],['Imaginary coefficient b',4],['Second real coefficient c',1],['Second imaginary coefficient d',-2]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.step='any';input.value=value;label.append(input);root.append(label)}['Conjugate reflection','Modulus','Conjugate product','Distance between complex numbers','Triangle inequality','Conjugate properties'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){out.replaceChildren();const inputs=[...root.querySelectorAll('input')],[a,b,c,d]=inputs.map(x=>Number(x.value)),m=Number(modes.value);inputs.slice(2).forEach(i=>i.parentElement.hidden=m<3);if(inputs.some(x=>!x.value.trim())||![a,b,c,d].every(x=>Number.isFinite(x)&&Math.abs(x)<=10000)){out.textContent='Enter finite coefficients between −10000 and 10000.';return}const f=n=>Number(n.toPrecision(8)),z=(x,y)=>f(x)+(y<0?' − ':' + ')+f(Math.abs(y))+'i',r=Math.hypot(a,b),p=a*a+b*b,r2=Math.hypot(c,d),dist=Math.hypot(a-c,b-d),sum=Math.hypot(a+c,b+d),tol=1e-9*Math.max(1,r+r2,p),steps=[['z = '+z(a,b),'Conjugate = '+z(a,-b),'Conjugating twice returns '+z(a,b)],['|z| = √('+a+'² + '+b+'²) = '+f(r),'The conjugate has the same modulus.'],['('+z(a,b)+') × ('+z(a,-b)+')','a² − (bi)² = a² + b² = '+f(p),'Imaginary terms cancel; result is real and nonnegative.'],['w = '+z(c,d),'|z−w| = √[(a−c)²+(b−d)²] = '+f(dist),'Reverse distance = '+f(Math.hypot(c-a,d-b))],['|z+w| = '+f(sum),'|z|+|w| = '+f(r+r2),'Triangle inequality: '+(sum<=r+r2+tol?'verified':'mismatch'),'Gap = '+f(Math.max(0,r+r2-sum))],['Conjugate of z+w = '+z(a+c,-(b+d)),'Conjugate(z)+conjugate(w) = '+z(a+c,-b-d),'Conjugate of zw = '+z(a*c-b*d,-(a*d+b*c)),'Conjugate(z) × conjugate(w) = '+z(a*c-b*d,a*(-d)+(-b)*c),...(c===0&&d===0?['Quotient undefined for w=0']:['Conjugate of z/w = '+z((a*c+b*d)/(c*c+d*d),-(b*c-a*d)/(c*c+d*d)),'Conjugate(z)/conjugate(w) = '+z((a*c+(-b)*(-d))/(c*c+d*d),((-b)*c-a*(-d))/(c*c+d*d))])]][m];for(const s of steps){const p=document.createElement('p');p.textContent=s;out.append(p)}const verify=document.createElement('p'),err=[Math.hypot(a-a,-(-b)-b),Math.abs(r-Math.hypot(a,-b)),Math.hypot(p-r*r,a*(-b)+b*a),Math.abs(dist-Math.hypot(c-a,d-b)),Math.max(0,sum-r-r2),Math.max(Math.abs(-(b+d)-(-b-d)),Math.abs(-(a*d+b*c)-(a*(-d)+(-b)*c)))][m];verify.textContent='Numerical verification: '+(err<=tol?'passed':'mismatch')+'; residual = '+err.toExponential(3);out.append(verify);const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),scale=Math.max(1,r,...(m>=3?[r2,sum]:[]))*1.2,X=x=>150+x/scale*100,Y=y=>125-y/scale*100;svg.setAttribute('viewBox','0 0 300 250');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Complex number and its reflection across the real axis');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z};el('line',{x1:15,y1:125,x2:285,y2:125,stroke:'#64748b'});el('line',{x1:150,y1:10,x2:150,y2:240,stroke:'#64748b'});el('text',{x:280,y:118,'font-size':12,fill:'currentColor'}).textContent='Re';el('text',{x:158,y:20,'font-size':12,fill:'currentColor'}).textContent='Im';if(m===1)el('circle',{cx:150,cy:125,r:r/scale*100,fill:'none',stroke:'#94a3b8','stroke-dasharray':'4 4'});el('line',{x1:X(a),y1:Y(b),x2:X(a),y2:Y(-b),stroke:'#94a3b8','stroke-dasharray':'4 4'});for(const [v,col,name] of [[b,'#2563eb','z'],[-b,'#15803d','conjugate']]){el('line',{x1:150,y1:125,x2:X(a),y2:Y(v),stroke:col,'stroke-width':2});el('circle',{cx:X(a),cy:Y(v),r:4,fill:col});el('text',{x:X(a)+5,y:Y(v)+(name==='z'?-7:14),'font-size':11,fill:col}).textContent=name}if(m>=3){el('line',{x1:150,y1:125,x2:X(c),y2:Y(d),stroke:'#d97706','stroke-width':2});el('circle',{cx:X(c),cy:Y(d),r:4,fill:'#d97706'});el('text',{x:X(c)+5,y:Y(d)-7,'font-size':11,fill:'#d97706'}).textContent='w';if(m===3)el('line',{x1:X(a),y1:Y(b),x2:X(c),y2:Y(d),stroke:'#9333ea','stroke-width':3});if(m===4){el('line',{x1:X(a),y1:Y(b),x2:X(a+c),y2:Y(b+d),stroke:'#d97706','stroke-dasharray':'4 3'});el('line',{x1:150,y1:125,x2:X(a+c),y2:Y(b+d),stroke:'#9333ea','stroke-width':3});el('text',{x:X(a+c)+5,y:Y(b+d)-7,'font-size':11,fill:'#9333ea'}).textContent='z+w'}}out.append(svg);}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Conjugate={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
