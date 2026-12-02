/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-matrix-transpose","title":"Transpose","chapter":"Matrices","cards":[["Transpose notation","Aᵀ interchanges rows and columns. If A has order m×n, Aᵀ has order n×m and (Aᵀ)ⱼᵢ=Aᵢⱼ."],["Linear identities","(Aᵀ)ᵀ=A; (A+B)ᵀ=Aᵀ+Bᵀ; (A−B)ᵀ=Aᵀ−Bᵀ; (kA)ᵀ=kAᵀ. Addition and subtraction require equal orders."],["Product reversal","(AB)ᵀ=BᵀAᵀ whenever AB exists. The order of factors reverses. For a square matrix, A=Aᵀ means it is symmetric."]]}];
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
function build(id){if(id!=="class12-matrix-transpose")throw Error('Unknown topic');return [{"q":"Transpose order of a 2×3 matrix?","o":["3×2","2×3","2×2","3×3"],"a":0,"why":"Interchange rows and columns."},{"q":"If a(2,3)=6, which transpose entry has this value?","o":["aᵀ(2,3)","aᵀ(3,2)","aᵀ(2,2)","aᵀ(3,3)"],"a":1,"why":"Swap indices."},{"q":"Transpose of row [2, 3]?","o":["Row [2, 3]","Column [3, 2]ᵀ","Column [2, 3]ᵀ","Row [3, 2]"],"a":2,"why":"Rows become columns without reversing entries."},{"q":"For A=[2, 3], what is (Aᵀ)ᵀ?","o":["[3, 2]","[-2, -3]","[0, 0]","[2, 3]"],"a":3,"why":"Double transpose restores A."},{"q":"Which equals (2A)ᵀ?","o":["2Aᵀ","Aᵀ/2","−2Aᵀ","Aᵀ"],"a":0,"why":"Scalar multiplication commutes with transpose."},{"q":"A is 2×3 and B is 3×4. Which equals (AB)ᵀ?","o":["AᵀBᵀ","BᵀAᵀ","AB","BA"],"a":1,"why":"Transpose reverses the product order."},{"q":"Transpose order of a 3×4 matrix?","o":["3×4","3×3","4×3","4×4"],"a":2,"why":"Interchange rows and columns."},{"q":"If a(3,4)=7, which transpose entry has this value?","o":["aᵀ(3,4)","aᵀ(3,3)","aᵀ(4,4)","aᵀ(4,3)"],"a":3,"why":"Swap indices."},{"q":"Transpose of row [3, 4]?","o":["Column [3, 4]ᵀ","Row [3, 4]","Column [4, 3]ᵀ","Row [4, 3]"],"a":0,"why":"Rows become columns without reversing entries."},{"q":"For A=[3, 4], what is (Aᵀ)ᵀ?","o":["[4, 3]","[3, 4]","[-3, -4]","[0, 0]"],"a":1,"why":"Double transpose restores A."},{"q":"Which equals (3A)ᵀ?","o":["Aᵀ/3","−3Aᵀ","3Aᵀ","Aᵀ"],"a":2,"why":"Scalar multiplication commutes with transpose."},{"q":"A is 3×4 and B is 4×5. Which equals (AB)ᵀ?","o":["AᵀBᵀ","AB","BA","BᵀAᵀ"],"a":3,"why":"Transpose reverses the product order."},{"q":"Transpose order of a 4×5 matrix?","o":["5×4","4×5","4×4","5×5"],"a":0,"why":"Interchange rows and columns."},{"q":"If a(4,5)=8, which transpose entry has this value?","o":["aᵀ(4,5)","aᵀ(5,4)","aᵀ(4,4)","aᵀ(5,5)"],"a":1,"why":"Swap indices."},{"q":"Transpose of row [4, 5]?","o":["Row [4, 5]","Column [5, 4]ᵀ","Column [4, 5]ᵀ","Row [5, 4]"],"a":2,"why":"Rows become columns without reversing entries."},{"q":"For A=[4, 5], what is (Aᵀ)ᵀ?","o":["[5, 4]","[-4, -5]","[0, 0]","[4, 5]"],"a":3,"why":"Double transpose restores A."},{"q":"Which equals (4A)ᵀ?","o":["4Aᵀ","Aᵀ/4","−4Aᵀ","Aᵀ"],"a":0,"why":"Scalar multiplication commutes with transpose."},{"q":"A is 4×5 and B is 5×6. Which equals (AB)ᵀ?","o":["AᵀBᵀ","BᵀAᵀ","AB","BA"],"a":1,"why":"Transpose reverses the product order."},{"q":"Transpose order of a 5×6 matrix?","o":["5×6","5×5","6×5","6×6"],"a":2,"why":"Interchange rows and columns."},{"q":"If a(5,6)=9, which transpose entry has this value?","o":["aᵀ(5,6)","aᵀ(5,5)","aᵀ(6,6)","aᵀ(6,5)"],"a":3,"why":"Swap indices."},{"q":"Transpose of row [5, 6]?","o":["Column [5, 6]ᵀ","Row [5, 6]","Column [6, 5]ᵀ","Row [6, 5]"],"a":0,"why":"Rows become columns without reversing entries."},{"q":"For A=[5, 6], what is (Aᵀ)ᵀ?","o":["[6, 5]","[5, 6]","[-5, -6]","[0, 0]"],"a":1,"why":"Double transpose restores A."},{"q":"Which equals (5A)ᵀ?","o":["Aᵀ/5","−5Aᵀ","5Aᵀ","Aᵀ"],"a":2,"why":"Scalar multiplication commutes with transpose."},{"q":"A is 5×6 and B is 6×7. Which equals (AB)ᵀ?","o":["AᵀBᵀ","AB","BA","BᵀAᵀ"],"a":3,"why":"Transpose reverses the product order."},{"q":"Transpose order of a 6×7 matrix?","o":["7×6","6×7","6×6","7×7"],"a":0,"why":"Interchange rows and columns."},{"q":"If a(6,7)=10, which transpose entry has this value?","o":["aᵀ(6,7)","aᵀ(7,6)","aᵀ(6,6)","aᵀ(7,7)"],"a":1,"why":"Swap indices."},{"q":"Transpose of row [6, 7]?","o":["Row [6, 7]","Column [7, 6]ᵀ","Column [6, 7]ᵀ","Row [7, 6]"],"a":2,"why":"Rows become columns without reversing entries."},{"q":"For A=[6, 7], what is (Aᵀ)ᵀ?","o":["[7, 6]","[-6, -7]","[0, 0]","[6, 7]"],"a":3,"why":"Double transpose restores A."},{"q":"Which equals (6A)ᵀ?","o":["6Aᵀ","Aᵀ/6","−6Aᵀ","Aᵀ"],"a":0,"why":"Scalar multiplication commutes with transpose."},{"q":"A is 6×7 and B is 7×8. Which equals (AB)ᵀ?","o":["AᵀBᵀ","BᵀAᵀ","AB","BA"],"a":1,"why":"Transpose reverses the product order."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Transpose','Double transpose','Sum identity','Difference identity','Scalar identity','Product reversal'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const fields=[];for(const [name,value,min,max] of [['Rows A',2,1,5],['Columns A',3,1,5],['Columns B for product',2,1,5],['Scalar',2,-100,100],['Highlight row',1,1,5],['Highlight column',2,1,5]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.min=min;i.max=max;i.step=1;i.value=value;l.append(i);root.append(l);fields.push(i)}let A=[],B=[];const gen=(m,n,d)=>Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>String(i*n+j+d))),T=a=>a[0].map((_,j)=>a.map(row=>row[j])),add=(a,b,k)=>a.map((row,i)=>row.map((v,j)=>v+k*b[i][j])),mul=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,v,k)=>s+v*b[k][j],0n))),equal=(a,b)=>a.length===b.length&&a[0].length===b[0].length&&a.every((row,i)=>row.every((v,j)=>v===b[i][j]));function reset(){const [m,n,p]=fields.map(i=>Number(i.value));if(![m,n,p].every(v=>Number.isInteger(v)&&v>=1&&v<=5)){out.textContent='Dimensions must be integers 1–5.';return}A=gen(m,n,1);B=Number(mode.value)===5?gen(n,p,2):gen(m,n,2);draw()}function draw(){out.replaceChildren();if(!A.length)return;const k=Number(mode.value),ri=Number(fields[4].value)-1,cj=Number(fields[5].value)-1,line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},grid=(name,M,edit,hi=-1,hj=-1)=>{line(name+' ('+M.length+' × '+M[0].length+')');const table=document.createElement('table');table.style.width='100%';table.style.tableLayout='fixed';M.forEach((row,i)=>{const tr=document.createElement('tr');row.forEach((v,j)=>{const td=document.createElement('td');td.style.overflowWrap='anywhere';if(i===hi&&j===hj)td.style.border='2px solid #2563eb';if(edit){const input=document.createElement('input');input.type='text';input.inputMode='numeric';input.value=v;input.style.width='100%';input.style.minWidth='0';input.setAttribute('aria-label',name+' row '+(i+1)+' column '+(j+1));input.onchange=()=>{M[i][j]=input.value;draw()};td.append(input)}else td.textContent=String(v);tr.append(td)});table.append(tr)});out.append(table)};grid('A',A,true,ri,cj);if([2,3,5].includes(k))grid('B',B,true);if(![...A.flat(),...B.flat()].every(v=>/^-?\\d{1,30}$/.test(v))){line('Enter signed integers up to 30 digits.');return}const a=A.map(row=>row.map(BigInt)),b=B.map(row=>row.map(BigInt)),at=T(a),bt=T(b);grid('Aᵀ',at,false,cj,ri);if(Number.isInteger(ri)&&Number.isInteger(cj)&&ri>=0&&ri<a.length&&cj>=0&&cj<a[0].length)line('A('+ (ri+1)+','+(cj+1)+') = '+a[ri][cj]+' → Aᵀ('+(cj+1)+','+(ri+1)+') = '+at[cj][ri]);else line('Highlight index outside A.');let l,r,ln,rn;if(k===0){line('Exact element mapping: '+a.every((row,i)=>row.every((v,j)=>v===at[j][i])));return}if(k===1){l=T(at);r=a;ln='(Aᵀ)ᵀ';rn='A'}else if(k===2||k===3){const sign=k===2?1n:-1n;l=T(add(a,b,sign));r=add(at,bt,sign);ln=k===2?'(A+B)ᵀ':'(A−B)ᵀ';rn=k===2?'Aᵀ+Bᵀ':'Aᵀ−Bᵀ';grid('Bᵀ',bt,false)}else if(k===4){const v=Number(fields[3].value);if(!fields[3].value.trim()||!Number.isSafeInteger(v)){line('Enter integer scalar.');return}const c=BigInt(v);l=T(a.map(row=>row.map(z=>c*z)));r=at.map(row=>row.map(z=>c*z));ln='(kA)ᵀ';rn='kAᵀ'}else{const ab=mul(a,b);grid('AB',ab,false);grid('Bᵀ',bt,false);l=T(ab);r=mul(bt,at);ln='(AB)ᵀ';rn='BᵀAᵀ';ab.forEach((row,i)=>row.forEach((v,j)=>line('AB('+ (i+1)+','+(j+1)+') = '+a[i].map((z,t)=>'('+z+' × '+b[t][j]+')').join(' + ')+' = '+v)))}grid(ln,l,false);grid(rn,r,false);line('Exact BigInt identity verification: '+(equal(l,r)?'Equal':'Not equal')+'; '+l.length*l[0].length+' entries compared.')}mode.onchange=()=>{B=Number(mode.value)===5?gen(A[0].length,Number(fields[2].value),2):gen(A.length,A[0].length,2);draw()};root.onchange=ev=>{if(fields.slice(0,3).includes(ev.target))reset();else draw()};$('simCalculate').onclick=draw;reset()}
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
w.SkillUpClass12MatrixTranspose={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
