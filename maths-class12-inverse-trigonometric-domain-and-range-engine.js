/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-inverse-trigonometric-domain-and-range","title":"Domain and Range","chapter":"Inverse Trigonometric Functions","cards":[["Real domains","Arcsin and arccos require |u|≤1. Arctan and arccot accept every real u. Arcsec and arccsc require |u|≥1."],["Principal ranges","Arcsin: [−π/2,π/2]; arccos: [0,π]; arctan: (−π/2,π/2); arccot: (0,π); arcsec: [0,π] without π/2; arccsc: [−π/2,π/2] without 0."],["Composite intervals","For u=ax+b, solve the domain inequality for u; reverse inequalities if a is negative. A constant argument gives either all real inputs or none. If a≠0, the affine argument covers all reals, so the principal range is unchanged."]]}];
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
function build(id){if(id!=="class12-inverse-trigonometric-domain-and-range")throw Error('Unknown topic');return [{"q":"Real domain of sin⁻¹ x?","o":["[−1, 1]","(−1, 1)","[0, ∞)","x ≠ 0"],"a":0,"why":"Apply the real domain restriction."},{"q":"Principal range of sin⁻¹ x?","o":["[0, π]","[−π/2, π/2]","(−π/2, π/2)","(0, π)"],"a":1,"why":"Use the NCERT principal branch."},{"q":"Domain of sin⁻¹(x−2)?","o":["(1, 3)","[2, 3]","[1, 3]","ℝ"],"a":2,"why":"Solve −1 ≤ x−2 ≤ 1."},{"q":"Domain of sec⁻¹(x−2)?","o":["x < 1 or x > 3","[1, 3]","ℝ","x ≤ 1 or x ≥ 3"],"a":3,"why":"Solve |x−2|≥1."},{"q":"Domain of sin⁻¹(2x)?","o":["|x| ≤ 1/2","x > 2","x < −2","x = 2"],"a":0,"why":"Apply the domain condition to 2x."},{"q":"Real domain of cos⁻¹ x?","o":["(−1, 1)","[−1, 1]","[0, ∞)","x ≠ 0"],"a":1,"why":"Apply the real domain restriction."},{"q":"Principal range of cos⁻¹ x?","o":["[−π/2, π/2]","(−π/2, π/2)","[0, π]","(0, π)"],"a":2,"why":"Use the NCERT principal branch."},{"q":"Domain of sin⁻¹(x−3)?","o":["(2, 4)","[3, 4]","ℝ","[2, 4]"],"a":3,"why":"Solve −1 ≤ x−3 ≤ 1."},{"q":"Domain of sec⁻¹(x−3)?","o":["x ≤ 2 or x ≥ 4","x < 2 or x > 4","[2, 4]","ℝ"],"a":0,"why":"Solve |x−3|≥1."},{"q":"Domain of cos⁻¹(3x)?","o":["x > 3","|x| ≤ 1/3","x < −3","x = 3"],"a":1,"why":"Apply the domain condition to 3x."},{"q":"Real domain of tan⁻¹ x?","o":["(−1, 1)","[0, ∞)","ℝ","x ≠ 0"],"a":2,"why":"Apply the real domain restriction."},{"q":"Principal range of tan⁻¹ x?","o":["[−π/2, π/2]","[0, π]","(0, π)","(−π/2, π/2)"],"a":3,"why":"Use the NCERT principal branch."},{"q":"Domain of sin⁻¹(x−4)?","o":["[3, 5]","(3, 5)","[4, 5]","ℝ"],"a":0,"why":"Solve −1 ≤ x−4 ≤ 1."},{"q":"Domain of sec⁻¹(x−4)?","o":["x < 3 or x > 5","x ≤ 3 or x ≥ 5","[3, 5]","ℝ"],"a":1,"why":"Solve |x−4|≥1."},{"q":"Domain of tan⁻¹(4x)?","o":["x > 4","x < −4","ℝ","x = 4"],"a":2,"why":"Apply the domain condition to 4x."},{"q":"Real domain of cot⁻¹ x?","o":["(−1, 1)","[0, ∞)","x ≠ 0","ℝ"],"a":3,"why":"Apply the real domain restriction."},{"q":"Principal range of cot⁻¹ x?","o":["(0, π)","[−π/2, π/2]","[0, π]","(−π/2, π/2)"],"a":0,"why":"Use the NCERT principal branch."},{"q":"Domain of sin⁻¹(x−5)?","o":["(4, 6)","[4, 6]","[5, 6]","ℝ"],"a":1,"why":"Solve −1 ≤ x−5 ≤ 1."},{"q":"Domain of sec⁻¹(x−5)?","o":["x < 4 or x > 6","[4, 6]","x ≤ 4 or x ≥ 6","ℝ"],"a":2,"why":"Solve |x−5|≥1."},{"q":"Domain of cot⁻¹(5x)?","o":["x > 5","x < −5","x = 5","ℝ"],"a":3,"why":"Apply the domain condition to 5x."},{"q":"Real domain of sec⁻¹ x?","o":["|x| ≥ 1","(−1, 1)","[0, ∞)","x ≠ 0"],"a":0,"why":"Apply the real domain restriction."},{"q":"Principal range of sec⁻¹ x?","o":["[−π/2, π/2]","[0, π] excluding π/2","[0, π]","(−π/2, π/2)"],"a":1,"why":"Use the NCERT principal branch."},{"q":"Domain of sin⁻¹(x−6)?","o":["(5, 7)","[6, 7]","[5, 7]","ℝ"],"a":2,"why":"Solve −1 ≤ x−6 ≤ 1."},{"q":"Domain of sec⁻¹(x−6)?","o":["x < 5 or x > 7","[5, 7]","ℝ","x ≤ 5 or x ≥ 7"],"a":3,"why":"Solve |x−6|≥1."},{"q":"Domain of sec⁻¹(6x)?","o":["|x| ≥ 1/6","x > 6","x < −6","x = 6"],"a":0,"why":"Apply the domain condition to 6x."},{"q":"Real domain of cosec⁻¹ x?","o":["(−1, 1)","|x| ≥ 1","[0, ∞)","x ≠ 0"],"a":1,"why":"Apply the real domain restriction."},{"q":"Principal range of cosec⁻¹ x?","o":["[−π/2, π/2]","[0, π]","[−π/2, π/2] excluding 0","(−π/2, π/2)"],"a":2,"why":"Use the NCERT principal branch."},{"q":"Domain of sin⁻¹(x−7)?","o":["(6, 8)","[7, 8]","ℝ","[6, 8]"],"a":3,"why":"Solve −1 ≤ x−7 ≤ 1."},{"q":"Domain of sec⁻¹(x−7)?","o":["x ≤ 6 or x ≥ 8","x < 6 or x > 8","[6, 8]","ℝ"],"a":0,"why":"Solve |x−7|≥1."},{"q":"Domain of cosec⁻¹(7x)?","o":["x > 7","|x| ≥ 1/7","x < −7","x = 7"],"a":1,"why":"Apply the domain condition to 7x."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();const names=['arcsin','arccos','arctan','arccot','arcsec','arccsc'],ranges=["[−π/2, π/2]","[0, π]","(−π/2, π/2)","(0, π)","[0, π] excluding π/2","[−π/2, π/2] excluding 0"];names.forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});for(const [name,value] of [['a',1],['b',0],['x',0]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step=1;i.value=value;l.append(i);root.append(l)}const inputs=[...root.querySelectorAll('input')];function draw(){out.replaceChildren();const [a,b,x]=inputs.map(i=>Number(i.value)),m=Number(mode.value),line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(inputs.some(i=>!i.value.trim())||![a,b,x].every(v=>Number.isInteger(v)&&Math.abs(v)<=100)){line('Enter integers from −100 to 100.');return}const ok=u=>m<2?Math.abs(u)<=1:m<4?true:Math.abs(u)>=1,F=u=>m===0?Math.asin(u):m===1?Math.acos(u):m===2?Math.atan(u):m===3?Math.atan2(1,u):m===4?Math.acos(1/u):Math.asin(1/u),fn=z=>ok(a*z+b)?F(a*z+b):NaN,fmt=v=>Number(v.toPrecision(10)),lo=a===0?0:Math.min((-1-b)/a,(1-b)/a),hi=a===0?0:Math.max((-1-b)/a,(1-b)/a);line(names[m]+'('+a+'x + '+b+')');line('Domain: '+(a===0?(ok(b)?'ℝ':'∅'):m<2?'['+fmt(lo)+', '+fmt(hi)+']':m<4?'ℝ':'(−∞, '+fmt(lo)+'] ∪ ['+fmt(hi)+', ∞)'));line('Range: '+(a===0?(ok(b)?'{'+fmt(F(b))+'}':'∅'):ranges[m]));line('Argument: '+(a*x+b));const y=fn(x);if(Number.isFinite(y)){line('Value: '+fmt(y)+' radians; '+fmt(y*180/Math.PI)+' degrees');const v=m===0?Math.sin(y):m===1?Math.cos(y):m===2?Math.tan(y):m===3?Math.cos(y)/Math.sin(y):m===4?1/Math.cos(y):1/Math.sin(y);line('Forward substitution residual: '+Math.abs(v-(a*x+b)).toExponential(3))}else line('Input excluded from domain.');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 240');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Composite inverse trigonometric graph');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z},span=Math.max(3,Math.abs(lo)+1,Math.abs(hi)+1,Math.abs(x)+1),X=z=>160+150*z/span,Y=z=>120-34*z;el('line',{x1:10,y1:120,x2:310,y2:120,stroke:'#94a3b8'});el('line',{x1:160,y1:10,x2:160,y2:230,stroke:'#94a3b8'});let path='',prev=false;for(let i=0;i<=1000;i++){const z=-span+2*span*i/1000,v=fn(z);if(!Number.isFinite(v)){prev=false;continue}path+=(prev?'L':'M')+X(z)+' '+Y(v)+' ';prev=true}el('path',{d:path,fill:'none',stroke:'#2563eb','stroke-width':2});if(a!==0&&(m<2||m>=4))for(const z of [lo,hi]){el('line',{x1:X(z),y1:10,x2:X(z),y2:230,stroke:'#94a3b8','stroke-dasharray':'4 3'});const v=F(z===lo?(a>0?-1:1):(a>0?1:-1));el('circle',{cx:X(z),cy:Y(v),r:4,fill:'#2563eb'})}if(Number.isFinite(y))el('circle',{cx:X(x),cy:Y(y),r:4,fill:'#16a34a'});out.append(svg);line('Graph x window: ±'+fmt(span)+'; vertical axis in radians. Filled boundary points are included.')}mode.onchange=draw;root.oninput=draw;$('simCalculate').onclick=draw;draw()}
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
w.SkillUpClass12InverseTrigDomainRange={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
