/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-types-of-matrices","title":"Types of Matrices","chapter":"Matrices","cards":[["Shape-based types","Row matrices have one row, column matrices one column, square matrices equal row and column counts, and rectangular matrices unequal counts. A 1×1 matrix is both row and column and square."],["Diagonal, scalar and identity","A diagonal matrix is square with zero off-diagonal entries. A scalar matrix has equal diagonal entries. An identity matrix is scalar with diagonal entries 1. A zero matrix has every entry zero, regardless of order."],["Triangular matrices","An upper triangular matrix is square with zeros below its main diagonal. A lower triangular matrix has zeros above it. A diagonal matrix is both upper and lower triangular. Classifications may overlap."]]}];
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
function build(id){if(id!=="class12-types-of-matrices")throw Error('Unknown topic');return [{"q":"A 1×2 matrix is necessarily which type?","o":["Row","Column","Square","Identity"],"a":0,"why":"It has exactly one row."},{"q":"A 2×1 matrix is necessarily which type?","o":["Row","Column","Square","Identity"],"a":1,"why":"It has exactly one column."},{"q":"What is the most specific classification of diag(2,2)?","o":["Identity","Zero","Scalar","Rectangular"],"a":2,"why":"All diagonal entries are equal and nonzero, but not 1."},{"q":"How many entries equal 1 in I2?","o":["4","0","3","2"],"a":3,"why":"Exactly the n main diagonal entries equal 1."},{"q":"How many entries below the main diagonal of a 2×2 upper triangular matrix must be zero?","o":["1","4","3","2"],"a":0,"why":"Count 1+2+…+(n−1)."},{"q":"A 2×3 all-zero matrix is which type?","o":["Square zero matrix","Rectangular zero matrix","Identity matrix","Scalar matrix"],"a":1,"why":"Every entry is zero and the orders differ."},{"q":"A 1×3 matrix is necessarily which type?","o":["Column","Square","Row","Identity"],"a":2,"why":"It has exactly one row."},{"q":"A 3×1 matrix is necessarily which type?","o":["Row","Square","Identity","Column"],"a":3,"why":"It has exactly one column."},{"q":"What is the most specific classification of diag(3,3,3)?","o":["Scalar","Identity","Zero","Rectangular"],"a":0,"why":"All diagonal entries are equal and nonzero, but not 1."},{"q":"How many entries equal 1 in I3?","o":["9","3","0","4"],"a":1,"why":"Exactly the n main diagonal entries equal 1."},{"q":"How many entries below the main diagonal of a 3×3 upper triangular matrix must be zero?","o":["9","6","3","4"],"a":2,"why":"Count 1+2+…+(n−1)."},{"q":"A 3×4 all-zero matrix is which type?","o":["Square zero matrix","Identity matrix","Scalar matrix","Rectangular zero matrix"],"a":3,"why":"Every entry is zero and the orders differ."},{"q":"A 1×4 matrix is necessarily which type?","o":["Row","Column","Square","Identity"],"a":0,"why":"It has exactly one row."},{"q":"A 4×1 matrix is necessarily which type?","o":["Row","Column","Square","Identity"],"a":1,"why":"It has exactly one column."},{"q":"What is the most specific classification of diag(4,4,4,4)?","o":["Identity","Zero","Scalar","Rectangular"],"a":2,"why":"All diagonal entries are equal and nonzero, but not 1."},{"q":"How many entries equal 1 in I4?","o":["16","0","5","4"],"a":3,"why":"Exactly the n main diagonal entries equal 1."},{"q":"How many entries below the main diagonal of a 4×4 upper triangular matrix must be zero?","o":["6","16","10","7"],"a":0,"why":"Count 1+2+…+(n−1)."},{"q":"A 4×5 all-zero matrix is which type?","o":["Square zero matrix","Rectangular zero matrix","Identity matrix","Scalar matrix"],"a":1,"why":"Every entry is zero and the orders differ."},{"q":"A 1×5 matrix is necessarily which type?","o":["Column","Square","Row","Identity"],"a":2,"why":"It has exactly one row."},{"q":"A 5×1 matrix is necessarily which type?","o":["Row","Square","Identity","Column"],"a":3,"why":"It has exactly one column."},{"q":"What is the most specific classification of diag(5,5,5,5,5)?","o":["Scalar","Identity","Zero","Rectangular"],"a":0,"why":"All diagonal entries are equal and nonzero, but not 1."},{"q":"How many entries equal 1 in I5?","o":["25","5","0","6"],"a":1,"why":"Exactly the n main diagonal entries equal 1."},{"q":"How many entries below the main diagonal of a 5×5 upper triangular matrix must be zero?","o":["25","15","10","11"],"a":2,"why":"Count 1+2+…+(n−1)."},{"q":"A 5×6 all-zero matrix is which type?","o":["Square zero matrix","Identity matrix","Scalar matrix","Rectangular zero matrix"],"a":3,"why":"Every entry is zero and the orders differ."},{"q":"A 1×6 matrix is necessarily which type?","o":["Row","Column","Square","Identity"],"a":0,"why":"It has exactly one row."},{"q":"A 6×1 matrix is necessarily which type?","o":["Row","Column","Square","Identity"],"a":1,"why":"It has exactly one column."},{"q":"What is the most specific classification of diag(6,6,6,6,6,6)?","o":["Identity","Zero","Scalar","Rectangular"],"a":2,"why":"All diagonal entries are equal and nonzero, but not 1."},{"q":"How many entries equal 1 in I6?","o":["36","0","7","6"],"a":3,"why":"Exactly the n main diagonal entries equal 1."},{"q":"How many entries below the main diagonal of a 6×6 upper triangular matrix must be zero?","o":["15","36","21","16"],"a":0,"why":"Count 1+2+…+(n−1)."},{"q":"A 6×7 all-zero matrix is which type?","o":["Square zero matrix","Rectangular zero matrix","Identity matrix","Scalar matrix"],"a":1,"why":"Every entry is zero and the orders differ."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();const names=['Custom','Row','Column','Rectangular','Square','Zero','Diagonal','Scalar','Identity','Upper triangular','Lower triangular'];names.forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const fields=[];for(const [name,value,min,max] of [['Rows',3,1,5],['Columns',3,1,5],['Scalar value',2,-100,100]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.min=min;i.max=max;i.step=1;i.value=value;l.append(i);root.append(l);fields.push(i)}let A=[];function generate(){let [m,n,c]=fields.map(i=>Number(i.value)),k=Number(mode.value);if(fields.some(i=>!i.value.trim())||![m,n,c].every(Number.isInteger)||m<1||m>5||n<1||n>5||Math.abs(c)>100){out.textContent='Enter dimensions 1–5 and scalar −100 to 100.';return}if(k===1){m=1;n=Math.max(2,n)}if(k===2){n=1;m=Math.max(2,m)}if(k===3&&m===n)n=n===5?4:n+1;if(k===4||k>=6)n=m;fields[0].value=m;fields[1].value=n;A=Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>String(k===5?0:k===6?i===j?i+1:0:k===7?i===j?c:0:k===8?i===j?1:0:k===9?i<=j?i+j+1:0:k===10?i>=j?i+j+1:0:i*n+j+1)));draw()}function draw(){out.replaceChildren();if(!A.length)return;const m=A.length,n=A[0].length,line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};line('Order: '+m+' × '+n+'; '+m*n+' entries.');const table=document.createElement('table');table.style.width='100%';table.style.tableLayout='fixed';A.forEach((row,i)=>{const tr=document.createElement('tr');row.forEach((v,j)=>{const td=document.createElement('td'),input=document.createElement('input');input.type='text';input.inputMode='numeric';input.value=v;input.style.width='100%';input.style.minWidth='0';input.setAttribute('aria-label','Row '+(i+1)+' column '+(j+1));if(i===j)input.style.border='2px solid #2563eb';input.onchange=()=>{A[i][j]=input.value;mode.value='0';draw()};td.append(input);tr.append(td)});table.append(tr)});out.append(table);if(!A.flat().every(v=>/^-?\\d{1,30}$/.test(v))){line('Enter signed integers of up to 30 digits.');return}const M=A.map(row=>row.map(BigInt)),sq=m===n,all=fn=>M.every((row,i)=>row.every((v,j)=>fn(v,i,j))),zero=all(v=>v===0n),diag=sq&&all((v,i,j)=>i===j||v===0n),scalar=diag&&all((v,i,j)=>i!==j||v===M[0][0]),identity=diag&&all((v,i,j)=>i!==j||v===1n),upper=sq&&all((v,i,j)=>i<=j||v===0n),lower=sq&&all((v,i,j)=>i>=j||v===0n),checks=[m===1,n===1,!sq,sq,zero,diag,scalar,identity,upper,lower];line('Automatic classification: '+names.slice(1).filter((v,i)=>checks[i]).join(', '));for(let k=0;k<checks.length;k++)line(names[k+1]+': '+(checks[k]?'Yes':'No'));if(sq){const above=[],below=[],off=[];M.forEach((row,i)=>row.forEach((v,j)=>{if(v!==0n&&i!==j){off.push('('+(i+1)+','+(j+1)+')');(i<j?above:below).push('('+(i+1)+','+(j+1)+')')}}));line('Nonzero off-diagonal entries: '+(off.join(', ')||'None'));line('Above diagonal: '+(above.join(', ')||'None'));line('Below diagonal: '+(below.join(', ')||'None'))}line('Exact integer property checks completed for '+m*n+' entries.')}mode.onchange=generate;root.onchange=generate;$('simCalculate').onclick=draw;generate()}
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
w.SkillUpClass12TypesOfMatrices={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
