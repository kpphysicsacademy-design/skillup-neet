/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-solving-linear-equations","title":"Solving Linear Equations","chapter":"Determinants","cards":[["Matrix equation","Write the system as AX=B. If det(A)≠0, X=A⁻¹B gives the unique solution."],["Cramer's rule","For nonzero D=det(A), xᵢ=Dᵢ/D, where Dᵢ replaces column i of A by B."],["Rank and consistency","If rank(A) differs from rank([A|B]), no solution exists. Equal ranks give a unique solution if rank=n, otherwise infinitely many solutions. In two variables these correspond to intersecting, parallel distinct, or coincident lines for nondegenerate equations."]]}];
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
function build(id){if(id!=="class12-solving-linear-equations")throw Error('Unknown topic');return [{"q":"Solve x+y=4, x−y=0. Find x.","o":["2","3","1","4"],"a":0,"why":"Add equations and divide by 2."},{"q":"Solve 2x=1, y=3. Find x.","o":["2","1/2","0","1"],"a":1,"why":"Divide by coefficient."},{"q":"For D=2 and D₁=6, find x₁.","o":["2","4","3","6"],"a":2,"why":"Cramer's rule gives D₁/D."},{"q":"Classify x+y=2, 2x+2y=5.","o":["Unique solution","Infinitely many solutions","Exactly two solutions","No solution"],"a":3,"why":"Proportional left sides but incompatible constants."},{"q":"Classify x+y=2, 2x+2y=4.","o":["Infinitely many solutions","No solution","Unique solution","Exactly two solutions"],"a":0,"why":"Second equation duplicates the first."},{"q":"Solve x=2, y=x+1, z=y+1. Find z.","o":["2","4","3","5"],"a":1,"why":"Substitute successively."},{"q":"Solve x+y=5, x−y=1. Find x.","o":["4","2","3","5"],"a":2,"why":"Add equations and divide by 2."},{"q":"Solve 3x=1, y=3. Find x.","o":["3","0","1","1/3"],"a":3,"why":"Divide by coefficient."},{"q":"For D=3 and D₁=9, find x₁.","o":["3","2","4","9"],"a":0,"why":"Cramer's rule gives D₁/D."},{"q":"Classify x+y=3, 2x+2y=7.","o":["Unique solution","No solution","Infinitely many solutions","Exactly two solutions"],"a":1,"why":"Proportional left sides but incompatible constants."},{"q":"Classify x+y=3, 2x+2y=6.","o":["No solution","Unique solution","Infinitely many solutions","Exactly two solutions"],"a":2,"why":"Second equation duplicates the first."},{"q":"Solve x=3, y=x+1, z=y+1. Find z.","o":["3","4","6","5"],"a":3,"why":"Substitute successively."},{"q":"Solve x+y=6, x−y=2. Find x.","o":["4","5","3","6"],"a":0,"why":"Add equations and divide by 2."},{"q":"Solve 4x=1, y=3. Find x.","o":["4","1/4","0","1"],"a":1,"why":"Divide by coefficient."},{"q":"For D=4 and D₁=12, find x₁.","o":["2","4","3","12"],"a":2,"why":"Cramer's rule gives D₁/D."},{"q":"Classify x+y=4, 2x+2y=9.","o":["Unique solution","Infinitely many solutions","Exactly two solutions","No solution"],"a":3,"why":"Proportional left sides but incompatible constants."},{"q":"Classify x+y=4, 2x+2y=8.","o":["Infinitely many solutions","No solution","Unique solution","Exactly two solutions"],"a":0,"why":"Second equation duplicates the first."},{"q":"Solve x=4, y=x+1, z=y+1. Find z.","o":["4","6","5","7"],"a":1,"why":"Substitute successively."},{"q":"Solve x+y=7, x−y=3. Find x.","o":["6","4","5","7"],"a":2,"why":"Add equations and divide by 2."},{"q":"Solve 5x=1, y=3. Find x.","o":["5","0","1","1/5"],"a":3,"why":"Divide by coefficient."},{"q":"For D=5 and D₁=15, find x₁.","o":["3","2","4","15"],"a":0,"why":"Cramer's rule gives D₁/D."},{"q":"Classify x+y=5, 2x+2y=11.","o":["Unique solution","No solution","Infinitely many solutions","Exactly two solutions"],"a":1,"why":"Proportional left sides but incompatible constants."},{"q":"Classify x+y=5, 2x+2y=10.","o":["No solution","Unique solution","Infinitely many solutions","Exactly two solutions"],"a":2,"why":"Second equation duplicates the first."},{"q":"Solve x=5, y=x+1, z=y+1. Find z.","o":["5","6","8","7"],"a":3,"why":"Substitute successively."},{"q":"Solve x+y=8, x−y=4. Find x.","o":["6","7","5","8"],"a":0,"why":"Add equations and divide by 2."},{"q":"Solve 6x=1, y=3. Find x.","o":["6","1/6","0","1"],"a":1,"why":"Divide by coefficient."},{"q":"For D=6 and D₁=18, find x₁.","o":["2","4","3","18"],"a":2,"why":"Cramer's rule gives D₁/D."},{"q":"Classify x+y=6, 2x+2y=13.","o":["Unique solution","Infinitely many solutions","Exactly two solutions","No solution"],"a":3,"why":"Proportional left sides but incompatible constants."},{"q":"Classify x+y=6, 2x+2y=12.","o":["Infinitely many solutions","No solution","Unique solution","Exactly two solutions"],"a":0,"why":"Second equation duplicates the first."},{"q":"Solve x=6, y=x+1, z=y+1. Find z.","o":["6","8","7","9"],"a":1,"why":"Substitute successively."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Custom system','Unique solution','Inconsistent system','Infinitely many solutions'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const l=document.createElement('label'),size=document.createElement('select');l.textContent='Number of variables';[2,3].forEach(n=>{const o=document.createElement('option');o.value=n;o.textContent=n;size.append(o)});l.append(size);root.append(l);let A=[],B=[];const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t}return a},F=(a,b=1n)=>{if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]},add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),fmt=a=>a[1]===1n?String(a[0]):a[0]+'/'+a[1],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],sub=(a,i,j)=>a.filter((_,u)=>u!==i).map(row=>row.filter((_,v)=>v!==j)),det=a=>a.length===1?a[0][0]:a[0].reduce((s,v,j)=>s+(j%2?-1n:1n)*v*det(sub(a,0,j)),0n);function reset(){const n=Number(size.value),k=Number(mode.value);A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>String(k>=2?(i+1)*(j+1):i===j?2:i<j?1:0)));B=A.map((row,i)=>String(row.reduce((s,v,j)=>s+Number(v)*(j+1),0)+(k===2&&i===n-1?1:0)));draw()}function draw(){out.replaceChildren();const n=A.length,line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},grid=(name,M,edit=false)=>{line(name);const table=document.createElement('table');table.style.width='100%';table.style.tableLayout='fixed';M.forEach((row,i)=>{const tr=document.createElement('tr');row.forEach((v,j)=>{const td=document.createElement('td');td.style.overflowWrap='anywhere';if(edit){const input=document.createElement('input');input.type='text';input.inputMode='numeric';input.value=v;input.style.width='100%';input.style.minWidth='0';input.setAttribute('aria-label','Equation '+(i+1)+' entry '+(j+1));input.onchange=()=>{if(j===n)B[i]=input.value;else A[i][j]=input.value;draw()};td.append(input)}else td.textContent=String(v);tr.append(td)});table.append(tr)});out.append(table)};grid('Editable augmented matrix [A | B]',A.map((r,i)=>[...r,B[i]]),true);if(![...A.flat(),...B].every(v=>/^-?\\d{1,30}$/.test(v))){line('Enter signed integers up to 30 digits.');return}const a=A.map(r=>r.map(BigInt)),b=B.map(BigInt),d=det(a),aug=a.map((r,i)=>[...r,b[i]].map(v=>F(v))),piv=[];let row=0;const show=name=>grid(name,aug.map(r=>r.map(fmt)));line('det(A) = '+d);show('Initial augmented matrix');for(let j=0;j<n&&row<n;j++){let p=row;while(p<n&&!aug[p][j][0])p++;if(p===n)continue;if(p!==row){[aug[p],aug[row]]=[aug[row],aug[p]];show('Swap R'+(p+1)+' and R'+(row+1))}const pivot=aug[row][j];aug[row]=aug[row].map(v=>div(v,pivot));show('Normalize R'+(row+1)+' by '+fmt(pivot));for(let i=0;i<n;i++)if(i!==row&&aug[i][j][0]){const f=aug[i][j];aug[i]=aug[i].map((v,k)=>add(v,neg(mul(f,aug[row][k]))));show('R'+(i+1)+' minus ('+fmt(f)+')R'+(row+1))}piv.push(j);row++}const bad=aug.some(r=>r.slice(0,n).every(v=>!v[0])&&r[n][0]!==0n),rank=piv.length;line('rank(A) = '+rank+'; rank([A|B]) = '+(rank+(bad?1:0)));line(bad?'Inconsistent — no solution':rank===n?'Unique solution':'Infinitely many solutions; free variables: '+(n-rank));if(!bad){const x=Array.from({length:n},()=>F(0n));piv.forEach((j,i)=>x[j]=aug[i][n]);line((rank===n?'Solution':'Particular solution (free variables set to zero)')+': '+x.map(fmt).join(', '));if(rank<n){for(let j=0;j<n;j++)if(!piv.includes(j)){const v=Array.from({length:n},()=>F(0n));v[j]=F(1n);piv.forEach((k,i)=>v[k]=neg(aug[i][j]));line('Free direction for x'+(j+1)+': '+v.map(fmt).join(', '));line('Nullspace verification: '+a.every(r=>r.reduce((s,z,k)=>add(s,mul(F(z),v[k])),F(0n))[0]===0n))}}let ok=true;a.forEach((r,i)=>{const z=r.reduce((s,v,j)=>add(s,mul(F(v),x[j])),F(0n));ok=ok&&eq(z,F(b[i]));line('Substitution equation '+(i+1)+': '+fmt(z)+' = '+b[i])});line('Exact substitution verification: '+ok);if(d!==0n){const cr=a[0].map((_,j)=>{const dj=det(a.map((r,i)=>r.map((v,k)=>k===j?b[i]:v)));line('Cramer D'+(j+1)+' = '+dj+'; x = '+fmt(F(dj,d)));return F(dj,d)}),inv=a.map((r,i)=>r.map((_,j)=>F((i+j)%2?-det(sub(a,j,i)):det(sub(a,j,i)),d)));grid('Inverse matrix A⁻¹',inv.map(r=>r.map(fmt)));const ix=inv.map(r=>r.reduce((s,v,j)=>add(s,mul(v,F(b[j]))),F(0n)));line('Inverse method X = '+ix.map(fmt).join(', '));line('Exact agreement of all three methods: '+x.every((v,j)=>eq(v,cr[j])&&eq(v,ix[j])))}}if(n===2){line('Graph of the two equations (−10 to 10)');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 320');svg.style.width='100%';const seg=(x1,y1,x2,y2,color,w)=>{const el=document.createElementNS(ns,'line');for(const [k,v] of Object.entries({x1,y1,x2,y2,stroke:color,'stroke-width':w}))el.setAttribute(k,v);svg.append(el)};for(let k=0;k<=20;k++){seg(k*16,0,k*16,320,'#e5e7eb',1);seg(0,k*16,320,k*16,'#e5e7eb',1)}seg(160,0,160,320,'#64748b',2);seg(0,160,320,160,'#64748b',2);a.forEach((r,i)=>{const [u,v]=r.map(Number),w=Number(b[i]),pts=[];if(v!==0)for(const x of [-10,10]){const y=(w-u*x)/v;if(Math.abs(y)<=10)pts.push([x,y])}if(u!==0)for(const y of [-10,10]){const x=(w-v*y)/u;if(Math.abs(x)<=10)pts.push([x,y])}const unique=pts.filter((p,j)=>pts.findIndex(q=>q[0]===p[0]&&q[1]===p[1])===j);if(unique.length>=2)seg(160+16*unique[0][0],160-16*unique[0][1],160+16*unique[1][0],160-16*unique[1][1],i?'#dc2626':'#2563eb',3);line('Equation '+(i+1)+' ('+(i?'red':'blue')+'): '+r[0]+'x + '+r[1]+'y = '+b[i])});out.append(svg);line('Graph is illustrative; exact classification uses ranks.')}}mode.onchange=reset;size.onchange=reset;$('simCalculate').onclick=draw;reset()}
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
w.SkillUpClass12LinearSystems={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
