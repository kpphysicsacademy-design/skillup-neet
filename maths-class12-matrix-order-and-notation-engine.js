/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-matrix-order-and-notation","title":"Order and Notation","chapter":"Matrices","cards":[["Order and notation","A matrix with m rows and n columns has order m×n and mn entries. In aᵢⱼ, i is the row and j is the column, both starting at 1."],["Construction","A rule such as aᵢⱼ=2i+j defines each entry independently. A row matrix has one row; a column matrix has one column."],["Equality","Matrices are equal exactly when their orders agree and every corresponding entry agrees. Equate corresponding entries to determine unknowns."]]}];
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
function build(id){if(id!=="class12-matrix-order-and-notation")throw Error('Unknown topic');return [{"q":"A matrix has 2 rows and 3 columns. What is its order?","o":["2×3","3×2","2×2","3×3"],"a":0,"why":"Rows precede columns."},{"q":"How many entries are in a 2×3 matrix?","o":["5","6","7","5"],"a":1,"why":"Multiply rows by columns."},{"q":"For aᵢⱼ=2i+j, find a₂,2.","o":["5","7","6","8"],"a":2,"why":"Substitute i=2 and j=2."},{"q":"Which entry denotes row 2, column 3?","o":["a(3,2)","a(2,2)","a(3,3)","a(2,3)"],"a":3,"why":"The first index is the row."},{"q":"If [x+2, 3]=[4, 3], find x.","o":["2","1","3","4"],"a":0,"why":"Equate corresponding entries."},{"q":"Can a 2×3 matrix equal a 3×2 matrix?","o":["Yes, always","No, orders differ","Yes, if all entries are zero","Yes, if sums agree"],"a":1,"why":"Equality requires identical order."},{"q":"A matrix has 3 rows and 4 columns. What is its order?","o":["4×3","3×3","3×4","4×4"],"a":2,"why":"Rows precede columns."},{"q":"How many entries are in a 3×4 matrix?","o":["7","13","11","12"],"a":3,"why":"Multiply rows by columns."},{"q":"For aᵢⱼ=2i+j, find a₂,3.","o":["7","6","8","9"],"a":0,"why":"Substitute i=2 and j=3."},{"q":"Which entry denotes row 3, column 4?","o":["a(4,3)","a(3,4)","a(3,3)","a(4,4)"],"a":1,"why":"The first index is the row."},{"q":"If [x+3, 3]=[6, 3], find x.","o":["2","4","3","6"],"a":2,"why":"Equate corresponding entries."},{"q":"Can a 3×4 matrix equal a 4×3 matrix?","o":["Yes, always","Yes, if all entries are zero","Yes, if sums agree","No, orders differ"],"a":3,"why":"Equality requires identical order."},{"q":"A matrix has 4 rows and 5 columns. What is its order?","o":["4×5","5×4","4×4","5×5"],"a":0,"why":"Rows precede columns."},{"q":"How many entries are in a 4×5 matrix?","o":["9","20","21","19"],"a":1,"why":"Multiply rows by columns."},{"q":"For aᵢⱼ=2i+j, find a₂,4.","o":["7","9","8","10"],"a":2,"why":"Substitute i=2 and j=4."},{"q":"Which entry denotes row 4, column 5?","o":["a(5,4)","a(4,4)","a(5,5)","a(4,5)"],"a":3,"why":"The first index is the row."},{"q":"If [x+4, 3]=[8, 3], find x.","o":["4","3","5","8"],"a":0,"why":"Equate corresponding entries."},{"q":"Can a 4×5 matrix equal a 5×4 matrix?","o":["Yes, always","No, orders differ","Yes, if all entries are zero","Yes, if sums agree"],"a":1,"why":"Equality requires identical order."},{"q":"A matrix has 5 rows and 6 columns. What is its order?","o":["6×5","5×5","5×6","6×6"],"a":2,"why":"Rows precede columns."},{"q":"How many entries are in a 5×6 matrix?","o":["11","31","29","30"],"a":3,"why":"Multiply rows by columns."},{"q":"For aᵢⱼ=2i+j, find a₂,5.","o":["9","8","10","11"],"a":0,"why":"Substitute i=2 and j=5."},{"q":"Which entry denotes row 5, column 6?","o":["a(6,5)","a(5,6)","a(5,5)","a(6,6)"],"a":1,"why":"The first index is the row."},{"q":"If [x+5, 3]=[10, 3], find x.","o":["4","6","5","10"],"a":2,"why":"Equate corresponding entries."},{"q":"Can a 5×6 matrix equal a 6×5 matrix?","o":["Yes, always","Yes, if all entries are zero","Yes, if sums agree","No, orders differ"],"a":3,"why":"Equality requires identical order."},{"q":"A matrix has 6 rows and 7 columns. What is its order?","o":["6×7","7×6","6×6","7×7"],"a":0,"why":"Rows precede columns."},{"q":"How many entries are in a 6×7 matrix?","o":["13","42","43","41"],"a":1,"why":"Multiply rows by columns."},{"q":"For aᵢⱼ=2i+j, find a₂,6.","o":["9","11","10","12"],"a":2,"why":"Substitute i=2 and j=6."},{"q":"Which entry denotes row 6, column 7?","o":["a(7,6)","a(6,6)","a(7,7)","a(6,7)"],"a":3,"why":"The first index is the row."},{"q":"If [x+6, 3]=[12, 3], find x.","o":["6","5","7","12"],"a":0,"why":"Equate corresponding entries."},{"q":"Can a 6×7 matrix equal a 7×6 matrix?","o":["Yes, always","No, orders differ","Yes, if all entries are zero","Yes, if sums agree"],"a":1,"why":"Equality requires identical order."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Editable matrices','Construct from rule','Unknown entry'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const fields={};for(const [name,value,min,max] of [['Rows A',2,1,5],['Columns A',3,1,5],['Rows B',2,1,5],['Columns B',3,1,5],['Row i',1,1,5],['Column j',2,1,5],['Rule p',2,-100,100],['Rule q',1,-100,100],['Rule r',0,-100,100],['Unknown coefficient',2,-100,100],['Unknown constant',1,-100,100]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.min=min;i.max=max;i.step=1;i.value=value;l.append(i);root.append(l);fields[name]=i}let A=[],B=[];const val=k=>Number(fields[k].value);function reset(){const m=val('Rows A'),n=val('Columns A'),p=val('Rows B'),q=val('Columns B');if(![m,n,p,q].every(z=>Number.isInteger(z)&&z>=1&&z<=5)){out.textContent='Matrix dimensions must be integers from 1 to 5.';return}A=Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>String(Number(mode.value)===1?val('Rule p')*(i+1)+val('Rule q')*(j+1)+val('Rule r'):i*n+j+1)));B=Array.from({length:p},(_,i)=>Array.from({length:q},(_,j)=>String(i*q+j+1)));draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p);return p},summary=document.createElement('div');const m=A.length,n=A[0].length,p=B.length,q=B[0].length,i=val('Row i')-1,j=val('Column j')-1,integer=z=>/^-?\\d+$/.test(z)&&z.length<=30;line('A: '+m+' × '+n+'; '+m*n+' entries. B: '+p+' × '+q+'; '+p*q+' entries.');for(const [name,M] of [['A',A],['B',B]]){line('Matrix '+name);const table=document.createElement('table');table.style.width='100%';table.style.tableLayout='fixed';M.forEach((row,r)=>{const tr=document.createElement('tr');row.forEach((v,c)=>{const td=document.createElement('td'),input=document.createElement('input');input.type='text';input.inputMode='numeric';input.value=v;input.style.width='100%';input.style.minWidth='0';input.setAttribute('aria-label',name+' row '+(r+1)+' column '+(c+1));if(r===i&&c===j)input.style.border='2px solid #2563eb';input.onchange=()=>{M[r][c]=input.value;draw()};td.append(input);tr.append(td)});table.append(tr)});out.append(table)}if(![...A.flat(),...B.flat()].every(integer)){line('Use signed integers of at most 29 digits in all cells.');return}if(i>=0&&i<m&&j>=0&&j<n&&Number.isInteger(i)&&Number.isInteger(j)){line('a('+ (i+1)+','+(j+1)+') = '+A[i][j]);line('Selected row: '+A[i].join(', '));line('Selected column: '+A.map(r=>r[j]).join(', '))}else line('Selected index is outside A.');const same=m===p&&n===q;let mismatches=[];if(same)A.forEach((row,r)=>row.forEach((z,c)=>{if(BigInt(z)!==BigInt(B[r][c]))mismatches.push('('+(r+1)+','+(c+1)+')')}));line('Equality: '+(!same?'No — different orders':mismatches.length?'No — unequal entries '+mismatches.join(', '):'Yes — all entries match exactly'));if(Number(mode.value)===1){const v=['Rule p','Rule q','Rule r'].map(val);if(v.every(Number.isSafeInteger)){line('Rule: a(i,j) = '+v[0]+'i + '+v[1]+'j + '+v[2]);line('Exact rule verification: '+A.every((row,r)=>row.every((z,c)=>BigInt(z)===BigInt(v[0])*BigInt(r+1)+BigInt(v[1])*BigInt(c+1)+BigInt(v[2]))))}}if(Number(mode.value)===2&&same&&i>=0&&i<m&&j>=0&&j<n&&Number.isInteger(i)&&Number.isInteger(j)){const c=val('Unknown coefficient'),d=val('Unknown constant');if(![c,d].every(Number.isSafeInteger)){line('Enter integer coefficients.');return}const C=BigInt(c),D=BigInt(d),target=BigInt(B[i][j]),num=target-D;line('Solve '+C+'x + '+D+' = '+target);if(C===0n)line(num===0n?'All real x satisfy this entry.':'No solution.');else{line('Exact solution: '+(num%C===0n?String(num/C):String(num)+'/'+String(C)));line('Cross multiplication verified: '+(C*num+D*C===target*C))}line('Other entries match: '+A.every((row,r)=>row.every((z,c)=>r===i&&c===j||BigInt(z)===BigInt(B[r][c]))))}}}mode.onchange=reset;root.onchange=ev=>{if(ev.target===fields['Row i']||ev.target===fields['Column j']||ev.target===fields['Unknown coefficient']||ev.target===fields['Unknown constant'])draw();else reset()};$('simCalculate').onclick=draw;reset()}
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
w.SkillUpClass12MatrixOrderNotation={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
