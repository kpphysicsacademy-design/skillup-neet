/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-various-forms-of-line-equation","title":"Various Forms of Line Equation","chapter":"Straight Lines","cards":[["Point-slope and two-point forms","y−y₁=m(x−x₁). For two distinct points use (y−y₁)(x₂−x₁)=(x−x₁)(y₂−y₁), which also handles vertical lines."],["Slope-intercept and intercept forms","y=mx+c for nonvertical lines. x/a+y/b=1 when both intercepts are finite and nonzero. Horizontal and vertical lines have equations y=c and x=a."],["General and normal forms","Ax+By+C=0 with A,B not both zero. Divide by √(A²+B²) and choose the sign so that x cos α+y sin α=p has p≥0."]]}];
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
function build(id){if(id!=="class11-various-forms-of-line-equation")throw Error('Unknown topic');return [{"q":"Find y at x=3 on y=2x+2.","o":["8","9","7","10"],"a":0,"why":"Substitute x=3."},{"q":"Find the y-intercept of y−2=2(x−1).","o":["1","0","-1","2"],"a":1,"why":"Set x=0."},{"q":"Find the slope through (1,2) and (3,6).","o":["3","1","2","4"],"a":2,"why":"Divide the difference in y by the difference in x."},{"q":"Find the x-intercept of x/2+y/3=1.","o":["3","1","4","2"],"a":3,"why":"Set y=0."},{"q":"Find the slope of 2x+2y−6=0.","o":["-1","0","-2","1"],"a":0,"why":"For Ax+By+C=0, slope is −A/B."},{"q":"Find the perpendicular distance from the origin to x cos 60° + y sin 60° = 2.","o":["3","2","1","4"],"a":1,"why":"In normal form, the positive right-hand side is the distance."},{"q":"Find y at x=3 on y=3x+2.","o":["12","10","11","13"],"a":2,"why":"Substitute x=3."},{"q":"Find the y-intercept of y−3=2(x−1).","o":["2","0","3","1"],"a":3,"why":"Set x=0."},{"q":"Find the slope through (1,2) and (3,8).","o":["3","4","2","5"],"a":0,"why":"Divide the difference in y by the difference in x."},{"q":"Find the x-intercept of x/3+y/3=1.","o":["4","3","2","5"],"a":1,"why":"Set y=0."},{"q":"Find the slope of 3x+2y−6=0.","o":["-0.5","-2.5","-1.5","0.5"],"a":2,"why":"For Ax+By+C=0, slope is −A/B."},{"q":"Find the perpendicular distance from the origin to x cos 60° + y sin 60° = 3.","o":["4","2","5","3"],"a":3,"why":"In normal form, the positive right-hand side is the distance."},{"q":"Find y at x=3 on y=4x+2.","o":["14","15","13","16"],"a":0,"why":"Substitute x=3."},{"q":"Find the y-intercept of y−4=2(x−1).","o":["3","2","1","4"],"a":1,"why":"Set x=0."},{"q":"Find the slope through (1,2) and (3,10).","o":["5","3","4","6"],"a":2,"why":"Divide the difference in y by the difference in x."},{"q":"Find the x-intercept of x/4+y/3=1.","o":["5","3","6","4"],"a":3,"why":"Set y=0."},{"q":"Find the slope of 4x+2y−6=0.","o":["-2","-1","-3","0"],"a":0,"why":"For Ax+By+C=0, slope is −A/B."},{"q":"Find the perpendicular distance from the origin to x cos 60° + y sin 60° = 4.","o":["5","4","3","6"],"a":1,"why":"In normal form, the positive right-hand side is the distance."},{"q":"Find y at x=3 on y=5x+2.","o":["18","16","17","19"],"a":2,"why":"Substitute x=3."},{"q":"Find the y-intercept of y−5=2(x−1).","o":["4","2","5","3"],"a":3,"why":"Set x=0."},{"q":"Find the slope through (1,2) and (3,12).","o":["5","6","4","7"],"a":0,"why":"Divide the difference in y by the difference in x."},{"q":"Find the x-intercept of x/5+y/3=1.","o":["6","5","4","7"],"a":1,"why":"Set y=0."},{"q":"Find the slope of 5x+2y−6=0.","o":["-1.5","-3.5","-2.5","-0.5"],"a":2,"why":"For Ax+By+C=0, slope is −A/B."},{"q":"Find the perpendicular distance from the origin to x cos 60° + y sin 60° = 5.","o":["6","4","7","5"],"a":3,"why":"In normal form, the positive right-hand side is the distance."},{"q":"Find y at x=3 on y=6x+2.","o":["20","21","19","22"],"a":0,"why":"Substitute x=3."},{"q":"Find the y-intercept of y−6=2(x−1).","o":["5","4","3","6"],"a":1,"why":"Set x=0."},{"q":"Find the slope through (1,2) and (3,14).","o":["7","5","6","8"],"a":2,"why":"Divide the difference in y by the difference in x."},{"q":"Find the x-intercept of x/6+y/3=1.","o":["7","5","8","6"],"a":3,"why":"Set y=0."},{"q":"Find the slope of 6x+2y−6=0.","o":["-3","-2","-4","-1"],"a":0,"why":"For Ax+By+C=0, slope is −A/B."},{"q":"Find the perpendicular distance from the origin to x cos 60° + y sin 60° = 6.","o":["7","6","5","8"],"a":1,"why":"In normal form, the positive right-hand side is the distance."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();const specs=[['Point-slope',['x₁','y₁','Slope m'],[1,2,2]],['Two-point',['x₁','y₁','x₂','y₂'],[1,2,3,6]],['Slope-intercept',['Slope m','Intercept c'],[2,1]],['Intercept',['x-intercept a','y-intercept b'],[4,3]],['Normal',['Angle α (degrees)','Distance p'],[60,3]],['General',['A','B','C'],[2,-1,1]]];specs.forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s[0];modes.append(o)});const fmt=v=>Number(v.toFixed(5)).toString();function fields(){root.replaceChildren();const s=specs[Number(modes.value)];s[1].forEach((name,i)=>{const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.step='any';input.value=s[2][i];label.append(input);root.append(label)});calculate()}function calculate(){out.replaceChildren();const m=Number(modes.value),inputs=[...root.querySelectorAll('input')],v=inputs.map(x=>Number(x.value)),[a,b,c,d]=v;const add=s=>{const p=document.createElement('p');p.textContent=s;p.style.overflowWrap='anywhere';out.append(p)};if(inputs.some(x=>!x.value.trim())||!v.every(x=>Number.isFinite(x)&&Math.abs(x)<=1000)||(m===4&&(a<0||a>=360||b<0))||(m===3&&(!a||!b))){add('Enter valid values; intercepts must be nonzero and normal angle must be 0 to less than 360 degrees, with nonnegative distance.');return}let A,B,C;if(m===0){A=c;B=-1;C=b-c*a;add('y − ('+b+') = '+c+'(x − ('+a+'))')}if(m===1){A=d-b;B=a-c;C=-A*a-B*b;add('(y − ('+b+'))('+c+' − ('+a+')) = (x − ('+a+'))('+d+' − ('+b+'))')}if(m===2){A=a;B=-1;C=b;add('y = '+a+'x + ('+b+')')}if(m===3){A=b;B=a;C=-a*b;add('x/'+a+' + y/'+b+' = 1')}if(m===4){A=Math.cos(a*Math.PI/180);B=Math.sin(a*Math.PI/180);if(Math.abs(A)<1e-12)A=0;if(Math.abs(B)<1e-12)B=0;C=-b;add('x cos '+a+'° + y sin '+a+'° = '+b)}if(m===5){A=a;B=b;C=c}if(!A&&!B){add('A and B cannot both be zero; two-point form requires distinct points.');return}add('General form: '+fmt(A)+'x + ('+fmt(B)+')y + ('+fmt(C)+') = 0');add(B?'Slope-intercept: y = '+fmt(-A/B)+'x + ('+fmt(-C/B)+')':'Vertical line: x = '+fmt(-C/A));if(A&&B&&C)add('Intercept form: x/('+fmt(-C/A)+') + y/('+fmt(-C/B)+') = 1');else add('Standard two-intercept form is not available.');const L=Math.hypot(A,B),sign=C>0?-1:1,p=Math.abs(C)/L,alpha=(Math.atan2(sign*B,sign*A)*180/Math.PI+360)%360;add('Normalize by √(A²+B²) = '+fmt(L));add('Normal form: x cos '+fmt(alpha)+'° + y sin '+fmt(alpha)+'° = '+fmt(p));const px=-C*A/(L*L),py=-C*B/(L*L);add('Point-slope: '+(B?'y − ('+fmt(py)+') = '+fmt(-A/B)+'(x − ('+fmt(px)+'))':'x = '+fmt(px)));add('Two points: ('+fmt(px)+', '+fmt(py)+') and ('+fmt(px+B/L)+', '+fmt(py-A/L)+')');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 340');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Graph of the straight line');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z},R=Math.max(10,Math.abs(px)*1.3,Math.abs(py)*1.3),X=x=>170+150*x/R,Y=y=>170-150*y/R;for(let i=-10;i<=10;i++){el('line',{x1:X(i*R/10),x2:X(i*R/10),y1:20,y2:320,stroke:'#94a3b8','stroke-opacity':i===0?1:.2});el('line',{x1:20,x2:320,y1:Y(i*R/10),y2:Y(i*R/10),stroke:'#94a3b8','stroke-opacity':i===0?1:.2})}const u=B/L,w=-A/L;let t0=-Infinity,t1=Infinity;for(const [z,j] of [[px,u],[py,w]])if(j){const l=(-R-z)/j,r=(R-z)/j;t0=Math.max(t0,Math.min(l,r));t1=Math.min(t1,Math.max(l,r))}if(t0<=t1)el('line',{x1:X(px+t0*u),y1:Y(py+t0*w),x2:X(px+t1*u),y2:Y(py+t1*w),stroke:'#2563eb','stroke-width':3});el('line',{x1:X(0),y1:Y(0),x2:X(px),y2:Y(py),stroke:'#16a34a','stroke-dasharray':'5 3'});el('circle',{cx:X(px),cy:Y(py),r:4,fill:'#16a34a'});out.append(svg);add('Graph axis range: ±'+fmt(R));}modes.onchange=fields;root.oninput=calculate;$('simCalculate').onclick=calculate;fields();}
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
w.SkillUpClass11LineForms={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
