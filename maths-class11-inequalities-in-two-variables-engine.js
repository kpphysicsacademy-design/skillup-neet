/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-inequalities-in-two-variables","title":"Inequalities in Two Variables","chapter":"Linear Inequalities","cards":[["Boundary and intercepts","Replace the inequality with ax+by=c. Set y=0 for the x-intercept when a≠0; set x=0 for the y-intercept when b≠0."],["Test points and half-planes","Substitute a point into the inequality. Shade the half-plane where it is true. A point on the boundary cannot distinguish the two sides."],["Solid and dashed boundaries","≤ and ≥ include the boundary, so draw a solid line. < and > exclude it, so draw a dashed line. If a=b=0, the solution is either the entire plane or empty."]]}];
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
function build(id){if(id!=="class11-inequalities-in-two-variables")throw Error('Unknown topic');return [{"q":"Find the x-intercept of the boundary 2x + 2y = 6.","o":["(3, 0)","(0, 3)","(2, 0)","(−3, 0)"],"a":0,"why":"Set y=0 and divide by the x coefficient."},{"q":"Which point satisfies x + y ≤ 2?","o":["(3, 0)","(2, 0)","(0, 3)","(2, 1)"],"a":1,"why":"Substitute both coordinates and compare their sum with the right side."},{"q":"Which boundary and region represent y > 2x + 1?","o":["Solid, above","Dashed, below","Dashed, above","Solid, below"],"a":2,"why":"Strict inequality excludes the boundary; y greater than the line means above."},{"q":"Find the x-intercept of the boundary 3x + 2y = 9.","o":["(0, 3)","(2, 0)","(−3, 0)","(3, 0)"],"a":3,"why":"Set y=0 and divide by the x coefficient."},{"q":"Which point satisfies x + y ≤ 3?","o":["(3, 0)","(4, 0)","(0, 4)","(3, 1)"],"a":0,"why":"Substitute both coordinates and compare their sum with the right side."},{"q":"Which boundary and region represent y > 3x + 1?","o":["Solid, above","Dashed, above","Dashed, below","Solid, below"],"a":1,"why":"Strict inequality excludes the boundary; y greater than the line means above."},{"q":"Find the x-intercept of the boundary 4x + 2y = 12.","o":["(0, 3)","(2, 0)","(3, 0)","(−3, 0)"],"a":2,"why":"Set y=0 and divide by the x coefficient."},{"q":"Which point satisfies x + y ≤ 4?","o":["(5, 0)","(0, 5)","(4, 1)","(4, 0)"],"a":3,"why":"Substitute both coordinates and compare their sum with the right side."},{"q":"Which boundary and region represent y > 4x + 1?","o":["Dashed, above","Solid, above","Dashed, below","Solid, below"],"a":0,"why":"Strict inequality excludes the boundary; y greater than the line means above."},{"q":"Find the x-intercept of the boundary 5x + 2y = 15.","o":["(0, 3)","(3, 0)","(2, 0)","(−3, 0)"],"a":1,"why":"Set y=0 and divide by the x coefficient."},{"q":"Which point satisfies x + y ≤ 5?","o":["(6, 0)","(0, 6)","(5, 0)","(5, 1)"],"a":2,"why":"Substitute both coordinates and compare their sum with the right side."},{"q":"Which boundary and region represent y > 5x + 1?","o":["Solid, above","Dashed, below","Solid, below","Dashed, above"],"a":3,"why":"Strict inequality excludes the boundary; y greater than the line means above."},{"q":"Find the x-intercept of the boundary 6x + 2y = 18.","o":["(3, 0)","(0, 3)","(2, 0)","(−3, 0)"],"a":0,"why":"Set y=0 and divide by the x coefficient."},{"q":"Which point satisfies x + y ≤ 6?","o":["(7, 0)","(6, 0)","(0, 7)","(6, 1)"],"a":1,"why":"Substitute both coordinates and compare their sum with the right side."},{"q":"Which boundary and region represent y > 6x + 1?","o":["Solid, above","Dashed, below","Dashed, above","Solid, below"],"a":2,"why":"Strict inequality excludes the boundary; y greater than the line means above."},{"q":"Find the x-intercept of the boundary 7x + 2y = 21.","o":["(0, 3)","(2, 0)","(−3, 0)","(3, 0)"],"a":3,"why":"Set y=0 and divide by the x coefficient."},{"q":"Which point satisfies x + y ≤ 7?","o":["(7, 0)","(8, 0)","(0, 8)","(7, 1)"],"a":0,"why":"Substitute both coordinates and compare their sum with the right side."},{"q":"Which boundary and region represent y > 7x + 1?","o":["Solid, above","Dashed, above","Dashed, below","Solid, below"],"a":1,"why":"Strict inequality excludes the boundary; y greater than the line means above."},{"q":"Find the x-intercept of the boundary 8x + 2y = 24.","o":["(0, 3)","(2, 0)","(3, 0)","(−3, 0)"],"a":2,"why":"Set y=0 and divide by the x coefficient."},{"q":"Which point satisfies x + y ≤ 8?","o":["(9, 0)","(0, 9)","(8, 1)","(8, 0)"],"a":3,"why":"Substitute both coordinates and compare their sum with the right side."},{"q":"Which boundary and region represent y > 8x + 1?","o":["Dashed, above","Solid, above","Dashed, below","Solid, below"],"a":0,"why":"Strict inequality excludes the boundary; y greater than the line means above."},{"q":"Find the x-intercept of the boundary 9x + 2y = 27.","o":["(0, 3)","(3, 0)","(2, 0)","(−3, 0)"],"a":1,"why":"Set y=0 and divide by the x coefficient."},{"q":"Which point satisfies x + y ≤ 9?","o":["(10, 0)","(0, 10)","(9, 0)","(9, 1)"],"a":2,"why":"Substitute both coordinates and compare their sum with the right side."},{"q":"Which boundary and region represent y > 9x + 1?","o":["Solid, above","Dashed, below","Solid, below","Dashed, above"],"a":3,"why":"Strict inequality excludes the boundary; y greater than the line means above."},{"q":"Find the x-intercept of the boundary 10x + 2y = 30.","o":["(3, 0)","(0, 3)","(2, 0)","(−3, 0)"],"a":0,"why":"Set y=0 and divide by the x coefficient."},{"q":"Which point satisfies x + y ≤ 10?","o":["(11, 0)","(10, 0)","(0, 11)","(10, 1)"],"a":1,"why":"Substitute both coordinates and compare their sum with the right side."},{"q":"Which boundary and region represent y > 10x + 1?","o":["Solid, above","Dashed, below","Dashed, above","Solid, below"],"a":2,"why":"Strict inequality excludes the boundary; y greater than the line means above."},{"q":"Find the x-intercept of the boundary 11x + 2y = 33.","o":["(0, 3)","(2, 0)","(−3, 0)","(3, 0)"],"a":3,"why":"Set y=0 and divide by the x coefficient."},{"q":"Which point satisfies x + y ≤ 11?","o":["(11, 0)","(12, 0)","(0, 12)","(11, 1)"],"a":0,"why":"Substitute both coordinates and compare their sum with the right side."},{"q":"Which boundary and region represent y > 11x + 1?","o":["Solid, above","Dashed, above","Dashed, below","Solid, below"],"a":1,"why":"Strict inequality excludes the boundary; y greater than the line means above."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();for(const [name,value] of [['Coefficient a',1],['Coefficient b',1],['Right side c',4],['Test point x',0],['Test point y',0]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.step='any';input.value=value;label.append(input);root.append(label)}const ops=['<','≤','>','≥'];ops.forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent='ax + by '+name+' c';modes.append(o)});modes.value='1';const inputs=[...root.querySelectorAll('input')];function calculate(){out.replaceChildren();const [a,b,c,x,y]=inputs.map(x=>Number(x.value)),m=Number(modes.value);if(inputs.some(x=>!x.value.trim())||![a,b,c,x,y].every(x=>Number.isFinite(x)&&Math.abs(x)<=10000)){out.textContent='Enter finite values between −10000 and 10000.';return}const f=n=>Number(n.toPrecision(7)),test=v=>[v<c,v<=c,v>c,v>=c][m],lhs=a*x+b*y,zero=a===0&&b===0,closed=m%2===1;for(const s of ['Inequality: '+a+'x + ('+b+')y '+ops[m]+' '+c,zero?'Constant inequality: '+(test(0)?'Entire plane':'Empty solution'):'Boundary: '+a+'x + ('+b+')y = '+c+'; '+(closed?'solid':'dashed'),'X-axis intersection: '+(a?'('+f(c/a)+', 0)':c===0?'entire x-axis':'none')+'; Y-axis intersection: '+(b?'(0, '+f(c/b)+')':c===0?'entire y-axis':'none'),'Test point ('+x+', '+y+'): ax+by = '+f(lhs)+'; '+(test(lhs)?'satisfies':'does not satisfy')+' inequality']){const p=document.createElement('p');p.textContent=s;out.append(p)}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),L=10,X=x=>160+x*13,Y=y=>150-y*13;svg.setAttribute('viewBox','0 0 320 300');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Shaded solution half-plane from −10 to 10 on each axis');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z};const square=[[-L,-L],[L,-L],[L,L],[-L,L]],g=p=>(m<2?1:-1)*(a*p[0]+b*p[1]-c),poly=[],cross=[];if(zero){if(test(0))poly.push(...square)}else for(let i=0;i<4;i++){const p=square[i],q=square[(i+1)%4],u=g(p),v=g(q);if(u<=0)poly.push(p);if((u<0&&v>0)||(u>0&&v<0)){const t=u/(u-v),r=[p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])];poly.push(r);cross.push(r)}if(u===0)cross.push(p)}if(poly.length>=3)el('polygon',{points:poly.map(p=>X(p[0])+','+Y(p[1])).join(' '),fill:'#bfdbfe','fill-opacity':'.7'});for(let i=-10;i<=10;i+=2){el('line',{x1:X(i),y1:Y(-L),x2:X(i),y2:Y(L),stroke:'#cbd5e1','stroke-width':'.5'});el('line',{x1:X(-L),y1:Y(i),x2:X(L),y2:Y(i),stroke:'#cbd5e1','stroke-width':'.5'});if(i!==0){el('text',{x:X(i),y:162,'font-size':9,'text-anchor':'middle',fill:'currentColor'}).textContent=i;el('text',{x:155,y:Y(i)+3,'font-size':9,'text-anchor':'end',fill:'currentColor'}).textContent=i}}el('line',{x1:X(-L),y1:150,x2:X(L),y2:150,stroke:'#64748b'});el('line',{x1:160,y1:Y(-L),x2:160,y2:Y(L),stroke:'#64748b'});if(cross.length>=2)el('line',{x1:X(cross[0][0]),y1:Y(cross[0][1]),x2:X(cross[1][0]),y2:Y(cross[1][1]),stroke:'#2563eb','stroke-width':2,'stroke-dasharray':closed?'none':'5 4'});if(Math.abs(x)<=L&&Math.abs(y)<=L)el('circle',{cx:X(x),cy:Y(y),r:5,fill:test(lhs)?'#15803d':'#dc2626'});out.append(svg);const note=document.createElement('p');note.textContent='Blue shading: solution region. Green test point: satisfies; red: does not satisfy. Plot window: −10 to 10.';out.append(note);svg.addEventListener('click',ev=>{const matrix=svg.getScreenCTM();if(!matrix)return;const p=svg.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;const q=p.matrixTransform(matrix.inverse()),xx=(q.x-160)/13,yy=(150-q.y)/13;if(Math.abs(xx)>10||Math.abs(yy)>10)return;inputs[3].value=Math.round(xx*10)/10;inputs[4].value=Math.round(yy*10)/10;calculate()});}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11TwoInequalities={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
