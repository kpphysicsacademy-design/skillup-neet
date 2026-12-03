/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-area-between-two-curves","title":"Area Between Two Curves","chapter":"Applications of Integrals","cards":[["Upper minus lower","Area between continuous curves is the integral of |f−g| over the selected interval."],["Intersections","Solve f(x)=g(x), split at all interior intersections and identify the upper curve on each subinterval."],["Bounded regions","Two consecutive intersections can bound a region. Integrate the difference with the correct sign; sum all regions."]]}];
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
function build(id){if(id!=="class12-area-between-two-curves")throw Error('Unknown topic');return [{"q":"Area between y=x+2 and y=x on [0,2]?","o":["4","2","8","0"],"a":0,"why":"The vertical difference is constant."},{"q":"Intersections of y=x² and y=4?","o":["±4","±2","2 only","0"],"a":1,"why":"Solve x²=4."},{"q":"Area between y=2x and y=0 on [−1,1]?","o":["0","4","2","-2"],"a":2,"why":"Add both triangle areas."},{"q":"Area between y=2 sin x and y=0 on [0,π]?","o":["2","8","0","4"],"a":3,"why":"Integrate the positive sine lobe."},{"q":"Area between y=x²+2 and y=x² on [0,3]?","o":["6","2","12","0"],"a":0,"why":"The difference is 2."},{"q":"Area between y=2x² and y=2x on [0,1]?","o":["2/3","2/6","2/2","2/12"],"a":1,"why":"Integrate n(x−x²)."},{"q":"Area between y=x+3 and y=x on [0,2]?","o":["3","12","6","0"],"a":2,"why":"The vertical difference is constant."},{"q":"Intersections of y=x² and y=9?","o":["±9","3 only","0","±3"],"a":3,"why":"Solve x²=9."},{"q":"Area between y=3x and y=0 on [−1,1]?","o":["3","0","6","-3"],"a":0,"why":"Add both triangle areas."},{"q":"Area between y=3 sin x and y=0 on [0,π]?","o":["3","6","12","0"],"a":1,"why":"Integrate the positive sine lobe."},{"q":"Area between y=x²+3 and y=x² on [0,3]?","o":["3","18","9","0"],"a":2,"why":"The difference is 3."},{"q":"Area between y=3x² and y=3x on [0,1]?","o":["3/3","3/2","3/12","3/6"],"a":3,"why":"Integrate n(x−x²)."},{"q":"Area between y=x+4 and y=x on [0,2]?","o":["8","4","16","0"],"a":0,"why":"The vertical difference is constant."},{"q":"Intersections of y=x² and y=16?","o":["±16","±4","4 only","0"],"a":1,"why":"Solve x²=16."},{"q":"Area between y=4x and y=0 on [−1,1]?","o":["0","8","4","-4"],"a":2,"why":"Add both triangle areas."},{"q":"Area between y=4 sin x and y=0 on [0,π]?","o":["4","16","0","8"],"a":3,"why":"Integrate the positive sine lobe."},{"q":"Area between y=x²+4 and y=x² on [0,3]?","o":["12","4","24","0"],"a":0,"why":"The difference is 4."},{"q":"Area between y=4x² and y=4x on [0,1]?","o":["4/3","4/6","4/2","4/12"],"a":1,"why":"Integrate n(x−x²)."},{"q":"Area between y=x+5 and y=x on [0,2]?","o":["5","20","10","0"],"a":2,"why":"The vertical difference is constant."},{"q":"Intersections of y=x² and y=25?","o":["±25","5 only","0","±5"],"a":3,"why":"Solve x²=25."},{"q":"Area between y=5x and y=0 on [−1,1]?","o":["5","0","10","-5"],"a":0,"why":"Add both triangle areas."},{"q":"Area between y=5 sin x and y=0 on [0,π]?","o":["5","10","20","0"],"a":1,"why":"Integrate the positive sine lobe."},{"q":"Area between y=x²+5 and y=x² on [0,3]?","o":["5","30","15","0"],"a":2,"why":"The difference is 5."},{"q":"Area between y=5x² and y=5x on [0,1]?","o":["5/3","5/2","5/12","5/6"],"a":3,"why":"Integrate n(x−x²)."},{"q":"Area between y=x+6 and y=x on [0,2]?","o":["12","6","24","0"],"a":0,"why":"The vertical difference is constant."},{"q":"Intersections of y=x² and y=36?","o":["±36","±6","6 only","0"],"a":1,"why":"Solve x²=36."},{"q":"Area between y=6x and y=0 on [−1,1]?","o":["0","12","6","-6"],"a":2,"why":"Add both triangle areas."},{"q":"Area between y=6 sin x and y=0 on [0,π]?","o":["6","24","0","12"],"a":3,"why":"Integrate the positive sine lobe."},{"q":"Area between y=x²+6 and y=x² on [0,3]?","o":["18","6","36","0"],"a":0,"why":"The difference is 6."},{"q":"Area between y=6x² and y=6x on [0,1]?","o":["6/3","6/6","6/2","6/12"],"a":1,"why":"Integrate n(x−x²)."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Line–line','Line–parabola','Parabola–parabola','Sine–cosine'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=Number(mode.value);fields=[['First coefficient a',2],['Second coefficient b',1],['Vertical shift c',1],['Lower limit L',-2],['Upper limit U',2]].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value)),[a,b,c,L,U]=v;if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=20)||L>U){line('Use finite values within ±20 and ordered bounds.');return}const f=x=>m===0||m===1?a*x+c:m===2?a*x*x+c:a*Math.sin(x)+c,g=x=>m===0?b*x:m===1||m===2?b*x*x:b*Math.cos(x),d=x=>f(x)-g(x),F=x=>m===0?(a-b)*x*x/2+c*x:m===1?a*x*x/2+c*x-b*x**3/3:m===2?(a-b)*x**3/3+c*x:-a*Math.cos(x)+c*x-b*Math.sin(x);let roots=[],A=m===1?-b:m===2?a-b:0,B=m===0?a-b:m===1?a:0;if(m!==3){if(A!==0){const D=B*B-4*A*c;if(D>=0)roots=[(-B-Math.sqrt(D))/(2*A),(-B+Math.sqrt(D))/(2*A)]}else if(B!==0)roots=[-c/B]}else{const R=Math.hypot(a,b);if(R>0&&Math.abs(c)<=R){const phase=Math.atan2(-b,a),z=Math.asin(-c/R);for(let j=-8;j<=8;j++)roots.push(z-phase+2*Math.PI*j,Math.PI-z-phase+2*Math.PI*j)}}roots=roots.filter(x=>x>L&&x<U).sort((x,y)=>x-y).filter((x,i,arr)=>i===0||Math.abs(x-arr[i-1])>1e-9);const cuts=[L,...roots,U],fmt=z=>Number(z.toPrecision(9)).toString();let area=0;line(['f=ax+c, g=bx','f=ax+c, g=bx²','f=ax²+c, g=bx²','f=a sin x+c, g=b cos x'][m]);line('Step 1: interior intersections: '+(roots.map(x=>'('+fmt(x)+', '+fmt(f(x))+')').join(', ')||'none (or coincident curves)'));for(let i=1;i<cuts.length;i++){const l=cuts[i-1],r=cuts[i],z=Math.abs(F(r)-F(l));area+=z;line('Step 2: ['+fmt(l)+', '+fmt(r)+'] upper: '+(d((l+r)/2)>=0?'f':'g')+'; area='+fmt(z))}const N=1000,dx=(U-L)/N;let s=Math.abs(d(L))+Math.abs(d(U));for(let i=1;i<N;i++)s+=(i%2?4:2)*Math.abs(d(L+i*dx));const num=s*dx/3;line('Step 3: analytical total='+fmt(area)+'; Simpson area='+fmt(num)+'; absolute error='+fmt(Math.abs(num-area)));const lo=L-1,hi=U+1,pts=Array.from({length:401},(_,i)=>lo+(hi-lo)*i/400),ys=pts.flatMap(x=>[f(x),g(x)]),mn=Math.min(0,...ys),mx=Math.max(0,...ys),pad=Math.max((mx-mn)*.1,1e-12),X=t=>20+280*(t-lo)/(hi-lo),Y=z=>160-140*(z-mn+pad)/(mx-mn+2*pad),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Shaded area between curves');function el(tag,attrs){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));svg.append(z)}for(let j=1;j<cuts.length;j++){const l=cuts[j-1],r=cuts[j],points=Array.from({length:101},(_,i)=>l+(r-l)*i/100);el('polygon',{points:[...points.map(t=>X(t)+','+Y(f(t))),...points.slice().reverse().map(t=>X(t)+','+Y(g(t)))].join(' '),fill:d((l+r)/2)>=0?'#16a34a':'#9333ea','fill-opacity':.25})}el('line',{x1:20,x2:300,y1:Y(0),y2:Y(0),stroke:'#64748b'});for(const [fn,color] of [[f,'#2563eb'],[g,'#dc2626']])el('polyline',{points:pts.map(t=>X(t)+','+Y(fn(t))).join(' '),fill:'none',stroke:color,'stroke-width':2});out.append(svg);line('Blue: f; red: g. Shading changes when the upper curve changes. Angles in radians.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Between={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
