/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-parallel-and-perpendicular-lines","title":"Parallel and Perpendicular Lines","chapter":"Straight Lines","cards":[["Parallel lines","Equal finite slopes give parallel or coincident lines. For general equations, A₁B₂−A₂B₁=0. Distinguish coincident lines by proportional constants."],["Perpendicular lines","Finite nonzero slopes satisfy m₁m₂=−1. General equations satisfy A₁A₂+B₁B₂=0, including horizontal and vertical lines."],["Equations and intersections","Through (p,q), a parallel line is A(x−p)+B(y−q)=0; a perpendicular line is −B(x−p)+A(y−q)=0. Solve simultaneous equations for a unique intersection when the determinant is nonzero."]]}];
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
function build(id){if(id!=="class11-parallel-and-perpendicular-lines")throw Error('Unknown topic');return [{"q":"Find the slope of a line parallel to y=2x+1.","o":["2","3","1","4"],"a":0,"why":"Parallel nonvertical lines have equal slopes."},{"q":"Find the slope perpendicular to y=x/2+1.","o":["-1","-2","-3","0"],"a":1,"why":"Perpendicular finite slopes have product −1."},{"q":"Find the y-intercept of the line parallel to y=2x+1 through (1,2).","o":["1","-1","0","2"],"a":2,"why":"Substitute the point into y=2x+c."},{"q":"Find the x-coordinate of the intersection of x=2 and y=3.","o":["3","1","4","2"],"a":3,"why":"The vertical line fixes x."},{"q":"Find the slope of a line perpendicular to x=2.","o":["0","1","-1","2"],"a":0,"why":"A horizontal line is perpendicular to a vertical line."},{"q":"For the line 2x+2y=4, find the constant D so that 4x+4y=D is coincident.","o":["9","8","7","10"],"a":1,"why":"Multiply every coefficient by two."},{"q":"Find the slope of a line parallel to y=3x+1.","o":["4","2","3","5"],"a":2,"why":"Parallel nonvertical lines have equal slopes."},{"q":"Find the slope perpendicular to y=x/3+1.","o":["-2","-4","-1","-3"],"a":3,"why":"Perpendicular finite slopes have product −1."},{"q":"Find the y-intercept of the line parallel to y=2x+1 through (1,3).","o":["1","2","0","3"],"a":0,"why":"Substitute the point into y=2x+c."},{"q":"Find the x-coordinate of the intersection of x=3 and y=3.","o":["4","3","2","5"],"a":1,"why":"The vertical line fixes x."},{"q":"Find the slope of a line perpendicular to x=3.","o":["1","-1","0","2"],"a":2,"why":"A horizontal line is perpendicular to a vertical line."},{"q":"For the line 3x+2y=4, find the constant D so that 6x+4y=D is coincident.","o":["9","7","10","8"],"a":3,"why":"Multiply every coefficient by two."},{"q":"Find the slope of a line parallel to y=4x+1.","o":["4","5","3","6"],"a":0,"why":"Parallel nonvertical lines have equal slopes."},{"q":"Find the slope perpendicular to y=x/4+1.","o":["-3","-4","-5","-2"],"a":1,"why":"Perpendicular finite slopes have product −1."},{"q":"Find the y-intercept of the line parallel to y=2x+1 through (1,4).","o":["3","1","2","4"],"a":2,"why":"Substitute the point into y=2x+c."},{"q":"Find the x-coordinate of the intersection of x=4 and y=3.","o":["5","3","6","4"],"a":3,"why":"The vertical line fixes x."},{"q":"Find the slope of a line perpendicular to x=4.","o":["0","1","-1","2"],"a":0,"why":"A horizontal line is perpendicular to a vertical line."},{"q":"For the line 4x+2y=4, find the constant D so that 8x+4y=D is coincident.","o":["9","8","7","10"],"a":1,"why":"Multiply every coefficient by two."},{"q":"Find the slope of a line parallel to y=5x+1.","o":["6","4","5","7"],"a":2,"why":"Parallel nonvertical lines have equal slopes."},{"q":"Find the slope perpendicular to y=x/5+1.","o":["-4","-6","-3","-5"],"a":3,"why":"Perpendicular finite slopes have product −1."},{"q":"Find the y-intercept of the line parallel to y=2x+1 through (1,5).","o":["3","4","2","5"],"a":0,"why":"Substitute the point into y=2x+c."},{"q":"Find the x-coordinate of the intersection of x=5 and y=3.","o":["6","5","4","7"],"a":1,"why":"The vertical line fixes x."},{"q":"Find the slope of a line perpendicular to x=5.","o":["1","-1","0","2"],"a":2,"why":"A horizontal line is perpendicular to a vertical line."},{"q":"For the line 5x+2y=4, find the constant D so that 10x+4y=D is coincident.","o":["9","7","10","8"],"a":3,"why":"Multiply every coefficient by two."},{"q":"Find the slope of a line parallel to y=6x+1.","o":["6","7","5","8"],"a":0,"why":"Parallel nonvertical lines have equal slopes."},{"q":"Find the slope perpendicular to y=x/6+1.","o":["-5","-6","-7","-4"],"a":1,"why":"Perpendicular finite slopes have product −1."},{"q":"Find the y-intercept of the line parallel to y=2x+1 through (1,6).","o":["5","3","4","6"],"a":2,"why":"Substitute the point into y=2x+c."},{"q":"Find the x-coordinate of the intersection of x=6 and y=3.","o":["7","5","8","6"],"a":3,"why":"The vertical line fixes x."},{"q":"Find the slope of a line perpendicular to x=6.","o":["0","1","-1","2"],"a":0,"why":"A horizontal line is perpendicular to a vertical line."},{"q":"For the line 6x+2y=4, find the constant D so that 12x+4y=D is coincident.","o":["9","8","7","10"],"a":1,"why":"Multiply every coefficient by two."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Parallel through point','Perpendicular through point','Compare two lines'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value] of [['A',2],['B',-1],['C',1],['Point x',2],['Point y',3],['Second A',1],['Second B',2],['Second C',-4]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=-20;input.max=20;input.step=1;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fmt=v=>Number(v.toFixed(5)).toString();function calculate(){out.replaceChildren();const m=Number(modes.value),v=inputs.map(x=>Number(x.value)),[A,B,C,x,y]=v;let [D,E,F]=v.slice(5);for(let i=3;i<8;i++)root.children[i].hidden=m===2?i<5:i>=5;const used=m===2?[0,1,2,5,6,7]:[0,1,2,3,4];const add=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(used.some(i=>!inputs[i].value.trim()||!Number.isInteger(v[i])||Math.abs(v[i])>20)||(!A&&!B)||(m===2&&!D&&!E)){add('Enter integers from −20 to 20. Each line needs a nonzero normal.');return}if(m!==2){D=m===0?A:-B;E=m===0?B:A;F=-D*x-E*y;add('Substitute point ('+x+', '+y+'): C₂ = −('+D+' × '+x+' + '+E+' × '+y+') = '+F)}const det=A*E-B*D,dot=A*D+B*E,coincident=!det&&A*F===D*C&&B*F===E*C;add('Line 1: '+A+'x + ('+B+')y + ('+C+') = 0');add('Line 2: '+D+'x + ('+E+')y + ('+F+') = 0');add('Slopes: '+(B?fmt(-A/B):'undefined')+' and '+(E?fmt(-D/E):'undefined'));add('Determinant = '+A+' × '+E+' − '+B+' × '+D+' = '+det);add('Normal dot product = '+A+' × '+D+' + '+B+' × '+E+' = '+dot);add(coincident?'Coincident lines':!det?'Distinct parallel lines':!dot?'Perpendicular lines':'Intersecting lines');let ix=0,iy=0;if(det){ix=(B*F-C*E)/det;iy=(C*D-A*F)/det;add('Intersection x = (B₁C₂−C₁B₂)/det = '+fmt(ix));add('Intersection y = (C₁A₂−A₁C₂)/det = '+fmt(iy))}else add(coincident?'Infinitely many intersections':'No intersection');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 340');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Comparison of straight lines');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z},R=Math.max(10,1.2*Math.abs(ix),1.2*Math.abs(iy),1.2*Math.abs(C)/Math.hypot(A,B),1.2*Math.abs(F)/Math.hypot(D,E),m===2?0:1.2*Math.max(Math.abs(x),Math.abs(y))),X=x=>170+150*x/R,Y=y=>170-150*y/R;for(let i=-10;i<=10;i++){el('line',{x1:X(i*R/10),x2:X(i*R/10),y1:20,y2:320,stroke:'#94a3b8','stroke-opacity':i===0?1:.2});el('line',{x1:20,x2:320,y1:Y(i*R/10),y2:Y(i*R/10),stroke:'#94a3b8','stroke-opacity':i===0?1:.2})}function plot(a,b,c,color,dash){const L=Math.hypot(a,b),px=-c*a/(L*L),py=-c*b/(L*L),u=b/L,w=-a/L;let l=-Infinity,r=Infinity;for(const [z,j] of [[px,u],[py,w]])if(j){const s=(-R-z)/j,t=(R-z)/j;l=Math.max(l,Math.min(s,t));r=Math.min(r,Math.max(s,t))}if(l<=r)el('line',{x1:X(px+l*u),y1:Y(py+l*w),x2:X(px+r*u),y2:Y(py+r*w),stroke:color,'stroke-width':3,'stroke-dasharray':dash})}plot(A,B,C,'#2563eb','none');plot(D,E,F,'#9333ea',coincident?'5 4':'none');if(det)el('circle',{cx:X(ix),cy:Y(iy),r:5,fill:'#16a34a'});if(m!==2)el('circle',{cx:X(x),cy:Y(y),r:4,fill:'#9333ea'});out.append(svg);add('Blue: first line; purple: second line. Axis range ±'+fmt(R));}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11ParallelPerpendicular={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
