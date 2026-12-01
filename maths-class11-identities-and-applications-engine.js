/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-identities-and-applications","title":"Identities and Applications","chapter":"Permutations and Combinations","cards":[["Pascal's identity","C(n,r)=C(n−1,r−1)+C(n−1,r). Each interior entry in Pascal's triangle is the sum of its two parents; the edges are 1."],["Symmetry and ordered selections","C(n,r)=C(n,n−r) and P(n,r)=r! C(n,r). The sum of row n is 2^n, counting all subsets."],["Committee applications","For a required member, choose the remaining r−1 from n−1. For independent groups, multiply the respective combination counts."]]}];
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
function build(id){if(id!=="class11-identities-and-applications")throw Error('Unknown topic');return [{"q":"Evaluate 5C2 + 5C3.","o":["20","21","22","23"],"a":0,"why":"Pascal's identity combines adjacent coefficients."},{"q":"By symmetry, 5C2 equals 5Ck for k = ? (k ≠ 2)","o":["4","3","5","6"],"a":1,"why":"Complementary selections have equal counts."},{"q":"Evaluate 5P3 / 3!.","o":["11","12","10","13"],"a":2,"why":"Divide ordered selections by the number of orders."},{"q":"Choose a committee of three from 5 people including a specified person. How many ways?","o":["7","8","9","6"],"a":3,"why":"Fix the specified person and choose two others."},{"q":"Choose two people from 5 adults and one from four students. How many committees?","o":["40","41","42","43"],"a":0,"why":"Multiply independent group selection counts."},{"q":"What is the sum of row 5 of Pascal's triangle (row zero is 1)?","o":["33","32","34","35"],"a":1,"why":"Every subset is counted once across the row."},{"q":"Evaluate 6C2 + 6C3.","o":["36","37","35","38"],"a":2,"why":"Pascal's identity combines adjacent coefficients."},{"q":"By symmetry, 6C2 equals 6Ck for k = ? (k ≠ 2)","o":["5","6","7","4"],"a":3,"why":"Complementary selections have equal counts."},{"q":"Evaluate 6P3 / 3!.","o":["20","21","22","23"],"a":0,"why":"Divide ordered selections by the number of orders."},{"q":"Choose a committee of three from 6 people including a specified person. How many ways?","o":["11","10","12","13"],"a":1,"why":"Fix the specified person and choose two others."},{"q":"Choose two people from 6 adults and one from four students. How many committees?","o":["61","62","60","63"],"a":2,"why":"Multiply independent group selection counts."},{"q":"What is the sum of row 6 of Pascal's triangle (row zero is 1)?","o":["65","66","67","64"],"a":3,"why":"Every subset is counted once across the row."},{"q":"Evaluate 7C2 + 7C3.","o":["56","57","58","59"],"a":0,"why":"Pascal's identity combines adjacent coefficients."},{"q":"By symmetry, 7C2 equals 7Ck for k = ? (k ≠ 2)","o":["6","5","7","8"],"a":1,"why":"Complementary selections have equal counts."},{"q":"Evaluate 7P3 / 3!.","o":["36","37","35","38"],"a":2,"why":"Divide ordered selections by the number of orders."},{"q":"Choose a committee of three from 7 people including a specified person. How many ways?","o":["16","17","18","15"],"a":3,"why":"Fix the specified person and choose two others."},{"q":"Choose two people from 7 adults and one from four students. How many committees?","o":["84","85","86","87"],"a":0,"why":"Multiply independent group selection counts."},{"q":"What is the sum of row 7 of Pascal's triangle (row zero is 1)?","o":["129","128","130","131"],"a":1,"why":"Every subset is counted once across the row."},{"q":"Evaluate 8C2 + 8C3.","o":["85","86","84","87"],"a":2,"why":"Pascal's identity combines adjacent coefficients."},{"q":"By symmetry, 8C2 equals 8Ck for k = ? (k ≠ 2)","o":["7","8","9","6"],"a":3,"why":"Complementary selections have equal counts."},{"q":"Evaluate 8P3 / 3!.","o":["56","57","58","59"],"a":0,"why":"Divide ordered selections by the number of orders."},{"q":"Choose a committee of three from 8 people including a specified person. How many ways?","o":["22","21","23","24"],"a":1,"why":"Fix the specified person and choose two others."},{"q":"Choose two people from 8 adults and one from four students. How many committees?","o":["113","114","112","115"],"a":2,"why":"Multiply independent group selection counts."},{"q":"What is the sum of row 8 of Pascal's triangle (row zero is 1)?","o":["257","258","259","256"],"a":3,"why":"Every subset is counted once across the row."},{"q":"Evaluate 9C2 + 9C3.","o":["120","121","122","123"],"a":0,"why":"Pascal's identity combines adjacent coefficients."},{"q":"By symmetry, 9C2 equals 9Ck for k = ? (k ≠ 2)","o":["8","7","9","10"],"a":1,"why":"Complementary selections have equal counts."},{"q":"Evaluate 9P3 / 3!.","o":["85","86","84","87"],"a":2,"why":"Divide ordered selections by the number of orders."},{"q":"Choose a committee of three from 9 people including a specified person. How many ways?","o":["29","30","31","28"],"a":3,"why":"Fix the specified person and choose two others."},{"q":"Choose two people from 9 adults and one from four students. How many committees?","o":["144","145","146","147"],"a":0,"why":"Multiply independent group selection counts."},{"q":"What is the sum of row 9 of Pascal's triangle (row zero is 1)?","o":["513","512","514","515"],"a":1,"why":"Every subset is counted once across the row."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Pascal identity','Symmetry','Permutation comparison','Committee with required member','Two-group committee'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value] of [['Population / row n',6],['Selection r',3],['Second group size',4],['Second group selection',1]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=0;input.max=12;input.step=1;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fact=n=>{let v=1;for(let i=2;i<=n;i++)v*=i;return v},C=(n,r)=>r<0||r>n||n<0?0:fact(n)/(fact(r)*fact(n-r));function calculate(){out.replaceChildren();const [n,r,b,s]=inputs.map(x=>Number(x.value)),m=Number(modes.value);root.children[2].hidden=root.children[3].hidden=m!==4;if(inputs.slice(0,m===4?4:2).some(x=>!x.value.trim())||![n,r].every(x=>Number.isInteger(x)&&x>=0&&x<=12)||r>n||(m===3&&(n<1||r<1))||(m===4&&(![b,s].every(x=>Number.isInteger(x)&&x>=0&&x<=12)||s>b))){out.textContent='Enter valid integer populations and selections from 0 to 12. Required-member mode needs at least one selection.';return}const v=C(n,r),lines=[['Pascal identity: C('+n+','+r+') = '+v,n===0?'Row zero is the base case.':'C('+(n-1)+','+(r-1)+') + C('+(n-1)+','+r+') = '+C(n-1,r-1)+' + '+C(n-1,r)+' = '+v],['Symmetry: C('+n+','+r+') = C('+n+','+(n-r)+') = '+v],['P('+n+','+r+') = C('+n+','+r+') × '+r+'! = '+v+' × '+fact(r)+' = '+v*fact(r)],['Fix the required member. Choose '+(r-1)+' from '+(n-1)+'.','C('+(n-1)+','+(r-1)+') = '+C(n-1,r-1)],['Choose independently from both groups.','C('+n+','+r+') × C('+b+','+s+') = '+v+' × '+C(b,s)+' = '+v*C(b,s)]][m];for(const t of lines){const p=document.createElement('p');p.textContent=t;out.append(p)}const detail=document.createElement('p');detail.setAttribute('aria-live','polite');const triangle=document.createElement('div');triangle.style.overflowX='auto';for(let i=0;i<=n;i++){const row=document.createElement('div');row.style.display='flex';row.style.justifyContent='center';row.style.gap='3px';row.style.minWidth=(n+1)*42+'px';for(let j=0;j<=i;j++){const btn=document.createElement('button');btn.type='button';btn.textContent=C(i,j);btn.style.minWidth='39px';btn.style.padding='5px 2px';btn.style.border='1px solid #cbd5e1';btn.style.borderRadius='5px';if(i===n&&j===r)btn.style.background='#dcfce7';btn.setAttribute('aria-label','Row '+i+', column '+j+', coefficient '+C(i,j));btn.onclick=()=>{detail.textContent='C('+i+','+j+') = '+C(i,j)+(i===0?' (base case)':' = '+C(i-1,j-1)+' + '+C(i-1,j));triangle.querySelectorAll('button').forEach(x=>x.style.background='');btn.style.background='#dcfce7'};row.append(btn)}triangle.append(row)}out.append(triangle,detail);detail.textContent='Select a coefficient to inspect its two parents. Row '+n+' sum = '+2**n;}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11CountingIdentities={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
