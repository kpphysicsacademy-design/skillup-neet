/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-standard-equations","title":"Standard Equations of Conic Sections","chapter":"Conic Sections","cards":[["Recognise standard equations","Circle: x²+y²=r². Parabola: y²=4ax or x²=4ay. Ellipse: x²/a²+y²/b²=1. Hyperbola: x²/a²−y²/b²=1. Translations replace x,y with x−h,y−k."],["General quadratic classification","For Ax²+Bxy+Cy²+Dx+Ey+F=0, B²−4AC is negative for ellipse-type, zero for parabola-type and positive for hyperbola-type. Degenerate and empty cases require further checks. For B=0 complete each nonzero squared term."],["Eccentricity and conversion","Circle e=0; ellipse 0<e<1; parabola e=1; hyperbola e>1. Complete squares, move constants to the right and divide to obtain standard form."]]}];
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
function build(id){if(id!=="class11-standard-equations")throw Error('Unknown topic');return [{"q":"Identify x²+y²=4.","o":["Parabola","Hyperbola","Circle","Ellipse (noncircular)"],"a":2,"why":"Equal positive squared coefficients give a circle."},{"q":"Identify y²=8x.","o":["Hyperbola","Circle","Ellipse","Parabola"],"a":3,"why":"Only one variable is squared."},{"q":"Identify x²/4+y²/9=1.","o":["Circle","Ellipse","Parabola","Hyperbola"],"a":1,"why":"Positive unequal denominators give an ellipse."},{"q":"Identify x²/4−y²/9=1.","o":["Ellipse","Parabola","Hyperbola","Circle"],"a":2,"why":"Opposite squared signs give a hyperbola."},{"q":"Find the centre x-coordinate of x²+y²−4x=0.","o":["4","0","2","-2"],"a":2,"why":"Complete the square: (x−k)²+y²=k²."},{"q":"Find the eccentricity of y²=8x.","o":["1/2","0","1","2"],"a":2,"why":"Every parabola has eccentricity 1."},{"q":"Identify x²+y²=9.","o":["Hyperbola","Circle","Ellipse (noncircular)","Parabola"],"a":1,"why":"Equal positive squared coefficients give a circle."},{"q":"Identify y²=12x.","o":["Circle","Ellipse","Parabola","Hyperbola"],"a":2,"why":"Only one variable is squared."},{"q":"Identify x²/9+y²/16=1.","o":["Ellipse","Parabola","Hyperbola","Circle"],"a":0,"why":"Positive unequal denominators give an ellipse."},{"q":"Identify x²/9−y²/16=1.","o":["Parabola","Hyperbola","Circle","Ellipse"],"a":1,"why":"Opposite squared signs give a hyperbola."},{"q":"Find the centre x-coordinate of x²+y²−6x=0.","o":["0","3","-3","6"],"a":1,"why":"Complete the square: (x−k)²+y²=k²."},{"q":"Find the eccentricity of y²=12x.","o":["0","1","2","1/2"],"a":1,"why":"Every parabola has eccentricity 1."},{"q":"Identify x²+y²=16.","o":["Circle","Ellipse (noncircular)","Parabola","Hyperbola"],"a":0,"why":"Equal positive squared coefficients give a circle."},{"q":"Identify y²=16x.","o":["Ellipse","Parabola","Hyperbola","Circle"],"a":1,"why":"Only one variable is squared."},{"q":"Identify x²/16+y²/25=1.","o":["Parabola","Hyperbola","Circle","Ellipse"],"a":3,"why":"Positive unequal denominators give an ellipse."},{"q":"Identify x²/16−y²/25=1.","o":["Hyperbola","Circle","Ellipse","Parabola"],"a":0,"why":"Opposite squared signs give a hyperbola."},{"q":"Find the centre x-coordinate of x²+y²−8x=0.","o":["4","-4","8","0"],"a":0,"why":"Complete the square: (x−k)²+y²=k²."},{"q":"Find the eccentricity of y²=16x.","o":["1","2","1/2","0"],"a":0,"why":"Every parabola has eccentricity 1."},{"q":"Identify x²+y²=25.","o":["Ellipse (noncircular)","Parabola","Hyperbola","Circle"],"a":3,"why":"Equal positive squared coefficients give a circle."},{"q":"Identify y²=20x.","o":["Parabola","Hyperbola","Circle","Ellipse"],"a":0,"why":"Only one variable is squared."},{"q":"Identify x²/25+y²/36=1.","o":["Hyperbola","Circle","Ellipse","Parabola"],"a":2,"why":"Positive unequal denominators give an ellipse."},{"q":"Identify x²/25−y²/36=1.","o":["Circle","Ellipse","Parabola","Hyperbola"],"a":3,"why":"Opposite squared signs give a hyperbola."},{"q":"Find the centre x-coordinate of x²+y²−10x=0.","o":["-5","10","0","5"],"a":3,"why":"Complete the square: (x−k)²+y²=k²."},{"q":"Find the eccentricity of y²=20x.","o":["2","1/2","0","1"],"a":3,"why":"Every parabola has eccentricity 1."},{"q":"Identify x²+y²=36.","o":["Parabola","Hyperbola","Circle","Ellipse (noncircular)"],"a":2,"why":"Equal positive squared coefficients give a circle."},{"q":"Identify y²=24x.","o":["Hyperbola","Circle","Ellipse","Parabola"],"a":3,"why":"Only one variable is squared."},{"q":"Identify x²/36+y²/49=1.","o":["Circle","Ellipse","Parabola","Hyperbola"],"a":1,"why":"Positive unequal denominators give an ellipse."},{"q":"Identify x²/36−y²/49=1.","o":["Ellipse","Parabola","Hyperbola","Circle"],"a":2,"why":"Opposite squared signs give a hyperbola."},{"q":"Find the centre x-coordinate of x²+y²−12x=0.","o":["12","0","6","-6"],"a":2,"why":"Complete the square: (x−k)²+y²=k²."},{"q":"Find the eccentricity of y²=24x.","o":["1/2","0","1","2"],"a":2,"why":"Every parabola has eccentricity 1."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();const presets=[['Circle',[1,0,1,-2,4,-4]],['Parabola',[0,0,1,-8,0,0]],['Ellipse',[4,0,9,0,0,-36]],['Hyperbola',[4,0,-9,0,0,-36]],['Custom quadratic',[1,0,1,0,0,-9]]];presets.forEach((p,i)=>{const o=document.createElement('option');o.value=i;o.textContent=p[0];modes.append(o)});for(const name of ['A (x²)','B (xy)','C (y²)','D (x)','E (y)','F (constant)']){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.step='any';label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fmt=v=>Number(v.toFixed(5)).toString();function calculate(){out.replaceChildren();const [A,B,C,D,E,F]=inputs.map(x=>Number(x.value));const add=s=>{const p=document.createElement('p');p.textContent=s;p.style.overflowWrap='anywhere';out.append(p)};if(inputs.some(x=>!x.value.trim())||![A,B,C,D,E,F].every(x=>Number.isFinite(x)&&Math.abs(x)<=1000)||(!A&&!B&&!C)){add('Enter finite coefficients within ±1000 and at least one nonzero quadratic coefficient.');return}const disc=B*B-4*A*C;add('Discriminant B²−4AC = '+fmt(disc));add(disc<0?'Ellipse-type':disc>0?'Hyperbola-type':'Parabola-type');if(B!==0){add('Rotated conic: classification only. Standard conversion and graph below support B=0. Degeneracy is not determined for rotated conics.');return}let h=0,k=0,R=10,curves=[],type='',ecc=0;if(A&&C){h=-D/(2*A);k=-E/(2*C);const K=A*h*h+C*k*k-F;add('Complete squares: '+A+'(x − ('+fmt(h)+'))² + '+C+'(y − ('+fmt(k)+'))² = '+fmt(K));if(K===0){add(A*C>0?'Degenerate point':'Degenerate intersecting lines');return}const u=K/A,v=K/C;add('Standard: (x − ('+fmt(h)+'))²/('+fmt(u)+') + (y − ('+fmt(k)+'))²/('+fmt(v)+') = 1');if(u>0&&v>0){type=u===v?'Circle':'Ellipse';ecc=Math.sqrt(1-Math.min(u,v)/Math.max(u,v));curves=[Array.from({length:181},(_,i)=>{const t=2*Math.PI*i/180;return [h+Math.sqrt(u)*Math.cos(t),k+Math.sqrt(v)*Math.sin(t)]})]}else if(u*v<0){type='Hyperbola';const a=Math.sqrt(Math.max(u,v)),b=Math.sqrt(-Math.min(u,v));ecc=Math.hypot(a,b)/a;curves=[-1,1].map(s=>Array.from({length:181},(_,i)=>{const t=-2+4*i/180;return u>0?[h+s*a*Math.cosh(t),k+b*Math.sinh(t)]:[h+b*Math.sinh(t),k+s*a*Math.cosh(t)]}))}else{add('No real points');return}}else if(A){h=-D/(2*A);if(!E){add('Degenerate or empty parallel-line case');return}k=(A*h*h-F)/E;const p=-E/A;add('Standard: (x − ('+fmt(h)+'))² = '+fmt(p)+'(y − ('+fmt(k)+'))');type='Parabola';ecc=1;curves=[Array.from({length:181},(_,i)=>{const t=(-2+4*i/180)*Math.max(1,Math.abs(p));return [h+t,k+t*t/p]})]}else{k=-E/(2*C);if(!D){add('Degenerate or empty parallel-line case');return}h=(C*k*k-F)/D;const p=-D/C;add('Standard: (y − ('+fmt(k)+'))² = '+fmt(p)+'(x − ('+fmt(h)+'))');type='Parabola';ecc=1;curves=[Array.from({length:181},(_,i)=>{const t=(-2+4*i/180)*Math.max(1,Math.abs(p));return [h+t*t/p,k+t]})]}add(type+'; '+(type==='Parabola'?'vertex':'centre')+' ('+fmt(h)+', '+fmt(k)+'); eccentricity = '+fmt(ecc));R=1.1*Math.max(1,...curves.flat().map(p=>Math.max(Math.abs(p[0]),Math.abs(p[1]))));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 340');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label',type+' coordinate graph');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [key,val] of Object.entries(attrs))z.setAttribute(key,val);svg.append(z);return z},X=x=>170+150*x/R,Y=y=>170-150*y/R;for(let i=-10;i<=10;i++){el('line',{x1:X(i*R/10),x2:X(i*R/10),y1:20,y2:320,stroke:'#94a3b8','stroke-opacity':i===0?1:.2});el('line',{x1:20,x2:320,y1:Y(i*R/10),y2:Y(i*R/10),stroke:'#94a3b8','stroke-opacity':i===0?1:.2})}for(const curve of curves)el('polyline',{points:curve.map(p=>X(p[0])+','+Y(p[1])).join(' '),fill:'none',stroke:'#2563eb','stroke-width':3});el('circle',{cx:X(h),cy:Y(k),r:4,fill:'#16a34a'});out.append(svg);add('Graph axis range ±'+fmt(R));}function preset(){inputs.forEach((x,i)=>x.value=presets[Number(modes.value)][1][i]);calculate()}modes.onchange=preset;root.oninput=calculate;$('simCalculate').onclick=calculate;preset();}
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
w.SkillUpClass11StandardEquations={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
