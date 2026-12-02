/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-symmetric-and-skew-symmetric-matrices","title":"Symmetric and Skew-Symmetric Matrices","chapter":"Matrices","cards":[["Symmetric matrices","A square matrix is symmetric if Aᵀ=A. Corresponding off-diagonal entries are equal."],["Skew-symmetric matrices","A square matrix is skew-symmetric if Aᵀ=−A. Opposite entries have opposite signs; every diagonal entry is zero over the real numbers."],["Unique decomposition","Every real square matrix A equals S+K, where S=(A+Aᵀ)/2 is symmetric and K=(A−Aᵀ)/2 is skew-symmetric. Fractions may occur even for integer entries."]]}];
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
function build(id){if(id!=="class12-symmetric-and-skew-symmetric-matrices")throw Error('Unknown topic');return [{"q":"For symmetric A, if a₁₂=2, what is a₂₁?","o":["2","-2","0","3"],"a":0,"why":"Aᵀ=A."},{"q":"For skew-symmetric A, if a₁₂=2, what is a₂₁?","o":["2","-2","0","-3"],"a":1,"why":"Aᵀ=−A."},{"q":"How many independent entries does a symmetric 2×2 matrix have?","o":["4","1","3","4"],"a":2,"why":"Count the diagonal and upper triangle."},{"q":"How many independent entries does a skew-symmetric 2×2 matrix have?","o":["4","3","2","1"],"a":3,"why":"Only the strictly upper triangle is independent."},{"q":"If a₁₂=5 and a₂₁=2, find s₁₂ of the symmetric part.","o":["7/2","3/2","7","2"],"a":0,"why":"Average opposite entries."},{"q":"If a₁₂=5 and a₂₁=2, find k₁₂ of the skew-symmetric part.","o":["7/2","3/2","3","2"],"a":1,"why":"Take half the difference."},{"q":"For symmetric A, if a₁₂=3, what is a₂₁?","o":["-3","0","3","4"],"a":2,"why":"Aᵀ=A."},{"q":"For skew-symmetric A, if a₁₂=3, what is a₂₁?","o":["3","0","-4","-3"],"a":3,"why":"Aᵀ=−A."},{"q":"How many independent entries does a symmetric 3×3 matrix have?","o":["6","9","3","7"],"a":0,"why":"Count the diagonal and upper triangle."},{"q":"How many independent entries does a skew-symmetric 3×3 matrix have?","o":["9","3","6","4"],"a":1,"why":"Only the strictly upper triangle is independent."},{"q":"If a₁₂=7 and a₂₁=2, find s₁₂ of the symmetric part.","o":["5/2","9","9/2","3"],"a":2,"why":"Average opposite entries."},{"q":"If a₁₂=7 and a₂₁=2, find k₁₂ of the skew-symmetric part.","o":["9/2","5","3","5/2"],"a":3,"why":"Take half the difference."},{"q":"For symmetric A, if a₁₂=4, what is a₂₁?","o":["4","-4","0","5"],"a":0,"why":"Aᵀ=A."},{"q":"For skew-symmetric A, if a₁₂=4, what is a₂₁?","o":["4","-4","0","-5"],"a":1,"why":"Aᵀ=−A."},{"q":"How many independent entries does a symmetric 4×4 matrix have?","o":["16","6","10","11"],"a":2,"why":"Count the diagonal and upper triangle."},{"q":"How many independent entries does a skew-symmetric 4×4 matrix have?","o":["16","10","7","6"],"a":3,"why":"Only the strictly upper triangle is independent."},{"q":"If a₁₂=9 and a₂₁=2, find s₁₂ of the symmetric part.","o":["11/2","7/2","11","4"],"a":0,"why":"Average opposite entries."},{"q":"If a₁₂=9 and a₂₁=2, find k₁₂ of the skew-symmetric part.","o":["11/2","7/2","7","4"],"a":1,"why":"Take half the difference."},{"q":"For symmetric A, if a₁₂=5, what is a₂₁?","o":["-5","0","5","6"],"a":2,"why":"Aᵀ=A."},{"q":"For skew-symmetric A, if a₁₂=5, what is a₂₁?","o":["5","0","-6","-5"],"a":3,"why":"Aᵀ=−A."},{"q":"How many independent entries does a symmetric 5×5 matrix have?","o":["15","25","10","16"],"a":0,"why":"Count the diagonal and upper triangle."},{"q":"How many independent entries does a skew-symmetric 5×5 matrix have?","o":["25","10","15","11"],"a":1,"why":"Only the strictly upper triangle is independent."},{"q":"If a₁₂=11 and a₂₁=2, find s₁₂ of the symmetric part.","o":["9/2","13","13/2","5"],"a":2,"why":"Average opposite entries."},{"q":"If a₁₂=11 and a₂₁=2, find k₁₂ of the skew-symmetric part.","o":["13/2","9","5","9/2"],"a":3,"why":"Take half the difference."},{"q":"For symmetric A, if a₁₂=6, what is a₂₁?","o":["6","-6","0","7"],"a":0,"why":"Aᵀ=A."},{"q":"For skew-symmetric A, if a₁₂=6, what is a₂₁?","o":["6","-6","0","-7"],"a":1,"why":"Aᵀ=−A."},{"q":"How many independent entries does a symmetric 6×6 matrix have?","o":["36","15","21","22"],"a":2,"why":"Count the diagonal and upper triangle."},{"q":"How many independent entries does a skew-symmetric 6×6 matrix have?","o":["36","21","16","15"],"a":3,"why":"Only the strictly upper triangle is independent."},{"q":"If a₁₂=13 and a₂₁=2, find s₁₂ of the symmetric part.","o":["15/2","11/2","15","6"],"a":0,"why":"Average opposite entries."},{"q":"If a₁₂=13 and a₂₁=2, find k₁₂ of the skew-symmetric part.","o":["15/2","11/2","11","6"],"a":1,"why":"Take half the difference."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Custom classification','Generate symmetric','Generate skew-symmetric','Decompose A','Unknown symmetric entry','Unknown skew-symmetric entry'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const fields=[];for(const [name,value] of [['Order',3],['Selected row',1],['Selected column',2]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.min=1;i.max=5;i.step=1;i.value=value;l.append(i);root.append(l);fields.push(i)}let A=[];function reset(){const n=Number(fields[0].value),k=Number(mode.value);if(!Number.isInteger(n)||n<1||n>5){out.textContent='Order must be 1–5.';return}A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>String(k===1?i+j+1:k===2?j-i:i*n+j+1)));draw()}function draw(){out.replaceChildren();if(!A.length)return;const n=A.length,k=Number(mode.value),i=Number(fields[1].value)-1,j=Number(fields[2].value)-1,line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},grid=(name,M,edit)=>{line(name);const table=document.createElement('table');table.style.width='100%';table.style.tableLayout='fixed';M.forEach((row,a)=>{const tr=document.createElement('tr');row.forEach((v,b)=>{const td=document.createElement('td');td.style.overflowWrap='anywhere';if(a===i&&b===j||a===j&&b===i)td.style.border='2px solid #2563eb';if(edit){const input=document.createElement('input');input.type='text';input.inputMode='numeric';input.value=v;input.style.width='100%';input.style.minWidth='0';input.setAttribute('aria-label','A row '+(a+1)+' column '+(b+1));input.onchange=()=>{A[a][b]=input.value;draw()};td.append(input)}else td.textContent=String(v);tr.append(td)});table.append(tr)});out.append(table)};grid('A ('+n+' × '+n+')',A,true);if(!A.flat().every(v=>/^-?\\d{1,30}$/.test(v))){line('Enter signed integers up to 30 digits.');return}const a=A.map(row=>row.map(BigInt)),T=a[0].map((_,b)=>a.map(row=>row[b])),all=(M,fn)=>M.every((row,u)=>row.every((v,w)=>fn(v,u,w))),sym=all(a,(v,u,w)=>v===T[u][w]),skew=all(a,(v,u,w)=>v===-T[u][w]);grid('Aᵀ',T,false);line('Symmetric: '+(sym?'Yes':'No'));line('Skew-symmetric: '+(skew?'Yes':'No'));line('Zero diagonal: '+(a.every((row,u)=>row[u]===0n)?'Yes':'No'));const S=a.map((row,u)=>row.map((v,w)=>v+T[u][w])),K=a.map((row,u)=>row.map((v,w)=>v-T[u][w])),half=v=>v%2n===0n?String(v/2n):String(v)+'/2';grid('S = (A + Aᵀ)/2',S.map(row=>row.map(half)),false);grid('K = (A − Aᵀ)/2',K.map(row=>row.map(half)),false);line('Exact rational verification (common denominator 2): S symmetric = '+all(S,(v,u,w)=>v===S[w][u])+'; K skew-symmetric = '+all(K,(v,u,w)=>v===-K[w][u])+'; S+K=A = '+all(a,(v,u,w)=>S[u][w]+K[u][w]===2n*v));if(Number.isInteger(i)&&Number.isInteger(j)&&i>=0&&j>=0&&i<n&&j<n){line('Selected pair: '+a[i][j]+' and '+a[j][i]);line('S entry = ('+a[i][j]+' + '+a[j][i]+')/2 = '+half(S[i][j]));line('K entry = ('+a[i][j]+' − '+a[j][i]+')/2 = '+half(K[i][j]));if(k>=4){const x=k===4?a[j][i]:i===j?0n:-a[j][i];line('Required unknown a('+ (i+1)+','+(j+1)+') = '+(k===4&&i===j?'any real value':String(x)));const ok=all(a,(v,u,w)=>u===i&&w===j||u===j&&w===i||v===(k===4?a[w][u]:-a[w][u]));line('Other constraints satisfied: '+ok)}}else line('Selected index outside matrix.')}mode.onchange=reset;root.onchange=ev=>{if(ev.target===fields[0])reset();else draw()};$('simCalculate').onclick=draw;reset()}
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
w.SkillUpClass12SymmetricSkew={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
