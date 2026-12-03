/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-introduction-to-linear-programming","title":"Introduction to Linear Programming","chapter":"Linear Programming","cards":[["Mathematical formulation","Choose decision variables x,y, express the goal as Z=px+qy, and translate resource limits into linear inequalities."],["Feasible region","Every feasible point satisfies all constraints, including x≥0 and y≥0. The intersection of their half-planes is the feasible region."],["Optimization","For a nonempty bounded polygon, a linear objective attains its maximum and minimum at vertices. Ties can give an entire optimal edge."]]}];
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
function build(id){if(id!=="class12-introduction-to-linear-programming")throw Error('Unknown topic');return [{"q":"Profit per unit of X is 2 and Y is 7. Objective?","o":["Max Z=2x+7y","Min Z=2x+7y","Max Z=2xy","Max Z=7x+2y"],"a":0,"why":"Total profit is the sum of unit profits times quantities."},{"q":"X uses 2 hours and Y uses 2 hours; 20 hours available. Constraint?","o":["2x+2y≥20","2x+2y≤20","2x−2y≤20","2xy≤20"],"a":1,"why":"Resource use cannot exceed availability."},{"q":"Is (2,1) feasible for x+y≤3, x,y≥0?","o":["No","Yes, strictly inside","Yes, on boundary","Undefined"],"a":2,"why":"The sum equals the limit."},{"q":"Maximum of Z=2x+y over x+y≤4, x,y≥0?","o":["4","12","4","8"],"a":3,"why":"Compare (0,0), (4,0), (0,4)."},{"q":"Minimum of Z=x+2y over x+y≤5, x,y≥0?","o":["0","5","10","2"],"a":0,"why":"Origin is feasible and costs are positive."},{"q":"x-intercept of 2x+y=6?","o":["0","3","6","5"],"a":1,"why":"Set y=0 and divide by coefficient of x."},{"q":"Profit per unit of X is 3 and Y is 7. Objective?","o":["Min Z=3x+7y","Max Z=3xy","Max Z=3x+7y","Max Z=7x+3y"],"a":2,"why":"Total profit is the sum of unit profits times quantities."},{"q":"X uses 3 hours and Y uses 2 hours; 30 hours available. Constraint?","o":["3x+2y≥30","3x−2y≤30","3xy≤30","3x+2y≤30"],"a":3,"why":"Resource use cannot exceed availability."},{"q":"Is (3,1) feasible for x+y≤4, x,y≥0?","o":["Yes, on boundary","No","Yes, strictly inside","Undefined"],"a":0,"why":"The sum equals the limit."},{"q":"Maximum of Z=3x+y over x+y≤4, x,y≥0?","o":["4","12","16","6"],"a":1,"why":"Compare (0,0), (4,0), (0,4)."},{"q":"Minimum of Z=x+3y over x+y≤5, x,y≥0?","o":["5","15","0","3"],"a":2,"why":"Origin is feasible and costs are positive."},{"q":"x-intercept of 3x+y=9?","o":["0","9","6","3"],"a":3,"why":"Set y=0 and divide by coefficient of x."},{"q":"Profit per unit of X is 4 and Y is 7. Objective?","o":["Max Z=4x+7y","Min Z=4x+7y","Max Z=4xy","Max Z=7x+4y"],"a":0,"why":"Total profit is the sum of unit profits times quantities."},{"q":"X uses 4 hours and Y uses 2 hours; 40 hours available. Constraint?","o":["4x+2y≥40","4x+2y≤40","4x−2y≤40","4xy≤40"],"a":1,"why":"Resource use cannot exceed availability."},{"q":"Is (4,1) feasible for x+y≤5, x,y≥0?","o":["No","Yes, strictly inside","Yes, on boundary","Undefined"],"a":2,"why":"The sum equals the limit."},{"q":"Maximum of Z=4x+y over x+y≤4, x,y≥0?","o":["4","20","8","16"],"a":3,"why":"Compare (0,0), (4,0), (0,4)."},{"q":"Minimum of Z=x+4y over x+y≤5, x,y≥0?","o":["0","5","20","4"],"a":0,"why":"Origin is feasible and costs are positive."},{"q":"x-intercept of 4x+y=12?","o":["0","3","12","7"],"a":1,"why":"Set y=0 and divide by coefficient of x."},{"q":"Profit per unit of X is 5 and Y is 7. Objective?","o":["Min Z=5x+7y","Max Z=5xy","Max Z=5x+7y","Max Z=7x+5y"],"a":2,"why":"Total profit is the sum of unit profits times quantities."},{"q":"X uses 5 hours and Y uses 2 hours; 50 hours available. Constraint?","o":["5x+2y≥50","5x−2y≤50","5xy≤50","5x+2y≤50"],"a":3,"why":"Resource use cannot exceed availability."},{"q":"Is (5,1) feasible for x+y≤6, x,y≥0?","o":["Yes, on boundary","No","Yes, strictly inside","Undefined"],"a":0,"why":"The sum equals the limit."},{"q":"Maximum of Z=5x+y over x+y≤4, x,y≥0?","o":["4","20","24","10"],"a":1,"why":"Compare (0,0), (4,0), (0,4)."},{"q":"Minimum of Z=x+5y over x+y≤5, x,y≥0?","o":["5","25","0","5"],"a":2,"why":"Origin is feasible and costs are positive."},{"q":"x-intercept of 5x+y=15?","o":["0","15","8","3"],"a":3,"why":"Set y=0 and divide by coefficient of x."},{"q":"Profit per unit of X is 6 and Y is 7. Objective?","o":["Max Z=6x+7y","Min Z=6x+7y","Max Z=6xy","Max Z=7x+6y"],"a":0,"why":"Total profit is the sum of unit profits times quantities."},{"q":"X uses 6 hours and Y uses 2 hours; 60 hours available. Constraint?","o":["6x+2y≥60","6x+2y≤60","6x−2y≤60","6xy≤60"],"a":1,"why":"Resource use cannot exceed availability."},{"q":"Is (6,1) feasible for x+y≤7, x,y≥0?","o":["No","Yes, strictly inside","Yes, on boundary","Undefined"],"a":2,"why":"The sum equals the limit."},{"q":"Maximum of Z=6x+y over x+y≤4, x,y≥0?","o":["4","28","12","24"],"a":3,"why":"Compare (0,0), (4,0), (0,4)."},{"q":"Minimum of Z=x+6y over x+y≤5, x,y≥0?","o":["0","5","30","6"],"a":0,"why":"Origin is feasible and costs are positive."},{"q":"x-intercept of 6x+y=18?","o":["0","3","18","9"],"a":1,"why":"Set y=0 and divide by coefficient of x."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Maximize profit','Minimize cost','Resource formulation','Feasible region'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();fields=['Objective p','Objective q','Resource 1: x coefficient','Resource 1: y coefficient','Resource 1 limit','Resource 2: x coefficient','Resource 2: y coefficient','Resource 2 limit'].map((name,j)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=[3,5,1,2,12,2,1,12][j];l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite coefficients within ±100.');return}const [p,q,a,b,c,d,e,f]=v;if([a,b,d,e].some(z=>z<0)||a+d===0||b+e===0||c<0||f<0){line('Use nonnegative resource coefficients and limits, with both variables bounded by at least one resource.');return}const fmt=z=>Number(z.toPrecision(8)).toString(),constraints=[[a,b,c],[d,e,f],[-1,0,0],[0,-1,0]],ok=([x,y])=>constraints.every(([u,w,k])=>u*x+w*y<=k+1e-8*Math.max(1,Math.abs(k))),pts=[];for(let i=0;i<constraints.length;i++)for(let j=i+1;j<constraints.length;j++){const [u,w,k]=constraints[i],[s,t,l]=constraints[j],det=u*t-w*s;if(!det)continue;const P=[(k*t-w*l)/det,(u*l-k*s)/det];if(P.every(Number.isFinite)&&ok(P)&&!pts.some(Q=>Math.hypot(P[0]-Q[0],P[1]-Q[1])<1e-9))pts.push(P)}if(!pts.length){line('No feasible vertices found.');return}const val=([x,y])=>p*x+q*y,min=+mode.value===1,best=pts.reduce((A,B)=>(min?val(B)<val(A):val(B)>val(A))?B:A),z=val(best);line('Step 1: decision variables x,y are nonnegative quantities.');line('Step 2: '+(min?'Minimize':'Maximize')+' Z='+p+'x + ('+q+')y');line('Step 3: '+a+'x + '+b+'y ≤ '+c+'; '+d+'x + '+e+'y ≤ '+f+'; x,y ≥ 0');line('Step 4: intersect boundary pairs and retain feasible vertices.');pts.forEach(P=>line('('+P.map(fmt).join(', ')+'): Z='+fmt(val(P))));line('Optimum Z='+fmt(z)+' at '+pts.filter(P=>Math.abs(val(P)-z)<=1e-8*Math.max(1,Math.abs(z))).map(P=>'('+P.map(fmt).join(', ')+')').join('; '));line('Constraint slacks at optimum: '+fmt(c-a*best[0]-b*best[1])+', '+fmt(f-d*best[0]-e*best[1]));const X=Math.max(1,...pts.map(P=>P[0]))*1.2,Y=Math.max(1,...pts.map(P=>P[1]))*1.2;let sample=min?Infinity:-Infinity,count=0;for(let i=0;i<=60;i++)for(let j=0;j<=60;j++){const P=[X*i/60,Y*j/60];if(ok(P)){count++;sample=min?Math.min(sample,val(P)):Math.max(sample,val(P))}}line('Grid check: '+count+' feasible samples; sampled optimum '+fmt(sample)+' (approximate).');const cx=pts.reduce((s,P)=>s+P[0],0)/pts.length,cy=pts.reduce((s,P)=>s+P[1],0)/pts.length;pts.sort((A,B)=>Math.atan2(A[1]-cy,A[0]-cx)-Math.atan2(B[1]-cy,B[0]-cx));const xy=([x,y])=>[30+260*x/X,170-145*y/Y],ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 200');svg.setAttribute('role','img');svg.setAttribute('aria-label','Constraint graph and feasible region');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}el('path',{d:'M30 25 V170 H290',stroke:'currentColor',fill:'none'});el('text',{x:295,y:175,fill:'currentColor'},'x');el('text',{x:18,y:20,fill:'currentColor'},'y');el('polygon',{points:pts.map(P=>xy(P).join(',')).join(' '),fill:'#86efac','fill-opacity':.4,stroke:'#16a34a'});constraints.slice(0,2).forEach(([u,w,k],i)=>{const hits=[];if(w){hits.push([0,k/w],[X,(k-u*X)/w])}if(u){hits.push([k/u,0],[(k-w*Y)/u,Y])}const H=hits.filter(P=>P[0]>=0&&P[0]<=X&&P[1]>=0&&P[1]<=Y);if(H.length>=2){const [x1,y1]=xy(H[0]),[x2,y2]=xy(H[H.length-1]);el('line',{x1,y1,x2,y2,stroke:i?'#9333ea':'#2563eb','stroke-width':2})}});pts.forEach(P=>{const [x,y]=xy(P);el('circle',{cx:x,cy:y,r:3,fill:'#16a34a'})});const [x,y]=xy(best);el('circle',{cx:x,cy:y,r:5,fill:'#dc2626'});el('text',{x:x+7,y:y-7,fill:'#dc2626','font-size':11},'Optimum');out.append(svg)}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12LPIntro={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
