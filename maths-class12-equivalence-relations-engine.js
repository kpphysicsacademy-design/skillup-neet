/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-equivalence-relations","title":"Equivalence Relations","chapter":"Relations and Functions","cards":[["Equivalence relation","A relation is an equivalence relation exactly when it is reflexive, symmetric and transitive."],["Classes and partitions","The class [a] contains all elements related to a. Equivalence classes are nonempty, disjoint or identical, and cover the set. Every partition defines an equivalence relation."],["Congruence modulo m","a ≡ b (mod m) means m divides a−b. The classes are residue classes. Check all diagonal pairs, reverse pairs and composable triples."]]}];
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
function build(id){if(id!=="class12-equivalence-relations")throw Error('Unknown topic');return [{"q":"How many residue classes does congruence modulo 2 define on the integers?","o":["2","1","3","4"],"a":0,"why":"The residues are 0 through m−1."},{"q":"Which integer is congruent to 1 modulo 2?","o":["2","3","4","4"],"a":1,"why":"The difference from 1 must be divisible by 2."},{"q":"On {0,…,3}, how many elements are in the class of 0 modulo 2?","o":["1","3","2","4"],"a":2,"why":"The class is {0,2}."},{"q":"A partition has 2 singleton blocks. How many pairs are in its equivalence relation?","o":["0","4","3","2"],"a":3,"why":"Each singleton contributes one diagonal pair."},{"q":"A partition consists of blocks of sizes 2 and 1. How many related ordered pairs are there?","o":["5","3","4","9"],"a":0,"why":"Each block contributes its size squared."},{"q":"On a set of 2 elements, which relation is NOT an equivalence relation?","o":["Identity relation","Empty relation","Universal relation","Equality"],"a":1,"why":"The empty relation on a nonempty set is not reflexive."},{"q":"How many residue classes does congruence modulo 3 define on the integers?","o":["2","4","3","6"],"a":2,"why":"The residues are 0 through m−1."},{"q":"Which integer is congruent to 1 modulo 3?","o":["3","5","6","4"],"a":3,"why":"The difference from 1 must be divisible by 3."},{"q":"On {0,…,5}, how many elements are in the class of 0 modulo 3?","o":["2","1","3","6"],"a":0,"why":"The class is {0,3}."},{"q":"A partition has 3 singleton blocks. How many pairs are in its equivalence relation?","o":["0","3","9","4"],"a":1,"why":"Each singleton contributes one diagonal pair."},{"q":"A partition consists of blocks of sizes 3 and 1. How many related ordered pairs are there?","o":["4","9","10","16"],"a":2,"why":"Each block contributes its size squared."},{"q":"On a set of 3 elements, which relation is NOT an equivalence relation?","o":["Identity relation","Universal relation","Equality","Empty relation"],"a":3,"why":"The empty relation on a nonempty set is not reflexive."},{"q":"How many residue classes does congruence modulo 4 define on the integers?","o":["4","3","5","8"],"a":0,"why":"The residues are 0 through m−1."},{"q":"Which integer is congruent to 1 modulo 4?","o":["4","5","6","8"],"a":1,"why":"The difference from 1 must be divisible by 4."},{"q":"On {0,…,7}, how many elements are in the class of 0 modulo 4?","o":["1","3","2","8"],"a":2,"why":"The class is {0,4}."},{"q":"A partition has 4 singleton blocks. How many pairs are in its equivalence relation?","o":["0","16","5","4"],"a":3,"why":"Each singleton contributes one diagonal pair."},{"q":"A partition consists of blocks of sizes 4 and 1. How many related ordered pairs are there?","o":["17","5","16","25"],"a":0,"why":"Each block contributes its size squared."},{"q":"On a set of 4 elements, which relation is NOT an equivalence relation?","o":["Identity relation","Empty relation","Universal relation","Equality"],"a":1,"why":"The empty relation on a nonempty set is not reflexive."},{"q":"How many residue classes does congruence modulo 5 define on the integers?","o":["4","6","5","10"],"a":2,"why":"The residues are 0 through m−1."},{"q":"Which integer is congruent to 1 modulo 5?","o":["5","7","10","6"],"a":3,"why":"The difference from 1 must be divisible by 5."},{"q":"On {0,…,9}, how many elements are in the class of 0 modulo 5?","o":["2","1","3","10"],"a":0,"why":"The class is {0,5}."},{"q":"A partition has 5 singleton blocks. How many pairs are in its equivalence relation?","o":["0","5","25","6"],"a":1,"why":"Each singleton contributes one diagonal pair."},{"q":"A partition consists of blocks of sizes 5 and 1. How many related ordered pairs are there?","o":["6","25","26","36"],"a":2,"why":"Each block contributes its size squared."},{"q":"On a set of 5 elements, which relation is NOT an equivalence relation?","o":["Identity relation","Universal relation","Equality","Empty relation"],"a":3,"why":"The empty relation on a nonempty set is not reflexive."},{"q":"How many residue classes does congruence modulo 6 define on the integers?","o":["6","5","7","12"],"a":0,"why":"The residues are 0 through m−1."},{"q":"Which integer is congruent to 1 modulo 6?","o":["6","7","8","12"],"a":1,"why":"The difference from 1 must be divisible by 6."},{"q":"On {0,…,11}, how many elements are in the class of 0 modulo 6?","o":["1","3","2","12"],"a":2,"why":"The class is {0,6}."},{"q":"A partition has 6 singleton blocks. How many pairs are in its equivalence relation?","o":["0","36","7","6"],"a":3,"why":"Each singleton contributes one diagonal pair."},{"q":"A partition consists of blocks of sizes 6 and 1. How many related ordered pairs are there?","o":["37","7","36","49"],"a":0,"why":"Each block contributes its size squared."},{"q":"On a set of 6 elements, which relation is NOT an equivalence relation?","o":["Identity relation","Empty relation","Universal relation","Equality"],"a":1,"why":"The empty relation on a nonempty set is not reflexive."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Congruence modulo m','Universal','Identity','Less than or equal','Custom'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;modes.append(o)});const label=document.createElement('label'),input=document.createElement('input');label.textContent='Set size';input.type='number';input.min=1;input.max=6;input.value=3;label.append(input);root.append(label);const ml=document.createElement('label'),mod=document.createElement('input');ml.textContent='Modulus m';mod.type='number';mod.min=1;mod.max=6;mod.value=2;ml.append(mod);root.append(ml);let pairs=new Set(),size=3;const key=(a,b)=>a+','+b;function reset(){const n=Number(input.value);if(!Number.isInteger(n)||n<1||n>6){out.textContent='Enter a set size from 1 to 6.';return}const m=Number(modes.value),k=Number(mod.value);ml.hidden=m!==0;if(m===0&&(!Number.isInteger(k)||k<1||k>6)){out.textContent='Enter modulus 1 to 6.';return}size=n;pairs=new Set();for(let a=1;a<=n;a++)for(let b=1;b<=n;b++)if(m===0&&(a-b)%k===0||m===1||m===2&&a===b||m===3&&a<=b)pairs.add(key(a,b));draw()}function draw(){out.replaceChildren();const n=size,has=(a,b)=>pairs.has(key(a,b)),line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};let reflexive=null,symmetric=null,anti=null,trans=null;for(let a=1;a<=n;a++){if(!has(a,a))reflexive??=key(a,a);for(let b=1;b<=n;b++){if(has(a,b)&&!has(b,a))symmetric??=key(a,b);if(a!==b&&has(a,b)&&has(b,a))anti??=key(a,b);for(let c=1;c<=n;c++)if(has(a,b)&&has(b,c)&&!has(a,c))trans??=a+'→'+b+'→'+c}}line('R = {'+[...pairs].map(v=>'('+v+')').join(', ')+'}');line('Empty: '+(pairs.size===0)+'; Universal: '+(pairs.size===n*n)+'; Identity: '+(pairs.size===n&&!reflexive));for(const [name,witness] of [['Reflexive',reflexive],['Symmetric',symmetric],['Antisymmetric',anti],['Transitive',trans]])line(name+': '+(witness===null?'Yes':'No — counterexample '+witness));const eq=reflexive===null&&symmetric===null&&trans===null;line('Equivalence relation: '+(eq?'Yes':'No'));if(eq){const seen=new Set(),classes=[];for(let a=1;a<=n;a++){if(seen.has(a))continue;const group=[];for(let b=1;b<=n;b++)if(has(a,b)){group.push(b);seen.add(b)}classes.push(group)}line('Partition: '+classes.map(g=>'{'+g.join(', ')+'}').join(' | '));const expected=classes.reduce((sum,g)=>sum+g.length*g.length,0);line('Partition pair count: '+expected+'; exact agreement: '+(expected===pairs.size&&seen.size===n?'consistent':'mismatch'));const blocks=document.createElement('div');blocks.style.display='flex';blocks.style.flexWrap='wrap';blocks.style.gap='8px';classes.forEach((g,i)=>{const b=document.createElement('div');b.style.border='1px solid #94a3b8';b.style.borderRadius='8px';b.style.padding='8px';b.textContent='Class '+(i+1)+': {'+g.join(', ')+'}';blocks.append(b)});out.append(blocks)}else line('No equivalence partition: repair the failed properties.');line('Tap matrix cells to toggle ordered pairs.');const table=document.createElement('table');table.style.width='100%';for(let a=0;a<=n;a++){const tr=document.createElement('tr');for(let b=0;b<=n;b++){const td=document.createElement(a===0||b===0?'th':'td');if(a===0||b===0)td.textContent=a||b||'R';else{const btn=document.createElement('button');btn.type='button';btn.textContent=has(a,b)?'1':'0';btn.style.width='100%';btn.style.minHeight='32px';btn.setAttribute('aria-label','Pair '+a+','+b);btn.setAttribute('aria-pressed',String(has(a,b)));btn.style.background=has(a,b)?'#dcfce7':'#fff';btn.onclick=()=>{modes.value='4';const k=key(a,b);if(pairs.has(k))pairs.delete(k);else pairs.add(k);draw()};td.append(btn)}tr.append(td)}table.append(tr)}out.append(table);const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 260');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Mapping diagram for relation');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z},y=i=>30+(i-1)*200/Math.max(1,n-1);for(let a=1;a<=n;a++)for(let b=1;b<=n;b++)if(has(a,b))el('line',{x1:58,y1:y(a),x2:262,y2:y(b),stroke:'#2563eb','stroke-width':1.5});for(let i=1;i<=n;i++)for(const x of [42,278]){el('circle',{cx:x,cy:y(i),r:15,fill:'#dbeafe',stroke:'#64748b'});el('text',{x,y:y(i)+4,'text-anchor':'middle',fill:'#111827'}).textContent=i}out.append(svg);line('Exact verification: checked '+n+' diagonal positions, '+n*n+' ordered pairs and '+n*n*n+' triples.')}modes.onchange=reset;input.oninput=reset;mod.oninput=reset;$('simCalculate').onclick=draw;reset()}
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
w.SkillUpClass12EquivalenceRelations={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
