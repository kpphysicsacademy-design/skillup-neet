/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-continuity-at-a-point","title":"Continuity at a Point","chapter":"Continuity and Differentiability","cards":[["Continuity at a point","f is continuous at c if f(c) exists, both one-sided limits exist and are equal, and their common value equals f(c)."],["Discontinuities","A removable discontinuity has equal finite limits but missing or different function value. A jump has unequal finite one-sided limits. An infinite discontinuity has an unbounded one-sided limit."],["Piecewise functions","Evaluate each branch at the boundary using its one-sided limit. Equate the limits and function value to solve unknown parameters. An open circle excludes a point; a filled circle includes it."]]}];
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
function build(id){if(id!=="class12-continuity-at-a-point")throw Error('Unknown topic');return [{"q":"Find the left-hand limit of 2x+1 at x=2.","o":["5","4","3","2"],"a":0,"why":"A linear function is continuous."},{"q":"At x=2, both limits equal 2 but f(x)=3. Classify.","o":["Jump discontinuity","Removable discontinuity","Infinite discontinuity","Continuous"],"a":1,"why":"The common limit differs from the value."},{"q":"At x=2, left limit is 2 and right limit is 3. Classify.","o":["Removable discontinuity","Infinite discontinuity","Jump discontinuity","Continuous"],"a":2,"why":"Finite one-sided limits differ."},{"q":"Find k for continuity at x=2 if f(x)=3x for x≠2 and f(2)=k.","o":["2","7","-6","6"],"a":3,"why":"Set k equal to the limit."},{"q":"Find the right-hand limit of 1/(x−2) at x=2.","o":["+∞","−∞","0","2"],"a":0,"why":"The positive denominator approaches zero."},{"q":"Find k if f(x)=2x+k for x<2 and f(x)=5x for x≥2 is continuous.","o":["4","6","10","-6"],"a":1,"why":"Equate 2c+k=5c."},{"q":"Find the left-hand limit of 2x+1 at x=3.","o":["6","5","7","3"],"a":2,"why":"A linear function is continuous."},{"q":"At x=3, both limits equal 3 but f(x)=4. Classify.","o":["Jump discontinuity","Infinite discontinuity","Continuous","Removable discontinuity"],"a":3,"why":"The common limit differs from the value."},{"q":"At x=3, left limit is 3 and right limit is 4. Classify.","o":["Jump discontinuity","Removable discontinuity","Infinite discontinuity","Continuous"],"a":0,"why":"Finite one-sided limits differ."},{"q":"Find k for continuity at x=3 if f(x)=3x for x≠3 and f(3)=k.","o":["3","9","10","-9"],"a":1,"why":"Set k equal to the limit."},{"q":"Find the right-hand limit of 1/(x−3) at x=3.","o":["−∞","0","+∞","3"],"a":2,"why":"The positive denominator approaches zero."},{"q":"Find k if f(x)=2x+k for x<3 and f(x)=5x for x≥3 is continuous.","o":["6","15","-9","9"],"a":3,"why":"Equate 2c+k=5c."},{"q":"Find the left-hand limit of 2x+1 at x=4.","o":["9","8","7","4"],"a":0,"why":"A linear function is continuous."},{"q":"At x=4, both limits equal 4 but f(x)=5. Classify.","o":["Jump discontinuity","Removable discontinuity","Infinite discontinuity","Continuous"],"a":1,"why":"The common limit differs from the value."},{"q":"At x=4, left limit is 4 and right limit is 5. Classify.","o":["Removable discontinuity","Infinite discontinuity","Jump discontinuity","Continuous"],"a":2,"why":"Finite one-sided limits differ."},{"q":"Find k for continuity at x=4 if f(x)=3x for x≠4 and f(4)=k.","o":["4","13","-12","12"],"a":3,"why":"Set k equal to the limit."},{"q":"Find the right-hand limit of 1/(x−4) at x=4.","o":["+∞","−∞","0","4"],"a":0,"why":"The positive denominator approaches zero."},{"q":"Find k if f(x)=2x+k for x<4 and f(x)=5x for x≥4 is continuous.","o":["8","12","20","-12"],"a":1,"why":"Equate 2c+k=5c."},{"q":"Find the left-hand limit of 2x+1 at x=5.","o":["10","9","11","5"],"a":2,"why":"A linear function is continuous."},{"q":"At x=5, both limits equal 5 but f(x)=6. Classify.","o":["Jump discontinuity","Infinite discontinuity","Continuous","Removable discontinuity"],"a":3,"why":"The common limit differs from the value."},{"q":"At x=5, left limit is 5 and right limit is 6. Classify.","o":["Jump discontinuity","Removable discontinuity","Infinite discontinuity","Continuous"],"a":0,"why":"Finite one-sided limits differ."},{"q":"Find k for continuity at x=5 if f(x)=3x for x≠5 and f(5)=k.","o":["5","15","16","-15"],"a":1,"why":"Set k equal to the limit."},{"q":"Find the right-hand limit of 1/(x−5) at x=5.","o":["−∞","0","+∞","5"],"a":2,"why":"The positive denominator approaches zero."},{"q":"Find k if f(x)=2x+k for x<5 and f(x)=5x for x≥5 is continuous.","o":["10","25","-15","15"],"a":3,"why":"Equate 2c+k=5c."},{"q":"Find the left-hand limit of 2x+1 at x=6.","o":["13","12","11","6"],"a":0,"why":"A linear function is continuous."},{"q":"At x=6, both limits equal 6 but f(x)=7. Classify.","o":["Jump discontinuity","Removable discontinuity","Infinite discontinuity","Continuous"],"a":1,"why":"The common limit differs from the value."},{"q":"At x=6, left limit is 6 and right limit is 7. Classify.","o":["Removable discontinuity","Infinite discontinuity","Jump discontinuity","Continuous"],"a":2,"why":"Finite one-sided limits differ."},{"q":"Find k for continuity at x=6 if f(x)=3x for x≠6 and f(6)=k.","o":["6","19","-18","18"],"a":3,"why":"Set k equal to the limit."},{"q":"Find the right-hand limit of 1/(x−6) at x=6.","o":["+∞","−∞","0","6"],"a":0,"why":"The positive denominator approaches zero."},{"q":"Find k if f(x)=2x+k for x<6 and f(x)=5x for x≥6 is continuous.","o":["12","18","30","-18"],"a":1,"why":"Equate 2c+k=5c."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Piecewise linear','Removable hole','Jump example','Infinite discontinuity','Solve unknown intercept'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const fields=[];for(const [name,v] of [['Boundary c',1],['Left slope a',2],['Left intercept b',1],['Right slope p',1],['Right intercept q',2],['Function value f(c)',3]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step=1;i.min=-20;i.max=20;i.value=v;l.append(i);root.append(l);fields.push(i)}const missing=document.createElement('input');missing.type='checkbox';const label=document.createElement('label');label.append(missing,document.createTextNode(' f(c) undefined'));root.append(label);function preset(){const k=Number(mode.value),v=k===1?[1,2,1,2,1,3]:k===2?[1,1,0,1,3,4]:[1,2,1,1,2,3];fields.forEach((f,i)=>f.value=v[i]);missing.checked=k===1||k===3;draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(!fields.every(f=>/^-?\\d{1,2}$/.test(f.value)&&Math.abs(Number(f.value))<=20)){line('Enter integers from −20 to 20.');return}const [c,a,b,p,q,v]=fields.map(f=>BigInt(f.value)),k=Number(mode.value),sol=(p-a)*c+q,bb=k===4?sol:b,L=a*c+bb,R=p*c+q,defined=!missing.checked;let kind=k===3?'Infinite discontinuity':L!==R?'Jump discontinuity':!defined||v!==L?'Removable discontinuity':'Continuous';line('Boundary c = '+c);if(k===3){line('f(x)=1/(x−c) for x≠c');line('Left-hand limit = −∞; right-hand limit = +∞');line('No finite two-sided limit exists.')}else{if(k===4)line('Solve a c + b = p c + q: b = (p−a)c+q = '+sol);line('Left branch: '+a+'x + '+bb);line('Right branch: '+p+'x + '+q);line('Left-hand limit = '+a+' × '+c+' + '+bb+' = '+L);line('Right-hand limit = '+p+' × '+c+' + '+q+' = '+R);line('Exact BigInt equality of limits: '+(L===R));line('Exact equality with function value: '+(defined&&L===R&&L===v));if(L===R)line('Required value for continuity: '+L)}line('f(c) = '+(defined?v:'undefined'));line('Classification: '+kind);const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 260');svg.style.width='100%';svg.setAttribute('role','img');svg.setAttribute('aria-label','Piecewise function graph with open and closed boundary points');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [key,val] of Object.entries(attrs))z.setAttribute(key,val);svg.append(z);return z},cc=Number(c),ll=Number(L),rr=Number(R),vv=Number(v),Y=Math.max(10,Math.abs(ll)+Math.abs(Number(a))*5,Math.abs(rr)+Math.abs(Number(p))*5,Math.abs(vv)+2),X=x=>160+(x-cc)*28,yy=y=>130-y*115/Y;el('line',{x1:20,y1:130,x2:300,y2:130,stroke:'#64748b'});el('line',{x1:160,y1:8,x2:160,y2:252,stroke:'#64748b','stroke-dasharray':'4 3'});const path=(pts,color)=>el('polyline',{points:pts.map(([x,y])=>X(x)+','+yy(y)).join(' '),fill:'none',stroke:color,'stroke-width':2.5});if(k===3){for(const side of [-1,1]){const pts=[];for(let j=100;j>=1;j--){const dx=side*j/20,y=1/dx;if(Math.abs(y)<=Y)pts.push([cc+dx,y])}path(pts,side<0?'#2563eb':'#dc2626')}}else{path([[cc-5,ll-5*Number(a)],[cc,ll]],'#2563eb');path([[cc,rr],[cc+5,rr+5*Number(p)]],'#dc2626');for(const y of new Set([ll,rr]))el('circle',{cx:160,cy:yy(y),r:5,fill:'white',stroke:'#2563eb','stroke-width':2})}if(defined)el('circle',{cx:160,cy:yy(vv),r:5,fill:'#16a34a'});el('text',{x:165,y:250,fill:'#64748b','font-size':12}).textContent='x = '+c;out.append(svg);line('Open points: excluded branch endpoints. Filled point: actual function value. Graph is illustrative; classification uses exact arithmetic.')}mode.onchange=preset;root.onchange=draw;$('simCalculate').onclick=draw;preset()}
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
w.SkillUpClass12Continuity={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
