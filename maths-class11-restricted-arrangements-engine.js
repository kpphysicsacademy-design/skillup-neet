/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-restricted-arrangements","title":"Restricted Arrangements","chapter":"Permutations and Combinations","cards":[["Block arrangements","When k specified distinct objects must stay together, treat them as one block. The count is (n−k+1)! × k!."],["Complementary counting","For two specified objects not adjacent, subtract 2(n−1)! from n!. For an object prohibited from one position, subtract (n−1)! from n!."],["Fixed positions","Fixing k distinct objects in specified distinct positions leaves (n−k)! arrangements. Always check that restrictions are compatible."]]}];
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
function build(id){if(id!=="class11-restricted-arrangements")throw Error('Unknown topic');return [{"q":"Arrange 4 distinct people in a row with A and B adjacent. How many ways?","o":["12","13","14","15"],"a":0,"why":"Treat A and B as one block with two internal orders."},{"q":"Arrange 4 distinct books with A and B not adjacent. How many ways?","o":["13","12","14","15"],"a":1,"why":"Subtract adjacent arrangements from all arrangements."},{"q":"Arrange 4 distinct objects with A fixed in the first position. How many ways?","o":["7","8","6","9"],"a":2,"why":"Arrange the remaining objects freely."},{"q":"Arrange 4 distinct objects with A prohibited from the first position. How many ways?","o":["19","20","21","18"],"a":3,"why":"Subtract arrangements with A first."},{"q":"Arrange 4 distinct people with A, B and C consecutive in any order. How many ways?","o":["12","13","14","15"],"a":0,"why":"Treat the three as a block and multiply by 3!."},{"q":"Arrange 4 distinct objects with A first and B last. How many ways?","o":["3","2","4","5"],"a":1,"why":"Two positions are fixed; arrange the remaining objects."},{"q":"Arrange 5 distinct people in a row with A and B adjacent. How many ways?","o":["49","50","48","51"],"a":2,"why":"Treat A and B as one block with two internal orders."},{"q":"Arrange 5 distinct books with A and B not adjacent. How many ways?","o":["73","74","75","72"],"a":3,"why":"Subtract adjacent arrangements from all arrangements."},{"q":"Arrange 5 distinct objects with A fixed in the first position. How many ways?","o":["24","25","26","27"],"a":0,"why":"Arrange the remaining objects freely."},{"q":"Arrange 5 distinct objects with A prohibited from the first position. How many ways?","o":["97","96","98","99"],"a":1,"why":"Subtract arrangements with A first."},{"q":"Arrange 5 distinct people with A, B and C consecutive in any order. How many ways?","o":["37","38","36","39"],"a":2,"why":"Treat the three as a block and multiply by 3!."},{"q":"Arrange 5 distinct objects with A first and B last. How many ways?","o":["7","8","9","6"],"a":3,"why":"Two positions are fixed; arrange the remaining objects."},{"q":"Arrange 6 distinct people in a row with A and B adjacent. How many ways?","o":["240","241","242","243"],"a":0,"why":"Treat A and B as one block with two internal orders."},{"q":"Arrange 6 distinct books with A and B not adjacent. How many ways?","o":["481","480","482","483"],"a":1,"why":"Subtract adjacent arrangements from all arrangements."},{"q":"Arrange 6 distinct objects with A fixed in the first position. How many ways?","o":["121","122","120","123"],"a":2,"why":"Arrange the remaining objects freely."},{"q":"Arrange 6 distinct objects with A prohibited from the first position. How many ways?","o":["601","602","603","600"],"a":3,"why":"Subtract arrangements with A first."},{"q":"Arrange 6 distinct people with A, B and C consecutive in any order. How many ways?","o":["144","145","146","147"],"a":0,"why":"Treat the three as a block and multiply by 3!."},{"q":"Arrange 6 distinct objects with A first and B last. How many ways?","o":["25","24","26","27"],"a":1,"why":"Two positions are fixed; arrange the remaining objects."},{"q":"Arrange 7 distinct people in a row with A and B adjacent. How many ways?","o":["1441","1442","1440","1443"],"a":2,"why":"Treat A and B as one block with two internal orders."},{"q":"Arrange 7 distinct books with A and B not adjacent. How many ways?","o":["3601","3602","3603","3600"],"a":3,"why":"Subtract adjacent arrangements from all arrangements."},{"q":"Arrange 7 distinct objects with A fixed in the first position. How many ways?","o":["720","721","722","723"],"a":0,"why":"Arrange the remaining objects freely."},{"q":"Arrange 7 distinct objects with A prohibited from the first position. How many ways?","o":["4321","4320","4322","4323"],"a":1,"why":"Subtract arrangements with A first."},{"q":"Arrange 7 distinct people with A, B and C consecutive in any order. How many ways?","o":["721","722","720","723"],"a":2,"why":"Treat the three as a block and multiply by 3!."},{"q":"Arrange 7 distinct objects with A first and B last. How many ways?","o":["121","122","123","120"],"a":3,"why":"Two positions are fixed; arrange the remaining objects."},{"q":"Arrange 8 distinct people in a row with A and B adjacent. How many ways?","o":["10080","10081","10082","10083"],"a":0,"why":"Treat A and B as one block with two internal orders."},{"q":"Arrange 8 distinct books with A and B not adjacent. How many ways?","o":["30241","30240","30242","30243"],"a":1,"why":"Subtract adjacent arrangements from all arrangements."},{"q":"Arrange 8 distinct objects with A fixed in the first position. How many ways?","o":["5041","5042","5040","5043"],"a":2,"why":"Arrange the remaining objects freely."},{"q":"Arrange 8 distinct objects with A prohibited from the first position. How many ways?","o":["35281","35282","35283","35280"],"a":3,"why":"Subtract arrangements with A first."},{"q":"Arrange 8 distinct people with A, B and C consecutive in any order. How many ways?","o":["4320","4321","4322","4323"],"a":0,"why":"Treat the three as a block and multiply by 3!."},{"q":"Arrange 8 distinct objects with A first and B last. How many ways?","o":["721","720","722","723"],"a":1,"why":"Two positions are fixed; arrange the remaining objects."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['A and B together','A and B apart','A fixed in a position','A prohibited from a position','A, B and C together','A first and B last'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value] of [['Number of distinct objects',5],['Position (fixed/prohibited mode)',1]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=1;input.max=8;input.step=1;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fact=n=>{let v=1;for(let i=2;i<=n;i++)v*=i;return v};function calculate(){out.replaceChildren();const [n,p]=inputs.map(x=>Number(x.value)),m=Number(modes.value);root.children[1].hidden=m!==2&&m!==3;if(!Number.isInteger(n)||n<3||n>8||((m===2||m===3)&&(!Number.isInteger(p)||p<1||p>n))){out.textContent='Enter 3 to 8 objects and a valid position.';return}const total=fact(n),counts=[2*fact(n-1),total-2*fact(n-1),fact(n-1),total-fact(n-1),6*fact(n-2),fact(n-2)],formulas=['2! × '+(n-1)+'!',n+'! − 2! × '+(n-1)+'!',(n-1)+'!',n+'! − '+(n-1)+'!','3! × '+(n-2)+'!',(n-2)+'!'],why=['Treat A and B as one block; multiply by its two internal orders.','Subtract adjacent arrangements from all arrangements.','Fix A and arrange the remaining objects.','Subtract arrangements where A occupies the prohibited position.','Treat A, B and C as one block with six internal orders.','Fix both endpoints and arrange the remaining objects.'];for(const s of ['All arrangements: '+n+'! = '+total,why[m],'Valid arrangements: '+formulas[m]+' = '+counts[m]]){const p=document.createElement('p');p.textContent=s;out.append(p)}const symbols=Array.from({length:n},(_,i)=>String.fromCharCode(65+i)),examples=[];function valid(path){const a=path.indexOf('A'),b=path.indexOf('B'),c=path.indexOf('C');return [Math.abs(a-b)===1,Math.abs(a-b)!==1,a===p-1,a!==p-1,Math.max(a,b,c)-Math.min(a,b,c)===2,a===0&&b===n-1][m]}function walk(path,remaining){if(examples.length>=60)return;if(!remaining.length){if(valid(path))examples.push(path);return}for(let i=0;i<remaining.length;i++){walk([...path,remaining[i]],remaining.filter((_,j)=>i!==j));if(examples.length>=60)break}}walk([],symbols);const note=document.createElement('p');note.textContent='Showing '+examples.length+' of '+counts[m]+' valid arrangements:';out.append(note);const detail=document.createElement('p');detail.setAttribute('aria-live','polite');const list=document.createElement('div');list.style.display='flex';list.style.flexWrap='wrap';list.style.gap='6px';for(const example of examples){const btn=document.createElement('button');btn.type='button';btn.textContent=example.join(' ');btn.style.border='1px solid #cbd5e1';btn.style.borderRadius='6px';btn.style.padding='6px';btn.onclick=()=>{detail.textContent='Valid arrangement: '+example.join(' ')+'; A at position '+(example.indexOf('A')+1)+', B at position '+(example.indexOf('B')+1)};list.append(btn)}out.append(list,detail);if(list.firstChild)list.firstChild.click();}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Restricted={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
