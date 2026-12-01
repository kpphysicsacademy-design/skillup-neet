/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-functions-and-mappings","title":"Functions and Mappings","chapter":"Relations and Functions","cards":[["Definition of a function","A function f: A → B assigns exactly one element of B to every element of A."],["Function or non-function","Missing images or multiple distinct images for one input violate the definition. Different inputs may share an output."],["Domain, codomain and range","Domain is A, codomain is B, and range is the set of actual outputs. For finite sets there are n(B)^n(A) functions."]]}];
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
function build(id){if(id!=="class11-functions-and-mappings")throw Error('Unknown topic');return [{"q":"For A = {1, 2}, which relation defines a function from A to B = {0, 1}?","o":["{(1, 0), (2, 0)}","{(1, 0), (1, 1)}","{(2, 1)}","{(1, 0), (2, 0), (2, 1)}"],"a":0,"why":"Every element of A must have exactly one image; repeated outputs are allowed."},{"q":"If f(x) = 2x + 2, find f(3).","o":["5","8","7","9"],"a":1,"why":"Substitute x = 3: 2 × 3 + 2 = 8."},{"q":"A has 5 elements and B has 2 elements. How many functions from A to B exist? (Case 3)","o":["33","31","32","34"],"a":2,"why":"Each of the 5 inputs independently has 2 possible outputs, giving 2^5 = 32."},{"q":"For A = {4, 5}, which relation defines a function from A to B = {0, 1}?","o":["{(4, 0), (4, 1)}","{(5, 1)}","{(4, 0), (5, 0), (5, 1)}","{(4, 0), (5, 0)}"],"a":3,"why":"Every element of A must have exactly one image; repeated outputs are allowed."},{"q":"If f(x) = 2x + 5, find f(3).","o":["11","8","10","12"],"a":0,"why":"Substitute x = 3: 2 × 3 + 5 = 11."},{"q":"A has 3 elements and B has 2 elements. How many functions from A to B exist? (Case 6)","o":["9","8","7","10"],"a":1,"why":"Each of the 3 inputs independently has 2 possible outputs, giving 2^3 = 8."},{"q":"For A = {7, 8}, which relation defines a function from A to B = {0, 1}?","o":["{(7, 0), (7, 1)}","{(8, 1)}","{(7, 0), (8, 0)}","{(7, 0), (8, 0), (8, 1)}"],"a":2,"why":"Every element of A must have exactly one image; repeated outputs are allowed."},{"q":"If f(x) = 2x + 8, find f(3).","o":["11","13","15","14"],"a":3,"why":"Substitute x = 3: 2 × 3 + 8 = 14."},{"q":"A has 6 elements and B has 2 elements. How many functions from A to B exist? (Case 9)","o":["64","65","63","66"],"a":0,"why":"Each of the 6 inputs independently has 2 possible outputs, giving 2^6 = 64."},{"q":"For A = {10, 11}, which relation defines a function from A to B = {0, 1}?","o":["{(10, 0), (10, 1)}","{(10, 0), (11, 0)}","{(11, 1)}","{(10, 0), (11, 0), (11, 1)}"],"a":1,"why":"Every element of A must have exactly one image; repeated outputs are allowed."},{"q":"If f(x) = 2x + 11, find f(3).","o":["14","16","17","18"],"a":2,"why":"Substitute x = 3: 2 × 3 + 11 = 17."},{"q":"A has 4 elements and B has 2 elements. How many functions from A to B exist? (Case 12)","o":["17","15","18","16"],"a":3,"why":"Each of the 4 inputs independently has 2 possible outputs, giving 2^4 = 16."},{"q":"For A = {13, 14}, which relation defines a function from A to B = {0, 1}?","o":["{(13, 0), (14, 0)}","{(13, 0), (13, 1)}","{(14, 1)}","{(13, 0), (14, 0), (14, 1)}"],"a":0,"why":"Every element of A must have exactly one image; repeated outputs are allowed."},{"q":"If f(x) = 2x + 14, find f(3).","o":["17","20","19","21"],"a":1,"why":"Substitute x = 3: 2 × 3 + 14 = 20."},{"q":"A has 2 elements and B has 2 elements. How many functions from A to B exist? (Case 15)","o":["5","3","4","6"],"a":2,"why":"Each of the 2 inputs independently has 2 possible outputs, giving 2^2 = 4."},{"q":"For A = {16, 17}, which relation defines a function from A to B = {0, 1}?","o":["{(16, 0), (16, 1)}","{(17, 1)}","{(16, 0), (17, 0), (17, 1)}","{(16, 0), (17, 0)}"],"a":3,"why":"Every element of A must have exactly one image; repeated outputs are allowed."},{"q":"If f(x) = 2x + 17, find f(3).","o":["23","20","22","24"],"a":0,"why":"Substitute x = 3: 2 × 3 + 17 = 23."},{"q":"A has 5 elements and B has 2 elements. How many functions from A to B exist? (Case 18)","o":["33","32","31","34"],"a":1,"why":"Each of the 5 inputs independently has 2 possible outputs, giving 2^5 = 32."},{"q":"For A = {19, 20}, which relation defines a function from A to B = {0, 1}?","o":["{(19, 0), (19, 1)}","{(20, 1)}","{(19, 0), (20, 0)}","{(19, 0), (20, 0), (20, 1)}"],"a":2,"why":"Every element of A must have exactly one image; repeated outputs are allowed."},{"q":"If f(x) = 2x + 20, find f(3).","o":["23","25","27","26"],"a":3,"why":"Substitute x = 3: 2 × 3 + 20 = 26."},{"q":"A has 3 elements and B has 2 elements. How many functions from A to B exist? (Case 21)","o":["8","9","7","10"],"a":0,"why":"Each of the 3 inputs independently has 2 possible outputs, giving 2^3 = 8."},{"q":"For A = {22, 23}, which relation defines a function from A to B = {0, 1}?","o":["{(22, 0), (22, 1)}","{(22, 0), (23, 0)}","{(23, 1)}","{(22, 0), (23, 0), (23, 1)}"],"a":1,"why":"Every element of A must have exactly one image; repeated outputs are allowed."},{"q":"If f(x) = 2x + 23, find f(3).","o":["26","28","29","30"],"a":2,"why":"Substitute x = 3: 2 × 3 + 23 = 29."},{"q":"A has 6 elements and B has 2 elements. How many functions from A to B exist? (Case 24)","o":["65","63","66","64"],"a":3,"why":"Each of the 6 inputs independently has 2 possible outputs, giving 2^6 = 64."},{"q":"For A = {25, 26}, which relation defines a function from A to B = {0, 1}?","o":["{(25, 0), (26, 0)}","{(25, 0), (25, 1)}","{(26, 1)}","{(25, 0), (26, 0), (26, 1)}"],"a":0,"why":"Every element of A must have exactly one image; repeated outputs are allowed."},{"q":"If f(x) = 2x + 26, find f(3).","o":["29","32","31","33"],"a":1,"why":"Substitute x = 3: 2 × 3 + 26 = 32."},{"q":"A has 4 elements and B has 2 elements. How many functions from A to B exist? (Case 27)","o":["17","15","16","18"],"a":2,"why":"Each of the 4 inputs independently has 2 possible outputs, giving 2^4 = 16."},{"q":"For A = {28, 29}, which relation defines a function from A to B = {0, 1}?","o":["{(28, 0), (28, 1)}","{(29, 1)}","{(28, 0), (29, 0), (29, 1)}","{(28, 0), (29, 0)}"],"a":3,"why":"Every element of A must have exactly one image; repeated outputs are allowed."},{"q":"If f(x) = 2x + 29, find f(3).","o":["35","32","34","36"],"a":0,"why":"Substitute x = 3: 2 × 3 + 29 = 35."},{"q":"A has 2 elements and B has 2 elements. How many functions from A to B exist? (Case 30)","o":["5","4","3","6"],"a":1,"why":"Each of the 2 inputs independently has 2 possible outputs, giving 2^2 = 4."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();for(const [name,value] of [['Set A','1,2,3'],['Set B','a,b,c'],['Mapping pairs (x:y, comma separated)','1:a,2:a,3:b']]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.value=value;label.append(input);root.append(label)}['Mapping diagram','Function identification','Function evaluation','Number of possible functions'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value] of [['Coefficient a',2],['Coefficient b',3],['Input x',4]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.step='any';input.value=value;label.append(input);root.append(label)}function calculate(){const mode=Number(modes.value),inputs=[...root.querySelectorAll('input')];for(let j=0;j<inputs.length;j++)inputs[j].parentElement.hidden=mode===2?j<3:j>=3||(mode===3&&j===2);if(mode===2){out.replaceChildren();const vals=inputs.slice(3),[a,b,x]=vals.map(i=>Number(i.value)),y=a*x+b;if(vals.some(i=>!i.value.trim())||![a,b,x,y].every(Number.isFinite)){out.textContent='Enter finite numeric values.';return}out.textContent='f(x) = ax + b; f('+x+') = '+a+' × '+x+' + ('+b+') = '+y;return}if(mode===3){const parse=s=>[...new Set(s.split(',').map(x=>x.trim()).filter(Boolean))],m=parse(inputs[0].value).length,n=parse(inputs[1].value).length;out.textContent='Number of functions = n(B)^n(A) = '+n+'^'+m+(m<=256&&n<=10000?' = '+(BigInt(n)**BigInt(m)).toString():'')+(m===0?' (one empty function)':'');return}const [a,b,r]=[...root.querySelectorAll('input')].map(x=>x.value);const parse=s=>[...new Set(s.split(',').map(x=>x.trim()).filter(Boolean))],A=parse(a),B=parse(b),R=parse(r).map(s=>s.split(':').map(x=>x.trim()));out.replaceChildren();if(R.some(p=>p.length!==2||!A.includes(p[0])||!B.includes(p[1]))){out.textContent='Each pair must be x:y with x in A and y in B.';return}const D=A.filter(x=>R.some(p=>p[0]===x)),G=B.filter(y=>R.some(p=>p[1]===y)),fmt=x=>x.length?'{'+x.join(', ')+'}':'∅';const p=document.createElement('p');p.textContent='Used inputs = '+fmt(D)+'; Declared domain = '+fmt(A)+'; Range = '+fmt(G)+'; Codomain = '+fmt(B);out.append(p);const missing=A.filter(x=>!R.some(p=>p[0]===x)),multiple=A.filter(x=>new Set(R.filter(p=>p[0]===x).map(p=>p[1])).size>1),status=document.createElement('p');status.textContent=missing.length||multiple.length?'Not a function. Missing outputs: '+fmt(missing)+'; Multiple outputs: '+fmt(multiple):'Valid function: every input has exactly one output.';out.append(status);if(Number(modes.value)||Math.max(A.length,B.length)>20)return;const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),height=Math.max(140,Math.max(A.length,B.length)*36+55);svg.setAttribute('viewBox','0 0 320 '+height);svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Relation mapping diagram');const el=(tag,attrs,parent=svg)=>{const x=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);parent.append(x);return x};const defs=el('defs',{}),marker=el('marker',{id:'relationArrow',markerWidth:8,markerHeight:8,refX:7,refY:3,orient:'auto'},defs);el('path',{d:'M0 0 L7 3 L0 6 Z',fill:'#15803d'},marker);for(const [x,y] of R)el('line',{x1:100,y1:45+A.indexOf(x)*36,x2:220,y2:45+B.indexOf(y)*36,stroke:'#15803d','stroke-width':1.5,'marker-end':'url(#relationArrow)'});for(const [items,x,name] of [[A,65,'A'],[B,255,'B']]){el('text',{x,y:18,'text-anchor':'middle',fill:'currentColor'}).textContent=name;items.forEach((v,i)=>{el('rect',{x:x-32,y:31+i*36,width:64,height:28,rx:6,fill:'#f0fdf4',stroke:'#64748b'});el('text',{x,y:50+i*36,'text-anchor':'middle',fill:'#111827','font-size':12}).textContent=v.length>9?v.slice(0,8)+'…':v;})}out.append(svg);}modes.onchange=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Functions={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
