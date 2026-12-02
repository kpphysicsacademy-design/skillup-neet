/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-permutations","title":"Permutations","chapter":"Permutations and Combinations","cards":[["Ordered arrangements","A permutation is an ordered selection. For r positions from n distinct objects without replacement, nPr=n!/(n−r)! for 0≤r≤n."],["Repetition allowed","If each of r positions independently has n choices, there are n^r ordered sequences. This differs from arranging a fixed multiset."],["Identical objects","For n objects with multiplicities m₁,m₂,... summing to n, distinct arrangements equal n!/(m₁!m₂!...). Cancel common factorials before multiplying. For two identical groups of sizes r and k, divide n! by r!k!. Count distinct branches recursively to verify the result."]]}];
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
function build(id){if(id!=="class11-permutations")throw Error('Unknown topic');return [{"q":"Evaluate 4P2.","o":["12","13","14","15"],"a":0,"why":"Use n!/(n−r)!."},{"q":"How many ordered 3-symbol codes can be made from 4 distinct symbols with repetition allowed?","o":["65","64","66","67"],"a":1,"why":"Each position has n choices."},{"q":"How many ways can 4 distinct books be arranged in a row?","o":["25","26","24","27"],"a":2,"why":"Arrange all n distinct objects in n! ways."},{"q":"Choose a president and secretary from 4 people, with distinct people in each role. How many assignments?","o":["13","14","15","12"],"a":3,"why":"Order matters and no person repeats."},{"q":"How many distinct arrangements of 4 letters if exactly two are identical and all others distinct?","o":["12","13","14","15"],"a":0,"why":"Divide n! by 2! for the identical pair."},{"q":"Evaluate 4! / (4-3)!.","o":["25","24","26","27"],"a":1,"why":"Cancel the common factorial."},{"q":"Evaluate 5P2.","o":["21","22","20","23"],"a":2,"why":"Use n!/(n−r)!."},{"q":"How many ordered 3-symbol codes can be made from 5 distinct symbols with repetition allowed?","o":["126","127","128","125"],"a":3,"why":"Each position has n choices."},{"q":"How many ways can 5 distinct books be arranged in a row?","o":["120","121","122","123"],"a":0,"why":"Arrange all n distinct objects in n! ways."},{"q":"Choose a president and secretary from 5 people, with distinct people in each role. How many assignments?","o":["21","20","22","23"],"a":1,"why":"Order matters and no person repeats."},{"q":"How many distinct arrangements of 5 letters if exactly two are identical and all others distinct?","o":["61","62","60","63"],"a":2,"why":"Divide n! by 2! for the identical pair."},{"q":"Evaluate 5! / (5-3)!.","o":["61","62","63","60"],"a":3,"why":"Cancel the common factorial."},{"q":"Evaluate 6P2.","o":["30","31","32","33"],"a":0,"why":"Use n!/(n−r)!."},{"q":"How many ordered 3-symbol codes can be made from 6 distinct symbols with repetition allowed?","o":["217","216","218","219"],"a":1,"why":"Each position has n choices."},{"q":"How many ways can 6 distinct books be arranged in a row?","o":["721","722","720","723"],"a":2,"why":"Arrange all n distinct objects in n! ways."},{"q":"Choose a president and secretary from 6 people, with distinct people in each role. How many assignments?","o":["31","32","33","30"],"a":3,"why":"Order matters and no person repeats."},{"q":"How many distinct arrangements of 6 letters if exactly two are identical and all others distinct?","o":["360","361","362","363"],"a":0,"why":"Divide n! by 2! for the identical pair."},{"q":"Evaluate 6! / (6-3)!.","o":["121","120","122","123"],"a":1,"why":"Cancel the common factorial."},{"q":"Evaluate 7P2.","o":["43","44","42","45"],"a":2,"why":"Use n!/(n−r)!."},{"q":"How many ordered 3-symbol codes can be made from 7 distinct symbols with repetition allowed?","o":["344","345","346","343"],"a":3,"why":"Each position has n choices."},{"q":"How many ways can 7 distinct books be arranged in a row?","o":["5040","5041","5042","5043"],"a":0,"why":"Arrange all n distinct objects in n! ways."},{"q":"Choose a president and secretary from 7 people, with distinct people in each role. How many assignments?","o":["43","42","44","45"],"a":1,"why":"Order matters and no person repeats."},{"q":"How many distinct arrangements of 7 letters if exactly two are identical and all others distinct?","o":["2521","2522","2520","2523"],"a":2,"why":"Divide n! by 2! for the identical pair."},{"q":"Evaluate 7! / (7-3)!.","o":["211","212","213","210"],"a":3,"why":"Cancel the common factorial."},{"q":"Evaluate 8P2.","o":["56","57","58","59"],"a":0,"why":"Use n!/(n−r)!."},{"q":"How many ordered 3-symbol codes can be made from 8 distinct symbols with repetition allowed?","o":["513","512","514","515"],"a":1,"why":"Each position has n choices."},{"q":"How many ways can 8 distinct books be arranged in a row?","o":["40321","40322","40320","40323"],"a":2,"why":"Arrange all n distinct objects in n! ways."},{"q":"Choose a president and secretary from 8 people, with distinct people in each role. How many assignments?","o":["57","58","59","56"],"a":3,"why":"Order matters and no person repeats."},{"q":"How many distinct arrangements of 8 letters if exactly two are identical and all others distinct?","o":["20160","20161","20162","20163"],"a":0,"why":"Divide n! by 2! for the identical pair."},{"q":"Evaluate 8! / (8-3)!.","o":["337","336","338","339"],"a":1,"why":"Cancel the common factorial."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Without repetition','With repetition allowed','Identical objects (two repeated groups)'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value] of [['Number of objects n',5],['Positions r / identical group size',3],['Second identical group size',0]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=0;input.max=10;input.step=1;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fact=n=>{let v=1n;for(let i=2;i<=n;i++)v*=BigInt(i);return v};function calculate(){out.replaceChildren();const [n,r,k]=inputs.map(x=>Number(x.value)),m=Number(modes.value);inputs[2].parentElement.hidden=m!==2;if(inputs.some(x=>!x.value.trim())||!Number.isInteger(n)||n<1||n>10||!Number.isInteger(r)||r<0||r>10||(m!==1&&r>n)||(m===2&&(!Number.isInteger(k)||k<0||r+k>n))){out.textContent='Enter n from 1 to 10 and r from 0 to 10; r must not exceed n without repetition or for identical objects.';return}const factors=m===0?Array.from({length:r},(_,i)=>n-i):m===1?Array(r).fill(n):Array.from({length:n-r},(_,i)=>n-i),count=m===0?fact(n)/fact(n-r):m===1?BigInt(n)**BigInt(r):fact(n)/(fact(r)*fact(k)),formula=m===0?n+'! / '+(n-r)+'!':m===1?n+'^'+r:n+'! / ('+r+'! × '+k+'!)';for(const s of ['Formula: '+formula,'After simplification: '+(factors.join(' × ')||'1')+(m===2?' / '+k+'!':''),'Total arrangements: '+count.toLocaleString()]){const p=document.createElement('p');p.textContent=s;out.append(p)}const symbols=m===2?[...Array(r).fill('A'),...Array(k).fill('B'),...Array.from({length:n-r-k},(_,i)=>String.fromCharCode(67+i))]:Array.from({length:n},(_,i)=>String.fromCharCode(65+i)),length=m===2?n:r,examples=[];function walk(path,used){if(examples.length>=60)return;if(path.length===length){examples.push(path.join(' ')||'Empty arrangement');return}const seen=new Set();for(let i=0;i<symbols.length;i++){if(m!==1&&used.has(i)||seen.has(symbols[i]))continue;seen.add(symbols[i]);const next=new Set(used);next.add(i);walk([...path,symbols[i]],next);if(examples.length>=60)break}}walk([],new Set());const note=document.createElement('p');note.textContent='Showing '+examples.length+' of '+count+' arrangements (ordered):';out.append(note);const list=document.createElement('div');list.style.display='flex';list.style.flexWrap='wrap';list.style.gap='6px';for(const example of examples){const span=document.createElement('span');span.textContent=example;span.style.border='1px solid #cbd5e1';span.style.borderRadius='6px';span.style.padding='6px';list.append(span)}out.append(list);const memo=new Map(),freq=[...new Set(symbols)].map(v=>symbols.filter(x=>x===v).length),enumerate=(counts,left)=>{if(!left)return 1n;const key=counts.join(',')+'|'+left;if(memo.has(key))return memo.get(key);let sum=0n;counts.forEach((v,i)=>{if(v>0){const next=counts.slice();if(m!==1)next[i]--;sum+=enumerate(next,left-1)}});memo.set(key,sum);return sum},verified=enumerate(freq,length),p=document.createElement('p');p.textContent='Exact branch count: '+verified+'; formula agreement: '+(verified===count?'consistent':'mismatch');out.append(p);const paths=examples.slice(0,18).map(v=>length?v.split(' '):[]),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 '+Math.max(100,paths.length*22+30));svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Tree preview of ordered arrangements');const nodes=new Map();paths.forEach((path,i)=>{for(let j=0;j<=path.length;j++){const key=path.slice(0,j).join('|');if(!nodes.has(key))nodes.set(key,{d:j,label:j?path[j-1]:'Start',first:i,last:i,parent:path.slice(0,j-1).join('|')});nodes.get(key).last=i}});const X=n=>12+n.d*280/Math.max(1,length),Y=n=>15+(n.first+n.last)*11,el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z};for(const n of nodes.values())if(n.d){const p=nodes.get(n.parent);el('line',{x1:X(p),y1:Y(p),x2:X(n),y2:Y(n),stroke:'#94a3b8'})}for(const n of nodes.values()){el('circle',{cx:X(n),cy:Y(n),r:3,fill:n.d===length?'#15803d':'#2563eb'});el('text',{x:X(n)+3,y:Y(n)-5,'font-size':9,fill:'currentColor'}).textContent=n.label}out.append(svg);}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Permutations={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
