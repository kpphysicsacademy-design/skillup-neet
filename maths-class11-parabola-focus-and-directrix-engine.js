/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-parabola-focus-and-directrix","title":"Parabola Focus and Directrix","chapter":"Conic Sections","cards":[["Focus and directrix","A parabola is the locus of points equidistant from a fixed focus and directrix. Its eccentricity is 1. The vertex is halfway between the focus and directrix along the axis."],["Four standard orientations","For a>0: y²=4ax opens right, y²=−4ax left, x²=4ay up and x²=−4ay down. The focus is a units from the vertex along the opening direction."],["Latus rectum and verification","The latus rectum is the chord through the focus perpendicular to the axis; its length is 4a. Verify points by substitution or by comparing distances to the focus and directrix."]]}];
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
function build(id){if(id!=="class11-parabola-focus-and-directrix")throw Error('Unknown topic');return [{"q":"Find the focus x-coordinate of y²=8x.","o":["2","3","1","4"],"a":0,"why":"The focus is (a,0)."},{"q":"Find the directrix x-coordinate of y²=−8x.","o":["3","2","1","4"],"a":1,"why":"For a left-opening parabola the directrix is x=a."},{"q":"Find the latus rectum length of x²=8y.","o":["9","7","8","10"],"a":2,"why":"The length is 4a."},{"q":"Find the focus y-coordinate of x²=−8y.","o":["-1","-3","0","-2"],"a":3,"why":"The focus is (0,−a)."},{"q":"Find the eccentricity of y²=8x.","o":["1","2","0","3"],"a":0,"why":"A parabola has eccentricity one."},{"q":"Find the x-coordinate of the point on y²=8x with y=4.","o":["3","2","1","4"],"a":1,"why":"Substitute y and divide by 4a."},{"q":"Find the focus x-coordinate of y²=12x.","o":["4","2","3","5"],"a":2,"why":"The focus is (a,0)."},{"q":"Find the directrix x-coordinate of y²=−12x.","o":["4","2","5","3"],"a":3,"why":"For a left-opening parabola the directrix is x=a."},{"q":"Find the latus rectum length of x²=12y.","o":["12","13","11","14"],"a":0,"why":"The length is 4a."},{"q":"Find the focus y-coordinate of x²=−12y.","o":["-2","-3","-4","-1"],"a":1,"why":"The focus is (0,−a)."},{"q":"Find the eccentricity of y²=12x.","o":["2","0","1","3"],"a":2,"why":"A parabola has eccentricity one."},{"q":"Find the x-coordinate of the point on y²=12x with y=6.","o":["4","2","5","3"],"a":3,"why":"Substitute y and divide by 4a."},{"q":"Find the focus x-coordinate of y²=16x.","o":["4","5","3","6"],"a":0,"why":"The focus is (a,0)."},{"q":"Find the directrix x-coordinate of y²=−16x.","o":["5","4","3","6"],"a":1,"why":"For a left-opening parabola the directrix is x=a."},{"q":"Find the latus rectum length of x²=16y.","o":["17","15","16","18"],"a":2,"why":"The length is 4a."},{"q":"Find the focus y-coordinate of x²=−16y.","o":["-3","-5","-2","-4"],"a":3,"why":"The focus is (0,−a)."},{"q":"Find the eccentricity of y²=16x.","o":["1","2","0","3"],"a":0,"why":"A parabola has eccentricity one."},{"q":"Find the x-coordinate of the point on y²=16x with y=8.","o":["5","4","3","6"],"a":1,"why":"Substitute y and divide by 4a."},{"q":"Find the focus x-coordinate of y²=20x.","o":["6","4","5","7"],"a":2,"why":"The focus is (a,0)."},{"q":"Find the directrix x-coordinate of y²=−20x.","o":["6","4","7","5"],"a":3,"why":"For a left-opening parabola the directrix is x=a."},{"q":"Find the latus rectum length of x²=20y.","o":["20","21","19","22"],"a":0,"why":"The length is 4a."},{"q":"Find the focus y-coordinate of x²=−20y.","o":["-4","-5","-6","-3"],"a":1,"why":"The focus is (0,−a)."},{"q":"Find the eccentricity of y²=20x.","o":["2","0","1","3"],"a":2,"why":"A parabola has eccentricity one."},{"q":"Find the x-coordinate of the point on y²=20x with y=10.","o":["6","4","7","5"],"a":3,"why":"Substitute y and divide by 4a."},{"q":"Find the focus x-coordinate of y²=24x.","o":["6","7","5","8"],"a":0,"why":"The focus is (a,0)."},{"q":"Find the directrix x-coordinate of y²=−24x.","o":["7","6","5","8"],"a":1,"why":"For a left-opening parabola the directrix is x=a."},{"q":"Find the latus rectum length of x²=24y.","o":["25","23","24","26"],"a":2,"why":"The length is 4a."},{"q":"Find the focus y-coordinate of x²=−24y.","o":["-5","-7","-4","-6"],"a":3,"why":"The focus is (0,−a)."},{"q":"Find the eccentricity of y²=24x.","o":["1","2","0","3"],"a":0,"why":"A parabola has eccentricity one."},{"q":"Find the x-coordinate of the point on y²=24x with y=12.","o":["7","6","5","8"],"a":1,"why":"Substitute y and divide by 4a."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Right opening','Left opening','Upward opening','Downward opening'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max] of [['Focal parameter a',2,0.5,10],['Curve parameter t',1,-3,3],['Test point x',2,-30,30],['Test point y',4,-30,30]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=min;input.max=max;input.step='any';input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fmt=v=>Number(v.toFixed(5)).toString();function calculate(){out.replaceChildren();const [a,t,x,y]=inputs.map(x=>Number(x.value)),m=Number(modes.value),horizontal=m<2,s=m%2?-1:1;const add=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(inputs.some(x=>!x.value.trim())||![a,t,x,y].every(Number.isFinite)||a<0.5||a>10||Math.abs(t)>3||Math.abs(x)>30||Math.abs(y)>30){add('Use a from 0.5 to 10, t from −3 to 3 and test coordinates from −30 to 30.');return}const point=(u,v)=>horizontal?[s*u,v]:[v,s*u],F=point(a,0),P=point(a*t*t,2*a*t),L=point(a,2*a),M=point(a,-2*a),eq=(horizontal?'y²':'x²')+' = '+(s*4*a)+(horizontal?'x':'y');add('Equation: '+eq);add('Vertex (0,0); focus ('+F.join(', ')+'); directrix '+(horizontal?'x':'y')+' = '+(-s*a));add('Axis of symmetry: '+(horizontal?'y=0':'x=0')+'; eccentricity = 1');add('Latus rectum endpoints: ('+L.join(', ')+') and ('+M.join(', ')+'); length = 4 × '+a+' = '+4*a);const df=Math.hypot(P[0]-F[0],P[1]-F[1]),dd=Math.abs((horizontal?P[0]:P[1])+s*a);add('Generated point P = ('+P.map(fmt).join(', ')+'); focus distance = '+fmt(df)+'; directrix distance = '+fmt(dd));const lhs=(horizontal?y:x)**2,rhs=s*4*a*(horizontal?x:y);add('Test point: '+fmt(lhs)+' versus '+fmt(rhs));add(Math.abs(lhs-rhs)<=1e-8*Math.max(1,Math.abs(lhs),Math.abs(rhs))?'Test point lies on parabola':'Test point does not lie on parabola');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 340');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Parabola with focus and directrix');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [key,val] of Object.entries(attrs))z.setAttribute(key,val);svg.append(z);return z},R=Math.max(5,10*a,Math.abs(x)*1.1,Math.abs(y)*1.1),X=x=>170+150*x/R,Y=y=>170-150*y/R;const line=(p,q,color,dash='none')=>el('line',{x1:X(p[0]),y1:Y(p[1]),x2:X(q[0]),y2:Y(q[1]),stroke:color,'stroke-width':2,'stroke-dasharray':dash});for(let i=-10;i<=10;i++){el('line',{x1:X(i*R/10),x2:X(i*R/10),y1:20,y2:320,stroke:'#94a3b8','stroke-opacity':i===0?1:.2});el('line',{x1:20,x2:320,y1:Y(i*R/10),y2:Y(i*R/10),stroke:'#94a3b8','stroke-opacity':i===0?1:.2})}line(point(-a,-R),point(-a,R),'#9333ea','5 3');const T=Math.min(Math.sqrt(R/a),R/(2*a));el('polyline',{points:Array.from({length:121},(_,i)=>{const t=-T+2*T*i/120,p=point(a*t*t,2*a*t);return X(p[0])+','+Y(p[1])}).join(' '),fill:'none',stroke:'#2563eb','stroke-width':3});line(L,M,'#9333ea');line(P,F,'#16a34a','4 3');line(P,horizontal?[-s*a,P[1]]:[P[0],-s*a],'#16a34a','4 3');for(const [p,label,color] of [[F,'F','#16a34a'],[[0,0],'V','#2563eb'],[P,'P','#2563eb'],[[x,y],'Test','#9333ea']]){el('circle',{cx:X(p[0]),cy:Y(p[1]),r:4,fill:color});el('text',{x:X(p[0])+5,y:Y(p[1])-7,'font-size':11,fill:'currentColor'}).textContent=label}out.append(svg);add('Graph axis range: ±'+fmt(R));}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Parabola={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
