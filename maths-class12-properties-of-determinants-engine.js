/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-properties-of-determinants","title":"Properties of Determinants","chapter":"Determinants","cards":[["Transpose and interchange","det(Aᵀ)=det(A). Swapping two rows or columns reverses the sign. Identical, proportional or zero rows or columns imply determinant zero."],["Elementary transformations","Multiplying one row or column by k multiplies the determinant by k. Adding a multiple of another row or column leaves it unchanged. Scaling the entire n×n matrix by k multiplies its determinant by kⁿ."],["Triangular matrices and products","A triangular determinant is the product of diagonal entries. For square matrices of equal order, det(AB)=det(A)det(B)."]]}];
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
function build(id){if(id!=="class12-properties-of-determinants")throw Error('Unknown topic');return [{"q":"If det A=2, find det(Aᵀ).","o":["2","-2","0","3"],"a":0,"why":"Transpose preserves determinant."},{"q":"If det A=2, swap two columns. New determinant?","o":["2","-2","0","-3"],"a":1,"why":"Interchange reverses sign."},{"q":"If det A=2, multiply one row by 3. New determinant?","o":["2","-6","6","7"],"a":2,"why":"One row scaling multiplies determinant by 3."},{"q":"If det A=2, add twice row 1 to row 2. New determinant?","o":["4","-2","0","2"],"a":3,"why":"Row addition preserves determinant."},{"q":"For a 3×3 matrix with det A=2, find det(2A).","o":["16","4","8","-16"],"a":0,"why":"Scale all three rows by 2."},{"q":"If det A=2 and det B=3, find det(AB).","o":["5","6","-6","7"],"a":1,"why":"Multiply determinants."},{"q":"If det A=3, find det(Aᵀ).","o":["-3","0","3","4"],"a":2,"why":"Transpose preserves determinant."},{"q":"If det A=3, swap two columns. New determinant?","o":["3","0","-4","-3"],"a":3,"why":"Interchange reverses sign."},{"q":"If det A=3, multiply one row by 3. New determinant?","o":["9","3","-9","10"],"a":0,"why":"One row scaling multiplies determinant by 3."},{"q":"If det A=3, add twice row 1 to row 2. New determinant?","o":["6","3","-3","0"],"a":1,"why":"Row addition preserves determinant."},{"q":"For a 3×3 matrix with det A=3, find det(2A).","o":["6","12","24","-24"],"a":2,"why":"Scale all three rows by 2."},{"q":"If det A=3 and det B=3, find det(AB).","o":["6","-9","10","9"],"a":3,"why":"Multiply determinants."},{"q":"If det A=4, find det(Aᵀ).","o":["4","-4","0","5"],"a":0,"why":"Transpose preserves determinant."},{"q":"If det A=4, swap two columns. New determinant?","o":["4","-4","0","-5"],"a":1,"why":"Interchange reverses sign."},{"q":"If det A=4, multiply one row by 3. New determinant?","o":["4","-12","12","13"],"a":2,"why":"One row scaling multiplies determinant by 3."},{"q":"If det A=4, add twice row 1 to row 2. New determinant?","o":["8","-4","0","4"],"a":3,"why":"Row addition preserves determinant."},{"q":"For a 3×3 matrix with det A=4, find det(2A).","o":["32","8","16","-32"],"a":0,"why":"Scale all three rows by 2."},{"q":"If det A=4 and det B=3, find det(AB).","o":["7","12","-12","13"],"a":1,"why":"Multiply determinants."},{"q":"If det A=5, find det(Aᵀ).","o":["-5","0","5","6"],"a":2,"why":"Transpose preserves determinant."},{"q":"If det A=5, swap two columns. New determinant?","o":["5","0","-6","-5"],"a":3,"why":"Interchange reverses sign."},{"q":"If det A=5, multiply one row by 3. New determinant?","o":["15","5","-15","16"],"a":0,"why":"One row scaling multiplies determinant by 3."},{"q":"If det A=5, add twice row 1 to row 2. New determinant?","o":["10","5","-5","0"],"a":1,"why":"Row addition preserves determinant."},{"q":"For a 3×3 matrix with det A=5, find det(2A).","o":["10","20","40","-40"],"a":2,"why":"Scale all three rows by 2."},{"q":"If det A=5 and det B=3, find det(AB).","o":["8","-15","16","15"],"a":3,"why":"Multiply determinants."},{"q":"If det A=6, find det(Aᵀ).","o":["6","-6","0","7"],"a":0,"why":"Transpose preserves determinant."},{"q":"If det A=6, swap two columns. New determinant?","o":["6","-6","0","-7"],"a":1,"why":"Interchange reverses sign."},{"q":"If det A=6, multiply one row by 3. New determinant?","o":["6","-18","18","19"],"a":2,"why":"One row scaling multiplies determinant by 3."},{"q":"If det A=6, add twice row 1 to row 2. New determinant?","o":["12","-6","0","6"],"a":3,"why":"Row addition preserves determinant."},{"q":"For a 3×3 matrix with det A=6, find det(2A).","o":["48","12","24","-48"],"a":0,"why":"Scale all three rows by 2."},{"q":"If det A=6 and det B=3, find det(AB).","o":["9","18","-18","19"],"a":1,"why":"Multiply determinants."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Transpose','Swap rows','Swap columns','Proportional rows','Identical rows','Zero row','Scale row','Scale column','Add multiple of row','Add multiple of column','Scale whole matrix','Upper triangular','Lower triangular','Matrix product'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const fields=[];for(const [name,value,min,max] of [['Order',3,2,3],['Target index',1,1,3],['Source index',2,1,3],['Multiplier',2,-100,100]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.min=min;i.max=max;i.step=1;i.value=value;l.append(i);root.append(l);fields.push(i)}let A=[],B=[];const det=a=>a.length===1?a[0][0]:a[0].reduce((s,v,j)=>s+(j%2?-1n:1n)*v*det(a.slice(1).map(row=>row.filter((_,k)=>k!==j))),0n),T=a=>a[0].map((_,j)=>a.map(row=>row[j])),mul=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,v,k)=>s+v*b[k][j],0n)));function reset(){const n=Number(fields[0].value);if(![2,3].includes(n)){out.textContent='Order must be 2 or 3.';return}A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>String(i===j?3:i+j+1)));B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>String(i===j?2:i<j?1:0)));draw()}function draw(){out.replaceChildren();if(!A.length)return;const n=A.length,k=Number(mode.value),i=Number(fields[1].value)-1,j=Number(fields[2].value)-1,line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},grid=(name,M,edit=false)=>{line(name);const table=document.createElement('table');table.style.width='100%';table.style.tableLayout='fixed';M.forEach((row,u)=>{const tr=document.createElement('tr');row.forEach((v,w)=>{const td=document.createElement('td');td.style.overflowWrap='anywhere';if(edit){const input=document.createElement('input');input.type='text';input.inputMode='numeric';input.value=v;input.style.width='100%';input.style.minWidth='0';input.setAttribute('aria-label',name+' row '+(u+1)+' column '+(w+1));input.onchange=()=>{M[u][w]=input.value;draw()};td.append(input)}else td.textContent=String(v);tr.append(td)});table.append(tr)});out.append(table)};grid('Before: A',A,true);if(k===13)grid('Matrix B',B,true);if(![...A.flat(),...B.flat()].every(v=>/^-?\\d{1,30}$/.test(v))){line('Enter signed integers up to 30 digits.');return}const a=A.map(row=>row.map(BigInt)),b=B.map(row=>row.map(BigInt)),d=det(a),v=Number(fields[3].value);if(!fields[3].value.trim()||!Number.isSafeInteger(v)){line('Enter integer multiplier.');return}const c=BigInt(v);if([1,2,3,4,5,6,7,8,9].includes(k)&&(!Number.isInteger(i)||i<0||i>=n)){line('Target index outside matrix.');return}if([1,2,3,4,8,9].includes(k)&&(!Number.isInteger(j)||j<0||j>=n||i===j)){line('Choose distinct valid target and source indices.');return}let z=a.map(row=>row.slice()),expected=d,rule='';if(k===0){z=T(a);rule='det(Aᵀ)=det(A)'}else if(k===1||k===2){if(k===2)z=T(z);[z[i],z[j]]=[z[j],z[i]];if(k===2)z=T(z);expected=-d;rule='Interchange reverses determinant sign'}else if(k===3||k===4){z[i]=z[j].map(x=>x*(k===3?c:1n));expected=0n;rule='Proportional or identical rows imply zero determinant'}else if(k===5){z[i]=z[i].map(()=>0n);expected=0n;rule='Zero row implies zero determinant'}else if(k===6||k===7){if(k===7)z=T(z);z[i]=z[i].map(x=>x*c);if(k===7)z=T(z);expected=c*d;rule='Scale one row or column by '+c}else if(k===8||k===9){if(k===9)z=T(z);z[i]=z[i].map((x,w)=>x+c*z[j][w]);if(k===9)z=T(z);rule='Add '+c+' times source to target; determinant unchanged'}else if(k===10){z=z.map(row=>row.map(x=>x*c));expected=c**BigInt(n)*d;rule='det(kA)=k^n det(A)'}else if(k===11||k===12){z=z.map((row,u)=>row.map((x,w)=>(k===11?u>w:u<w)?0n:x));expected=z.reduce((s,row,u)=>s*row[u],1n);rule='Triangular determinant equals diagonal product'}else{z=mul(a,b);expected=d*det(b);rule='det(AB)=det(A)det(B); det(B)='+det(b)}grid('After transformation',z);line(rule);line('Original determinant = '+d);line('Predicted determinant = '+expected);let sum=0n;z[0].forEach((x,w)=>{const minor=det(z.slice(1).map(row=>row.filter((_,j)=>j!==w))),sg=w%2?-1n:1n,term=sg*x*minor;sum+=term;line('Cofactor term '+(w+1)+': '+sg+' × '+x+' × '+minor+' = '+term)});line('Calculated determinant = '+sum);line('Exact BigInt property verification: '+(sum===expected?'Verified':'Mismatch'))}mode.onchange=draw;root.onchange=ev=>{if(ev.target===fields[0])reset();else draw()};$('simCalculate').onclick=draw;reset()}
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
w.SkillUpClass12DeterminantProperties={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
