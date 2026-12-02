/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-adjoint-and-inverse","title":"Adjoint and Inverse","chapter":"Determinants","cards":[["Adjoint construction","Calculate every minor, apply checkerboard signs to get the cofactor matrix C, then transpose C to obtain adj(A)."],["Inverse and singularity","A⁻¹=adj(A)/det(A) when det(A)≠0. When det(A)=0, A is singular and has no inverse, but its adjoint still exists."],["Adjoint identities","A adj(A)=adj(A) A=det(A) I. For invertible A, AA⁻¹=A⁻¹A=I. For order n, det(adj(A))=det(A)^(n−1)."]]}];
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
function build(id){if(id!=="class12-adjoint-and-inverse")throw Error('Unknown topic');return [{"q":"For A=[[2,1],[2,3]], find adj(A)₁₂.","o":["−1","1","−2","2"],"a":0,"why":"Transpose the cofactor matrix."},{"q":"For A=diag(2,2,3), find adj(A)₂₂.","o":["4","6","-6","7"],"a":1,"why":"The corresponding minor is 2×3."},{"q":"If det(A)=2, find the diagonal entry of A adj(A).","o":["0","-2","2","4"],"a":2,"why":"A adj(A)=det(A) I."},{"q":"For A=diag(2,1), find inverse entry (1,1).","o":["2","0","1","1/2"],"a":3,"why":"Divide adjoint by determinant."},{"q":"For A=[[2,1],[4,2]], which statement is true?","o":["Adjoint exists but inverse does not","Both do not exist","Both exist","Inverse exists but adjoint does not"],"a":0,"why":"Proportional rows make determinant zero."},{"q":"For order 3 and det(A)=2, find det(adj(A)).","o":["2","4","8","-4"],"a":1,"why":"det(adj(A))=det(A)²."},{"q":"For A=[[3,1],[2,3]], find adj(A)₁₂.","o":["1","−2","−1","3"],"a":2,"why":"Transpose the cofactor matrix."},{"q":"For A=diag(3,2,3), find adj(A)₂₂.","o":["6","-9","10","9"],"a":3,"why":"The corresponding minor is 3×3."},{"q":"If det(A)=3, find the diagonal entry of A adj(A).","o":["3","0","-3","9"],"a":0,"why":"A adj(A)=det(A) I."},{"q":"For A=diag(3,1), find inverse entry (1,1).","o":["3","1/3","0","1"],"a":1,"why":"Divide adjoint by determinant."},{"q":"For A=[[3,1],[6,2]], which statement is true?","o":["Both do not exist","Both exist","Adjoint exists but inverse does not","Inverse exists but adjoint does not"],"a":2,"why":"Proportional rows make determinant zero."},{"q":"For order 3 and det(A)=3, find det(adj(A)).","o":["3","27","-9","9"],"a":3,"why":"det(adj(A))=det(A)²."},{"q":"For A=[[4,1],[2,3]], find adj(A)₁₂.","o":["−1","1","−2","4"],"a":0,"why":"Transpose the cofactor matrix."},{"q":"For A=diag(4,2,3), find adj(A)₂₂.","o":["8","12","-12","13"],"a":1,"why":"The corresponding minor is 4×3."},{"q":"If det(A)=4, find the diagonal entry of A adj(A).","o":["0","-4","4","16"],"a":2,"why":"A adj(A)=det(A) I."},{"q":"For A=diag(4,1), find inverse entry (1,1).","o":["4","0","1","1/4"],"a":3,"why":"Divide adjoint by determinant."},{"q":"For A=[[4,1],[8,2]], which statement is true?","o":["Adjoint exists but inverse does not","Both do not exist","Both exist","Inverse exists but adjoint does not"],"a":0,"why":"Proportional rows make determinant zero."},{"q":"For order 3 and det(A)=4, find det(adj(A)).","o":["4","16","64","-16"],"a":1,"why":"det(adj(A))=det(A)²."},{"q":"For A=[[5,1],[2,3]], find adj(A)₁₂.","o":["1","−2","−1","5"],"a":2,"why":"Transpose the cofactor matrix."},{"q":"For A=diag(5,2,3), find adj(A)₂₂.","o":["10","-15","16","15"],"a":3,"why":"The corresponding minor is 5×3."},{"q":"If det(A)=5, find the diagonal entry of A adj(A).","o":["5","0","-5","25"],"a":0,"why":"A adj(A)=det(A) I."},{"q":"For A=diag(5,1), find inverse entry (1,1).","o":["5","1/5","0","1"],"a":1,"why":"Divide adjoint by determinant."},{"q":"For A=[[5,1],[10,2]], which statement is true?","o":["Both do not exist","Both exist","Adjoint exists but inverse does not","Inverse exists but adjoint does not"],"a":2,"why":"Proportional rows make determinant zero."},{"q":"For order 3 and det(A)=5, find det(adj(A)).","o":["5","125","-25","25"],"a":3,"why":"det(adj(A))=det(A)²."},{"q":"For A=[[6,1],[2,3]], find adj(A)₁₂.","o":["−1","1","−2","6"],"a":0,"why":"Transpose the cofactor matrix."},{"q":"For A=diag(6,2,3), find adj(A)₂₂.","o":["12","18","-18","19"],"a":1,"why":"The corresponding minor is 6×3."},{"q":"If det(A)=6, find the diagonal entry of A adj(A).","o":["0","-6","6","36"],"a":2,"why":"A adj(A)=det(A) I."},{"q":"For A=diag(6,1), find inverse entry (1,1).","o":["6","0","1","1/6"],"a":3,"why":"Divide adjoint by determinant."},{"q":"For A=[[6,1],[12,2]], which statement is true?","o":["Adjoint exists but inverse does not","Both do not exist","Both exist","Inverse exists but adjoint does not"],"a":0,"why":"Proportional rows make determinant zero."},{"q":"For order 3 and det(A)=6, find det(adj(A)).","o":["6","36","216","-36"],"a":1,"why":"det(adj(A))=det(A)²."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Custom matrix','Non-singular example','Singular example','Identity matrix'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const l=document.createElement('label'),size=document.createElement('select');l.textContent='Matrix order';[2,3].forEach(n=>{const o=document.createElement('option');o.value=n;o.textContent=n+' × '+n;size.append(o)});l.append(size);root.append(l);let A=[];const sub=(a,i,j)=>a.filter((_,u)=>u!==i).map(row=>row.filter((_,w)=>w!==j)),det=a=>a.length===1?a[0][0]:a[0].reduce((s,v,j)=>s+(j%2?-1n:1n)*v*det(sub(a,0,j)),0n),T=a=>a[0].map((_,j)=>a.map(row=>row[j])),mul=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,v,k)=>s+v*b[k][j],0n))),isScaledI=(a,d)=>a.every((row,i)=>row.every((v,j)=>v===(i===j?d:0n))),gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t}return a},frac=(a,b)=>{if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]},fmt=([a,b])=>b===1n?String(a):a+'/'+b,add=(a,b)=>frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),times=(a,b)=>frac(a[0]*b[0],a[1]*b[1]),rmul=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,v,k)=>add(s,times(v,b[k][j])),[0n,1n]))),isI=a=>a.every((row,i)=>row.every((v,j)=>v[0]===(i===j?1n:0n)&&v[1]===1n));function reset(){const n=Number(size.value),k=Number(mode.value);A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>String(k===2?(i+1)*(j+1):k===3?i===j?1:0:i===j?2:i<j?1:0)));draw()}function draw(){out.replaceChildren();const n=A.length,line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},grid=(name,M,edit=false)=>{line(name);const table=document.createElement('table');table.style.width='100%';table.style.tableLayout='fixed';M.forEach((row,i)=>{const tr=document.createElement('tr');row.forEach((v,j)=>{const td=document.createElement('td');td.style.overflowWrap='anywhere';if(edit){const input=document.createElement('input');input.type='text';input.inputMode='numeric';input.value=v;input.style.width='100%';input.style.minWidth='0';input.setAttribute('aria-label','A row '+(i+1)+' column '+(j+1));input.onchange=()=>{A[i][j]=input.value;draw()};td.append(input)}else td.textContent=String(v);tr.append(td)});table.append(tr)});out.append(table)};grid('Editable A',A,true);if(!A.flat().every(v=>/^-?\\d{1,30}$/.test(v))){line('Enter signed integers up to 30 digits.');return}const a=A.map(row=>row.map(BigInt)),d=det(a),m=a.map((row,i)=>row.map((_,j)=>det(sub(a,i,j)))),c=m.map((row,i)=>row.map((v,j)=>(i+j)%2?-v:v)),adj=T(c);grid('1. Minor matrix',m);m.forEach((row,i)=>row.forEach((v,j)=>{const b=sub(a,i,j);line('M('+ (i+1)+','+(j+1)+') = '+(b.length===1?String(b[0][0]):b[0][0]+' × '+b[1][1]+' − ('+b[0][1]+' × '+b[1][0]+')')+' = '+v+'; C = '+c[i][j])}));grid('2. Cofactor signs',a.map((row,i)=>row.map((_,j)=>(i+j)%2?'−':'+')));grid('3. Cofactor matrix',c);grid('4. Adjoint = transpose of C',adj);line('5. Determinant = '+d);const left=mul(a,adj),right=mul(adj,a);grid('A adj(A)',left);grid('adj(A) A',right);line('Exact adjoint identity: '+(isScaledI(left,d)&&isScaledI(right,d)?'Verified':'Mismatch'));line('det(adj(A)) = '+det(adj)+'; expected '+d**BigInt(n-1));if(d===0n){line('Singular matrix — adjoint exists but inverse does not.');return}line('6. Divide each adjoint entry by '+d);const inv=adj.map(row=>row.map(v=>frac(v,d))),q=a.map(row=>row.map(v=>[v,1n])),p=rmul(q,inv),z=rmul(inv,q);grid('Inverse A⁻¹',inv.map(row=>row.map(fmt)));grid('AA⁻¹',p.map(row=>row.map(fmt)));grid('A⁻¹A',z.map(row=>row.map(fmt)));line('Exact rational BigInt inverse verification: '+(isI(p)&&isI(z)?'Both products equal identity':'Mismatch'));}mode.onchange=reset;size.onchange=reset;$('simCalculate').onclick=draw;reset()}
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
w.SkillUpClass12AdjointInverse={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
