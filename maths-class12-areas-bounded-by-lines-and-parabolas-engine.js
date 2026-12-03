/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-areas-bounded-by-lines-and-parabolas","title":"Areas Bounded by Lines and Parabolas","chapter":"Applications of Integrals","cards":[["Find intersections","Set line and parabola equal. Two distinct real roots bound a region."],["Choose orientation","For y=f(x), integrate upper minus lower in x. For x=f(y), integrate right minus left in y."],["Exact area","For difference a(t−r)(t−s), area is |a|(s−r)³/6. Rational roots give rational area."]]}];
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
function build(id){if(id!=="class12-areas-bounded-by-lines-and-parabolas")throw Error('Unknown topic');return [{"q":"For y=x² and y=2x, what are the intersection x-coordinates?","o":["0, 2","−2, 0","−2, 2","0, 4"],"a":0,"why":"Factor x(x−2)=0."},{"q":"Area enclosed by x=y² and x=4?","o":["16/3","32/3","8/3","64/3"],"a":1,"why":"Integrate 4−y² from −2 to 2."},{"q":"Area enclosed by y=x² and y=2² (horizontal line)?","o":["8/3","16/3","32/3","40/3"],"a":2,"why":"Integrate 4−x² between ±2."},{"q":"For x=y² and x=2y, which expression gives the enclosed area?","o":["∫₀^2 (y²−2y) dy","∫₀^2 (2y+y²) dy","∫₀^2 y² dy","∫₀^2 (2y−y²) dy"],"a":3,"why":"Right minus left between the two intersections."},{"q":"How many distinct intersections do y=x² and y=4x−4 have?","o":["1","0","2","3"],"a":0,"why":"The difference is (x−2)²; the line is tangent."},{"q":"Area enclosed by y=x² and y=4x+-3?","o":["2/3","4/3","8/3","1/3"],"a":1,"why":"The difference is 1−(x−2)², with roots 1 and 3."},{"q":"For y=x² and y=3x, what are the intersection x-coordinates?","o":["−3, 0","−3, 3","0, 3","0, 9"],"a":2,"why":"Factor x(x−3)=0."},{"q":"Area enclosed by x=y² and x=9?","o":["54/3","27/3","216/3","108/3"],"a":3,"why":"Integrate 9−y² from −3 to 3."},{"q":"Area enclosed by y=x² and y=3² (horizontal line)?","o":["108/3","27/3","54/3","135/3"],"a":0,"why":"Integrate 9−x² between ±3."},{"q":"For x=y² and x=3y, which expression gives the enclosed area?","o":["∫₀^3 (y²−3y) dy","∫₀^3 (3y−y²) dy","∫₀^3 (3y+y²) dy","∫₀^3 y² dy"],"a":1,"why":"Right minus left between the two intersections."},{"q":"How many distinct intersections do y=x² and y=6x−9 have?","o":["0","2","1","3"],"a":2,"why":"The difference is (x−3)²; the line is tangent."},{"q":"Area enclosed by y=x² and y=6x+-8?","o":["2/3","8/3","1/3","4/3"],"a":3,"why":"The difference is 1−(x−3)², with roots 2 and 4."},{"q":"For y=x² and y=4x, what are the intersection x-coordinates?","o":["0, 4","−4, 0","−4, 4","0, 16"],"a":0,"why":"Factor x(x−4)=0."},{"q":"Area enclosed by x=y² and x=16?","o":["128/3","256/3","64/3","512/3"],"a":1,"why":"Integrate 16−y² from −4 to 4."},{"q":"Area enclosed by y=x² and y=4² (horizontal line)?","o":["64/3","128/3","256/3","320/3"],"a":2,"why":"Integrate 16−x² between ±4."},{"q":"For x=y² and x=4y, which expression gives the enclosed area?","o":["∫₀^4 (y²−4y) dy","∫₀^4 (4y+y²) dy","∫₀^4 y² dy","∫₀^4 (4y−y²) dy"],"a":3,"why":"Right minus left between the two intersections."},{"q":"How many distinct intersections do y=x² and y=8x−16 have?","o":["1","0","2","3"],"a":0,"why":"The difference is (x−4)²; the line is tangent."},{"q":"Area enclosed by y=x² and y=8x+-15?","o":["2/3","4/3","8/3","1/3"],"a":1,"why":"The difference is 1−(x−4)², with roots 3 and 5."},{"q":"For y=x² and y=5x, what are the intersection x-coordinates?","o":["−5, 0","−5, 5","0, 5","0, 25"],"a":2,"why":"Factor x(x−5)=0."},{"q":"Area enclosed by x=y² and x=25?","o":["250/3","125/3","1000/3","500/3"],"a":3,"why":"Integrate 25−y² from −5 to 5."},{"q":"Area enclosed by y=x² and y=5² (horizontal line)?","o":["500/3","125/3","250/3","625/3"],"a":0,"why":"Integrate 25−x² between ±5."},{"q":"For x=y² and x=5y, which expression gives the enclosed area?","o":["∫₀^5 (y²−5y) dy","∫₀^5 (5y−y²) dy","∫₀^5 (5y+y²) dy","∫₀^5 y² dy"],"a":1,"why":"Right minus left between the two intersections."},{"q":"How many distinct intersections do y=x² and y=10x−25 have?","o":["0","2","1","3"],"a":2,"why":"The difference is (x−5)²; the line is tangent."},{"q":"Area enclosed by y=x² and y=10x+-24?","o":["2/3","8/3","1/3","4/3"],"a":3,"why":"The difference is 1−(x−5)², with roots 4 and 6."},{"q":"For y=x² and y=6x, what are the intersection x-coordinates?","o":["0, 6","−6, 0","−6, 6","0, 36"],"a":0,"why":"Factor x(x−6)=0."},{"q":"Area enclosed by x=y² and x=36?","o":["432/3","864/3","216/3","1728/3"],"a":1,"why":"Integrate 36−y² from −6 to 6."},{"q":"Area enclosed by y=x² and y=6² (horizontal line)?","o":["216/3","432/3","864/3","1080/3"],"a":2,"why":"Integrate 36−x² between ±6."},{"q":"For x=y² and x=6y, which expression gives the enclosed area?","o":["∫₀^6 (y²−6y) dy","∫₀^6 (6y+y²) dy","∫₀^6 y² dy","∫₀^6 (6y−y²) dy"],"a":3,"why":"Right minus left between the two intersections."},{"q":"How many distinct intersections do y=x² and y=12x−36 have?","o":["1","0","2","3"],"a":0,"why":"The difference is (x−6)²; the line is tangent."},{"q":"Area enclosed by y=x² and y=12x+-35?","o":["2/3","4/3","8/3","1/3"],"a":1,"why":"The difference is 1−(x−6)², with roots 5 and 7."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Vertical parabola','Horizontal parabola'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});const fields=[['Parabola a',1],['Parabola b',0],['Parabola c',0],['Line m',2],['Line d',3]].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step=1;i.value=v;l.append(i);root.append(l);return i});function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const v=fields.map(i=>Number(i.value)),[a,b,c,m,d]=v;if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isInteger(z)&&Math.abs(z)<=100)||a===0){line('Enter integer coefficients within ±100; a must be nonzero.');return}const B=b-m,C=c-d,D=B*B-4*a*C;if(D<=0){line(D===0?'Tangent: zero enclosed area.':'No real intersections; no bounded region.');return}const s=Math.sqrt(D),roots=[(-B-s)/(2*a),(-B+s)/(2*a)].sort((x,y)=>x-y),[L,U]=roots,f=t=>a*t*t+b*t+c,g=t=>m*t+d,area=D*s/(6*a*a),N=1000,dx=(U-L)/N;let sum=0;for(let j=0;j<=N;j++)sum+=(j===0||j===N?1:j%2?4:2)*Math.abs(f(L+j*dx)-g(L+j*dx));const num=sum*dx/3;line('Intersections in integration variable: '+L+' and '+U);line('Area = discriminant^(3/2)/(6a²)');line(Number.isInteger(s)?'Exact area: '+frac(D*s,6*a*a):'Exact area: '+D+'√'+D+'/'+(6*a*a));line('Decimal area: '+area+'; Simpson: '+num+'; error: '+Math.abs(area-num));const ts=Array.from({length:201},(_,i)=>L+(U-L)*i/200),pts=ts.flatMap(t=>[[t,f(t)],[t,g(t)]]).map(p=>mode.value==='1'?p.reverse():p),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys),X=x=>20+280*(x-xmin)/(xmax-xmin||1),Y=y=>160-140*(y-ymin)/(ymax-ymin||1),point=(t,z)=>mode.value==='1'?X(z)+','+Y(t):X(t)+','+Y(z),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Shaded enclosed line and parabola region');function el(tag,attrs){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>z.setAttribute(k,v));svg.append(z)}el('polygon',{points:[...ts.map(t=>point(t,f(t))),...ts.slice().reverse().map(t=>point(t,g(t)))].join(' '),fill:'#16a34a','fill-opacity':.25});for(const [fn,color] of [[f,'#2563eb'],[g,'#dc2626']])el('polyline',{points:ts.map(t=>point(t,fn(t))).join(' '),fill:'none',stroke:color,'stroke-width':2});out.append(svg)}mode.onchange=draw;root.onchange=draw;$('simCalculate').onclick=draw;draw()}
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
w.SkillUpClass12BoundedParabolas={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
