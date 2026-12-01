/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-argand-plane","title":"Argand Plane","chapter":"Complex Numbers and Quadratic Equations","cards":[["Coordinates and quadrants","z=a+bi corresponds to (a,b). Real axis is horizontal, imaginary axis vertical. Signs determine quadrants; axis points are not in quadrants."],["Distance and modulus","Distance from origin is |z|=√(a²+b²). Distance between z₁ and z₂ is |z₁−z₂|."],["Principal argument","For nonzero z, Arg(z)=atan2(b,a) in (−π,π]. The origin has no argument. Conjugation reflects across the real axis."]]}];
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
function build(id){if(id!=="class11-argand-plane")throw Error('Unknown topic');return [{"q":"What are the coordinates of -2 + 3i?","o":["(-2, 3)","(3, -2)","(2, 3)","(-2, -3)"],"a":0,"why":"The real and imaginary coefficients are the horizontal and vertical coordinates."},{"q":"Which quadrant contains 2 + 3i?","o":["II","I","III","IV"],"a":1,"why":"The signs of the coordinates determine the quadrant."},{"q":"Find the distance of -2 − 3i from the origin to three decimal places.","o":["4.606","2.606","3.606","5.606"],"a":2,"why":"Distance is √(a²+b²)."},{"q":"Find the principal argument of 2 − 3i in degrees to two decimal places.","o":["-46.31°","-66.31°","-36.31°","-56.31°"],"a":3,"why":"Use atan2(b,a), with principal argument in (−180°,180°]."},{"q":"What are the coordinates of the reflection of -2 + 3i across the real axis?","o":["(-2, -3)","(-2, 3)","(2, 3)","(2, -3)"],"a":0,"why":"Reflection across the real axis reverses the imaginary coefficient."},{"q":"What are the coordinates of 3 + 3i?","o":["(4, 3)","(3, 3)","(3, 4)","(2, 3)"],"a":1,"why":"The real and imaginary coefficients are the horizontal and vertical coordinates."},{"q":"Which quadrant contains -3 − 3i?","o":["I","II","III","IV"],"a":2,"why":"The signs of the coordinates determine the quadrant."},{"q":"Find the distance of 3 − 3i from the origin to three decimal places.","o":["5.243","3.243","6.243","4.243"],"a":3,"why":"Distance is √(a²+b²)."},{"q":"Find the principal argument of -3 + 3i in degrees to two decimal places.","o":["135.00°","145.00°","125.00°","155.00°"],"a":0,"why":"Use atan2(b,a), with principal argument in (−180°,180°]."},{"q":"What are the coordinates of the reflection of 3 + 3i across the real axis?","o":["(3, 3)","(3, -3)","(-3, 3)","(-3, -3)"],"a":1,"why":"Reflection across the real axis reverses the imaginary coefficient."},{"q":"What are the coordinates of -4 − 3i?","o":["(-3, -4)","(4, -3)","(-4, -3)","(-4, 3)"],"a":2,"why":"The real and imaginary coefficients are the horizontal and vertical coordinates."},{"q":"Which quadrant contains 4 − 3i?","o":["I","II","III","IV"],"a":3,"why":"The signs of the coordinates determine the quadrant."},{"q":"Find the distance of -4 + 3i from the origin to three decimal places.","o":["5.000","6.000","4.000","7.000"],"a":0,"why":"Distance is √(a²+b²)."},{"q":"Find the principal argument of 4 + 3i in degrees to two decimal places.","o":["46.87°","36.87°","26.87°","56.87°"],"a":1,"why":"Use atan2(b,a), with principal argument in (−180°,180°]."},{"q":"What are the coordinates of the reflection of -4 − 3i across the real axis?","o":["(-4, -3)","(4, -3)","(-4, 3)","(4, 3)"],"a":2,"why":"Reflection across the real axis reverses the imaginary coefficient."},{"q":"What are the coordinates of 5 − 3i?","o":["(-3, 5)","(-5, -3)","(5, 3)","(5, -3)"],"a":3,"why":"The real and imaginary coefficients are the horizontal and vertical coordinates."},{"q":"Which quadrant contains -5 + 3i?","o":["II","I","III","IV"],"a":0,"why":"The signs of the coordinates determine the quadrant."},{"q":"Find the distance of 5 + 3i from the origin to three decimal places.","o":["6.831","5.831","4.831","7.831"],"a":1,"why":"Distance is √(a²+b²)."},{"q":"Find the principal argument of -5 − 3i in degrees to two decimal places.","o":["-139.04°","-159.04°","-149.04°","-129.04°"],"a":2,"why":"Use atan2(b,a), with principal argument in (−180°,180°]."},{"q":"What are the coordinates of the reflection of 5 − 3i across the real axis?","o":["(5, -3)","(-5, -3)","(-5, 3)","(5, 3)"],"a":3,"why":"Reflection across the real axis reverses the imaginary coefficient."},{"q":"What are the coordinates of -6 + 3i?","o":["(-6, 3)","(3, -6)","(6, 3)","(-6, -3)"],"a":0,"why":"The real and imaginary coefficients are the horizontal and vertical coordinates."},{"q":"Which quadrant contains 6 + 3i?","o":["II","I","III","IV"],"a":1,"why":"The signs of the coordinates determine the quadrant."},{"q":"Find the distance of -6 − 3i from the origin to three decimal places.","o":["7.708","5.708","6.708","8.708"],"a":2,"why":"Distance is √(a²+b²)."},{"q":"Find the principal argument of 6 − 3i in degrees to two decimal places.","o":["-16.57°","-36.57°","-6.57°","-26.57°"],"a":3,"why":"Use atan2(b,a), with principal argument in (−180°,180°]."},{"q":"What are the coordinates of the reflection of -6 + 3i across the real axis?","o":["(-6, -3)","(-6, 3)","(6, 3)","(6, -3)"],"a":0,"why":"Reflection across the real axis reverses the imaginary coefficient."},{"q":"What are the coordinates of 7 + 3i?","o":["(3, 7)","(7, 3)","(-7, 3)","(7, -3)"],"a":1,"why":"The real and imaginary coefficients are the horizontal and vertical coordinates."},{"q":"Which quadrant contains -7 − 3i?","o":["I","II","III","IV"],"a":2,"why":"The signs of the coordinates determine the quadrant."},{"q":"Find the distance of 7 − 3i from the origin to three decimal places.","o":["8.616","6.616","9.616","7.616"],"a":3,"why":"Distance is √(a²+b²)."},{"q":"Find the principal argument of -7 + 3i in degrees to two decimal places.","o":["156.80°","166.80°","146.80°","176.80°"],"a":0,"why":"Use atan2(b,a), with principal argument in (−180°,180°]."},{"q":"What are the coordinates of the reflection of 7 + 3i across the real axis?","o":["(7, 3)","(7, -3)","(-7, 3)","(-7, -3)"],"a":1,"why":"Reflection across the real axis reverses the imaginary coefficient."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();for(const [name,value] of [['Real coefficient a',3],['Imaginary coefficient b',4]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.step='any';input.value=value;label.append(input);root.append(label)}['Coordinates and quadrant','Distance from origin','Principal argument'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){out.replaceChildren();const inputs=[...root.querySelectorAll('input')],[a,b]=inputs.map(x=>Number(x.value)),m=Number(modes.value);if(inputs.some(x=>!x.value.trim())||![a,b].every(x=>Number.isFinite(x)&&Math.abs(x)<=10000)){out.textContent='Enter finite coefficients between −10000 and 10000.';return}const r=Math.hypot(a,b),t=r===0?null:Math.atan2(b,a),f=n=>Number(n.toPrecision(8)),q=a===0&&b===0?'Origin':a===0?'Imaginary axis':b===0?'Real axis':a>0?(b>0?'Quadrant I':'Quadrant IV'):(b>0?'Quadrant II':'Quadrant III');for(const s of ['Coordinates: ('+a+', '+b+') — '+q,'Distance |z| = √(a²+b²) = '+f(r),'Principal argument: '+(t===null?'Undefined at origin':f(t)+' rad = '+f(t*180/Math.PI)+'°')]){const p=document.createElement('p');p.textContent=s;out.append(p)}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),scale=Math.max(5,Math.abs(a),Math.abs(b))*1.25,X=x=>150+x/scale*105,Y=y=>125-y/scale*105;svg.setAttribute('viewBox','0 0 300 250');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Argand plane; click to plot a complex number or use coefficient inputs');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z};el('rect',{x:25,y:10,width:250,height:230,fill:'#fff',stroke:'#cbd5e1'});for(let i=-4;i<=4;i++){const v=i*scale/5;el('line',{x1:X(v),y1:10,x2:X(v),y2:240,stroke:'#e2e8f0'});el('line',{x1:25,y1:Y(v),x2:275,y2:Y(v),stroke:'#e2e8f0'})}el('line',{x1:25,y1:125,x2:275,y2:125,stroke:'#64748b'});el('line',{x1:150,y1:10,x2:150,y2:240,stroke:'#64748b'});for(const [x,y,s] of [[260,25,'I'],[35,25,'II'],[35,230,'III'],[260,230,'IV'],[270,118,'Re'],[158,20,'Im']])el('text',{x,y,'font-size':11,fill:'#475569'}).textContent=s;el('line',{x1:X(a),y1:125,x2:X(a),y2:Y(b),stroke:'#94a3b8','stroke-dasharray':'4 4'});el('line',{x1:150,y1:Y(b),x2:X(a),y2:Y(b),stroke:'#94a3b8','stroke-dasharray':'4 4'});el('line',{x1:150,y1:125,x2:X(a),y2:Y(b),stroke:'#2563eb','stroke-width':3});if(m===2&&t!==null&&t!==0){const R=30;el('path',{d:'M '+(150+R)+' 125 A '+R+' '+R+' 0 0 '+(t>0?0:1)+' '+(150+R*Math.cos(t))+' '+(125-R*Math.sin(t)),fill:'none',stroke:'#d97706','stroke-width':2})}el('circle',{cx:X(a),cy:Y(b),r:5,fill:'#2563eb'});el('text',{x:X(a)+5,y:Y(b)-7,'font-size':11,fill:'#2563eb'}).textContent='z';svg.addEventListener('click',ev=>{const matrix=svg.getScreenCTM();if(!matrix)return;const pt=svg.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const p=pt.matrixTransform(matrix.inverse());if(p.x<25||p.x>275||p.y<10||p.y>240)return;inputs[0].value=Math.max(-10000,Math.min(10000,Math.round((p.x-150)*scale/105*10)/10));inputs[1].value=Math.max(-10000,Math.min(10000,Math.round((125-p.y)*scale/105*10)/10));calculate()});out.append(svg);const note=document.createElement('p');note.textContent='Click the plot to move z, or enter coefficients using the keyboard. Grid interval: '+f(scale/5)+'.';out.append(note);}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Argand={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
