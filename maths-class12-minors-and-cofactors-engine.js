/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-minors-and-cofactors","title":"Minors and Cofactors","chapter":"Determinants","cards":[["Minors","The minor Mᵢⱼ is the determinant of the submatrix remaining after deleting row i and column j."],["Cofactors","Cᵢⱼ=(−1)^(i+j) Mᵢⱼ. Signs alternate in a checkerboard beginning with + at (1,1). The minor and cofactor matrices contain these values at their original positions."],["Determinant expansion","Expand along any row i using Σⱼ aᵢⱼCᵢⱼ or any column j using Σᵢ aᵢⱼCᵢⱼ. All expansions give the same determinant."]]}];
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
function build(id){if(id!=="class12-minors-and-cofactors")throw Error('Unknown topic');return [{"q":"For [[1,2],[3,4]], find M₂₁.","o":["2","1","0","6"],"a":0,"why":"Delete row 2 and column 1."},{"q":"For [[1,2],[3,4]], find C₂₁.","o":["2","-2","0","-3"],"a":1,"why":"The sign at (2,1) is negative."},{"q":"For diag(2,2,3), find M₂₂.","o":["4","2","6","-6"],"a":2,"why":"Delete row 2 and column 2; multiply remaining diagonal."},{"q":"If M₁₂=2, find C₁₂.","o":["2","0","3","-2"],"a":3,"why":"Multiply minor by −1."},{"q":"If a₁₁=2 and C₁₁=3, find their expansion term.","o":["6","5","-6","7"],"a":0,"why":"Multiply element and cofactor."},{"q":"For [[1,0,0],[0,2,1],[0,2,3]], find C₁₁.","o":["8","4","6","5"],"a":1,"why":"Remaining determinant is 2×3−1×2."},{"q":"For [[1,3],[3,4]], find M₂₁.","o":["1","0","3","7"],"a":2,"why":"Delete row 2 and column 1."},{"q":"For [[1,3],[3,4]], find C₂₁.","o":["3","0","-4","-3"],"a":3,"why":"The sign at (2,1) is negative."},{"q":"For diag(3,2,3), find M₂₂.","o":["9","6","3","-9"],"a":0,"why":"Delete row 2 and column 2; multiply remaining diagonal."},{"q":"If M₁₂=3, find C₁₂.","o":["3","-3","0","4"],"a":1,"why":"Multiply minor by −1."},{"q":"If a₁₁=3 and C₁₁=3, find their expansion term.","o":["6","-9","9","10"],"a":2,"why":"Multiply element and cofactor."},{"q":"For [[1,0,0],[0,3,1],[0,2,3]], find C₁₁.","o":["11","9","8","7"],"a":3,"why":"Remaining determinant is 3×3−1×2."},{"q":"For [[1,4],[3,4]], find M₂₁.","o":["4","1","0","8"],"a":0,"why":"Delete row 2 and column 1."},{"q":"For [[1,4],[3,4]], find C₂₁.","o":["4","-4","0","-5"],"a":1,"why":"The sign at (2,1) is negative."},{"q":"For diag(4,2,3), find M₂₂.","o":["8","4","12","-12"],"a":2,"why":"Delete row 2 and column 2; multiply remaining diagonal."},{"q":"If M₁₂=4, find C₁₂.","o":["4","0","5","-4"],"a":3,"why":"Multiply minor by −1."},{"q":"If a₁₁=4 and C₁₁=3, find their expansion term.","o":["12","7","-12","13"],"a":0,"why":"Multiply element and cofactor."},{"q":"For [[1,0,0],[0,4,1],[0,2,3]], find C₁₁.","o":["14","10","12","11"],"a":1,"why":"Remaining determinant is 4×3−1×2."},{"q":"For [[1,5],[3,4]], find M₂₁.","o":["1","0","5","9"],"a":2,"why":"Delete row 2 and column 1."},{"q":"For [[1,5],[3,4]], find C₂₁.","o":["5","0","-6","-5"],"a":3,"why":"The sign at (2,1) is negative."},{"q":"For diag(5,2,3), find M₂₂.","o":["15","10","5","-15"],"a":0,"why":"Delete row 2 and column 2; multiply remaining diagonal."},{"q":"If M₁₂=5, find C₁₂.","o":["5","-5","0","6"],"a":1,"why":"Multiply minor by −1."},{"q":"If a₁₁=5 and C₁₁=3, find their expansion term.","o":["8","-15","15","16"],"a":2,"why":"Multiply element and cofactor."},{"q":"For [[1,0,0],[0,5,1],[0,2,3]], find C₁₁.","o":["17","15","14","13"],"a":3,"why":"Remaining determinant is 5×3−1×2."},{"q":"For [[1,6],[3,4]], find M₂₁.","o":["6","1","0","10"],"a":0,"why":"Delete row 2 and column 1."},{"q":"For [[1,6],[3,4]], find C₂₁.","o":["6","-6","0","-7"],"a":1,"why":"The sign at (2,1) is negative."},{"q":"For diag(6,2,3), find M₂₂.","o":["12","6","18","-18"],"a":2,"why":"Delete row 2 and column 2; multiply remaining diagonal."},{"q":"If M₁₂=6, find C₁₂.","o":["6","0","7","-6"],"a":3,"why":"Multiply minor by −1."},{"q":"If a₁₁=6 and C₁₁=3, find their expansion term.","o":["18","9","-18","19"],"a":0,"why":"Multiply element and cofactor."},{"q":"For [[1,0,0],[0,6,1],[0,2,3]], find C₁₁.","o":["20","16","18","17"],"a":1,"why":"Remaining determinant is 6×3−1×2."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Selected minor and cofactor','Minor matrix','Cofactor matrix','Row expansion','Column expansion'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const fields=[];for(const [name,opts] of [['Order',[2,3]],['Selected row',[1,2,3]],['Selected column',[1,2,3]]]){const l=document.createElement('label'),sel=document.createElement('select');l.textContent=name;opts.forEach(v=>{const o=document.createElement('option');o.value=v;o.textContent=v;sel.append(o)});l.append(sel);root.append(l);fields.push(sel)}let A=[];const det=a=>a.length===1?a[0][0]:a[0].reduce((s,v,j)=>s+(j%2?-1n:1n)*v*det(a.slice(1).map(row=>row.filter((_,k)=>k!==j))),0n),sub=(a,i,j)=>a.filter((_,u)=>u!==i).map(row=>row.filter((_,v)=>v!==j));function reset(){const n=Number(fields[0].value);A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>String(i===j?3:i+j+1)));for(const sel of fields.slice(1)){sel.replaceChildren();for(let i=1;i<=n;i++){const o=document.createElement('option');o.value=i;o.textContent=i;sel.append(o)}}draw()}function draw(){out.replaceChildren();const n=A.length,i=Number(fields[1].value)-1,j=Number(fields[2].value)-1,k=Number(mode.value),line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},grid=(name,M,edit=false)=>{line(name);const table=document.createElement('table');table.style.width='100%';table.style.tableLayout='fixed';M.forEach((row,u)=>{const tr=document.createElement('tr');row.forEach((v,w)=>{const td=document.createElement('td');td.style.overflowWrap='anywhere';if(edit){td.style.background=u===i||w===j?'#e5e7eb':'#dbeafe';if(u===i&&w===j)td.style.border='2px solid #2563eb';const input=document.createElement('input');input.type='text';input.inputMode='numeric';input.value=v;input.style.width='100%';input.style.minWidth='0';input.setAttribute('aria-label','A row '+(u+1)+' column '+(w+1));input.onchange=()=>{A[u][w]=input.value;draw()};td.append(input)}else td.textContent=String(v);tr.append(td)});table.append(tr)});out.append(table)};grid('Editable matrix A — blue cells remain after deletion',A,true);if(!A.flat().every(v=>/^-?\\d{1,30}$/.test(v))){line('Enter signed integers up to 30 digits.');return}const a=A.map(row=>row.map(BigInt)),m=a.map((row,u)=>row.map((_,w)=>det(sub(a,u,w)))),c=m.map((row,u)=>row.map((v,w)=>(u+w)%2?-v:v)),d=det(a);grid('Checkerboard signs',a.map((row,u)=>row.map((_,w)=>(u+w)%2?'−':'+')));grid('Submatrix after deleting row '+(i+1)+' and column '+(j+1),sub(a,i,j));const b=sub(a,i,j);line('Minor = '+(b.length===1?String(b[0][0]):b[0][0]+' × '+b[1][1]+' − ('+b[0][1]+' × '+b[1][0]+')')+' = '+m[i][j]);line('Cofactor = '+((i+j)%2?'−1':'1')+' × '+m[i][j]+' = '+c[i][j]);if(k===1||k===0)grid('Minor matrix',m);if(k===2||k===0)grid('Cofactor matrix',c);const rows=a.map((row,u)=>row.reduce((s,v,w)=>s+v*c[u][w],0n)),cols=a[0].map((_,w)=>a.reduce((s,row,u)=>s+row[w]*c[u][w],0n));if(k===3||k===0){line('Expansion along row '+(i+1));a[i].forEach((v,w)=>line(v+' × ('+c[i][w]+') = '+v*c[i][w]));line('Row sum = '+rows[i])}if(k===4||k===0){line('Expansion along column '+(j+1));a.forEach((row,u)=>line(row[j]+' × ('+c[u][j]+') = '+row[j]*c[u][j]));line('Column sum = '+cols[j])}const independent=n===2?a[0][0]*a[1][1]-a[0][1]*a[1][0]:a[0][0]*a[1][1]*a[2][2]+a[0][1]*a[1][2]*a[2][0]+a[0][2]*a[1][0]*a[2][1]-a[0][2]*a[1][1]*a[2][0]-a[0][1]*a[1][0]*a[2][2]-a[0][0]*a[1][2]*a[2][1];line('Independent diagonal determinant = '+independent);line('Exact BigInt verification: '+(d===independent&&[...rows,...cols].every(v=>v===d)?'All row and column expansions agree':'Mismatch'));}mode.onchange=draw;fields[0].onchange=reset;fields[1].onchange=draw;fields[2].onchange=draw;$('simCalculate').onclick=draw;reset()}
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
w.SkillUpClass12MinorsCofactors={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
