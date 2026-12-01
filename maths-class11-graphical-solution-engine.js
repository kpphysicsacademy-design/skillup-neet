/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-graphical-solution","title":"Graphical Solution","chapter":"Linear Inequalities","cards":[["Common feasible region","Graph each inequality and retain only the points satisfying every constraint. Solid boundaries are included for non-strict inequalities."],["Boundary intersections and corners","Solve pairs of boundary equations simultaneously. Keep an intersection as a feasible corner only if it satisfies every inequality."],["Types of feasible regions","A feasible region is bounded if it fits inside a finite disk, unbounded if it extends indefinitely, and empty if no point satisfies all constraints."]]}];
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
function build(id){if(id!=="class11-graphical-solution")throw Error('Unknown topic');return [{"q":"For x≥0, y≥0, x+y≤2, what is the nonzero x-axis corner?","o":["(2, 0)","(0, 2)","(2, 2)","(−2, 0)"],"a":0,"why":"Set y=0 on the sloping boundary."},{"q":"Classify x≥0, y≥0, x+y≤2.","o":["Unbounded","Bounded nonempty","Empty","Entire plane"],"a":1,"why":"The three boundaries enclose a triangle."},{"q":"Classify x≥2, x≤1.","o":["Bounded nonempty","Unbounded nonempty","Empty","Entire plane"],"a":2,"why":"No x satisfies both bounds."},{"q":"Classify x≥2, y≥0.","o":["Empty","Bounded triangle","Single point","Unbounded nonempty"],"a":3,"why":"Both coordinates can increase without limit."},{"q":"Find the intersection of x=2 and y=3.","o":["(2, 3)","(3, 2)","(0, 2)","(2, 0)"],"a":0,"why":"Both boundary equations must hold."},{"q":"Which point satisfies x≥0, y≥0 and x+y≤2?","o":["(2, 1)","(0, 2)","(−1, 2)","(0, 3)"],"a":1,"why":"Substitute into every inequality."},{"q":"For x≥0, y≥0, x+y≤3, what is the nonzero x-axis corner?","o":["(0, 3)","(3, 3)","(3, 0)","(−3, 0)"],"a":2,"why":"Set y=0 on the sloping boundary."},{"q":"Classify x≥0, y≥0, x+y≤3.","o":["Unbounded","Empty","Entire plane","Bounded nonempty"],"a":3,"why":"The three boundaries enclose a triangle."},{"q":"Classify x≥3, x≤2.","o":["Empty","Bounded nonempty","Unbounded nonempty","Entire plane"],"a":0,"why":"No x satisfies both bounds."},{"q":"Classify x≥3, y≥0.","o":["Empty","Unbounded nonempty","Bounded triangle","Single point"],"a":1,"why":"Both coordinates can increase without limit."},{"q":"Find the intersection of x=3 and y=4.","o":["(4, 3)","(0, 3)","(3, 4)","(3, 0)"],"a":2,"why":"Both boundary equations must hold."},{"q":"Which point satisfies x≥0, y≥0 and x+y≤3?","o":["(3, 1)","(−1, 3)","(0, 4)","(0, 3)"],"a":3,"why":"Substitute into every inequality."},{"q":"For x≥0, y≥0, x+y≤4, what is the nonzero x-axis corner?","o":["(4, 0)","(0, 4)","(4, 4)","(−4, 0)"],"a":0,"why":"Set y=0 on the sloping boundary."},{"q":"Classify x≥0, y≥0, x+y≤4.","o":["Unbounded","Bounded nonempty","Empty","Entire plane"],"a":1,"why":"The three boundaries enclose a triangle."},{"q":"Classify x≥4, x≤3.","o":["Bounded nonempty","Unbounded nonempty","Empty","Entire plane"],"a":2,"why":"No x satisfies both bounds."},{"q":"Classify x≥4, y≥0.","o":["Empty","Bounded triangle","Single point","Unbounded nonempty"],"a":3,"why":"Both coordinates can increase without limit."},{"q":"Find the intersection of x=4 and y=5.","o":["(4, 5)","(5, 4)","(0, 4)","(4, 0)"],"a":0,"why":"Both boundary equations must hold."},{"q":"Which point satisfies x≥0, y≥0 and x+y≤4?","o":["(4, 1)","(0, 4)","(−1, 4)","(0, 5)"],"a":1,"why":"Substitute into every inequality."},{"q":"For x≥0, y≥0, x+y≤5, what is the nonzero x-axis corner?","o":["(0, 5)","(5, 5)","(5, 0)","(−5, 0)"],"a":2,"why":"Set y=0 on the sloping boundary."},{"q":"Classify x≥0, y≥0, x+y≤5.","o":["Unbounded","Empty","Entire plane","Bounded nonempty"],"a":3,"why":"The three boundaries enclose a triangle."},{"q":"Classify x≥5, x≤4.","o":["Empty","Bounded nonempty","Unbounded nonempty","Entire plane"],"a":0,"why":"No x satisfies both bounds."},{"q":"Classify x≥5, y≥0.","o":["Empty","Unbounded nonempty","Bounded triangle","Single point"],"a":1,"why":"Both coordinates can increase without limit."},{"q":"Find the intersection of x=5 and y=6.","o":["(6, 5)","(0, 5)","(5, 6)","(5, 0)"],"a":2,"why":"Both boundary equations must hold."},{"q":"Which point satisfies x≥0, y≥0 and x+y≤5?","o":["(5, 1)","(−1, 5)","(0, 6)","(0, 5)"],"a":3,"why":"Substitute into every inequality."},{"q":"For x≥0, y≥0, x+y≤6, what is the nonzero x-axis corner?","o":["(6, 0)","(0, 6)","(6, 6)","(−6, 0)"],"a":0,"why":"Set y=0 on the sloping boundary."},{"q":"Classify x≥0, y≥0, x+y≤6.","o":["Unbounded","Bounded nonempty","Empty","Entire plane"],"a":1,"why":"The three boundaries enclose a triangle."},{"q":"Classify x≥6, x≤5.","o":["Bounded nonempty","Unbounded nonempty","Empty","Entire plane"],"a":2,"why":"No x satisfies both bounds."},{"q":"Classify x≥6, y≥0.","o":["Empty","Bounded triangle","Single point","Unbounded nonempty"],"a":3,"why":"Both coordinates can increase without limit."},{"q":"Find the intersection of x=6 and y=7.","o":["(6, 7)","(7, 6)","(0, 6)","(6, 0)"],"a":0,"why":"Both boundary equations must hold."},{"q":"Which point satisfies x≥0, y≥0 and x+y≤6?","o":["(6, 1)","(0, 6)","(−1, 6)","(0, 7)"],"a":1,"why":"Substitute into every inequality."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Bounded triangle','Bounded rectangle','Unbounded region','Inconsistent system'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value] of [['Parameter p',4],['Parameter q',3]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=1;input.max=8;input.step=1;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')];function calculate(){out.replaceChildren();const [p,q]=inputs.map(x=>Number(x.value)),m=Number(modes.value);if(inputs.some(x=>!x.value.trim())||![p,q].every(x=>Number.isFinite(x)&&x>=1&&x<=8)){out.textContent='Enter parameters from 1 to 8.';return}const constraints=[[[-1,0,0],[0,-1,0],[1,1,p]],[[-1,0,0],[0,-1,0],[1,0,p],[0,1,q]],[[-1,0,-p],[0,-1,-q]],[[ -1,0,-p],[1,0,p-1]]][m],L=10,square=[[-L,-L],[L,-L],[L,L],[-L,L]],clip=(poly,[a,b,c])=>{const result=[];for(let i=0;i<poly.length;i++){const u=poly[i],v=poly[(i+1)%poly.length],g=a*u[0]+b*u[1]-c,h=a*v[0]+b*v[1]-c;if(g<=0)result.push(u);if((g<0&&h>0)||(g>0&&h<0)){const t=g/(g-h);result.push([u[0]+t*(v[0]-u[0]),u[1]+t*(v[1]-u[1])])}}return result},poly=constraints.reduce(clip,square),corners=[],f=n=>Number(n.toPrecision(7));for(let i=0;i<constraints.length;i++)for(let j=i+1;j<constraints.length;j++){const [a,b,c]=constraints[i],[d,e,f0]=constraints[j],det=a*e-b*d;if(!det)continue;const x=(c*e-b*f0)/det,y=(a*f0-c*d)/det;if(constraints.every(([u,v,w])=>u*x+v*y<=w+1e-9)&&!corners.some(([u,v])=>Math.abs(u-x)+Math.abs(v-y)<1e-9))corners.push([x,y])}const labels=[['x ≥ 0','y ≥ 0','x + y ≤ '+p],['x ≥ 0','y ≥ 0','x ≤ '+p,'y ≤ '+q],['x ≥ '+p,'y ≥ '+q],['x ≥ '+p,'x ≤ '+(p-1)]][m];for(const s of ['System: '+labels.join('; '),'Region: '+['Bounded triangle','Bounded rectangle','Unbounded nonempty','Empty (inconsistent)'][m],'Feasible corners: '+(corners.length?corners.map(([x,y])=>'('+f(x)+', '+f(y)+')').join(', '):'None'),'Solve boundary pairs and retain only points satisfying every inequality.']){const p=document.createElement('p');p.textContent=s;out.append(p)}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),X=x=>160+x*13,Y=y=>150-y*13;svg.setAttribute('viewBox','0 0 320 300');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Individual half-planes and common feasible region');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z};const polygon=(p,color,opacity)=>{if(p.length>=3)el('polygon',{points:p.map(([x,y])=>X(x)+','+Y(y)).join(' '),fill:color,'fill-opacity':opacity})};constraints.forEach((c,i)=>polygon(clip(square,c),['#60a5fa','#f59e0b','#a78bfa','#f472b6'][i],'.12'));polygon(poly,'#16a34a','.45');for(let i=-10;i<=10;i+=2){el('line',{x1:X(i),y1:Y(-L),x2:X(i),y2:Y(L),stroke:'#cbd5e1','stroke-width':'.5'});el('line',{x1:X(-L),y1:Y(i),x2:X(L),y2:Y(i),stroke:'#cbd5e1','stroke-width':'.5'});if(i){el('text',{x:X(i),y:162,'font-size':9,'text-anchor':'middle',fill:'currentColor'}).textContent=i;el('text',{x:155,y:Y(i)+3,'font-size':9,'text-anchor':'end',fill:'currentColor'}).textContent=i}}el('line',{x1:X(-L),y1:150,x2:X(L),y2:150,stroke:'#64748b'});el('line',{x1:160,y1:Y(-L),x2:160,y2:Y(L),stroke:'#64748b'});constraints.forEach(([a,b,c],i)=>{const pts=[];if(b)for(const x of [-L,L]){const y=(c-a*x)/b;if(Math.abs(y)<=L)pts.push([x,y])}if(a)for(const y of [-L,L]){const x=(c-b*y)/a;if(Math.abs(x)<=L&&!pts.some(p=>p[0]===x&&p[1]===y))pts.push([x,y])}if(pts.length>=2)el('line',{x1:X(pts[0][0]),y1:Y(pts[0][1]),x2:X(pts[1][0]),y2:Y(pts[1][1]),stroke:['#2563eb','#d97706','#7c3aed','#db2777'][i],'stroke-width':2})});corners.forEach(([x,y])=>{el('circle',{cx:X(x),cy:Y(y),r:4,fill:'#15803d'});el('text',{x:X(x)+5,y:Y(y)-7,'font-size':10,fill:'#15803d'}).textContent='('+f(x)+','+f(y)+')'});out.append(svg);const note=document.createElement('p');note.textContent='Green: common feasible region. Plot window is −10 to 10; an unbounded region continues beyond the window.';out.append(note);}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11GraphicalSolution={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
