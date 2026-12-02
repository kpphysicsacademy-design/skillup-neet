/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-determinants-of-order-2-and-3","title":"Determinants of Order 2 and 3","chapter":"Determinants","cards":[["Determinant notation","A determinant is a scalar associated with a square matrix. For a 2×2 matrix [[a,b],[c,d]], det A=ad−bc."],["Cofactor expansion","Expand along any row or column using signed minors. The signs alternate + − + in the first row, − + − in the second and + − + in the third."],["Sarrus rule and singularity","For a 3×3 matrix add the three downward diagonal products and subtract the three upward diagonal products after repeating the first two columns. This rule is specific to order 3. A square matrix is singular exactly when its determinant is zero."]]}];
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
function build(id){if(id!=="class12-determinants-of-order-2-and-3")throw Error('Unknown topic');return [{"q":"Find det [[ 2,2],[1,3]].","o":["4","8","6","5"],"a":0,"why":"Multiply main diagonal and subtract other diagonal."},{"q":"Find determinant of diag(2,2,3).","o":["10","12","13","-12"],"a":1,"why":"Multiply diagonal entries."},{"q":"Find determinant of [[1,2,0],[0,2,1],[1,0,3]].","o":["4","9","8","7"],"a":2,"why":"First-row expansion gives 6+n."},{"q":"Find signed cofactor C₁₂ if its minor is 2.","o":["2","0","-3","-2"],"a":3,"why":"The sign at (1,2) is negative."},{"q":"Find det [[ 2,1],[4,2]].","o":["0","2","4","-2"],"a":0,"why":"Proportional rows imply zero determinant."},{"q":"Find determinant of [[0,2,0],[1,0,0],[0,0,2]].","o":["4","-4","-2","0"],"a":1,"why":"Only the negative permutation product contributes."},{"q":"Find det [[ 3,2],[1,3]].","o":["11","9","7","8"],"a":2,"why":"Multiply main diagonal and subtract other diagonal."},{"q":"Find determinant of diag(3,2,3).","o":["15","19","-18","18"],"a":3,"why":"Multiply diagonal entries."},{"q":"Find determinant of [[1,3,0],[0,2,1],[1,0,3]].","o":["9","3","10","8"],"a":0,"why":"First-row expansion gives 6+n."},{"q":"Find signed cofactor C₁₂ if its minor is 3.","o":["3","-3","0","-4"],"a":1,"why":"The sign at (1,2) is negative."},{"q":"Find det [[ 3,1],[6,2]].","o":["3","6","0","-3"],"a":2,"why":"Proportional rows imply zero determinant."},{"q":"Find determinant of [[0,3,0],[1,0,0],[0,0,2]].","o":["6","-3","0","-6"],"a":3,"why":"Only the negative permutation product contributes."},{"q":"Find det [[ 4,2],[1,3]].","o":["10","14","12","11"],"a":0,"why":"Multiply main diagonal and subtract other diagonal."},{"q":"Find determinant of diag(4,2,3).","o":["20","24","25","-24"],"a":1,"why":"Multiply diagonal entries."},{"q":"Find determinant of [[1,4,0],[0,2,1],[1,0,3]].","o":["2","11","10","9"],"a":2,"why":"First-row expansion gives 6+n."},{"q":"Find signed cofactor C₁₂ if its minor is 4.","o":["4","0","-5","-4"],"a":3,"why":"The sign at (1,2) is negative."},{"q":"Find det [[ 4,1],[8,2]].","o":["0","4","8","-4"],"a":0,"why":"Proportional rows imply zero determinant."},{"q":"Find determinant of [[0,4,0],[1,0,0],[0,0,2]].","o":["8","-8","-4","0"],"a":1,"why":"Only the negative permutation product contributes."},{"q":"Find det [[ 5,2],[1,3]].","o":["17","15","13","14"],"a":2,"why":"Multiply main diagonal and subtract other diagonal."},{"q":"Find determinant of diag(5,2,3).","o":["25","31","-30","30"],"a":3,"why":"Multiply diagonal entries."},{"q":"Find determinant of [[1,5,0],[0,2,1],[1,0,3]].","o":["11","1","12","10"],"a":0,"why":"First-row expansion gives 6+n."},{"q":"Find signed cofactor C₁₂ if its minor is 5.","o":["5","-5","0","-6"],"a":1,"why":"The sign at (1,2) is negative."},{"q":"Find det [[ 5,1],[10,2]].","o":["5","10","0","-5"],"a":2,"why":"Proportional rows imply zero determinant."},{"q":"Find determinant of [[0,5,0],[1,0,0],[0,0,2]].","o":["10","-5","0","-10"],"a":3,"why":"Only the negative permutation product contributes."},{"q":"Find det [[ 6,2],[1,3]].","o":["16","20","18","17"],"a":0,"why":"Multiply main diagonal and subtract other diagonal."},{"q":"Find determinant of diag(6,2,3).","o":["30","36","37","-36"],"a":1,"why":"Multiply diagonal entries."},{"q":"Find determinant of [[1,6,0],[0,2,1],[1,0,3]].","o":["0","13","12","11"],"a":2,"why":"First-row expansion gives 6+n."},{"q":"Find signed cofactor C₁₂ if its minor is 6.","o":["6","0","-7","-6"],"a":3,"why":"The sign at (1,2) is negative."},{"q":"Find det [[ 6,1],[12,2]].","o":["0","6","12","-6"],"a":0,"why":"Proportional rows imply zero determinant."},{"q":"Find determinant of [[0,6,0],[1,0,0],[0,0,2]].","o":["12","-12","-6","0"],"a":1,"why":"Only the negative permutation product contributes."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Custom determinant','Non-singular example','Singular example','Identity matrix'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const fields=[];for(const [name,opts] of [['Order',[2,3]],['Expansion row',[1,2,3]],['Highlight product',[1,2,3,4,5,6]]]){const l=document.createElement('label'),sel=document.createElement('select');l.textContent=name;opts.forEach(v=>{const o=document.createElement('option');o.value=v;o.textContent=v;sel.append(o)});l.append(sel);root.append(l);fields.push(sel)}let A=[];const det=a=>a.length===1?a[0][0]:a[0].reduce((s,v,j)=>s+(j%2?-1n:1n)*v*det(a.slice(1).map(row=>row.filter((_,k)=>k!==j))),0n);function reset(){const n=Number(fields[0].value),k=Number(mode.value);A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>String(k===2?(i+1)*(j+1):k===3?i===j?1:0:i===j?2:i<j?1:0)));draw()}function draw(){out.replaceChildren();const n=A.length,line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},perms=n===2?[[0,1],[1,0]]:[[0,1,2],[1,2,0],[2,0,1],[2,1,0],[1,0,2],[0,2,1]],signs=n===2?[1n,-1n]:[1n,1n,1n,-1n,-1n,-1n],hi=Math.min(Number(fields[2].value)-1,perms.length-1),table=document.createElement('table');table.style.width='100%';table.style.tableLayout='fixed';line('Editable matrix A ('+n+' × '+n+')');A.forEach((row,i)=>{const tr=document.createElement('tr');row.forEach((v,j)=>{const td=document.createElement('td'),input=document.createElement('input');input.type='text';input.inputMode='numeric';input.value=v;input.style.width='100%';input.style.minWidth='0';input.setAttribute('aria-label','A row '+(i+1)+' column '+(j+1));if(perms[hi][i]===j)td.style.border='2px solid '+(signs[hi]===1n?'#2563eb':'#dc2626');input.onchange=()=>{A[i][j]=input.value;draw()};td.append(input);tr.append(td)});table.append(tr)});out.append(table);if(!A.flat().every(v=>/^-?\\d{1,30}$/.test(v))){line('Enter signed integers up to 30 digits.');return}const a=A.map(row=>row.map(BigInt)),d=det(a),row=Math.min(Number(fields[1].value)-1,n-1);line('Determinant |A| = '+d);line(d===0n?'Singular matrix':'Non-singular matrix');line('Cofactor sign pattern');for(let i=0;i<n;i++)line(Array.from({length:n},(_,j)=>(i+j)%2?'−':'+').join('   '));let co=0n;line('Expand along row '+(row+1));for(let j=0;j<n;j++){const minor=det(a.filter((_,i)=>i!==row).map(r=>r.filter((_,k)=>k!==j))),sg=(row+j)%2?-1n:1n,term=sg*a[row][j]*minor;co+=term;line('a('+ (row+1)+','+(j+1)+') × ('+sg+') × minor '+minor+' = '+term)}line('Cofactor sum = '+co);line(n===3?'Sarrus diagonal products':'Two diagonal products');let sum=0n;perms.forEach((p,k)=>{const vals=p.map((j,i)=>a[i][j]),v=vals.reduce((s,z)=>s*z,1n);sum+=signs[k]*v;line((k===hi?'Selected: ':'')+(signs[k]===1n?'+ ':'− ')+vals.map(z=>'('+z+')').join(' × ')+' = '+signs[k]*v)});line('Diagonal product sum = '+sum);line('Exact independent verification: '+(co===sum&&sum===d?'All methods agree':'Mismatch'));}mode.onchange=reset;fields[0].onchange=reset;fields[1].onchange=draw;fields[2].onchange=draw;$('simCalculate').onclick=draw;reset()}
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
w.SkillUpClass12Determinants23={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
