/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-polar-form","title":"Polar Form","chapter":"Complex Numbers and Quadratic Equations","cards":[["Cartesian to polar","For z=a+bi, r=√(a²+b²), θ=atan2(b,a) in (−π,π] for nonzero z."],["Polar to Cartesian","z=r(cos θ+i sin θ), with r≥0. Real part a=r cos θ and imaginary part b=r sin θ."],["Argument and geometry","Arguments differ by integer multiples of 2π. The principal argument is in (−π,π]. Zero has modulus zero and no defined argument."]]}];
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
function build(id){if(id!=="class11-polar-form")throw Error('Unknown topic');return [{"q":"Find the polar modulus of 2 + 2i to three decimal places.","o":["2.828","3.828","1.828","4.828"],"a":0,"why":"Use r=√(a²+b²)."},{"q":"Convert 2(cos 0° + i sin 0°) to Cartesian coordinates (a,b).","o":["(3, 0)","(2, 0)","(2, 1)","(1, 0)"],"a":1,"why":"Use a=r cos θ and b=r sin θ."},{"q":"Find the principal argument of -2 − 2i in degrees.","o":["-125°","-145°","-135°","-115°"],"a":2,"why":"Use atan2(b,a) to select the correct quadrant."},{"q":"Find the polar modulus of 3 + 3i to three decimal places.","o":["5.243","3.243","6.243","4.243"],"a":3,"why":"Use r=√(a²+b²)."},{"q":"Convert 3(cos 90° + i sin 90°) to Cartesian coordinates (a,b).","o":["(0, 3)","(1, 3)","(0, 4)","(-1, 3)"],"a":0,"why":"Use a=r cos θ and b=r sin θ."},{"q":"Find the principal argument of 3 + 3i in degrees.","o":["55°","45°","35°","65°"],"a":1,"why":"Use atan2(b,a) to select the correct quadrant."},{"q":"Find the polar modulus of 4 + 4i to three decimal places.","o":["6.657","4.657","5.657","7.657"],"a":2,"why":"Use r=√(a²+b²)."},{"q":"Convert 4(cos 180° + i sin 180°) to Cartesian coordinates (a,b).","o":["(-3, 0)","(-4, 1)","(-5, 0)","(-4, 0)"],"a":3,"why":"Use a=r cos θ and b=r sin θ."},{"q":"Find the principal argument of -4 + 4i in degrees.","o":["135°","145°","125°","155°"],"a":0,"why":"Use atan2(b,a) to select the correct quadrant."},{"q":"Find the polar modulus of 5 + 5i to three decimal places.","o":["8.071","7.071","6.071","9.071"],"a":1,"why":"Use r=√(a²+b²)."},{"q":"Convert 5(cos -90° + i sin -90°) to Cartesian coordinates (a,b).","o":["(1, -5)","(0, -4)","(0, -5)","(-1, -5)"],"a":2,"why":"Use a=r cos θ and b=r sin θ."},{"q":"Find the principal argument of 5 − 5i in degrees.","o":["-35°","-55°","-25°","-45°"],"a":3,"why":"Use atan2(b,a) to select the correct quadrant."},{"q":"Find the polar modulus of 6 + 6i to three decimal places.","o":["8.485","9.485","7.485","10.485"],"a":0,"why":"Use r=√(a²+b²)."},{"q":"Convert 6(cos 0° + i sin 0°) to Cartesian coordinates (a,b).","o":["(7, 0)","(6, 0)","(6, 1)","(5, 0)"],"a":1,"why":"Use a=r cos θ and b=r sin θ."},{"q":"Find the principal argument of -6 − 6i in degrees.","o":["-125°","-145°","-135°","-115°"],"a":2,"why":"Use atan2(b,a) to select the correct quadrant."},{"q":"Find the polar modulus of 7 + 7i to three decimal places.","o":["10.899","8.899","11.899","9.899"],"a":3,"why":"Use r=√(a²+b²)."},{"q":"Convert 7(cos 90° + i sin 90°) to Cartesian coordinates (a,b).","o":["(0, 7)","(1, 7)","(0, 8)","(-1, 7)"],"a":0,"why":"Use a=r cos θ and b=r sin θ."},{"q":"Find the principal argument of 7 + 7i in degrees.","o":["55°","45°","35°","65°"],"a":1,"why":"Use atan2(b,a) to select the correct quadrant."},{"q":"Find the polar modulus of 8 + 8i to three decimal places.","o":["12.314","10.314","11.314","13.314"],"a":2,"why":"Use r=√(a²+b²)."},{"q":"Convert 8(cos 180° + i sin 180°) to Cartesian coordinates (a,b).","o":["(-7, 0)","(-8, 1)","(-9, 0)","(-8, 0)"],"a":3,"why":"Use a=r cos θ and b=r sin θ."},{"q":"Find the principal argument of -8 + 8i in degrees.","o":["135°","145°","125°","155°"],"a":0,"why":"Use atan2(b,a) to select the correct quadrant."},{"q":"Find the polar modulus of 9 + 9i to three decimal places.","o":["13.728","12.728","11.728","14.728"],"a":1,"why":"Use r=√(a²+b²)."},{"q":"Convert 9(cos -90° + i sin -90°) to Cartesian coordinates (a,b).","o":["(1, -9)","(0, -8)","(0, -9)","(-1, -9)"],"a":2,"why":"Use a=r cos θ and b=r sin θ."},{"q":"Find the principal argument of 9 − 9i in degrees.","o":["-35°","-55°","-25°","-45°"],"a":3,"why":"Use atan2(b,a) to select the correct quadrant."},{"q":"Find the polar modulus of 10 + 10i to three decimal places.","o":["14.142","15.142","13.142","16.142"],"a":0,"why":"Use r=√(a²+b²)."},{"q":"Convert 10(cos 0° + i sin 0°) to Cartesian coordinates (a,b).","o":["(11, 0)","(10, 0)","(10, 1)","(9, 0)"],"a":1,"why":"Use a=r cos θ and b=r sin θ."},{"q":"Find the principal argument of -10 − 10i in degrees.","o":["-125°","-145°","-135°","-115°"],"a":2,"why":"Use atan2(b,a) to select the correct quadrant."},{"q":"Find the polar modulus of 11 + 11i to three decimal places.","o":["16.556","14.556","17.556","15.556"],"a":3,"why":"Use r=√(a²+b²)."},{"q":"Convert 11(cos 90° + i sin 90°) to Cartesian coordinates (a,b).","o":["(0, 11)","(1, 11)","(0, 12)","(-1, 11)"],"a":0,"why":"Use a=r cos θ and b=r sin θ."},{"q":"Find the principal argument of 11 + 11i in degrees.","o":["55°","45°","35°","65°"],"a":1,"why":"Use atan2(b,a) to select the correct quadrant."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();for(const [name,value] of [['Real coefficient a',3],['Imaginary coefficient b',4]]){const label=document.createElement('label'),input=document.createElement('input');label.append(document.createTextNode(name));input.type='number';input.step='any';input.value=value;label.append(input);root.append(label)}['Cartesian to polar','Polar to Cartesian (degrees)'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});const inputs=[...root.querySelectorAll('input')];function calculate(){out.replaceChildren();const [u,v]=inputs.map(x=>Number(x.value)),m=Number(modes.value);if(inputs.some(x=>!x.value.trim())||![u,v].every(x=>Number.isFinite(x)&&Math.abs(x)<=10000)||(m===1&&u<0)){out.textContent='Enter finite values between −10000 and 10000; modulus must be nonnegative.';return}const angle=((v%360)+360)%360*Math.PI/180,clean=x=>Math.abs(x)<1e-12?0:x,a=m===0?u:clean(u*Math.cos(angle)),b=m===0?v:clean(u*Math.sin(angle)),r=Math.hypot(a,b),t=r===0?null:Math.atan2(b,a),f=n=>Number(n.toPrecision(8));for(const s of ['Cartesian: '+f(a)+(b<0?' − ':' + ')+f(Math.abs(b))+'i','Modulus r = √(a²+b²) = '+f(r),'Principal argument: '+(t===null?'Undefined at origin':f(t)+' rad = '+f(t*180/Math.PI)+'°'),t===null?'Polar representation: 0':'Polar: '+f(r)+'[cos('+f(t*180/Math.PI)+'°) + i sin('+f(t*180/Math.PI)+'°)]',m===1?'a = r cos θ; b = r sin θ':'θ = atan2(b,a)']){const p=document.createElement('p');p.textContent=s;out.append(p)}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),scale=Math.max(1,r)*1.2,X=x=>150+x/scale*100,Y=y=>125-y/scale*100;svg.setAttribute('viewBox','0 0 300 250');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Complex plane showing modulus and argument');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z};el('line',{x1:15,y1:125,x2:285,y2:125,stroke:'#64748b'});el('line',{x1:150,y1:10,x2:150,y2:240,stroke:'#64748b'});el('text',{x:275,y:118,'font-size':12,fill:'currentColor'}).textContent='Re';el('text',{x:158,y:20,'font-size':12,fill:'currentColor'}).textContent='Im';el('circle',{cx:150,cy:125,r:r/scale*100,fill:'none',stroke:'#94a3b8','stroke-dasharray':'4 4'});el('line',{x1:X(a),y1:125,x2:X(a),y2:Y(b),stroke:'#94a3b8','stroke-dasharray':'4 4'});el('line',{x1:150,y1:125,x2:X(a),y2:Y(b),stroke:'#2563eb','stroke-width':3});if(t!==null&&t!==0){const R=25;el('path',{d:'M '+(150+R)+' 125 A '+R+' '+R+' 0 0 '+(t>0?0:1)+' '+(150+R*Math.cos(t))+' '+(125-R*Math.sin(t)),fill:'none',stroke:'#d97706','stroke-width':2})}el('circle',{cx:X(a),cy:Y(b),r:5,fill:'#2563eb'});el('text',{x:X(a)+6,y:Y(b)-6,'font-size':12,fill:'#2563eb'}).textContent='z';out.append(svg);}modes.onchange=()=>{const m=Number(modes.value);root.children[0].firstChild.textContent=m?'Modulus r':'Real coefficient a';root.children[1].firstChild.textContent=m?'Angle θ (degrees)':'Imaginary coefficient b';inputs[0].value=m?5:3;inputs[1].value=m?53.130102:4;calculate()};root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Polar={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
