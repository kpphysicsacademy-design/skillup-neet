/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-fundamental-counting-principle","title":"Fundamental Counting Principle","chapter":"Permutations and Combinations","cards":[["Addition principle","For mutually exclusive alternatives with m and n outcomes, the total is m+n. If alternatives overlap, subtract the overlap to avoid double counting."],["Multiplication principle","If a task has m first-stage choices and n second-stage choices for each first choice, the total is mn. Extend by multiplying all stage counts. For r ordered choices from n symbols, repetition gives n^r; without repetition use n(n−1)…(n−r+1), or zero if r>n."],["Tree diagrams","Each branch represents a choice; each complete root-to-leaf path represents one outcome. Add disjoint paths or multiply uniform stage counts. Enumerate distinct complete paths to verify the formula."]]}];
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
function build(id){if(id!=="class11-fundamental-counting-principle")throw Error('Unknown topic');return [{"q":"Choose one of 2 shirts and one of 3 trousers. How many outfits?","o":["6","7","5","8"],"a":0,"why":"Multiply the numbers of choices in successive stages."},{"q":"Choose either one of 2 buses or one of 4 trains. How many choices?","o":["7","6","5","8"],"a":1,"why":"Add counts of mutually exclusive alternatives."},{"q":"A meal has 2 starters, 5 main courses and 2 desserts. How many meals with one of each?","o":["21","19","20","22"],"a":2,"why":"Multiply all three stage counts."},{"q":"A code has 2 choices for its first symbol and 3 for its second. Repetition is allowed. How many codes?","o":["7","5","8","6"],"a":3,"why":"Every first choice can be paired with every second choice."},{"q":"A tree diagram has 2 first branches, each with 4 second branches. How many leaves?","o":["8","9","7","10"],"a":0,"why":"Each complete path is one outcome."},{"q":"Choose either a red token from 2 distinct red tokens or a blue token from 5 distinct blue tokens. How many outcomes?","o":["8","7","6","9"],"a":1,"why":"The two sets of choices are disjoint."},{"q":"Choose one of 3 shirts and one of 3 trousers. How many outfits?","o":["10","8","9","11"],"a":2,"why":"Multiply the numbers of choices in successive stages."},{"q":"Choose either one of 3 buses or one of 4 trains. How many choices?","o":["8","6","9","7"],"a":3,"why":"Add counts of mutually exclusive alternatives."},{"q":"A meal has 3 starters, 5 main courses and 2 desserts. How many meals with one of each?","o":["30","31","29","32"],"a":0,"why":"Multiply all three stage counts."},{"q":"A code has 3 choices for its first symbol and 3 for its second. Repetition is allowed. How many codes?","o":["10","9","8","11"],"a":1,"why":"Every first choice can be paired with every second choice."},{"q":"A tree diagram has 3 first branches, each with 4 second branches. How many leaves?","o":["13","11","12","14"],"a":2,"why":"Each complete path is one outcome."},{"q":"Choose either a red token from 3 distinct red tokens or a blue token from 5 distinct blue tokens. How many outcomes?","o":["9","7","10","8"],"a":3,"why":"The two sets of choices are disjoint."},{"q":"Choose one of 4 shirts and one of 3 trousers. How many outfits?","o":["12","13","11","14"],"a":0,"why":"Multiply the numbers of choices in successive stages."},{"q":"Choose either one of 4 buses or one of 4 trains. How many choices?","o":["9","8","7","10"],"a":1,"why":"Add counts of mutually exclusive alternatives."},{"q":"A meal has 4 starters, 5 main courses and 2 desserts. How many meals with one of each?","o":["41","39","40","42"],"a":2,"why":"Multiply all three stage counts."},{"q":"A code has 4 choices for its first symbol and 3 for its second. Repetition is allowed. How many codes?","o":["13","11","14","12"],"a":3,"why":"Every first choice can be paired with every second choice."},{"q":"A tree diagram has 4 first branches, each with 4 second branches. How many leaves?","o":["16","17","15","18"],"a":0,"why":"Each complete path is one outcome."},{"q":"Choose either a red token from 4 distinct red tokens or a blue token from 5 distinct blue tokens. How many outcomes?","o":["10","9","8","11"],"a":1,"why":"The two sets of choices are disjoint."},{"q":"Choose one of 5 shirts and one of 3 trousers. How many outfits?","o":["16","14","15","17"],"a":2,"why":"Multiply the numbers of choices in successive stages."},{"q":"Choose either one of 5 buses or one of 4 trains. How many choices?","o":["10","8","11","9"],"a":3,"why":"Add counts of mutually exclusive alternatives."},{"q":"A meal has 5 starters, 5 main courses and 2 desserts. How many meals with one of each?","o":["50","51","49","52"],"a":0,"why":"Multiply all three stage counts."},{"q":"A code has 5 choices for its first symbol and 3 for its second. Repetition is allowed. How many codes?","o":["16","15","14","17"],"a":1,"why":"Every first choice can be paired with every second choice."},{"q":"A tree diagram has 5 first branches, each with 4 second branches. How many leaves?","o":["21","19","20","22"],"a":2,"why":"Each complete path is one outcome."},{"q":"Choose either a red token from 5 distinct red tokens or a blue token from 5 distinct blue tokens. How many outcomes?","o":["11","9","12","10"],"a":3,"why":"The two sets of choices are disjoint."},{"q":"Choose one of 6 shirts and one of 3 trousers. How many outfits?","o":["18","19","17","20"],"a":0,"why":"Multiply the numbers of choices in successive stages."},{"q":"Choose either one of 6 buses or one of 4 trains. How many choices?","o":["11","10","9","12"],"a":1,"why":"Add counts of mutually exclusive alternatives."},{"q":"A meal has 6 starters, 5 main courses and 2 desserts. How many meals with one of each?","o":["61","59","60","62"],"a":2,"why":"Multiply all three stage counts."},{"q":"A code has 6 choices for its first symbol and 3 for its second. Repetition is allowed. How many codes?","o":["19","17","20","18"],"a":3,"why":"Every first choice can be paired with every second choice."},{"q":"A tree diagram has 6 first branches, each with 4 second branches. How many leaves?","o":["24","25","23","26"],"a":0,"why":"Each complete path is one outcome."},{"q":"Choose either a red token from 6 distinct red tokens or a blue token from 5 distinct blue tokens. How many outcomes?","o":["12","11","10","13"],"a":1,"why":"The two sets of choices are disjoint."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Addition — disjoint groups','Multiplication — independent stages','Sequential choices with repetition','Sequential choices without repetition','Addition — overlapping groups'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});const inputs=[];for(const [name,value] of [['Choices in A / available symbols',3],['Choices in B / number of stages',2],['Overlap',1]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step=1;i.min=0;i.max=6;i.value=value;l.append(i);root.append(l);inputs.push(i)}function calculate(){out.replaceChildren();const [a,b,c]=inputs.map(i=>Number(i.value)),m=Number(modes.value);inputs[2].parentElement.hidden=m!==4;if(inputs.some(i=>!i.value.trim())||![a,b].every(v=>Number.isInteger(v)&&v>=1&&v<=6)||(m===4&&(!Number.isInteger(c)||c<0||c>Math.min(a,b)))){out.textContent='Enter whole numbers 1–6; overlap must be between zero and the smaller group size.';return}const A=Array.from({length:a},(_,i)=>'A'+(i+1)),B=Array.from({length:b},(_,i)=>m===4&&i<c?A[i]:'B'+(i+1)),outcomes=[];let formula='',expected=0;if(m===0||m===4){for(const v of new Set([...A,...B]))outcomes.push([v]);expected=a+b-(m===4?c:0);formula=a+' + '+b+(m===4?' − '+c:'')}else if(m===1){for(const u of A)for(const v of B)outcomes.push([u,v]);expected=a*b;formula=a+' × '+b}else{const walk=path=>{if(path.length===b){outcomes.push(path);return}for(const v of A)if(m===2||!path.includes(v))walk([...path,v])};walk([]);expected=m===2?a**b:b>a?0:Array.from({length:b},(_,i)=>a-i).reduce((u,v)=>u*v,1);formula=m===2?a+'^'+b:b>a?'0 (more stages than symbols)':Array.from({length:b},(_,i)=>a-i).join(' × ')}const unique=new Set(outcomes.map(p=>p.join('|'))).size,add=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};add('Counting formula: '+formula+' = '+expected);add('Enumerated outcomes: '+outcomes.length+'; distinct outcomes: '+unique);add('Numerical verification: '+(expected===unique&&unique===outcomes.length?'consistent':'mismatch'));const limit=36,shown=outcomes.slice(0,limit);add('Outcomes'+(outcomes.length>limit?' (first '+limit+' of '+outcomes.length+')':'')+': '+(shown.map(p=>p.join('–')).join(', ')||'None'));if(!shown.length)return;const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),height=Math.max(120,shown.length*19+24),depth=Math.max(...shown.map(p=>p.length)),X=d=>12+d*260/Math.max(1,depth),Y=i=>15+i*19;svg.setAttribute('viewBox','0 0 320 '+height);svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Counting tree showing '+shown.length+' of '+outcomes.length+' outcomes');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z},tree={children:new Map(),first:0,last:shown.length-1};shown.forEach((path,i)=>{let node=tree;for(const v of path){if(!node.children.has(v))node.children.set(v,{children:new Map(),first:i,last:i});node=node.children.get(v);node.last=i}});const mid=n=>(Y(n.first)+Y(n.last))/2,draw=(n,d,label)=>{const x=X(d),y=mid(n);for(const [v,ch] of n.children){el('line',{x1:x,y1:y,x2:X(d+1),y2:mid(ch),stroke:'#94a3b8'});draw(ch,d+1,v)}el('circle',{cx:x,cy:y,r:3,fill:n.children.size?'#2563eb':'#15803d'});el('text',{x:x+4,y:y-4,'font-size':9,fill:'currentColor'}).textContent=label};draw(tree,0,'Start');out.append(svg);if(outcomes.length>limit)add('Tree is a preview; verification counts every outcome.')}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Counting={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
