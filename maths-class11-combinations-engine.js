/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-combinations","title":"Combinations","chapter":"Permutations and Combinations","cards":[["Unordered selections","A combination selects r distinct objects from n without regard to order. nCr=n!/(r!(n−r)!) for 0≤r≤n."],["Symmetry and cancellation","nCr=nC(n−r), because choosing r objects determines the complementary n−r objects. Use the smaller of r and n−r to simplify calculations."],["Permutations versus combinations","Each unordered selection of r distinct objects has r! possible orders, so nPr=nCr × r!. The empty selection is unique. Pascal identity: C(n,r)=C(n−1,r−1)+C(n−1,r) for n≥1, taking out-of-range selections as zero. Partition selections by whether a fixed object is included."]]}];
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
function build(id){if(id!=="class11-combinations")throw Error('Unknown topic');return [{"q":"Evaluate 5C2.","o":["10","11","12","13"],"a":0,"why":"Use n!/(r!(n−r)!)."},{"q":"How many committees of 3 people can be selected from 5 people?","o":["11","10","12","13"],"a":1,"why":"Committee order does not matter."},{"q":"By symmetry, 5C2 equals 5Ck for which k other than 2?","o":["4","5","3","6"],"a":2,"why":"Use nCr=nC(n−r)."},{"q":"Evaluate 5P2 / 2!.","o":["11","12","13","10"],"a":3,"why":"Each unordered selection has r! orders."},{"q":"Evaluate 5C0.","o":["1","2","3","4"],"a":0,"why":"There is exactly one empty selection."},{"q":"How many pairs of distinct objects can be selected from 5 objects?","o":["11","10","12","13"],"a":1,"why":"Choose two without regard to order."},{"q":"Evaluate 6C2.","o":["16","17","15","18"],"a":2,"why":"Use n!/(r!(n−r)!)."},{"q":"How many committees of 3 people can be selected from 6 people?","o":["21","22","23","20"],"a":3,"why":"Committee order does not matter."},{"q":"By symmetry, 6C2 equals 6Ck for which k other than 2?","o":["4","5","6","7"],"a":0,"why":"Use nCr=nC(n−r)."},{"q":"Evaluate 6P2 / 2!.","o":["16","15","17","18"],"a":1,"why":"Each unordered selection has r! orders."},{"q":"Evaluate 6C0.","o":["2","3","1","4"],"a":2,"why":"There is exactly one empty selection."},{"q":"How many pairs of distinct objects can be selected from 6 objects?","o":["16","17","18","15"],"a":3,"why":"Choose two without regard to order."},{"q":"Evaluate 7C2.","o":["21","22","23","24"],"a":0,"why":"Use n!/(r!(n−r)!)."},{"q":"How many committees of 3 people can be selected from 7 people?","o":["36","35","37","38"],"a":1,"why":"Committee order does not matter."},{"q":"By symmetry, 7C2 equals 7Ck for which k other than 2?","o":["6","7","5","8"],"a":2,"why":"Use nCr=nC(n−r)."},{"q":"Evaluate 7P2 / 2!.","o":["22","23","24","21"],"a":3,"why":"Each unordered selection has r! orders."},{"q":"Evaluate 7C0.","o":["1","2","3","4"],"a":0,"why":"There is exactly one empty selection."},{"q":"How many pairs of distinct objects can be selected from 7 objects?","o":["22","21","23","24"],"a":1,"why":"Choose two without regard to order."},{"q":"Evaluate 8C2.","o":["29","30","28","31"],"a":2,"why":"Use n!/(r!(n−r)!)."},{"q":"How many committees of 3 people can be selected from 8 people?","o":["57","58","59","56"],"a":3,"why":"Committee order does not matter."},{"q":"By symmetry, 8C2 equals 8Ck for which k other than 2?","o":["6","7","8","9"],"a":0,"why":"Use nCr=nC(n−r)."},{"q":"Evaluate 8P2 / 2!.","o":["29","28","30","31"],"a":1,"why":"Each unordered selection has r! orders."},{"q":"Evaluate 8C0.","o":["2","3","1","4"],"a":2,"why":"There is exactly one empty selection."},{"q":"How many pairs of distinct objects can be selected from 8 objects?","o":["29","30","31","28"],"a":3,"why":"Choose two without regard to order."},{"q":"Evaluate 9C2.","o":["36","37","38","39"],"a":0,"why":"Use n!/(r!(n−r)!)."},{"q":"How many committees of 3 people can be selected from 9 people?","o":["85","84","86","87"],"a":1,"why":"Committee order does not matter."},{"q":"By symmetry, 9C2 equals 9Ck for which k other than 2?","o":["8","9","7","10"],"a":2,"why":"Use nCr=nC(n−r)."},{"q":"Evaluate 9P2 / 2!.","o":["37","38","39","36"],"a":3,"why":"Each unordered selection has r! orders."},{"q":"Evaluate 9C0.","o":["1","2","3","4"],"a":0,"why":"There is exactly one empty selection."},{"q":"How many pairs of distinct objects can be selected from 9 objects?","o":["37","36","38","39"],"a":1,"why":"Choose two without regard to order."}];}
function boot(){
 const id=document.body.dataset.topic,cfg=byId[id];
 if(!cfg)throw Error('Unknown topic '+id);
 const questions=build(id),$=x=>document.getElementById(x);
 document.title=cfg.title+' | SkillUp Maths';
 $('title').textContent=cfg.title;$('chapter').textContent='CLASS 11 · '+cfg.chapter;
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Combination calculation','Symmetry and complements','Permutation comparison','Pascal identity'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value] of [['Number of objects n',6],['Selection size r',3]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=0;input.max=12;input.step=1;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fact=n=>{let v=1n;for(let i=2;i<=n;i++)v*=BigInt(i);return v};function calculate(){out.replaceChildren();const [n,r]=inputs.map(x=>Number(x.value)),m=Number(modes.value);if(inputs.some(x=>!x.value.trim())||!Number.isInteger(n)||n<0||n>12||!Number.isInteger(r)||r<0||r>n){out.textContent='Enter integers 0 ≤ r ≤ n ≤ 12.';return}const k=Math.min(r,n-r),factors=Array.from({length:k},(_,i)=>n-i),numerator=factors.reduce((a,b)=>a*BigInt(b),1n),denominator=fact(k),count=numerator/denominator,perms=count*fact(r);for(const s of [n+'C'+r+' = '+n+'! / ('+r+'! × '+(n-r)+'!)','Cancel common factorials using k = '+k+': ('+(factors.join(' × ')||'1')+') / '+k+'!','Result: '+numerator+' / '+denominator+' = '+count,m===1?'Symmetry: '+n+'C'+r+' = '+n+'C'+(n-r)+' = '+count:m===2?'Permutation comparison: '+n+'P'+r+' = '+count+' × '+r+'! = '+perms:'Order does not matter.']){const p=document.createElement('p');p.textContent=s;out.append(p)}const choose=(a,b)=>a<0||b<0||b>a?0n:fact(a)/(fact(b)*fact(a-b)),add=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(m===3){if(n===0)add('Pascal identity requires n≥1; C(0,0)=1.');else{const left=choose(n-1,r-1),right=choose(n-1,r);add(n+'C'+r+' = '+(n-1)+'C'+(r-1)+' + '+(n-1)+'C'+r+' = '+left+' + '+right+' = '+(left+right));add('Pascal verification: '+(left+right===count?'consistent':'mismatch'));const triangle=document.createElement('div');triangle.style.overflowX='auto';for(let i=0;i<=n;i++){const row=document.createElement('div');row.style.display='flex';row.style.justifyContent='center';row.style.gap='4px';for(let j=0;j<=i;j++){const cell=document.createElement('span');cell.textContent=String(choose(i,j));cell.style.padding='4px';cell.style.fontSize='12px';if(i===n&&j===r||i===n-1&&(j===r||j===r-1)){cell.style.background='#dbeafe';cell.style.fontWeight='bold'}row.append(cell)}triangle.append(row)}out.append(triangle)}}const symbols=Array.from({length:n},(_,i)=>String.fromCharCode(65+i)),examples=[];function walk(path,start){if(path.length===r){examples.push(path);return}for(let i=start;i<=n-(r-path.length);i++){walk([...path,i],i+1);}}walk([],0);const unique=new Set(examples.map(p=>p.join(','))).size;add('Enumerated distinct selections: '+unique+'; exact formula agreement: '+(BigInt(unique)===count?'consistent':'mismatch'));add('Symmetry verification: '+(choose(n,n-r)===count?'consistent':'mismatch')+'; permutation verification: '+(perms===fact(n)/fact(n-r)?'consistent':'mismatch'));const note=document.createElement('p');note.textContent='Showing '+Math.min(60,examples.length)+' of '+count+' selections:';out.append(note);const list=document.createElement('div');list.style.display='flex';list.style.flexWrap='wrap';list.style.gap='6px';const detail=document.createElement('p');detail.setAttribute('aria-live','polite');for(const example of examples.slice(0,60)){const btn=document.createElement('button');btn.type='button';btn.textContent='{'+example.map(i=>symbols[i]).join(', ')+'}';btn.style.border='1px solid #cbd5e1';btn.style.borderRadius='6px';btn.style.padding='6px';btn.onclick=()=>{detail.textContent='Selected: '+btn.textContent+'; complement: {'+symbols.filter((s,i)=>!example.includes(i)).join(', ')+'}; ordered versions: '+fact(r)};list.append(btn)}out.append(list,detail);if(list.firstChild)list.firstChild.click();}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Combinations={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
