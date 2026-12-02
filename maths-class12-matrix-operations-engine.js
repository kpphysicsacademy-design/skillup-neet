/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-matrix-operations","title":"Matrix Operations","chapter":"Matrices","cards":[["Addition and scalar multiplication","Addition and subtraction require equal orders. Add or subtract corresponding entries. Scalar multiplication multiplies every entry by the scalar."],["Matrix multiplication","A of order m×n can multiply B of order n×p to give m×p. Each result entry is the dot product of a row of A and a column of B."],["Algebraic properties","Addition is commutative and associative. Matrix multiplication is associative and distributive where defined, but generally not commutative. AB and BA may have different orders or one may be undefined."]]}];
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
function build(id){if(id!=="class12-matrix-operations")throw Error('Unknown topic');return [{"q":"Order of product of 3×2 and 2×4 matrices?","o":["3×4","2×2","4×3","3×2"],"a":0,"why":"Inner dimensions match; outer dimensions determine the result."},{"q":"Find [2, 2]+[3, 4].","o":["[5, 8]","[5, 6]","[-1, 6]","[5, 2]"],"a":1,"why":"Add corresponding entries."},{"q":"Find [2, 5]−[1, 2].","o":["[3, 3]","[1, 7]","[1, 3]","[2, 3]"],"a":2,"why":"Subtract corresponding entries."},{"q":"Find 2[2, −3].","o":["[4, 6]","[2, −6]","[4, −3]","[4, −6]"],"a":3,"why":"Multiply every entry by the scalar."},{"q":"Find the dot product of [2, 2] and column [3, 4]ᵀ.","o":["14","10","15","13"],"a":0,"why":"Multiply corresponding terms and add."},{"q":"For A of order 2×3 and B of order 3×2, which statement is true?","o":["AB is undefined","AB and BA have different orders","BA is undefined","AB=BA necessarily"],"a":1,"why":"AB is 2×2 and BA is 3×3."},{"q":"Order of product of 4×3 and 3×5 matrices?","o":["3×3","5×4","4×5","4×3"],"a":2,"why":"Inner dimensions match; outer dimensions determine the result."},{"q":"Find [3, 2]+[3, 4].","o":["[6, 8]","[0, 6]","[6, 2]","[6, 6]"],"a":3,"why":"Add corresponding entries."},{"q":"Find [3, 5]−[1, 2].","o":["[2, 3]","[4, 3]","[2, 7]","[3, 3]"],"a":0,"why":"Subtract corresponding entries."},{"q":"Find 3[2, −3].","o":["[6, 9]","[6, −9]","[2, −9]","[6, −3]"],"a":1,"why":"Multiply every entry by the scalar."},{"q":"Find the dot product of [3, 2] and column [3, 4]ᵀ.","o":["13","18","17","16"],"a":2,"why":"Multiply corresponding terms and add."},{"q":"For A of order 3×4 and B of order 4×3, which statement is true?","o":["AB is undefined","BA is undefined","AB=BA necessarily","AB and BA have different orders"],"a":3,"why":"AB is 3×3 and BA is 4×4."},{"q":"Order of product of 5×4 and 4×6 matrices?","o":["5×6","4×4","6×5","5×4"],"a":0,"why":"Inner dimensions match; outer dimensions determine the result."},{"q":"Find [4, 2]+[3, 4].","o":["[7, 8]","[7, 6]","[1, 6]","[7, 2]"],"a":1,"why":"Add corresponding entries."},{"q":"Find [4, 5]−[1, 2].","o":["[5, 3]","[3, 7]","[3, 3]","[4, 3]"],"a":2,"why":"Subtract corresponding entries."},{"q":"Find 4[2, −3].","o":["[8, 12]","[2, −12]","[8, −3]","[8, −12]"],"a":3,"why":"Multiply every entry by the scalar."},{"q":"Find the dot product of [4, 2] and column [3, 4]ᵀ.","o":["20","16","21","19"],"a":0,"why":"Multiply corresponding terms and add."},{"q":"For A of order 4×5 and B of order 5×4, which statement is true?","o":["AB is undefined","AB and BA have different orders","BA is undefined","AB=BA necessarily"],"a":1,"why":"AB is 4×4 and BA is 5×5."},{"q":"Order of product of 6×5 and 5×7 matrices?","o":["5×5","7×6","6×7","6×5"],"a":2,"why":"Inner dimensions match; outer dimensions determine the result."},{"q":"Find [5, 2]+[3, 4].","o":["[8, 8]","[2, 6]","[8, 2]","[8, 6]"],"a":3,"why":"Add corresponding entries."},{"q":"Find [5, 5]−[1, 2].","o":["[4, 3]","[6, 3]","[4, 7]","[5, 3]"],"a":0,"why":"Subtract corresponding entries."},{"q":"Find 5[2, −3].","o":["[10, 15]","[10, −15]","[2, −15]","[10, −3]"],"a":1,"why":"Multiply every entry by the scalar."},{"q":"Find the dot product of [5, 2] and column [3, 4]ᵀ.","o":["19","24","23","22"],"a":2,"why":"Multiply corresponding terms and add."},{"q":"For A of order 5×6 and B of order 6×5, which statement is true?","o":["AB is undefined","BA is undefined","AB=BA necessarily","AB and BA have different orders"],"a":3,"why":"AB is 5×5 and BA is 6×6."},{"q":"Order of product of 7×6 and 6×8 matrices?","o":["7×8","6×6","8×7","7×6"],"a":0,"why":"Inner dimensions match; outer dimensions determine the result."},{"q":"Find [6, 2]+[3, 4].","o":["[9, 8]","[9, 6]","[3, 6]","[9, 2]"],"a":1,"why":"Add corresponding entries."},{"q":"Find [6, 5]−[1, 2].","o":["[7, 3]","[5, 7]","[5, 3]","[6, 3]"],"a":2,"why":"Subtract corresponding entries."},{"q":"Find 6[2, −3].","o":["[12, 18]","[2, −18]","[12, −3]","[12, −18]"],"a":3,"why":"Multiply every entry by the scalar."},{"q":"Find the dot product of [6, 2] and column [3, 4]ᵀ.","o":["26","22","27","25"],"a":0,"why":"Multiply corresponding terms and add."},{"q":"For A of order 6×7 and B of order 7×6, which statement is true?","o":["AB is undefined","AB and BA have different orders","BA is undefined","AB=BA necessarily"],"a":1,"why":"AB is 6×6 and BA is 7×7."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Addition','Subtraction','Scalar multiplication','Matrix multiplication','Commutativity AB vs BA','Associativity (AB)C vs A(BC)','Distributivity A(B+C) vs AB+AC'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const fields=[];for(const [name,value,min,max] of [['Rows A',2,1,5],['Columns A',2,1,5],['Rows B',2,1,5],['Columns B',2,1,5],['Scalar',2,-100,100]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.min=min;i.max=max;i.step=1;i.value=value;l.append(i);root.append(l);fields.push(i)}let A=[],B=[],C=[];const gen=(m,n,offset)=>Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>String(i*n+j+offset)));function reset(){const [m,n,p,q]=fields.map(i=>Number(i.value));if(![m,n,p,q].every(v=>Number.isInteger(v)&&v>=1&&v<=5)){out.textContent='Dimensions must be integers from 1 to 5.';return}A=gen(m,n,1);B=gen(p,q,2);C=gen(Number(mode.value)===5?q:p,q,3);draw()}const same=(a,b)=>a.length===b.length&&a[0].length===b[0].length,add=(a,b,sign=1n)=>{if(!same(a,b))throw Error('Addition/subtraction requires equal orders.');return a.map((row,i)=>row.map((v,j)=>v+sign*b[i][j]))},mul=(a,b)=>{if(a[0].length!==b.length)throw Error('Inner dimensions do not match.');return a.map(row=>b[0].map((_,j)=>row.reduce((sum,v,k)=>sum+v*b[k][j],0n)))},equal=(a,b)=>same(a,b)&&a.every((row,i)=>row.every((v,j)=>v===b[i][j]));function draw(){out.replaceChildren();if(!A.length)return;const k=Number(mode.value),line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},grid=(name,M,editable)=>{line(name+' ('+M.length+' × '+M[0].length+')');const table=document.createElement('table');table.style.width='100%';table.style.tableLayout='fixed';M.forEach((row,i)=>{const tr=document.createElement('tr');row.forEach((v,j)=>{const td=document.createElement('td');td.style.overflowWrap='anywhere';if(editable){const input=document.createElement('input');input.type='text';input.inputMode='numeric';input.value=v;input.style.width='100%';input.style.minWidth='0';input.setAttribute('aria-label',name+' row '+(i+1)+' column '+(j+1));input.onchange=()=>{M[i][j]=input.value;draw()};td.append(input)}else td.textContent=String(v);tr.append(td)});table.append(tr)});out.append(table)};grid('A',A,true);grid('B',B,true);if(k>=5)grid('C',C,true);if(![...A.flat(),...B.flat(),...(k>=5?C.flat():[])].every(v=>/^-?\\d{1,30}$/.test(v))){line('Enter signed integers up to 30 digits.');return}const a=A.map(r=>r.map(BigInt)),b=B.map(r=>r.map(BigInt)),c=C.map(r=>r.map(BigInt));try{let z,w;if(k===0||k===1){const sign=k===0?1n:-1n;z=add(a,b,sign);z.forEach((row,i)=>row.forEach((v,j)=>line('('+ (i+1)+','+(j+1)+'): '+a[i][j]+(k===0?' + ':' − ')+b[i][j]+' = '+v)))}else if(k===2){const v=Number(fields[4].value);if(!fields[4].value.trim()||!Number.isSafeInteger(v))throw Error('Enter an integer scalar.');z=a.map(row=>row.map(x=>x*BigInt(v)));z.forEach((row,i)=>row.forEach((x,j)=>line(v+' × '+a[i][j]+' = '+x)))}else if(k===3||k===4){z=mul(a,b);z.forEach((row,i)=>row.forEach((v,j)=>line('('+ (i+1)+','+(j+1)+'): '+a[i].map((x,t)=>'('+x+' × '+b[t][j]+')').join(' + ')+' = '+v)));if(k===4){grid('AB',z,false);if(b[0].length!==a.length){line('BA is undefined: inner dimensions differ.');return}w=mul(b,a)}}else if(k===5){z=mul(mul(a,b),c);w=mul(a,mul(b,c))}else{z=mul(a,add(b,c));w=add(mul(a,b),mul(a,c))}if(k!==4)grid(k===5?'(AB)C':k===6?'A(B+C)':'Result',z,false);if(w){grid(k===4?'BA':k===5?'A(BC)':'AB+AC',w,false);line('Exact equality: '+(equal(z,w)?'Yes':'No'))}else line('Exact BigInt arithmetic: '+z.length*z[0].length+' result entries.')}catch(err){line(err.message)}}mode.onchange=()=>{const p=B.length,q=B[0].length;C=gen(Number(mode.value)===5?q:p,q,3);draw()};root.onchange=ev=>{if(ev.target===fields[4])draw();else reset()};$('simCalculate').onclick=draw;reset()}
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
w.SkillUpClass12MatrixOperations={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
