/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-mathematical-formulation-of-lpp","title":"Mathematical Formulation of LPP","chapter":"Linear Programming","cards":[["Decision variables","Let x and y denote quantities of two products or foods. Specify units and impose x,y≥0."],["Production planning","Maximize total profit px+qy subject to resource usage ax+by≤c and dx+ey≤f."],["Diet formulation","Minimize total cost px+qy subject to nutrient requirements ax+by≥c and dx+ey≥f. Check feasibility and evaluate candidate vertices."]]}];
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
function build(id){if(id!=="class12-mathematical-formulation-of-lpp")throw Error('Unknown topic');return [{"q":"Products X and Y earn 2 and 8 per unit. Formulate profit objective.","o":["Max Z=2x+8y","Min Z=2x+8y","Max Z=2xy","Max Z=8x+2y"],"a":0,"why":"Multiply unit profit by quantity and sum."},{"q":"Each X needs 2 hours and Y needs 3 hours; capacity 40 hours.","o":["2x+3y≥40","2x+3y≤40","2x−3y≤40","2xy≤40"],"a":1,"why":"Capacity is an upper limit."},{"q":"Foods X and Y provide 2 and 7 units of nutrient; at least 20 required.","o":["2x+7y≤20","2x−7y≥20","2x+7y≥20","2xy≥20"],"a":2,"why":"At least means greater than or equal."},{"q":"Food costs 2 and 9 per unit. Choose objective.","o":["Max Z=2x+9y","Min Z=2xy","Min Z=9x+2y","Min Z=2x+9y"],"a":3,"why":"Minimize total cost."},{"q":"At least 2 units of X must be produced.","o":["x≥2","x≤2","y≥2","x+y≤2"],"a":0,"why":"The minimum applies to X alone."},{"q":"For x=2, y=2, cost Z=4x+3y is?","o":["11","14","16","8"],"a":1,"why":"Substitute quantities into the objective."},{"q":"Products X and Y earn 3 and 8 per unit. Formulate profit objective.","o":["Min Z=3x+8y","Max Z=3xy","Max Z=3x+8y","Max Z=8x+3y"],"a":2,"why":"Multiply unit profit by quantity and sum."},{"q":"Each X needs 3 hours and Y needs 3 hours; capacity 40 hours.","o":["3x+3y≥40","3x−3y≤40","3xy≤40","3x+3y≤40"],"a":3,"why":"Capacity is an upper limit."},{"q":"Foods X and Y provide 3 and 7 units of nutrient; at least 20 required.","o":["3x+7y≥20","3x+7y≤20","3x−7y≥20","3xy≥20"],"a":0,"why":"At least means greater than or equal."},{"q":"Food costs 3 and 9 per unit. Choose objective.","o":["Max Z=3x+9y","Min Z=3x+9y","Min Z=3xy","Min Z=9x+3y"],"a":1,"why":"Minimize total cost."},{"q":"At least 3 units of X must be produced.","o":["x≤3","y≥3","x≥3","x+y≤3"],"a":2,"why":"The minimum applies to X alone."},{"q":"For x=3, y=2, cost Z=4x+3y is?","o":["15","20","12","18"],"a":3,"why":"Substitute quantities into the objective."},{"q":"Products X and Y earn 4 and 8 per unit. Formulate profit objective.","o":["Max Z=4x+8y","Min Z=4x+8y","Max Z=4xy","Max Z=8x+4y"],"a":0,"why":"Multiply unit profit by quantity and sum."},{"q":"Each X needs 4 hours and Y needs 3 hours; capacity 40 hours.","o":["4x+3y≥40","4x+3y≤40","4x−3y≤40","4xy≤40"],"a":1,"why":"Capacity is an upper limit."},{"q":"Foods X and Y provide 4 and 7 units of nutrient; at least 20 required.","o":["4x+7y≤20","4x−7y≥20","4x+7y≥20","4xy≥20"],"a":2,"why":"At least means greater than or equal."},{"q":"Food costs 4 and 9 per unit. Choose objective.","o":["Max Z=4x+9y","Min Z=4xy","Min Z=9x+4y","Min Z=4x+9y"],"a":3,"why":"Minimize total cost."},{"q":"At least 4 units of X must be produced.","o":["x≥4","x≤4","y≥4","x+y≤4"],"a":0,"why":"The minimum applies to X alone."},{"q":"For x=4, y=2, cost Z=4x+3y is?","o":["19","22","24","16"],"a":1,"why":"Substitute quantities into the objective."},{"q":"Products X and Y earn 5 and 8 per unit. Formulate profit objective.","o":["Min Z=5x+8y","Max Z=5xy","Max Z=5x+8y","Max Z=8x+5y"],"a":2,"why":"Multiply unit profit by quantity and sum."},{"q":"Each X needs 5 hours and Y needs 3 hours; capacity 40 hours.","o":["5x+3y≥40","5x−3y≤40","5xy≤40","5x+3y≤40"],"a":3,"why":"Capacity is an upper limit."},{"q":"Foods X and Y provide 5 and 7 units of nutrient; at least 20 required.","o":["5x+7y≥20","5x+7y≤20","5x−7y≥20","5xy≥20"],"a":0,"why":"At least means greater than or equal."},{"q":"Food costs 5 and 9 per unit. Choose objective.","o":["Max Z=5x+9y","Min Z=5x+9y","Min Z=5xy","Min Z=9x+5y"],"a":1,"why":"Minimize total cost."},{"q":"At least 5 units of X must be produced.","o":["x≤5","y≥5","x≥5","x+y≤5"],"a":2,"why":"The minimum applies to X alone."},{"q":"For x=5, y=2, cost Z=4x+3y is?","o":["23","28","20","26"],"a":3,"why":"Substitute quantities into the objective."},{"q":"Products X and Y earn 6 and 8 per unit. Formulate profit objective.","o":["Max Z=6x+8y","Min Z=6x+8y","Max Z=6xy","Max Z=8x+6y"],"a":0,"why":"Multiply unit profit by quantity and sum."},{"q":"Each X needs 6 hours and Y needs 3 hours; capacity 40 hours.","o":["6x+3y≥40","6x+3y≤40","6x−3y≤40","6xy≤40"],"a":1,"why":"Capacity is an upper limit."},{"q":"Foods X and Y provide 6 and 7 units of nutrient; at least 20 required.","o":["6x+7y≤20","6x−7y≥20","6x+7y≥20","6xy≥20"],"a":2,"why":"At least means greater than or equal."},{"q":"Food costs 6 and 9 per unit. Choose objective.","o":["Max Z=6x+9y","Min Z=6xy","Min Z=9x+6y","Min Z=6x+9y"],"a":3,"why":"Minimize total cost."},{"q":"At least 6 units of X must be produced.","o":["x≥6","x≤6","y≥6","x+y≤6"],"a":0,"why":"The minimum applies to X alone."},{"q":"For x=6, y=2, cost Z=4x+3y is?","o":["27","30","32","24"],"a":1,"why":"Substitute quantities into the objective."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Production profit','Diet minimum cost','Production with minimum output','Cost with capacity limits'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=+mode.value,defs=m===1?[3,5,2,1,8,1,3,9]:[3,5,1,2,12,2,1,12];fields=['Unit objective X','Unit objective Y','Constraint 1 X','Constraint 1 Y','Limit 1','Constraint 2 X','Constraint 2 Y','Limit 2',...(m===2?['Minimum X','Minimum Y']:[])].map((name,j)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=defs[j]??1;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},v=fields.map(i=>Number(i.value)),m=+mode.value;if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&z>=0&&z<=100)){line('Use nonnegative finite inputs from 0 to 100.');return}const [p,q,a,b,c,d,e,f,lx=0,ly=0]=v,diet=m===1,min=diet||m===3,sign=diet?-1:1;if((!diet&&(a+d===0||b+e===0))||(diet&&((a+b===0&&c>0)||(d+e===0&&f>0)))){line('Unsupported unbounded capacity or impossible nutrient requirement.');return}const C=[[sign*a,sign*b,sign*c],[sign*d,sign*e,sign*f],[-1,0,-lx],[0,-1,-ly]],fmt=z=>Number(z.toPrecision(8)).toString(),ok=([x,y])=>C.every(([u,w,k])=>u*x+w*y<=k+1e-8*Math.max(1,Math.abs(k))),pts=[];line('Step 1: x,y are quantities of '+(diet?'foods':'products')+' X and Y.');line('Step 2: '+(min?'Minimize cost':'Maximize profit')+' Z='+p+'x+'+q+'y');line('Step 3: '+a+'x+'+b+'y '+(diet?'≥':'≤')+' '+c+'; '+d+'x+'+e+'y '+(diet?'≥':'≤')+' '+f+'; x≥'+lx+', y≥'+ly);for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const [u,w,k]=C[i],[s,t,l]=C[j],det=u*t-w*s;if(!det)continue;const P=[(k*t-w*l)/det,(u*l-k*s)/det];if(P.every(Number.isFinite)&&ok(P)&&!pts.some(Q=>Math.hypot(P[0]-Q[0],P[1]-Q[1])<1e-9))pts.push(P)}if(!pts.length){line('No feasible solution.');return}const val=([x,y])=>p*x+q*y,best=pts.reduce((A,B)=>(min?val(B)<val(A):val(B)>val(A))?B:A),z=val(best);line('Step 4: evaluate feasible vertices.');pts.forEach(P=>line('('+P.map(fmt).join(', ')+'): Z='+fmt(val(P))));line('Optimal value '+fmt(z)+' at ('+best.map(fmt).join(', ')+')');line('Constraint slacks: '+C.map(([u,w,k])=>fmt(k-u*best[0]-w*best[1])).join(', '));if(diet)line('Feasible region is unbounded; nonnegative costs ensure a finite minimum.');const X=Math.max(1,...pts.map(P=>P[0]))*1.3,Y=Math.max(1,...pts.map(P=>P[1]))*1.3;let sample=min?Infinity:-Infinity,count=0;for(let i=0;i<=80;i++)for(let j=0;j<=80;j++){const P=[X*i/80,Y*j/80];if(ok(P)){count++;sample=min?Math.min(sample,val(P)):Math.max(sample,val(P))}}line('Grid check: '+count+' feasible samples; '+(count?fmt(sample):'no sampled feasible point')+' (approximate).');let poly=[[0,0],[X,0],[X,Y],[0,Y]];for(const [u,w,k] of C){const next=[];for(let i=0;i<poly.length;i++){const A=poly[i],B=poly[(i+1)%poly.length],fa=u*A[0]+w*A[1]-k,fb=u*B[0]+w*B[1]-k;if(fa<=0)next.push(A);if((fa<=0)!==(fb<=0)){const t=fa/(fa-fb);next.push(A.map((z,j)=>z+t*(B[j]-z)))}}poly=next}const xy=([x,y])=>[30+260*x/X,170-145*y/Y],ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 200');svg.setAttribute('role','img');svg.setAttribute('aria-label','Feasible region and constraints');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}el('path',{d:'M30 25 V170 H290',stroke:'currentColor',fill:'none'});el('text',{x:295,y:175,fill:'currentColor'},'x');el('text',{x:18,y:20,fill:'currentColor'},'y');el('polygon',{points:poly.map(P=>xy(P).join(',')).join(' '),fill:'#86efac','fill-opacity':.4,stroke:'#16a34a'});C.forEach(([u,w,k],i)=>{const hits=[];if(w)hits.push([0,k/w],[X,(k-u*X)/w]);if(u)hits.push([k/u,0],[(k-w*Y)/u,Y]);const H=hits.filter(P=>P[0]>=0&&P[0]<=X&&P[1]>=0&&P[1]<=Y);if(H.length>=2){const [x1,y1]=xy(H[0]),[x2,y2]=xy(H[H.length-1]);el('line',{x1,y1,x2,y2,stroke:['#2563eb','#9333ea','#64748b','#64748b'][i],'stroke-width':2})}});const [x,y]=xy(best);el('circle',{cx:x,cy:y,r:5,fill:'#dc2626'});el('text',{x:x+7,y:y-7,fill:'#dc2626','font-size':11},'Optimum');out.append(svg);if(diet)line('Shading is clipped to the displayed window; region continues beyond it.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12LPForm={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
