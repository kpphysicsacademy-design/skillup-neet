/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-graphical-method-of-solving-lpp","title":"Graphical Method of Solving LPP","chapter":"Linear Programming","cards":[["Boundary and half-plane","Replace an inequality by equality to draw its boundary. Find intercepts and use a test point to select the correct half-plane."],["Feasible region","Intersect all half-planes including non-negativity. Solve pairs of boundary equations and retain only feasible intersections."],["Optimal solutions","Evaluate the objective at feasible vertices. On a bounded polygon, equal optimal values at adjacent vertices imply an optimal edge."]]}];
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
function build(id){if(id!=="class12-graphical-method-of-solving-lpp")throw Error('Unknown topic');return [{"q":"x-intercept of 2x+2y=8?","o":["4","0","8","5"],"a":0,"why":"Set y=0."},{"q":"Which side of x+y=2 satisfies x+y≤2?","o":["Opposite side","Side containing origin","Neither side","Both entire half-planes"],"a":1,"why":"Origin satisfies the inequality."},{"q":"Intersection of x=2 and x+y=5?","o":["(2,0)","(0,5)","(2,3)","(2,4)"],"a":2,"why":"Substitute x into the second equation."},{"q":"Maximum of Z=2x+y on x+y≤5, x,y≥0?","o":["5","11","0","10"],"a":3,"why":"The x-axis vertex gives the largest value."},{"q":"Minimum of Z=x+2y on x+y≤5, x,y≥0?","o":["0","5","10","2"],"a":0,"why":"Origin minimizes positive costs."},{"q":"Maximize Z=x+y subject to x+y≤2, x,y≥0. Optimal set?","o":["Origin only","Entire edge x+y=2","No feasible point","Entire feasible region"],"a":1,"why":"The objective is constant on the limiting edge."},{"q":"x-intercept of 3x+2y=12?","o":["0","12","4","5"],"a":2,"why":"Set y=0."},{"q":"Which side of x+y=3 satisfies x+y≤3?","o":["Opposite side","Neither side","Both entire half-planes","Side containing origin"],"a":3,"why":"Origin satisfies the inequality."},{"q":"Intersection of x=3 and x+y=6?","o":["(3,3)","(3,0)","(0,6)","(3,4)"],"a":0,"why":"Substitute x into the second equation."},{"q":"Maximum of Z=3x+y on x+y≤5, x,y≥0?","o":["5","15","16","0"],"a":1,"why":"The x-axis vertex gives the largest value."},{"q":"Minimum of Z=x+3y on x+y≤5, x,y≥0?","o":["5","15","0","3"],"a":2,"why":"Origin minimizes positive costs."},{"q":"Maximize Z=x+y subject to x+y≤3, x,y≥0. Optimal set?","o":["Origin only","No feasible point","Entire feasible region","Entire edge x+y=3"],"a":3,"why":"The objective is constant on the limiting edge."},{"q":"x-intercept of 4x+2y=16?","o":["4","0","16","5"],"a":0,"why":"Set y=0."},{"q":"Which side of x+y=4 satisfies x+y≤4?","o":["Opposite side","Side containing origin","Neither side","Both entire half-planes"],"a":1,"why":"Origin satisfies the inequality."},{"q":"Intersection of x=4 and x+y=7?","o":["(4,0)","(0,7)","(4,3)","(4,4)"],"a":2,"why":"Substitute x into the second equation."},{"q":"Maximum of Z=4x+y on x+y≤5, x,y≥0?","o":["5","21","0","20"],"a":3,"why":"The x-axis vertex gives the largest value."},{"q":"Minimum of Z=x+4y on x+y≤5, x,y≥0?","o":["0","5","20","4"],"a":0,"why":"Origin minimizes positive costs."},{"q":"Maximize Z=x+y subject to x+y≤4, x,y≥0. Optimal set?","o":["Origin only","Entire edge x+y=4","No feasible point","Entire feasible region"],"a":1,"why":"The objective is constant on the limiting edge."},{"q":"x-intercept of 5x+2y=20?","o":["0","20","4","5"],"a":2,"why":"Set y=0."},{"q":"Which side of x+y=5 satisfies x+y≤5?","o":["Opposite side","Neither side","Both entire half-planes","Side containing origin"],"a":3,"why":"Origin satisfies the inequality."},{"q":"Intersection of x=5 and x+y=8?","o":["(5,3)","(5,0)","(0,8)","(5,4)"],"a":0,"why":"Substitute x into the second equation."},{"q":"Maximum of Z=5x+y on x+y≤5, x,y≥0?","o":["5","25","26","0"],"a":1,"why":"The x-axis vertex gives the largest value."},{"q":"Minimum of Z=x+5y on x+y≤5, x,y≥0?","o":["5","25","0","5"],"a":2,"why":"Origin minimizes positive costs."},{"q":"Maximize Z=x+y subject to x+y≤5, x,y≥0. Optimal set?","o":["Origin only","No feasible point","Entire feasible region","Entire edge x+y=5"],"a":3,"why":"The objective is constant on the limiting edge."},{"q":"x-intercept of 6x+2y=24?","o":["4","0","24","5"],"a":0,"why":"Set y=0."},{"q":"Which side of x+y=6 satisfies x+y≤6?","o":["Opposite side","Side containing origin","Neither side","Both entire half-planes"],"a":1,"why":"Origin satisfies the inequality."},{"q":"Intersection of x=6 and x+y=9?","o":["(6,0)","(0,9)","(6,3)","(6,4)"],"a":2,"why":"Substitute x into the second equation."},{"q":"Maximum of Z=6x+y on x+y≤5, x,y≥0?","o":["5","31","0","30"],"a":3,"why":"The x-axis vertex gives the largest value."},{"q":"Minimum of Z=x+6y on x+y≤5, x,y≥0?","o":["0","5","30","6"],"a":0,"why":"Origin minimizes positive costs."},{"q":"Maximize Z=x+y subject to x+y≤6, x,y≥0. Optimal set?","o":["Origin only","Entire edge x+y=6","No feasible point","Entire feasible region"],"a":1,"why":"The objective is constant on the limiting edge."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Graphical maximization','Graphical minimization (minimum requirements)','Multiple optimal solutions','Graphical minimization (capacity limits)'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=+mode.value,defs=m===1?[3,5,2,1,8,1,3,9]:m===2?[1,2,1,2,12,2,1,12]:[3,5,1,2,12,2,1,12];fields=['Unit objective X','Unit objective Y','Constraint 1 X','Constraint 1 Y','Limit 1','Constraint 2 X','Constraint 2 Y','Limit 2',...(m===2?['Minimum X','Minimum Y']:[])].map((name,j)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=defs[j]??1;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},v=fields.map(i=>Number(i.value)),m=+mode.value;if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&z>=0&&z<=100)){line('Use nonnegative finite inputs from 0 to 100.');return}const [p,q,a,b,c,d,e,f,lx=0,ly=0]=v,diet=m===1,min=diet||m===3,sign=diet?-1:1;if((!diet&&(a+d===0||b+e===0))||(diet&&((a+b===0&&c>0)||(d+e===0&&f>0)))){line('Unsupported unbounded capacity or impossible nutrient requirement.');return}const C=[[sign*a,sign*b,sign*c],[sign*d,sign*e,sign*f],[-1,0,-lx],[0,-1,-ly]],fmt=z=>Number(z.toPrecision(8)).toString(),ok=([x,y])=>C.every(([u,w,k])=>u*x+w*y<=k+1e-8*Math.max(1,Math.abs(k))),pts=[];line('Step 1: x,y are quantities of '+(diet?'foods':'products')+' X and Y.');line('Step 2: '+(min?'Minimize cost':'Maximize profit')+' Z='+p+'x+'+q+'y');line('Step 3: '+a+'x+'+b+'y '+(diet?'≥':'≤')+' '+c+'; '+d+'x+'+e+'y '+(diet?'≥':'≤')+' '+f+'; x≥'+lx+', y≥'+ly);for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const [u,w,k]=C[i],[s,t,l]=C[j],det=u*t-w*s;if(!det)continue;const P=[(k*t-w*l)/det,(u*l-k*s)/det];if(P.every(Number.isFinite)&&ok(P)&&!pts.some(Q=>Math.hypot(P[0]-Q[0],P[1]-Q[1])<1e-9))pts.push(P)}if(!pts.length){line('No feasible solution.');return}const val=([x,y])=>p*x+q*y,best=pts.reduce((A,B)=>(min?val(B)<val(A):val(B)>val(A))?B:A),z=val(best);line('Step 4: draw boundary lines and shade the common half-plane.');[[a,b,c],[d,e,f]].forEach(([u,w,k],i)=>line('Boundary '+(i+1)+': x-intercept '+(u?fmt(k/u):'not unique')+'; y-intercept '+(w?fmt(k/w):'not unique')));line('Step 5: evaluate feasible intersections.');pts.forEach(P=>line('('+P.map(fmt).join(', ')+'): Z='+fmt(val(P))));const ties=pts.filter(P=>Math.abs(val(P)-z)<=1e-8*Math.max(1,Math.abs(z)));line('Optimal value '+fmt(z)+' at '+ties.map(P=>'('+P.map(fmt).join(', ')+')').join('; '));if(ties.length>1)line('Multiple optimal solutions: every convex combination of these optimal vertices is optimal.');line('Constraint slacks: '+C.map(([u,w,k])=>fmt(k-u*best[0]-w*best[1])).join(', '));if(diet)line('Feasible region is unbounded; nonnegative costs ensure a finite minimum.');const X=Math.max(1,...pts.map(P=>P[0]))*1.3,Y=Math.max(1,...pts.map(P=>P[1]))*1.3;let sample=min?Infinity:-Infinity,count=0;for(let i=0;i<=80;i++)for(let j=0;j<=80;j++){const P=[X*i/80,Y*j/80];if(ok(P)){count++;sample=min?Math.min(sample,val(P)):Math.max(sample,val(P))}}line('Grid check: '+count+' feasible samples; '+(count?fmt(sample):'no sampled feasible point')+' (approximate).');let poly=[[0,0],[X,0],[X,Y],[0,Y]];for(const [u,w,k] of C){const next=[];for(let i=0;i<poly.length;i++){const A=poly[i],B=poly[(i+1)%poly.length],fa=u*A[0]+w*A[1]-k,fb=u*B[0]+w*B[1]-k;if(fa<=0)next.push(A);if((fa<=0)!==(fb<=0)){const t=fa/(fa-fb);next.push(A.map((z,j)=>z+t*(B[j]-z)))}}poly=next}const xy=([x,y])=>[30+260*x/X,170-145*y/Y],ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 200');svg.setAttribute('role','img');svg.setAttribute('aria-label','Feasible region and constraints');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}el('path',{d:'M30 25 V170 H290',stroke:'currentColor',fill:'none'});el('text',{x:295,y:175,fill:'currentColor'},'x');el('text',{x:18,y:20,fill:'currentColor'},'y');el('polygon',{points:poly.map(P=>xy(P).join(',')).join(' '),fill:'#86efac','fill-opacity':.4,stroke:'#16a34a'});C.forEach(([u,w,k],i)=>{const hits=[];if(w)hits.push([0,k/w],[X,(k-u*X)/w]);if(u)hits.push([k/u,0],[(k-w*Y)/u,Y]);const H=hits.filter(P=>P[0]>=0&&P[0]<=X&&P[1]>=0&&P[1]<=Y);if(H.length>=2){const [x1,y1]=xy(H[0]),[x2,y2]=xy(H[H.length-1]);el('line',{x1,y1,x2,y2,stroke:['#2563eb','#9333ea','#64748b','#64748b'][i],'stroke-width':2})}});const hits=[];if(q)hits.push([0,z/q],[X,(z-p*X)/q]);if(p)hits.push([z/p,0],[(z-q*Y)/p,Y]);const H=hits.filter(P=>P[0]>=0&&P[0]<=X&&P[1]>=0&&P[1]<=Y);if(H.length>=2){const [x1,y1]=xy(H[0]),[x2,y2]=xy(H[H.length-1]);el('line',{x1,y1,x2,y2,stroke:'#dc2626','stroke-dasharray':'5 3'})}ties.forEach(P=>{const [x,y]=xy(P);el('circle',{cx:x,cy:y,r:4,fill:'#dc2626'})});const [x,y]=xy(best);el('circle',{cx:x,cy:y,r:5,fill:'#dc2626'});el('text',{x:x+7,y:y-7,fill:'#dc2626','font-size':11},'Optimum');out.append(svg);if(diet)line('Shading is clipped to the displayed window; region continues beyond it.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12LPGraph={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
