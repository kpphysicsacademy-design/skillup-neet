/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-multiple-and-submultiple-angles","title":"Multiple and Submultiple Angles","chapter":"Trigonometric Functions","cards":[["Double-angle formulas","sin 2θ = 2 sin θ cos θ; cos 2θ = cos² θ − sin² θ; tan 2θ = 2 tan θ/(1 − tan² θ), where defined."],["Triple-angle formulas","sin 3θ = 3 sin θ − 4 sin³ θ; cos 3θ = 4 cos³ θ − 3 cos θ; tan 3θ = (3 tan θ − tan³ θ)/(1 − 3 tan² θ), where defined."],["Half-angle formulas","sin²(θ/2) = (1 − cos θ)/2; cos²(θ/2) = (1 + cos θ)/2; tan(θ/2) = sin θ/(1 + cos θ), where defined. Square-root signs depend on the quadrant of θ/2, not θ. Example: sin 15° = (√6−√2)/4; cos 15° = (√6+√2)/4."]]}];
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
function build(id){if(id!=="class11-multiple-and-submultiple-angles")throw Error('Unknown topic');return [{"q":"If θ = 5°, evaluate sin(2θ) to three decimal places.","o":["0.174","0.274","0.074","0.374"],"a":0,"why":"The required angle is 10°. Apply the double-angle formula."},{"q":"If θ = 5°, evaluate sin(3θ) to three decimal places.","o":["0.359","0.259","0.159","0.459"],"a":1,"why":"The required angle is 15°. Apply the triple-angle formula."},{"q":"If θ = 5°, evaluate sin(θ/2) to three decimal places.","o":["0.144","-0.056","0.044","0.244"],"a":2,"why":"The required angle is 2.5°. Apply the half-angle formula."},{"q":"If θ = 10°, evaluate cos(2θ) to three decimal places.","o":["1.040","0.840","1.140","0.940"],"a":3,"why":"The required angle is 20°. Apply the double-angle formula."},{"q":"If θ = 10°, evaluate cos(3θ) to three decimal places.","o":["0.866","0.966","0.766","1.066"],"a":0,"why":"The required angle is 30°. Apply the triple-angle formula."},{"q":"If θ = 10°, evaluate cos(θ/2) to three decimal places.","o":["1.096","0.996","0.896","1.196"],"a":1,"why":"The required angle is 5°. Apply the half-angle formula."},{"q":"If θ = 15°, evaluate sin(2θ) to three decimal places.","o":["0.600","0.400","0.500","0.700"],"a":2,"why":"The required angle is 30°. Apply the double-angle formula."},{"q":"If θ = 15°, evaluate sin(3θ) to three decimal places.","o":["0.807","0.607","0.907","0.707"],"a":3,"why":"The required angle is 45°. Apply the triple-angle formula."},{"q":"If θ = 15°, evaluate sin(θ/2) to three decimal places.","o":["0.131","0.231","0.031","0.331"],"a":0,"why":"The required angle is 7.5°. Apply the half-angle formula."},{"q":"If θ = 20°, evaluate cos(2θ) to three decimal places.","o":["0.866","0.766","0.666","0.966"],"a":1,"why":"The required angle is 40°. Apply the double-angle formula."},{"q":"If θ = 20°, evaluate cos(3θ) to three decimal places.","o":["0.600","0.400","0.500","0.700"],"a":2,"why":"The required angle is 60°. Apply the triple-angle formula."},{"q":"If θ = 20°, evaluate cos(θ/2) to three decimal places.","o":["1.085","0.885","1.185","0.985"],"a":3,"why":"The required angle is 10°. Apply the half-angle formula."},{"q":"If θ = 25°, evaluate sin(2θ) to three decimal places.","o":["0.766","0.866","0.666","0.966"],"a":0,"why":"The required angle is 50°. Apply the double-angle formula."},{"q":"If θ = 25°, evaluate sin(3θ) to three decimal places.","o":["1.066","0.966","0.866","1.166"],"a":1,"why":"The required angle is 75°. Apply the triple-angle formula."},{"q":"If θ = 25°, evaluate sin(θ/2) to three decimal places.","o":["0.316","0.116","0.216","0.416"],"a":2,"why":"The required angle is 12.5°. Apply the half-angle formula."},{"q":"If θ = 30°, evaluate cos(2θ) to three decimal places.","o":["0.600","0.400","0.700","0.500"],"a":3,"why":"The required angle is 60°. Apply the double-angle formula."},{"q":"If θ = 30°, evaluate cos(3θ) to three decimal places.","o":["0.000","0.100","-0.100","0.200"],"a":0,"why":"The required angle is 90°. Apply the triple-angle formula."},{"q":"If θ = 30°, evaluate cos(θ/2) to three decimal places.","o":["1.066","0.966","0.866","1.166"],"a":1,"why":"The required angle is 15°. Apply the half-angle formula."},{"q":"If θ = 35°, evaluate sin(2θ) to three decimal places.","o":["1.040","0.840","0.940","1.140"],"a":2,"why":"The required angle is 70°. Apply the double-angle formula."},{"q":"If θ = 35°, evaluate sin(3θ) to three decimal places.","o":["1.066","0.866","1.166","0.966"],"a":3,"why":"The required angle is 105°. Apply the triple-angle formula."},{"q":"If θ = 35°, evaluate sin(θ/2) to three decimal places.","o":["0.301","0.401","0.201","0.501"],"a":0,"why":"The required angle is 17.5°. Apply the half-angle formula."},{"q":"If θ = 40°, evaluate cos(2θ) to three decimal places.","o":["0.274","0.174","0.074","0.374"],"a":1,"why":"The required angle is 80°. Apply the double-angle formula."},{"q":"If θ = 40°, evaluate cos(3θ) to three decimal places.","o":["-0.400","-0.600","-0.500","-0.300"],"a":2,"why":"The required angle is 120°. Apply the triple-angle formula."},{"q":"If θ = 40°, evaluate cos(θ/2) to three decimal places.","o":["1.040","0.840","1.140","0.940"],"a":3,"why":"The required angle is 20°. Apply the half-angle formula."},{"q":"If θ = 45°, evaluate sin(2θ) to three decimal places.","o":["1.000","1.100","0.900","1.200"],"a":0,"why":"The required angle is 90°. Apply the double-angle formula."},{"q":"If θ = 45°, evaluate sin(3θ) to three decimal places.","o":["0.807","0.707","0.607","0.907"],"a":1,"why":"The required angle is 135°. Apply the triple-angle formula."},{"q":"If θ = 45°, evaluate sin(θ/2) to three decimal places.","o":["0.483","0.283","0.383","0.583"],"a":2,"why":"The required angle is 22.5°. Apply the half-angle formula."},{"q":"If θ = 50°, evaluate cos(2θ) to three decimal places.","o":["-0.074","-0.274","0.026","-0.174"],"a":3,"why":"The required angle is 100°. Apply the double-angle formula."},{"q":"If θ = 50°, evaluate cos(3θ) to three decimal places.","o":["-0.866","-0.766","-0.966","-0.666"],"a":0,"why":"The required angle is 150°. Apply the triple-angle formula."},{"q":"If θ = 50°, evaluate cos(θ/2) to three decimal places.","o":["1.006","0.906","0.806","1.106"],"a":1,"why":"The required angle is 25°. Apply the half-angle formula."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();const label=document.createElement('label'),input=document.createElement('input');label.textContent='Angle θ (degrees)';input.type='number';input.step='any';input.value=30;label.append(input);root.append(label);['Double angle','Triple angle','Half angle'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){out.replaceChildren();const d=Number(input.value);if(!input.value.trim()||!Number.isFinite(d)||Math.abs(d)>1000000){out.textContent='Enter a finite angle with magnitude at most 1000000.';return}const t=d*Math.PI/180,s=Math.sin(t),c=Math.cos(t),div=(a,b)=>Math.abs(b)<1e-9?null:a/b,tan=div(s,c),m=Number(modes.value),k=[2,3,.5][m],u=k*t,fmt=x=>x===null?'Undefined':String(Number(x.toFixed(6))),rows=[[['sin 2θ = 2 sin θ cos θ',Math.sin(u),2*s*c],['cos 2θ = cos² θ − sin² θ',Math.cos(u),c*c-s*s],['tan 2θ = 2 tan θ / (1 − tan² θ)',div(Math.sin(u),Math.cos(u)),tan===null?null:div(2*tan,1-tan*tan)]],[['sin 3θ = 3 sin θ − 4 sin³ θ',Math.sin(u),3*s-4*s**3],['cos 3θ = 4 cos³ θ − 3 cos θ',Math.cos(u),4*c**3-3*c],['tan 3θ = (3 tan θ − tan³ θ)/(1 − 3 tan² θ)',div(Math.sin(u),Math.cos(u)),tan===null?null:div(3*tan-tan**3,1-3*tan*tan)]],[['sin²(θ/2) = (1 − cos θ)/2',Math.sin(u)**2,(1-c)/2],['cos²(θ/2) = (1 + cos θ)/2',Math.cos(u)**2,(1+c)/2],['tan(θ/2) = sin θ/(1 + cos θ)',div(Math.sin(u),Math.cos(u)),div(s,1+c)]]][m];const heading=document.createElement('p');heading.textContent='Resultant angle: '+fmt(d*k)+'°';out.append(heading);const n=((d*k%360)+360)%360,ref=Math.min(n%180,180-n%180),su=Math.sin(u),cu=Math.cos(u),sg=x=>Math.abs(x)<1e-9?0:Math.sign(x),sign=x=>sg(x)===0?'0':sg(x)>0?'+':'−',info=document.createElement('p');info.textContent=(sg(su)===0||sg(cu)===0?'On an axis':'Quadrant '+['I','II','III','IV'][Math.floor(n/90)])+'; reference angle '+fmt(ref)+'°; sin '+sign(su)+', cos '+sign(cu)+', tan '+(sg(cu)===0?'undefined':sign(su/cu));out.append(info);const exact=[[0,'0','1','0'],[15,'(√6−√2)/4','(√6+√2)/4','2−√3'],[30,'1/2','√3/2','√3/3'],[45,'√2/2','√2/2','1'],[60,'√3/2','1/2','√3'],[75,'(√6+√2)/4','(√6−√2)/4','2+√3'],[90,'1','0','Undefined']].find(row=>Math.abs(row[0]-ref)<1e-8);if(exact){const signed=(v,x)=>v==='0'||v==='Undefined'?v:x<0?'−('+v+')':v,p=document.createElement('p');p.textContent='Exact values: sin = '+signed(exact[1],su)+'; cos = '+signed(exact[2],cu)+'; tan = '+signed(exact[3],su/cu);out.append(p)}if(m===2){rows.push(['sin(θ/2) = signed √((1 − cos θ)/2)',su,sg(su)*Math.sqrt(Math.max(0,(1-c)/2))],['cos(θ/2) = signed √((1 + cos θ)/2)',cu,sg(cu)*Math.sqrt(Math.max(0,(1+c)/2))],['tan(θ/2) = (1 − cos θ)/sin θ',div(su,cu),div(1-c,s)])}for(const [name,l,r] of rows){const card=document.createElement('div');card.style.cssText='border:1px solid #cbd5e1;border-radius:8px;padding:12px;margin:8px 0';const p=document.createElement('strong');p.textContent=name;card.append(p);const detail=document.createElement('p');detail.textContent='LHS = '+fmt(l)+'; RHS = '+fmt(r);card.append(detail);const status=document.createElement('p');status.textContent=l===null||r===null?'One or both expressions undefined':Math.abs(l-r)<=1e-7*Math.max(1,Math.abs(l),Math.abs(r))?'Numerically equal':'Numerical mismatch';card.append(status);out.append(card)}const note=document.createElement('p');note.textContent='Numerical agreement illustrates, but does not prove, an identity.';out.append(note);}modes.onchange=calculate;input.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11MultipleAngles={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
