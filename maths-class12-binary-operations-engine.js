/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-binary-operations","title":"Binary Operations","chapter":"Relations and Functions","cards":[["Closure and binary operations","A binary operation on S is a function S×S→S. Every ordered pair must have exactly one result in S. A Cayley table lists these results."],["Commutativity and associativity","Commutativity requires a*b=b*a for all pairs. Associativity requires (a*b)*c=a*(b*c) for all triples. These are independent properties."],["Identity and inverses","A two-sided identity e satisfies e*a=a*e=a. An inverse b of a satisfies a*b=b*a=e. Modular addition has identity 0; modular multiplication has identity 1 for modulus at least 2."]]}];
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
function build(id){if(id!=="class12-binary-operations")throw Error('Unknown topic');return [{"q":"On residues modulo 3, compute (2+2) mod 3.","o":["1","0","2","2"],"a":0,"why":"Reduce 4 modulo 3."},{"q":"On residues modulo 3, compute (2×2) mod 3.","o":["0","1","2","2"],"a":1,"why":"Both factors are congruent to −1."},{"q":"What is the additive identity modulo 3?","o":["1","2","0","3"],"a":2,"why":"Adding zero leaves every residue unchanged."},{"q":"What is the additive inverse of 1 modulo 3?","o":["0","1","3","2"],"a":3,"why":"Their sum is congruent to zero."},{"q":"How many binary operations exist on a set of 3 elements?","o":["19683","27","9","19682"],"a":0,"why":"Each of n² ordered pairs independently has n possible outputs."},{"q":"How many ordered triples must an exhaustive associativity check consider on a 3-element set?","o":["9","27","3","28"],"a":1,"why":"There are n choices for each of three inputs."},{"q":"On residues modulo 4, compute (3+2) mod 4.","o":["0","2","1","3"],"a":2,"why":"Reduce 5 modulo 4."},{"q":"On residues modulo 4, compute (3×3) mod 4.","o":["0","2","3","1"],"a":3,"why":"Both factors are congruent to −1."},{"q":"What is the additive identity modulo 4?","o":["0","1","2","4"],"a":0,"why":"Adding zero leaves every residue unchanged."},{"q":"What is the additive inverse of 1 modulo 4?","o":["0","3","1","4"],"a":1,"why":"Their sum is congruent to zero."},{"q":"How many binary operations exist on a set of 4 elements?","o":["256","16","4294967296","4294967295"],"a":2,"why":"Each of n² ordered pairs independently has n possible outputs."},{"q":"How many ordered triples must an exhaustive associativity check consider on a 4-element set?","o":["16","4","65","64"],"a":3,"why":"There are n choices for each of three inputs."},{"q":"On residues modulo 5, compute (4+2) mod 5.","o":["1","0","2","4"],"a":0,"why":"Reduce 6 modulo 5."},{"q":"On residues modulo 5, compute (4×4) mod 5.","o":["0","1","2","4"],"a":1,"why":"Both factors are congruent to −1."},{"q":"What is the additive identity modulo 5?","o":["1","2","0","5"],"a":2,"why":"Adding zero leaves every residue unchanged."},{"q":"What is the additive inverse of 1 modulo 5?","o":["0","1","5","4"],"a":3,"why":"Their sum is congruent to zero."},{"q":"How many binary operations exist on a set of 5 elements?","o":["298023223876953125","3125","25","298023223876953124"],"a":0,"why":"Each of n² ordered pairs independently has n possible outputs."},{"q":"How many ordered triples must an exhaustive associativity check consider on a 5-element set?","o":["25","125","5","126"],"a":1,"why":"There are n choices for each of three inputs."},{"q":"On residues modulo 6, compute (5+2) mod 6.","o":["0","2","1","5"],"a":2,"why":"Reduce 7 modulo 6."},{"q":"On residues modulo 6, compute (5×5) mod 6.","o":["0","2","5","1"],"a":3,"why":"Both factors are congruent to −1."},{"q":"What is the additive identity modulo 6?","o":["0","1","2","6"],"a":0,"why":"Adding zero leaves every residue unchanged."},{"q":"What is the additive inverse of 1 modulo 6?","o":["0","5","1","6"],"a":1,"why":"Their sum is congruent to zero."},{"q":"How many binary operations exist on a set of 6 elements?","o":["46656","36","10314424798490535546171949056","10314424798490535546171949055"],"a":2,"why":"Each of n² ordered pairs independently has n possible outputs."},{"q":"How many ordered triples must an exhaustive associativity check consider on a 6-element set?","o":["36","6","217","216"],"a":3,"why":"There are n choices for each of three inputs."},{"q":"On residues modulo 7, compute (6+2) mod 7.","o":["1","0","2","6"],"a":0,"why":"Reduce 8 modulo 7."},{"q":"On residues modulo 7, compute (6×6) mod 7.","o":["0","1","2","6"],"a":1,"why":"Both factors are congruent to −1."},{"q":"What is the additive identity modulo 7?","o":["1","2","0","7"],"a":2,"why":"Adding zero leaves every residue unchanged."},{"q":"What is the additive inverse of 1 modulo 7?","o":["0","1","7","6"],"a":3,"why":"Their sum is congruent to zero."},{"q":"How many binary operations exist on a set of 7 elements?","o":["256923577521058878088611477224235621321607","823543","49","256923577521058878088611477224235621321606"],"a":0,"why":"Each of n² ordered pairs independently has n possible outputs."},{"q":"How many ordered triples must an exhaustive associativity check consider on a 7-element set?","o":["49","343","7","344"],"a":1,"why":"There are n choices for each of three inputs."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Modular addition','Modular multiplication','Modular subtraction','Left projection','Custom operation'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;modes.append(o)});const l=document.createElement('label'),input=document.createElement('input');l.textContent='Set size / modulus';input.type='number';input.min=2;input.max=6;input.value=3;l.append(input);root.append(l);let n=3,T=[];function reset(){const k=Number(input.value);if(!Number.isInteger(k)||k<2||k>6){out.textContent='Enter a size from 2 to 6.';return}n=k;const m=Number(modes.value);T=Array.from({length:n},(_,a)=>Array.from({length:n},(_,b)=>m===0?(a+b)%n:m===1?a*b%n:m===2?(a-b+n)%n:m===3?a:0));draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},A=Array.from({length:n},(_,i)=>i),closed=T.every(r=>r.every(v=>Number.isInteger(v)&&v>=0&&v<n));let cw=null,aw=null,ow=null;for(const a of A)for(const b of A){if(!A.includes(T[a][b]))ow??=[a,b];if(T[a][b]!==T[b][a])cw??=[a,b];if(closed)for(const c of A)if(T[T[a][b]][c]!==T[a][T[b][c]])aw??=[a,b,c]}const ids=closed?A.filter(e=>A.every(a=>T[e][a]===a&&T[a][e]===a)):[];line('S = {'+A.join(', ')+'}');line('Closure: '+(closed?'Yes':'No — '+ow.join(', ')));line('Commutativity: '+(!closed?'Not applicable':cw?'No — '+cw.join(', '):'Yes'));line('Associativity: '+(!closed?'Not applicable':aw?'No — '+aw.join(', '):'Yes'));line('Two-sided identity: '+(ids.length?ids.join(', '):'None'));if(ids.length){const e=ids[0];for(const a of A){const inv=A.filter(b=>T[a][b]===e&&T[b][a]===e);line('Inverses of '+a+': '+(inv.length?inv.join(', '):'None'))}}line('Cayley table: choose each result. Outside-set result demonstrates failure of closure.');const table=document.createElement('table');table.style.width='100%';table.style.tableLayout='fixed';for(let a=-1;a<n;a++){const tr=document.createElement('tr');for(let b=-1;b<n;b++){const td=document.createElement(a<0||b<0?'th':'td');if(a<0||b<0)td.textContent=a<0&&b<0?'*':a<0?b:a;else{const sel=document.createElement('select');sel.style.width='100%';sel.style.minWidth='0';sel.setAttribute('aria-label','Result of '+a+' operation '+b);for(const v of [...A,n]){const o=document.createElement('option');o.value=v;o.textContent=v===n?'Out':v;sel.append(o)}sel.value=T[a][b];sel.onchange=()=>{T[a][b]=Number(sel.value);modes.value='4';draw()};td.append(sel)}tr.append(td)}table.append(tr)}out.append(table);line('Exact verification: '+n*n+' ordered pairs'+(closed?' and '+n*n*n+' ordered triples.':' checked; triple checks require closure.'));line('Number of binary operations on S: '+BigInt(n)**BigInt(n*n));}modes.onchange=reset;input.oninput=reset;$('simCalculate').onclick=draw;reset()}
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
w.SkillUpClass12BinaryOperations={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
