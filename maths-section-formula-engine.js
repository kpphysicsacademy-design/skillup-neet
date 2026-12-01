/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"title":"Section Formula","id":"section-formula","chapter":"Coordinate Geometry","cards":[["Internal division","If AP:PB = m:n, P=((nx₁+mx₂)/(m+n), (ny₁+my₂)/(m+n))."],["Worked example","A(0,0), B(6,9), AP:PB=1:2 gives P=(2,3)."],["Remember","The endpoint weights are reversed; midpoint uses m=n=1."]]}];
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
function build(id){
 if(id!=='section-formula')throw Error('Unknown topic');
 const bank=[];
 for(let i=0;i<30;i++){
   const m=1+(i%3),n=2+(i%4),ux=1+(i%3),uy=(i%2?2:-1),ax=-5+i%7,ay=-4+i%5;
   const bx=ax+(m+n)*ux,by=ay+(m+n)*uy,px=ax+m*ux,py=ay+m*uy;
   const fmt=(a,b)=>'('+a+', '+b+')';
   bank.push(question('A'+fmt(ax,ay)+' and B'+fmt(bx,by)+': find P dividing AB internally in ratio AP:PB='+m+':'+n+'.',
    fmt(px,py),[fmt(px+ux,py),fmt(px,py+uy),fmt(px-ux,py)],
    'Using internal section formula, P=((n×x₁+m×x₂)/(m+n), (n×y₁+m×y₂)/(m+n)) = '+fmt(px,py)+'.',i));
 }
 if(bank.length!==30||new Set(bank.map(q=>q.q)).size!==30||bank.some(q=>q.o.length!==4||new Set(q.o).size!==4))throw Error('Section Formula bank invalid');
 return bank;
}
function boot(){
 const id=document.body.dataset.topic,cfg=byId[id];
 if(!cfg)throw Error('Unknown topic '+id);
 const questions=build(id),$=x=>document.getElementById(x);
 document.title=cfg.title+' | SkillUp Maths';
 $('title').textContent=cfg.title;$('chapter').textContent='CLASS 10 · '+cfg.chapter;
 const state={index:0,chosen:null,locked:false,answers:[],wrong:[],score:0,streak:0,partial:false,finished:false,owner:null,sessionValid:false,epoch:0,mode:'quiz'};
 const original=questions.slice();let active=original.slice();let adapter=null,auth=null;
 function key(){return 'skillup.maths.attempt.v1:'+encodeURIComponent(state.owner)+':'+id}
 function authOk(){return state.sessionValid&&auth?.auth?.currentUser?.uid===state.owner&&state.epoch===0}
 function saveAttempt(){if(!authOk()||state.partial)return;try{sessionStorage.setItem(key(),JSON.stringify({index:state.index,answers:state.answers.slice()}))}catch(_){}}
 function clearAttempt(){if(!authOk())return;try{sessionStorage.removeItem(key())}catch(_){}}
 function mode(name){state.mode=name;for(const key of ['quiz','learn','simulator']){$(key+'Panel').hidden=key!==name;$('tab'+key).setAttribute('aria-pressed',String(key===name))}if(name==='learn')makeLearn();if(name==='simulator')makeSimulator()}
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
  if(!state.locked)return;
  state.index++;saveAttempt();
  if(state.index<active.length){render();return}
  state.finished=true;clearAttempt();$('quizQuestions').hidden=true;$('completion').hidden=false;$('bar').style.width='100%';$('progress').setAttribute('aria-valuenow','100');
  $('questionCount').textContent='Quiz complete';$('numericProgress').textContent=active.length+' / '+active.length;
  $('score').textContent=state.score+' / '+active.length;
  $('completionNote').textContent=state.partial?'Practice only — full quiz progress unchanged.':'Full attempt completed. Sign in to save your result.';
  $('retryWrong').hidden=state.wrong.length===0;
  if(!state.partial){if(authOk()&&typeof w.bindMathsQuizProgress==='function'){const save=w.bindMathsQuizProgress(id);save($('completion'),state.score,active.length,false)}else $('completionNote').textContent='Authenticated progress unavailable; result not saved.'}
 });
 function restart(onlyWrong){
  const previous=state.wrong.slice();state.partial=onlyWrong;state.finished=false;state.answers=[];state.index=0;state.chosen=null;state.locked=false;state.score=0;state.streak=0;state.wrong=[];active=onlyWrong?previous:original.slice();
  $('completion').hidden=true;$('quizQuestions').hidden=false;render();saveAttempt();mode('quiz')
 }
 $('retryAll').addEventListener('click',()=>restart(false));$('retryWrong').addEventListener('click',()=>restart(true));
 function makeSimulator(){
  const root=$('simFields');root.replaceChildren();$('simOutput').textContent='';
  const fields=id==='distance-formula'?[['x1',1],['y1',2],['x2',4],['y2',6]]:id==='section-formula'?[['x1',0],['y1',0],['x2',6],['y2',9],['m',1],['n',2]]:id==='basic-proportionality-theorem'?[['AD',4],['DB',6],['AE',8]]:id==='trigonometric-ratios'?[['opposite',3],['adjacent',4]]:[['angle',30]];
  fields.forEach(([name,value])=>{const label=document.createElement('label');label.textContent=name;const inp=document.createElement('input');inp.name=name;inp.type='number';inp.step='any';inp.value=String(value);inp.required=true;label.append(inp);root.append(label)});
  const types=id==='distance-formula'?['Distance','Squared distance']:id==='section-formula'?['Internal division','Midpoint']:id==='basic-proportionality-theorem'?['Find EC','Find AE']:id==='trigonometric-ratios'?['Ratios','Angle']:['Value table','Undefined checks'];
  const modes=$('simMode');modes.replaceChildren();types.forEach((name,i)=>{const opt=document.createElement('option');opt.value=String(i);opt.textContent=name;modes.append(opt)});
  $('simCalculate').onclick=()=>{
   const val=Object.fromEntries([...root.querySelectorAll('input')].map(el=>[el.name,Number(el.value)]));
   if([...root.querySelectorAll('input')].some(el=>el.value.trim()===''||!Number.isFinite(Number(el.value)))){$('simOutput').textContent='Enter finite numeric values in every field.';return}
   const v=Number(modes.value),fmt=n=>Number(n.toFixed(6)).toString(),out=$('simOutput');
   if(id==='distance-formula'){const d2=(val.x2-val.x1)**2+(val.y2-val.y1)**2;out.textContent=v?'Squared distance = '+fmt(d2):'Distance = √('+fmt(d2)+') = '+fmt(Math.sqrt(d2))}
   else if(id==='section-formula'){if(v===0&&(val.m<=0||val.n<=0)){out.textContent='m and n must be positive.';return}const div=v?2:val.m+val.n;out.textContent='P = ('+fmt(v?(val.x1+val.x2)/2:(val.n*val.x1+val.m*val.x2)/div)+', '+fmt(v?(val.y1+val.y2)/2:(val.n*val.y1+val.m*val.y2)/div)+')'}
   else if(id==='basic-proportionality-theorem'){if(val.AD<=0||val.DB<=0||val.AE<=0){out.textContent='Lengths must be positive.';return}out.textContent=v?'AE = AD × EC / DB = '+fmt(val.AD*val.AE/val.DB)+' (third input is EC)':'EC = AE × DB / AD = '+fmt(val.AE*val.DB/val.AD)}
   else if(id==='trigonometric-ratios'){if(val.opposite<=0||val.adjacent<=0){out.textContent='Both legs must be positive.';return}const hyp=Math.hypot(val.opposite,val.adjacent);out.textContent=v?'θ ≈ '+fmt(Math.atan2(val.opposite,val.adjacent)*180/Math.PI)+'°':'sin θ = '+fmt(val.opposite/hyp)+'; cos θ = '+fmt(val.adjacent/hyp)+'; tan θ = '+fmt(val.opposite/val.adjacent)}
   else{if(![0,30,45,60,90].includes(val.angle)){out.textContent='Choose 0, 30, 45, 60 or 90 degrees.';return}const a=val.angle*Math.PI/180;out.textContent=v?'Undefined at '+val.angle+'°: '+(val.angle===0?'csc and cot':val.angle===90?'tan and sec':'none of the six standard ratios'):'sin = '+fmt(Math.sin(a))+'; cos = '+fmt(Math.cos(a))+'; tan = '+(val.angle===90?'undefined':fmt(Math.tan(a)))}
  }
 }
 async function initialize(){
  auth=w.SkillUpAuth;
  if(!auth?.getSession||!auth?.auth){$('saveInfo').textContent='Practice mode; authenticated progress service unavailable.';render();return}
  try{
   const session=await auth.getSession();state.owner=session?.user?.uid||null;state.sessionValid=!!state.owner&&auth.auth.currentUser?.uid===state.owner;
   if(state.sessionValid){$('saveInfo').textContent='Signed in — full attempts can be saved.';auth.auth.onAuthStateChanged(u=>{if(u?.uid!==state.owner){state.epoch++;state.sessionValid=false;$('saveInfo').textContent='Account changed. Reload before continuing.';[...$('quizPanel').querySelectorAll('button')].forEach(b=>b.disabled=true)}});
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
w.SkillUpSectionFormula={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
