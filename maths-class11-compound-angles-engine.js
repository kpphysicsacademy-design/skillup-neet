/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-compound-angles","title":"Compound Angles","chapter":"Trigonometric Functions","cards":[["Sine formulas","sin(A ± B) = sin A cos B ± cos A sin B. Example: sin 75° = sin(45°+30°) = (√6+√2)/4."],["Cosine formulas","cos(A ± B) = cos A cos B ∓ sin A sin B. Example: cos 15° = cos(45°−30°) = (√6+√2)/4."],["Tangent formulas","tan(A ± B) = (tan A ± tan B)/(1 ∓ tan A tan B), wherever both sides are defined. Example: tan 15° = 2−√3 and tan 75° = 2+√3."]]}];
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
function build(id){if(id!=="class11-compound-angles")throw Error('Unknown topic');return [{"q":"Evaluate sin(15° + 10°), rounded to three decimal places.","o":["0.423","0.523","0.323","0.623"],"a":0,"why":"The compound angle is 25°. Apply the sin addition or subtraction formula."},{"q":"Evaluate cos(15° + 10°), rounded to three decimal places.","o":["1.006","0.906","0.806","1.106"],"a":1,"why":"The compound angle is 25°. Apply the cos addition or subtraction formula."},{"q":"Evaluate tan(15° + 10°), rounded to three decimal places.","o":["0.566","0.366","0.466","0.666"],"a":2,"why":"The compound angle is 25°. Apply the tan addition or subtraction formula."},{"q":"Evaluate sin(15° − 10°), rounded to three decimal places.","o":["0.187","-0.013","0.287","0.087"],"a":3,"why":"The compound angle is 5°. Apply the sin addition or subtraction formula."},{"q":"Evaluate cos(15° − 10°), rounded to three decimal places.","o":["0.996","1.096","0.896","1.196"],"a":0,"why":"The compound angle is 5°. Apply the cos addition or subtraction formula."},{"q":"Evaluate tan(15° − 10°), rounded to three decimal places.","o":["0.187","0.087","-0.013","0.287"],"a":1,"why":"The compound angle is 5°. Apply the tan addition or subtraction formula."},{"q":"Evaluate sin(20° + 15°), rounded to three decimal places.","o":["0.674","0.474","0.574","0.774"],"a":2,"why":"The compound angle is 35°. Apply the sin addition or subtraction formula."},{"q":"Evaluate cos(20° + 15°), rounded to three decimal places.","o":["0.919","0.719","1.019","0.819"],"a":3,"why":"The compound angle is 35°. Apply the cos addition or subtraction formula."},{"q":"Evaluate tan(20° + 15°), rounded to three decimal places.","o":["0.700","0.800","0.600","0.900"],"a":0,"why":"The compound angle is 35°. Apply the tan addition or subtraction formula."},{"q":"Evaluate sin(20° − 15°), rounded to three decimal places.","o":["0.187","0.087","-0.013","0.287"],"a":1,"why":"The compound angle is 5°. Apply the sin addition or subtraction formula."},{"q":"Evaluate cos(20° − 15°), rounded to three decimal places.","o":["1.096","0.896","0.996","1.196"],"a":2,"why":"The compound angle is 5°. Apply the cos addition or subtraction formula."},{"q":"Evaluate tan(20° − 15°), rounded to three decimal places.","o":["0.187","-0.013","0.287","0.087"],"a":3,"why":"The compound angle is 5°. Apply the tan addition or subtraction formula."},{"q":"Evaluate sin(25° + 20°), rounded to three decimal places.","o":["0.707","0.807","0.607","0.907"],"a":0,"why":"The compound angle is 45°. Apply the sin addition or subtraction formula."},{"q":"Evaluate cos(25° + 20°), rounded to three decimal places.","o":["0.807","0.707","0.607","0.907"],"a":1,"why":"The compound angle is 45°. Apply the cos addition or subtraction formula."},{"q":"Evaluate tan(25° + 20°), rounded to three decimal places.","o":["1.100","0.900","1.000","1.200"],"a":2,"why":"The compound angle is 45°. Apply the tan addition or subtraction formula."},{"q":"Evaluate sin(25° − 20°), rounded to three decimal places.","o":["0.187","-0.013","0.287","0.087"],"a":3,"why":"The compound angle is 5°. Apply the sin addition or subtraction formula."},{"q":"Evaluate cos(25° − 20°), rounded to three decimal places.","o":["0.996","1.096","0.896","1.196"],"a":0,"why":"The compound angle is 5°. Apply the cos addition or subtraction formula."},{"q":"Evaluate tan(25° − 20°), rounded to three decimal places.","o":["0.187","0.087","-0.013","0.287"],"a":1,"why":"The compound angle is 5°. Apply the tan addition or subtraction formula."},{"q":"Evaluate sin(30° + 25°), rounded to three decimal places.","o":["0.919","0.719","0.819","1.019"],"a":2,"why":"The compound angle is 55°. Apply the sin addition or subtraction formula."},{"q":"Evaluate cos(30° + 25°), rounded to three decimal places.","o":["0.674","0.474","0.774","0.574"],"a":3,"why":"The compound angle is 55°. Apply the cos addition or subtraction formula."},{"q":"Evaluate tan(30° + 25°), rounded to three decimal places.","o":["1.428","1.528","1.328","1.628"],"a":0,"why":"The compound angle is 55°. Apply the tan addition or subtraction formula."},{"q":"Evaluate sin(30° − 25°), rounded to three decimal places.","o":["0.187","0.087","-0.013","0.287"],"a":1,"why":"The compound angle is 5°. Apply the sin addition or subtraction formula."},{"q":"Evaluate cos(30° − 25°), rounded to three decimal places.","o":["1.096","0.896","0.996","1.196"],"a":2,"why":"The compound angle is 5°. Apply the cos addition or subtraction formula."},{"q":"Evaluate tan(30° − 25°), rounded to three decimal places.","o":["0.187","-0.013","0.287","0.087"],"a":3,"why":"The compound angle is 5°. Apply the tan addition or subtraction formula."},{"q":"Evaluate sin(35° + 30°), rounded to three decimal places.","o":["0.906","1.006","0.806","1.106"],"a":0,"why":"The compound angle is 65°. Apply the sin addition or subtraction formula."},{"q":"Evaluate cos(35° + 30°), rounded to three decimal places.","o":["0.523","0.423","0.323","0.623"],"a":1,"why":"The compound angle is 65°. Apply the cos addition or subtraction formula."},{"q":"Evaluate tan(35° + 30°), rounded to three decimal places.","o":["2.245","2.045","2.145","2.345"],"a":2,"why":"The compound angle is 65°. Apply the tan addition or subtraction formula."},{"q":"Evaluate sin(35° − 30°), rounded to three decimal places.","o":["0.187","-0.013","0.287","0.087"],"a":3,"why":"The compound angle is 5°. Apply the sin addition or subtraction formula."},{"q":"Evaluate cos(35° − 30°), rounded to three decimal places.","o":["0.996","1.096","0.896","1.196"],"a":0,"why":"The compound angle is 5°. Apply the cos addition or subtraction formula."},{"q":"Evaluate tan(35° − 30°), rounded to three decimal places.","o":["0.187","0.087","-0.013","0.287"],"a":1,"why":"The compound angle is 5°. Apply the tan addition or subtraction formula."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();for(const [name,value] of [['Angle A (degrees)',45],['Angle B (degrees)',30]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.step='any';input.value=value;label.append(input);root.append(label)}const presetLabel=document.createElement('label'),preset=document.createElement('select');presetLabel.textContent='Standard-angle combination';for(const [name,value] of [['Choose combination',''],['45° and 30°','45,30'],['60° and 45°','60,45'],['30° and 30°','30,30'],['45° and 45°','45,45'],['60° and 30°','60,30'],['90° and 30°','90,30'],['120° and 45°','120,45']]){const o=document.createElement('option');o.textContent=name;o.value=value;preset.append(o)}presetLabel.append(preset);root.append(presetLabel);preset.onchange=()=>{if(!preset.value)return;const fields=root.querySelectorAll('input');preset.value.split(',').forEach((v,i)=>fields[i].value=v);calculate()};['Sum A + B','Difference A − B'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){out.replaceChildren();const inputs=[...root.querySelectorAll('input')],[a,b]=inputs.map(x=>Number(x.value));if(inputs.some(x=>!x.value.trim())||![a,b].every(x=>Number.isFinite(x)&&Math.abs(x)<=1000000)){out.textContent='Enter finite angles with magnitude at most 1000000.';return}const A=a*Math.PI/180,B=b*Math.PI/180,k=Number(modes.value)?-1:1,T=A+k*B,div=(x,y)=>Math.abs(y)<1e-9?null:x/y,ta=div(Math.sin(A),Math.cos(A)),tb=div(Math.sin(B),Math.cos(B)),fmt=x=>x===null?'Undefined':String(Number(x.toFixed(6))),op=k===1?'+':'−',opp=k===1?'−':'+',rows=[['sin(A '+op+' B) = sin A cos B '+op+' cos A sin B',Math.sin(T),Math.sin(A)*Math.cos(B)+k*Math.cos(A)*Math.sin(B)],['cos(A '+op+' B) = cos A cos B '+opp+' sin A sin B',Math.cos(T),Math.cos(A)*Math.cos(B)-k*Math.sin(A)*Math.sin(B)],['tan(A '+op+' B) = (tan A '+op+' tan B)/(1 '+opp+' tan A tan B)',div(Math.sin(T),Math.cos(T)),ta===null||tb===null?null:div(ta+k*tb,1-k*ta*tb)]];const heading=document.createElement('p');heading.textContent='Compound angle: '+fmt(a+k*b)+'°';out.append(heading);const angle=((a+k*b)%360+360)%360,ref=Math.min(angle%180,180-angle%180),exact=[[0,'0','1','0'],[15,'(√6−√2)/4','(√6+√2)/4','2−√3'],[30,'1/2','√3/2','√3/3'],[45,'√2/2','√2/2','1'],[60,'√3/2','1/2','√3'],[75,'(√6+√2)/4','(√6−√2)/4','2+√3'],[90,'1','0','Undefined']].find(row=>Math.abs(row[0]-ref)<1e-8);if(exact){const signed=(v,n)=>v==='0'||v==='Undefined'?v:n<0?'−('+v+')':v,p=document.createElement('p');p.textContent='Exact values: sin = '+signed(exact[1],Math.sin(T))+'; cos = '+signed(exact[2],Math.cos(T))+'; tan = '+signed(exact[3],Math.tan(T));out.append(p)}for(const [name,l,r] of rows){const card=document.createElement('div');card.style.cssText='border:1px solid #cbd5e1;border-radius:8px;padding:12px;margin:8px 0';const p=document.createElement('strong');p.textContent=name;card.append(p);const detail=document.createElement('p');detail.textContent='LHS = '+fmt(l)+'; RHS = '+fmt(r);card.append(detail);const status=document.createElement('p');status.textContent=l===null||r===null?'One or both expressions undefined':Math.abs(l-r)<=1e-7*Math.max(1,Math.abs(l),Math.abs(r))?'Numerically equal':'Numerical mismatch';card.append(status);out.append(card)}const note=document.createElement('p');note.textContent='Numerical agreement illustrates, but does not prove, an identity.';out.append(note);}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Compound={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
