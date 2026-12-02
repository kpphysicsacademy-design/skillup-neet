/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-invertible-matrices","title":"Invertible Matrices","chapter":"Matrices","cards":[["Invertibility","A square matrix is invertible exactly when its determinant is nonzero. A singular matrix has determinant zero and no two-sided inverse."],["Calculating inverses","For A=[[a,b],[c,d]], A⁻¹=[[d,−b],[−c,a]]/(ad−bc) if ad−bc≠0. Gauss–Jordan elimination transforms [A|I] into [I|A⁻¹] using elementary row operations."],["Inverse identities","AA⁻¹=A⁻¹A=I; (A⁻¹)⁻¹=A; (AB)⁻¹=B⁻¹A⁻¹; (Aᵀ)⁻¹=(A⁻¹)ᵀ for invertible matrices."]]}];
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
function build(id){if(id!=="class12-invertible-matrices")throw Error('Unknown topic');return [{"q":"Find determinant of [[ 2,1],[0,2]].","o":["4","2","3","5"],"a":0,"why":"ad−bc=2×2."},{"q":"Is [[ 2,1],[4,2]] invertible?","o":["Yes, determinant is 1","No, determinant is zero","Yes, determinant is 2","Yes, because it is square"],"a":1,"why":"Second row is twice the first."},{"q":"Find the first diagonal entry of inverse of diag(2,1).","o":["2","0","1/2","1"],"a":2,"why":"Invert each nonzero diagonal entry."},{"q":"For A=2I, what is AA⁻¹?","o":["0","2I","4I","I"],"a":3,"why":"An inverse product equals identity."},{"q":"If A and B are invertible 2×2 matrices, what is (AB)⁻¹?","o":["B⁻¹A⁻¹","AB","A⁻¹B⁻¹","BA"],"a":0,"why":"Reverse factor order."},{"q":"If det A=2, what is det(A⁻¹)?","o":["2","1/2","-2","0"],"a":1,"why":"Determinants multiply to 1."},{"q":"Find determinant of [[ 3,1],[0,2]].","o":["3","5","6","7"],"a":2,"why":"ad−bc=2×3."},{"q":"Is [[ 3,1],[6,2]] invertible?","o":["Yes, determinant is 1","Yes, determinant is 3","Yes, because it is square","No, determinant is zero"],"a":3,"why":"Second row is twice the first."},{"q":"Find the first diagonal entry of inverse of diag(3,1).","o":["1/3","3","0","1"],"a":0,"why":"Invert each nonzero diagonal entry."},{"q":"For A=3I, what is AA⁻¹?","o":["0","I","3I","9I"],"a":1,"why":"An inverse product equals identity."},{"q":"If A and B are invertible 3×3 matrices, what is (AB)⁻¹?","o":["AB","A⁻¹B⁻¹","B⁻¹A⁻¹","BA"],"a":2,"why":"Reverse factor order."},{"q":"If det A=3, what is det(A⁻¹)?","o":["3","-3","0","1/3"],"a":3,"why":"Determinants multiply to 1."},{"q":"Find determinant of [[ 4,1],[0,2]].","o":["8","4","7","9"],"a":0,"why":"ad−bc=2×4."},{"q":"Is [[ 4,1],[8,2]] invertible?","o":["Yes, determinant is 1","No, determinant is zero","Yes, determinant is 4","Yes, because it is square"],"a":1,"why":"Second row is twice the first."},{"q":"Find the first diagonal entry of inverse of diag(4,1).","o":["4","0","1/4","1"],"a":2,"why":"Invert each nonzero diagonal entry."},{"q":"For A=4I, what is AA⁻¹?","o":["0","4I","16I","I"],"a":3,"why":"An inverse product equals identity."},{"q":"If A and B are invertible 4×4 matrices, what is (AB)⁻¹?","o":["B⁻¹A⁻¹","AB","A⁻¹B⁻¹","BA"],"a":0,"why":"Reverse factor order."},{"q":"If det A=4, what is det(A⁻¹)?","o":["4","1/4","-4","0"],"a":1,"why":"Determinants multiply to 1."},{"q":"Find determinant of [[ 5,1],[0,2]].","o":["5","9","10","11"],"a":2,"why":"ad−bc=2×5."},{"q":"Is [[ 5,1],[10,2]] invertible?","o":["Yes, determinant is 1","Yes, determinant is 5","Yes, because it is square","No, determinant is zero"],"a":3,"why":"Second row is twice the first."},{"q":"Find the first diagonal entry of inverse of diag(5,1).","o":["1/5","5","0","1"],"a":0,"why":"Invert each nonzero diagonal entry."},{"q":"For A=5I, what is AA⁻¹?","o":["0","I","5I","25I"],"a":1,"why":"An inverse product equals identity."},{"q":"If A and B are invertible 5×5 matrices, what is (AB)⁻¹?","o":["AB","A⁻¹B⁻¹","B⁻¹A⁻¹","BA"],"a":2,"why":"Reverse factor order."},{"q":"If det A=5, what is det(A⁻¹)?","o":["5","-5","0","1/5"],"a":3,"why":"Determinants multiply to 1."},{"q":"Find determinant of [[ 6,1],[0,2]].","o":["12","6","11","13"],"a":0,"why":"ad−bc=2×6."},{"q":"Is [[ 6,1],[12,2]] invertible?","o":["Yes, determinant is 1","No, determinant is zero","Yes, determinant is 6","Yes, because it is square"],"a":1,"why":"Second row is twice the first."},{"q":"Find the first diagonal entry of inverse of diag(6,1).","o":["6","0","1/6","1"],"a":2,"why":"Invert each nonzero diagonal entry."},{"q":"For A=6I, what is AA⁻¹?","o":["0","6I","36I","I"],"a":3,"why":"An inverse product equals identity."},{"q":"If A and B are invertible 6×6 matrices, what is (AB)⁻¹?","o":["B⁻¹A⁻¹","AB","A⁻¹B⁻¹","BA"],"a":0,"why":"Reverse factor order."},{"q":"If det A=6, what is det(A⁻¹)?","o":["6","1/6","-6","0"],"a":1,"why":"Determinants multiply to 1."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Custom inverse','Non-singular example','Singular example','Identity matrix'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const l=document.createElement('label'),size=document.createElement('select');l.textContent='Matrix order';[2,3].forEach(n=>{const o=document.createElement('option');o.value=n;o.textContent=n+' × '+n;size.append(o)});l.append(size);root.append(l);let A=[];const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t}return a},F=(n,d=1n)=>{if(!d)throw Error('Zero denominator');if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]},plus=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],times=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),fmt=a=>a[1]===1n?String(a[0]):a[0]+'/'+a[1],det=a=>a.length===1?a[0][0]:a[0].reduce((s,v,j)=>s+(j%2?-1n:1n)*v*det(a.slice(1).map(row=>row.filter((_,k)=>k!==j))),0n),mul=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,v,k)=>plus(s,times(v,b[k][j])),F(0n)))),isI=a=>a.every((row,i)=>row.every((v,j)=>v[0]===(i===j?1n:0n)&&v[1]===1n));function reset(){const n=Number(size.value),k=Number(mode.value);A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>String(k===2?(i+1)*(j+1):k===3?i===j?1:0:i===j?2:i<j?1:0)));draw()}function draw(){out.replaceChildren();const n=A.length,line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},grid=(name,M,edit=false)=>{line(name);const table=document.createElement('table');table.style.width='100%';table.style.tableLayout='fixed';M.forEach((row,i)=>{const tr=document.createElement('tr');row.forEach((v,j)=>{const td=document.createElement('td');td.style.overflowWrap='anywhere';if(edit){const input=document.createElement('input');input.type='text';input.inputMode='numeric';input.value=v;input.style.width='100%';input.style.minWidth='0';input.setAttribute('aria-label','A row '+(i+1)+' column '+(j+1));input.onchange=()=>{A[i][j]=input.value;draw()};td.append(input)}else td.textContent=String(v);tr.append(td)});table.append(tr)});out.append(table)};grid('Editable matrix A',A,true);if(!A.flat().every(v=>/^-?\\d{1,30}$/.test(v))){line('Enter signed integers up to 30 digits.');return}const a=A.map(row=>row.map(BigInt)),d=det(a);line('Determinant = '+d);line(d===0n?'Singular — inverse does not exist.':'Non-singular — inverse exists.');if(d===0n)return;const q=a.map(row=>row.map(v=>F(v))),aug=q.map((row,i)=>[...row,...Array.from({length:n},(_,j)=>F(i===j?1n:0n))]),show=name=>grid(name,aug.map(row=>row.map(fmt)));show('Initial augmented matrix [A | I]');for(let j=0;j<n;j++){let p=j;while(p<n&&aug[p][j][0]===0n)p++;if(p===n){line('No nonzero pivot.');return}if(p!==j){[aug[p],aug[j]]=[aug[j],aug[p]];show('Swap R'+(j+1)+' and R'+(p+1))}const pivot=aug[j][j];if(pivot[0]!==pivot[1]){aug[j]=aug[j].map(v=>div(v,pivot));show('R'+(j+1)+' divided by '+fmt(pivot))}for(let i=0;i<n;i++)if(i!==j&&aug[i][j][0]!==0n){const factor=aug[i][j];aug[i]=aug[i].map((v,k)=>plus(v,neg(times(factor,aug[j][k]))));show('R'+(i+1)+' − ('+fmt(factor)+')R'+(j+1))}}const inv=aug.map(row=>row.slice(n)),left=mul(q,inv),right=mul(inv,q);grid('Inverse A⁻¹',inv.map(row=>row.map(fmt)));grid('AA⁻¹',left.map(row=>row.map(fmt)));grid('A⁻¹A',right.map(row=>row.map(fmt)));line('Exact rational BigInt verification: AA⁻¹ = I: '+isI(left)+'; A⁻¹A = I: '+isI(right));const tr=m=>m[0].map((_,j)=>m.map(row=>row[j]));line('Transpose inverse identity verified: '+isI(mul(tr(q),tr(inv))));}mode.onchange=reset;size.onchange=reset;$('simCalculate').onclick=draw;reset()}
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
w.SkillUpClass12InvertibleMatrices={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
