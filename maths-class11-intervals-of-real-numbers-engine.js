/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-intervals-of-real-numbers","title":"Intervals of Real Numbers","chapter":"Sets","cards":[["Open and closed intervals","(a,b) means a < x < b; [a,b] means a ≤ x ≤ b. Example: (2,5) excludes 2 and 5, while [2,5] includes both."],["Half-open intervals","[a,b) means a ≤ x < b; (a,b] means a < x ≤ b. Example: [−2,3) includes −2 but excludes 3."],["Unbounded intervals","Infinity always uses parentheses. x ≥ 2 gives [2,∞); x < 3 gives (−∞,3). Intersection keeps common values; union combines values."]]}];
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
function build(id){if(id!=="class11-intervals-of-real-numbers")throw Error('Unknown topic');return [{"q":"Write -6 < x < -3 in interval notation.","o":["(-6, -3)","[-6, -3)","(-6, -3]","[-6, -3]"],"a":0,"why":"Square brackets include endpoints; parentheses exclude them."},{"q":"Write -5 ≤ x < -2 in interval notation.","o":["(-5, -2)","[-5, -2)","[-5, -2]","(-5, -2]"],"a":1,"why":"Square brackets include endpoints; parentheses exclude them."},{"q":"Write -4 < x ≤ -1 in interval notation.","o":["[-4, -1]","(-4, -1)","(-4, -1]","[-4, -1)"],"a":2,"why":"Square brackets include endpoints; parentheses exclude them."},{"q":"Write -3 ≤ x ≤ 0 in interval notation.","o":["(-3, 0]","[-3, 0)","(-3, 0)","[-3, 0]"],"a":3,"why":"Square brackets include endpoints; parentheses exclude them."},{"q":"Write -2 < x < 1 in interval notation.","o":["(-2, 1)","[-2, 1)","(-2, 1]","[-2, 1]"],"a":0,"why":"Square brackets include endpoints; parentheses exclude them."},{"q":"Write -1 ≤ x < 2 in interval notation.","o":["(-1, 2)","[-1, 2)","[-1, 2]","(-1, 2]"],"a":1,"why":"Square brackets include endpoints; parentheses exclude them."},{"q":"Write 0 < x ≤ 3 in interval notation.","o":["[0, 3]","(0, 3)","(0, 3]","[0, 3)"],"a":2,"why":"Square brackets include endpoints; parentheses exclude them."},{"q":"Write 1 ≤ x ≤ 4 in interval notation.","o":["(1, 4]","[1, 4)","(1, 4)","[1, 4]"],"a":3,"why":"Square brackets include endpoints; parentheses exclude them."},{"q":"Write 2 < x < 5 in interval notation.","o":["(2, 5)","[2, 5)","(2, 5]","[2, 5]"],"a":0,"why":"Square brackets include endpoints; parentheses exclude them."},{"q":"Write 3 ≤ x < 6 in interval notation.","o":["(3, 6)","[3, 6)","[3, 6]","(3, 6]"],"a":1,"why":"Square brackets include endpoints; parentheses exclude them."},{"q":"Write 4 < x ≤ 7 in interval notation.","o":["[4, 7]","(4, 7)","(4, 7]","[4, 7)"],"a":2,"why":"Square brackets include endpoints; parentheses exclude them."},{"q":"Write 5 ≤ x ≤ 8 in interval notation.","o":["(5, 8]","[5, 8)","(5, 8)","[5, 8]"],"a":3,"why":"Square brackets include endpoints; parentheses exclude them."},{"q":"Which number belongs to (-3, 1)?","o":["-2","-3","1","2"],"a":0,"why":"Only the interior value satisfies both strict inequalities."},{"q":"Which number belongs to (-2, 2)?","o":["-2","-1","2","3"],"a":1,"why":"Only the interior value satisfies both strict inequalities."},{"q":"Which number belongs to (-1, 3)?","o":["-1","3","0","4"],"a":2,"why":"Only the interior value satisfies both strict inequalities."},{"q":"Which number belongs to (0, 4)?","o":["0","4","5","1"],"a":3,"why":"Only the interior value satisfies both strict inequalities."},{"q":"Which number belongs to (1, 5)?","o":["2","1","5","6"],"a":0,"why":"Only the interior value satisfies both strict inequalities."},{"q":"Which number belongs to (2, 6)?","o":["2","3","6","7"],"a":1,"why":"Only the interior value satisfies both strict inequalities."},{"q":"Write x > -2 as an interval.","o":["[-2, ∞)","(−∞, -2]","(-2, ∞)","(−∞, -2)"],"a":2,"why":"Infinity is never included; the finite endpoint follows the inequality."},{"q":"Write x ≥ -1 as an interval.","o":["(-1, ∞)","(−∞, -1]","(−∞, -1)","[-1, ∞)"],"a":3,"why":"Infinity is never included; the finite endpoint follows the inequality."},{"q":"Write x > 0 as an interval.","o":["(0, ∞)","[0, ∞)","(−∞, 0]","(−∞, 0)"],"a":0,"why":"Infinity is never included; the finite endpoint follows the inequality."},{"q":"Write x ≥ 1 as an interval.","o":["(1, ∞)","[1, ∞)","(−∞, 1]","(−∞, 1)"],"a":1,"why":"Infinity is never included; the finite endpoint follows the inequality."},{"q":"Find [-2, 2] ∩ [0, 4].","o":["[-2, 4]","(0, 2)","[0, 2]","[-2, 0]"],"a":2,"why":"The intersection uses the larger lower bound and smaller upper bound, both included."},{"q":"Find [-1, 3] ∩ [1, 5].","o":["[-1, 5]","(1, 3)","[-1, 1]","[1, 3]"],"a":3,"why":"The intersection uses the larger lower bound and smaller upper bound, both included."},{"q":"Find [0, 4] ∩ [2, 6].","o":["[2, 4]","[0, 6]","(2, 4)","[0, 2]"],"a":0,"why":"The intersection uses the larger lower bound and smaller upper bound, both included."},{"q":"Find [1, 5] ∩ [3, 7].","o":["[1, 7]","[3, 5]","(3, 5)","[1, 3]"],"a":1,"why":"The intersection uses the larger lower bound and smaller upper bound, both included."},{"q":"Find [-2, 1] ∪ [0, 3].","o":["[0, 1]","(-2, 3)","[-2, 3]","[-2, 1]"],"a":2,"why":"Overlapping closed intervals combine into one closed interval."},{"q":"Find [-1, 2] ∪ [1, 4].","o":["[1, 2]","(-1, 4)","[-1, 2]","[-1, 4]"],"a":3,"why":"Overlapping closed intervals combine into one closed interval."},{"q":"Find [0, 3] ∪ [2, 5].","o":["[0, 5]","[2, 3]","(0, 5)","[0, 3]"],"a":0,"why":"Overlapping closed intervals combine into one closed interval."},{"q":"Find [1, 4] ∪ [3, 6].","o":["[3, 4]","[1, 6]","(1, 6)","[1, 4]"],"a":1,"why":"Overlapping closed intervals combine into one closed interval."}];}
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
 function makeSimulator(){
 const root=$('simFields');root.replaceChildren();const out=$('simOutput');out.textContent='';
 for(const [name,value] of [['Lower endpoint',-2],['Upper endpoint',3],['Test element',1]]){const label=document.createElement('label');label.textContent=name;const input=document.createElement('input');input.type='number';input.step='any';input.value=value;label.append(input);root.append(label)}
 const modes=$('simMode');modes.replaceChildren();['Closed [a,b]','Open (a,b)','Half-open [a,b)','Half-open (a,b]','Right ray [a,∞)','Right ray (a,∞)','Left ray (−∞,b]','Left ray (−∞,b)'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});
 function calculate(){const inputs=[...root.querySelectorAll('input')], [a,b,x]=inputs.map(i=>Number(i.value));out.replaceChildren();if(inputs.some(i=>!i.value.trim()||!Number.isFinite(Number(i.value)))||(Number(modes.value)<4&&a>b)){out.textContent='Enter finite ordered endpoints and a test number.';return}
 const m=Number(modes.value);if(m>=4){const right=m<6,closed=m===4||m===6,v=right?a:b,notation=right?(closed?'[':'(')+v+', ∞)':'(−∞, '+v+(closed?']':')'),inside=right?(closed?x>=v:x>v):(closed?x<=v:x<v);out.textContent=notation+'; '+x+(inside?' ∈ ':' ∉ ')+notation;const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 300 80');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label',notation+' number line');const el=(tag,attrs,label)=>{const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(label!==undefined)n.textContent=label;svg.append(n)};el('line',{x1:10,x2:290,y1:30,y2:30,stroke:'#111827'});el('line',{x1:right?150:15,x2:right?285:150,y1:30,y2:30,stroke:'#16803c','stroke-width':4});el('path',{d:right?'M275 23 L285 30 L275 37':'M25 23 L15 30 L25 37',stroke:'#16803c',fill:'none','stroke-width':3});el('circle',{cx:150,cy:30,r:5,fill:closed?'#16803c':'white',stroke:'#16803c','stroke-width':2});el('text',{x:150,y:55,'text-anchor':'middle','font-size':12},String(v));out.append(svg);return}const l=m===0||m===2,r=m===0||m===3,empty=a===b&&!(l&&r),inside=!empty&&(l?x>=a:x>a)&&(r?x<=b:x<b);const notation=empty?'∅':(l?'[':'(')+a+', '+b+(r?']':')');out.textContent=notation+'; '+x+(inside?' ∈ ':' ∉ ')+notation;
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 300 80');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label',notation+' number line');function el(tag,attrs,label){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(label!==undefined)n.textContent=label;svg.append(n)}
 el('line',{x1:10,x2:290,y1:30,y2:30,stroke:'#111827'});if(!empty){el('line',{x1:65,x2:a===b?65:235,y1:30,y2:30,stroke:'#16803c','stroke-width':4});for(const [px,closed] of [[65,l],[a===b?65:235,r]])el('circle',{cx:px,cy:30,r:5,fill:closed?'#16803c':'white',stroke:'#16803c','stroke-width':2});}el('text',{x:65,y:55,'text-anchor':'middle','font-size':12},String(a));if(a!==b)el('text',{x:235,y:55,'text-anchor':'middle','font-size':12},String(b));out.append(svg)}
 $('simCalculate').onclick=calculate;modes.onchange=calculate;calculate();
 }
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
w.SkillUpClass11Intervals={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
