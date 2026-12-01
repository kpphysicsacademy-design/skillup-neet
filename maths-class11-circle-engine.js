/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-circle","title":"Circle","chapter":"Conic Sections","cards":[["Centre and radius","(x−h)²+(y−k)²=r² describes a circle of centre (h,k) and radius r>0. A diameter's midpoint is the centre and half its length is the radius."],["General equation and completing the square","x²+y²+Dx+Ey+F=0 gives h=−D/2, k=−E/2 and r²=h²+k²−F. A real nondegenerate circle requires r²>0."],["Point position and tangents","Compare (p−h)²+(q−k)² with r² to classify a point. At a point on the circle, the tangent is (p−h)(x−h)+(q−k)(y−k)=r²."]]}];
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
function build(id){if(id!=="class11-circle")throw Error('Unknown topic');return [{"q":"Find the radius of (x−1)²+(y+2)²=4.","o":["2","3","1","4"],"a":0,"why":"Take the positive square root."},{"q":"Find the x-coordinate of the centre of x²+y²−4x+4y=0.","o":["3","2","1","4"],"a":1,"why":"The centre is (−D/2,−E/2)."},{"q":"Find the radius of a circle with diameter endpoints (0,0) and (4,0).","o":["3","1","2","4"],"a":2,"why":"Radius is half the diameter."},{"q":"Find the constant C in x²+y²−4x+C=0 if the radius is 1.","o":["4","2","5","3"],"a":3,"why":"Complete the square: r²=k²−C."},{"q":"Find the distance from the centre of x²+y²=4 to (3,0).","o":["3","4","2","5"],"a":0,"why":"The centre is the origin; this point is outside."},{"q":"Find the x-intercept of the tangent at (2,0) to x²+y²=4.","o":["3","2","1","4"],"a":1,"why":"The tangent is the vertical line x=k."},{"q":"Find the radius of (x−1)²+(y+2)²=9.","o":["4","2","3","5"],"a":2,"why":"Take the positive square root."},{"q":"Find the x-coordinate of the centre of x²+y²−6x+4y=0.","o":["4","2","5","3"],"a":3,"why":"The centre is (−D/2,−E/2)."},{"q":"Find the radius of a circle with diameter endpoints (0,0) and (6,0).","o":["3","4","2","5"],"a":0,"why":"Radius is half the diameter."},{"q":"Find the constant C in x²+y²−6x+C=0 if the radius is 1.","o":["9","8","7","10"],"a":1,"why":"Complete the square: r²=k²−C."},{"q":"Find the distance from the centre of x²+y²=9 to (4,0).","o":["5","3","4","6"],"a":2,"why":"The centre is the origin; this point is outside."},{"q":"Find the x-intercept of the tangent at (3,0) to x²+y²=9.","o":["4","2","5","3"],"a":3,"why":"The tangent is the vertical line x=k."},{"q":"Find the radius of (x−1)²+(y+2)²=16.","o":["4","5","3","6"],"a":0,"why":"Take the positive square root."},{"q":"Find the x-coordinate of the centre of x²+y²−8x+4y=0.","o":["5","4","3","6"],"a":1,"why":"The centre is (−D/2,−E/2)."},{"q":"Find the radius of a circle with diameter endpoints (0,0) and (8,0).","o":["5","3","4","6"],"a":2,"why":"Radius is half the diameter."},{"q":"Find the constant C in x²+y²−8x+C=0 if the radius is 1.","o":["16","14","17","15"],"a":3,"why":"Complete the square: r²=k²−C."},{"q":"Find the distance from the centre of x²+y²=16 to (5,0).","o":["5","6","4","7"],"a":0,"why":"The centre is the origin; this point is outside."},{"q":"Find the x-intercept of the tangent at (4,0) to x²+y²=16.","o":["5","4","3","6"],"a":1,"why":"The tangent is the vertical line x=k."},{"q":"Find the radius of (x−1)²+(y+2)²=25.","o":["6","4","5","7"],"a":2,"why":"Take the positive square root."},{"q":"Find the x-coordinate of the centre of x²+y²−10x+4y=0.","o":["6","4","7","5"],"a":3,"why":"The centre is (−D/2,−E/2)."},{"q":"Find the radius of a circle with diameter endpoints (0,0) and (10,0).","o":["5","6","4","7"],"a":0,"why":"Radius is half the diameter."},{"q":"Find the constant C in x²+y²−10x+C=0 if the radius is 1.","o":["25","24","23","26"],"a":1,"why":"Complete the square: r²=k²−C."},{"q":"Find the distance from the centre of x²+y²=25 to (6,0).","o":["7","5","6","8"],"a":2,"why":"The centre is the origin; this point is outside."},{"q":"Find the x-intercept of the tangent at (5,0) to x²+y²=25.","o":["6","4","7","5"],"a":3,"why":"The tangent is the vertical line x=k."},{"q":"Find the radius of (x−1)²+(y+2)²=36.","o":["6","7","5","8"],"a":0,"why":"Take the positive square root."},{"q":"Find the x-coordinate of the centre of x²+y²−12x+4y=0.","o":["7","6","5","8"],"a":1,"why":"The centre is (−D/2,−E/2)."},{"q":"Find the radius of a circle with diameter endpoints (0,0) and (12,0).","o":["7","5","6","8"],"a":2,"why":"Radius is half the diameter."},{"q":"Find the constant C in x²+y²−12x+C=0 if the radius is 1.","o":["36","34","37","35"],"a":3,"why":"Complete the square: r²=k²−C."},{"q":"Find the distance from the centre of x²+y²=36 to (7,0).","o":["7","8","6","9"],"a":0,"why":"The centre is the origin; this point is outside."},{"q":"Find the x-intercept of the tangent at (6,0) to x²+y²=36.","o":["7","6","5","8"],"a":1,"why":"The tangent is the vertical line x=k."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();const specs=[['Standard equation',['Centre h','Centre k','Radius r'],[1,2,3]],['General equation',['D','E','F'],[-2,-4,-4]],['Diameter endpoints',['x₁','y₁','x₂','y₂'],[-2,2,4,2]],['Point position',['Centre h','Centre k','Radius r','Point x','Point y'],[1,2,3,4,3]],['Tangent at angle',['Centre h','Centre k','Radius r','Angle in degrees'],[1,2,3,45]]];specs.forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s[0];modes.append(o)});const fmt=v=>Number(v.toFixed(5)).toString();function fields(){root.replaceChildren();const s=specs[Number(modes.value)];s[1].forEach((name,i)=>{const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.step='any';input.value=s[2][i];label.append(input);root.append(label)});calculate()}function calculate(){out.replaceChildren();const m=Number(modes.value),inputs=[...root.querySelectorAll('input')],v=inputs.map(x=>Number(x.value)),[a,b,c,d,f]=v;const add=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(inputs.some(x=>!x.value.trim())||!v.every(x=>Number.isFinite(x)&&Math.abs(x)<=360)){add('Enter finite values between −360 and 360.');return}let h=a,k=b,r=c,px,py;if(m===1){h=-a/2;k=-b/2;const r2=h*h+k*k-c;add('Complete the square: (x − ('+h+'))² + (y − ('+k+'))² = '+fmt(r2));r=Math.sqrt(r2)}if(m===2){h=(a+c)/2;k=(b+d)/2;r=Math.hypot(c-a,d-b)/2;add('Centre = midpoint of diameter endpoints; radius = half their distance.')}if(!(r>0)||!Number.isFinite(r)){add('A nondegenerate real circle requires a positive radius.');return}add('Centre = ('+fmt(h)+', '+fmt(k)+'); radius = '+fmt(r));add('Standard: (x − ('+fmt(h)+'))² + (y − ('+fmt(k)+'))² = '+fmt(r*r));add('General: x² + y² + ('+fmt(-2*h)+')x + ('+fmt(-2*k)+')y + ('+fmt(h*h+k*k-r*r)+') = 0');if(m===3){px=d;py=f;const z=(px-h)**2+(py-k)**2;add('Squared distance = '+fmt(z)+'; radius squared = '+fmt(r*r));add(Math.abs(z-r*r)<1e-9*Math.max(1,z,r*r)?'Point on circle':z<r*r?'Point inside circle':'Point outside circle')}if(m===4){px=h+r*Math.cos(d*Math.PI/180);py=k+r*Math.sin(d*Math.PI/180);add('Point of tangency = ('+fmt(px)+', '+fmt(py)+')');add('Tangent: '+fmt(px-h)+'(x − ('+fmt(h)+')) + '+fmt(py-k)+'(y − ('+fmt(k)+')) = '+fmt(r*r))}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 340');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Circle coordinate graph');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [key,val] of Object.entries(attrs))z.setAttribute(key,val);svg.append(z);return z},R=Math.max(5,1.2*(Math.abs(h)+r),1.2*(Math.abs(k)+r),1.2*Math.abs(px||0),1.2*Math.abs(py||0)),X=x=>170+150*x/R,Y=y=>170-150*y/R;for(let i=-10;i<=10;i++){el('line',{x1:X(i*R/10),x2:X(i*R/10),y1:20,y2:320,stroke:'#94a3b8','stroke-opacity':i===0?1:.2});el('line',{x1:20,x2:320,y1:Y(i*R/10),y2:Y(i*R/10),stroke:'#94a3b8','stroke-opacity':i===0?1:.2})}el('circle',{cx:X(h),cy:Y(k),r:150*r/R,fill:'none',stroke:'#2563eb','stroke-width':3});el('circle',{cx:X(h),cy:Y(k),r:4,fill:'#2563eb'});el('line',{x1:X(h),y1:Y(k),x2:X(px??h+r),y2:Y(py??k),stroke:'#16a34a','stroke-dasharray':'5 3'});if(m===2)el('line',{x1:X(a),y1:Y(b),x2:X(c),y2:Y(d),stroke:'#9333ea'});if(px!==undefined)el('circle',{cx:X(px),cy:Y(py),r:5,fill:'#9333ea'});if(m===4){const u=-(py-k)/r,w=(px-h)/r;let l=-Infinity,t=Infinity;for(const [z,j] of [[px,u],[py,w]])if(Math.abs(j)>1e-12){const s=(-R-z)/j,q=(R-z)/j;l=Math.max(l,Math.min(s,q));t=Math.min(t,Math.max(s,q))}el('line',{x1:X(px+l*u),y1:Y(py+l*w),x2:X(px+t*u),y2:Y(py+t*w),stroke:'#9333ea','stroke-width':2})}out.append(svg);add('Graph axis range: ±'+fmt(R));}modes.onchange=fields;root.oninput=calculate;$('simCalculate').onclick=calculate;fields();}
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
w.SkillUpClass11Circle={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
