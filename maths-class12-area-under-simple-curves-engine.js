/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-area-under-simple-curves","title":"Area Under Simple Curves","chapter":"Applications of Integrals","cards":[["Geometric area","Integrate |f(x)|, splitting at axis intersections."],["Lines and parabolas","Find roots and sum absolute antiderivative differences."],["Circles, ellipses and sine","Upper semicircle area is πr²/2; upper semiellipse area is πab/2. Split sine at multiples of π."]]}];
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
function build(id){if(id!=="class12-area-under-simple-curves")throw Error('Unknown topic');return [{"q":"Area under y=2x on [0,2]?","o":["4","8","2","-4"],"a":0,"why":"Integrate 2x."},{"q":"Area under y=3x² on [0,2]?","o":["24","8","4","-8"],"a":1,"why":"Evaluate x³."},{"q":"Upper semicircle area, radius 2?","o":["4π","2π/2","4π/2","8π"],"a":2,"why":"Half the circle area."},{"q":"Upper semiellipse area, semiaxes 2 and 3?","o":["6π","2π/2","12π","6π/2"],"a":3,"why":"Half of πab."},{"q":"Geometric area of 2 sin x on [0,2π]?","o":["8","4","0","-8"],"a":0,"why":"Two positive geometric lobes."},{"q":"Geometric area of y=x on [−2,2]?","o":["0","4","8","-4"],"a":1,"why":"Split at zero."},{"q":"Area under y=2x on [0,3]?","o":["18","4.5","9","-9"],"a":2,"why":"Integrate 2x."},{"q":"Area under y=3x² on [0,3]?","o":["81","9","-27","27"],"a":3,"why":"Evaluate x³."},{"q":"Upper semicircle area, radius 3?","o":["9π/2","9π","3π/2","18π"],"a":0,"why":"Half the circle area."},{"q":"Upper semiellipse area, semiaxes 3 and 3?","o":["9π","9π/2","3π/2","18π"],"a":1,"why":"Half of πab."},{"q":"Geometric area of 3 sin x on [0,2π]?","o":["6","0","12","-12"],"a":2,"why":"Two positive geometric lobes."},{"q":"Geometric area of y=x on [−3,3]?","o":["0","18","-9","9"],"a":3,"why":"Split at zero."},{"q":"Area under y=2x on [0,4]?","o":["16","32","8","-16"],"a":0,"why":"Integrate 2x."},{"q":"Area under y=3x² on [0,4]?","o":["192","64","16","-64"],"a":1,"why":"Evaluate x³."},{"q":"Upper semicircle area, radius 4?","o":["16π","4π/2","16π/2","32π"],"a":2,"why":"Half the circle area."},{"q":"Upper semiellipse area, semiaxes 4 and 3?","o":["12π","4π/2","24π","12π/2"],"a":3,"why":"Half of πab."},{"q":"Geometric area of 4 sin x on [0,2π]?","o":["16","8","0","-16"],"a":0,"why":"Two positive geometric lobes."},{"q":"Geometric area of y=x on [−4,4]?","o":["0","16","32","-16"],"a":1,"why":"Split at zero."},{"q":"Area under y=2x on [0,5]?","o":["50","12.5","25","-25"],"a":2,"why":"Integrate 2x."},{"q":"Area under y=3x² on [0,5]?","o":["375","25","-125","125"],"a":3,"why":"Evaluate x³."},{"q":"Upper semicircle area, radius 5?","o":["25π/2","25π","5π/2","50π"],"a":0,"why":"Half the circle area."},{"q":"Upper semiellipse area, semiaxes 5 and 3?","o":["15π","15π/2","5π/2","30π"],"a":1,"why":"Half of πab."},{"q":"Geometric area of 5 sin x on [0,2π]?","o":["10","0","20","-20"],"a":2,"why":"Two positive geometric lobes."},{"q":"Geometric area of y=x on [−5,5]?","o":["0","50","-25","25"],"a":3,"why":"Split at zero."},{"q":"Area under y=2x on [0,6]?","o":["36","72","18","-36"],"a":0,"why":"Integrate 2x."},{"q":"Area under y=3x² on [0,6]?","o":["648","216","36","-216"],"a":1,"why":"Evaluate x³."},{"q":"Upper semicircle area, radius 6?","o":["36π","6π/2","36π/2","72π"],"a":2,"why":"Half the circle area."},{"q":"Upper semiellipse area, semiaxes 6 and 3?","o":["18π","6π/2","36π","18π/2"],"a":3,"why":"Half of πab."},{"q":"Geometric area of 6 sin x on [0,2π]?","o":["24","12","0","-24"],"a":0,"why":"Two positive geometric lobes."},{"q":"Geometric area of y=x on [−6,6]?","o":["0","36","72","-36"],"a":1,"why":"Split at zero."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Line','Parabola','Upper semicircle','Upper semiellipse','Sine'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();fields=[['Coefficient / horizontal radius a',2],['Offset / vertical radius b',1],['Lower limit L',-1],['Upper limit U',1]].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value)),[a,b,L,U]=v,round=m===2||m===3;if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=20)||L>U||(round&&(a<=0||L< -a||U>a))||(m===3&&b<=0)){line('Use finite values within ±20, ordered bounds and positive radii with bounds inside the circle or ellipse.');return}const h=m===2?a:b,f=x=>m===0?a*x+b:m===1?a*x*x+b:round?h*Math.sqrt(Math.max(0,1-(x/a)**2)):a*Math.sin(x)+b,F=x=>m===0?a*x*x/2+b*x:m===1?a*x**3/3+b*x:round?h/2*(x*Math.sqrt(Math.max(0,1-(x/a)**2))+a*Math.asin(Math.max(-1,Math.min(1,x/a)))):-a*Math.cos(x)+b*x;let roots=[];if(m===0&&a!==0)roots=[-b/a];if(m===1&&a!==0&&-b/a>=0){const z=Math.sqrt(-b/a);roots=[-z,z]}if(m===4&&a!==0&&Math.abs(b/a)<=1){const z=Math.asin(-b/a);for(let j=-8;j<=8;j++)roots.push(z+2*Math.PI*j,Math.PI-z+2*Math.PI*j)}roots=[...new Set(roots.filter(x=>x>L&&x<U))].sort((x,y)=>x-y);const cuts=[L,...roots,U],fmt=z=>Number(z.toPrecision(9)).toString();let area=0;for(let i=1;i<cuts.length;i++)area+=Math.abs(F(cuts[i])-F(cuts[i-1]));const N=1000,dx=(U-L)/N;let s=Math.abs(f(L))+Math.abs(f(U));for(let i=1;i<N;i++)s+=(i%2?4:2)*Math.abs(f(L+i*dx));const num=s*dx/3;line('Step 1: interior axis intersections: '+(roots.map(fmt).join(', ')||'none'));line('Step 2: signed integral F(U)−F(L)='+fmt(F(U)-F(L)));line('Step 3: sum absolute antiderivative differences: geometric area='+fmt(area));line('Simpson area='+fmt(num)+'; absolute error='+fmt(Math.abs(num-area)));const lo=round?-a:L-1,hi=round?a:U+1,pts=Array.from({length:401},(_,i)=>lo+(hi-lo)*i/400),ys=pts.map(f),mn=Math.min(0,...ys),mx=Math.max(0,...ys),pad=Math.max((mx-mn)*.1,1e-12),X=t=>20+280*(t-lo)/(hi-lo),Y=z=>160-140*(z-mn+pad)/(mx-mn+2*pad),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Shaded geometric area');function el(tag,attrs){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));svg.append(z)}for(let j=1;j<cuts.length;j++){const l=cuts[j-1],r=cuts[j],points=Array.from({length:101},(_,i)=>l+(r-l)*i/100);el('polygon',{points:[X(l)+','+Y(0),...points.map(t=>X(t)+','+Y(f(t))),X(r)+','+Y(0)].join(' '),fill:f((l+r)/2)>=0?'#16a34a':'#dc2626','fill-opacity':.3})}el('line',{x1:20,x2:300,y1:Y(0),y2:Y(0),stroke:'#64748b'});el('polyline',{points:pts.map(t=>X(t)+','+Y(f(t))).join(' '),fill:'none',stroke:'#2563eb','stroke-width':2});out.append(svg);line('Both green and red regions count positively toward geometric area. Angles in radians.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Area={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
