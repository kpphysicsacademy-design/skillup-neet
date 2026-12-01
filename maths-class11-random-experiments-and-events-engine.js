/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-random-experiments-and-events","title":"Random Experiments and Events","chapter":"Probability","cards":[["Experiments and sample spaces","A random experiment has an uncertain outcome. The sample space S contains all possible outcomes; an event is a subset of S."],["Types of events","Elementary events contain one outcome; compound events contain more than one. Impossible event is empty; sure event is S. Complement Aᶜ contains outcomes outside A. Mutually exclusive events have empty intersection; exhaustive events have union S."],["Theoretical and experimental probability","For equally likely outcomes P(A)=n(A)/n(S). Experimental probability is event frequency divided by trials. Repeated independent trials tend to approach theoretical proportions."]]}];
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
function build(id){if(id!=="class11-random-experiments-and-events")throw Error('Unknown topic');return [{"q":"How many ordered outcomes are possible in 1 coin tosses?","o":["3","2","4","5"],"a":1,"why":"Each toss has two outcomes."},{"q":"How many die outcomes are greater than 1?","o":["6","7","5","8"],"a":2,"why":"Count integers from k+1 to 6."},{"q":"How many cards have rank Ace?","o":["5","6","7","4"],"a":3,"why":"One card per suit."},{"q":"An event contains 1 of six die outcomes. How many outcomes are in its complement?","o":["5","6","7","8"],"a":0,"why":"Subtract event size from sample space size."},{"q":"An experiment has 3 outcomes. How many outcomes belong to the sure event?","o":["4","3","5","6"],"a":1,"why":"The sure event is the entire sample space."},{"q":"In 10 trials an event occurs 3 times. What is its experimental probability as a percentage?","o":["31","32","30","33"],"a":2,"why":"Divide observed frequency by trial count and multiply by 100."},{"q":"How many ordered outcomes are possible in 2 coin tosses?","o":["5","6","4","7"],"a":2,"why":"Each toss has two outcomes."},{"q":"How many die outcomes are greater than 2?","o":["5","6","7","4"],"a":3,"why":"Count integers from k+1 to 6."},{"q":"How many cards have rank 2?","o":["4","5","6","7"],"a":0,"why":"One card per suit."},{"q":"An event contains 2 of six die outcomes. How many outcomes are in its complement?","o":["5","4","6","7"],"a":1,"why":"Subtract event size from sample space size."},{"q":"An experiment has 4 outcomes. How many outcomes belong to the sure event?","o":["5","6","4","7"],"a":2,"why":"The sure event is the entire sample space."},{"q":"In 20 trials an event occurs 6 times. What is its experimental probability as a percentage?","o":["31","32","33","30"],"a":3,"why":"Divide observed frequency by trial count and multiply by 100."},{"q":"How many ordered outcomes are possible in 3 coin tosses?","o":["9","10","11","8"],"a":3,"why":"Each toss has two outcomes."},{"q":"How many die outcomes are greater than 3?","o":["3","4","5","6"],"a":0,"why":"Count integers from k+1 to 6."},{"q":"How many cards have rank 3?","o":["5","4","6","7"],"a":1,"why":"One card per suit."},{"q":"An event contains 3 of six die outcomes. How many outcomes are in its complement?","o":["4","5","3","6"],"a":2,"why":"Subtract event size from sample space size."},{"q":"An experiment has 5 outcomes. How many outcomes belong to the sure event?","o":["6","7","8","5"],"a":3,"why":"The sure event is the entire sample space."},{"q":"In 30 trials an event occurs 9 times. What is its experimental probability as a percentage?","o":["30","31","32","33"],"a":0,"why":"Divide observed frequency by trial count and multiply by 100."},{"q":"How many ordered outcomes are possible in 4 coin tosses?","o":["16","17","18","19"],"a":0,"why":"Each toss has two outcomes."},{"q":"How many die outcomes are greater than 4?","o":["3","2","4","5"],"a":1,"why":"Count integers from k+1 to 6."},{"q":"How many cards have rank 4?","o":["5","6","4","7"],"a":2,"why":"One card per suit."},{"q":"An event contains 4 of six die outcomes. How many outcomes are in its complement?","o":["3","4","5","2"],"a":3,"why":"Subtract event size from sample space size."},{"q":"An experiment has 6 outcomes. How many outcomes belong to the sure event?","o":["6","7","8","9"],"a":0,"why":"The sure event is the entire sample space."},{"q":"In 40 trials an event occurs 12 times. What is its experimental probability as a percentage?","o":["31","30","32","33"],"a":1,"why":"Divide observed frequency by trial count and multiply by 100."},{"q":"How many ordered outcomes are possible in 5 coin tosses?","o":["33","32","34","35"],"a":1,"why":"Each toss has two outcomes."},{"q":"How many die outcomes are greater than 5?","o":["2","3","1","4"],"a":2,"why":"Count integers from k+1 to 6."},{"q":"How many cards have rank 5?","o":["5","6","7","4"],"a":3,"why":"One card per suit."},{"q":"An event contains 5 of six die outcomes. How many outcomes are in its complement?","o":["1","2","3","4"],"a":0,"why":"Subtract event size from sample space size."},{"q":"An experiment has 7 outcomes. How many outcomes belong to the sure event?","o":["8","7","9","10"],"a":1,"why":"The sure event is the entire sample space."},{"q":"In 50 trials an event occurs 15 times. What is its experimental probability as a percentage?","o":["31","32","30","33"],"a":2,"why":"Divide observed frequency by trial count and multiply by 100."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['One coin','Two coins','One die','Two dice','One card (52-card deck)'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});const spaces=[['H','T'],['HH','HT','TH','TT'],Array.from({length:6},(_,i)=>String(i+1)),Array.from({length:36},(_,i)=>'('+ (Math.floor(i/6)+1)+','+(i%6+1)+')'),['♠','♥','♦','♣'].flatMap(s=>['A','2','3','4','5','6','7','8','9','10','J','Q','K'].map(r=>r+s))];let S=[],A=new Set(),B=new Set(),counts=[],total=0;const target=document.createElement('select');for(const name of ['A','B']){const o=document.createElement('option');o.value=name;o.textContent='Edit event '+name;target.append(o)}target.setAttribute('aria-label','Event to edit');root.append(target);const grid=document.createElement('div');grid.style.display='grid';grid.style.gridTemplateColumns='repeat(auto-fit,minmax(48px,1fr))';grid.style.gap='4px';root.append(grid);const buttons=document.createElement('div');buttons.style.display='flex';buttons.style.flexWrap='wrap';buttons.style.gap='6px';root.append(buttons);function button(name,fn){const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=fn;buttons.append(b)}const active=()=>target.value==='A'?A:B;button('Select all',()=>{S.forEach((_,i)=>active().add(i));render()});button('Clear event',()=>{active().clear();render()});button('Complement',()=>{const a=active();S.forEach((_,i)=>a.has(i)?a.delete(i):a.add(i));render()});for(const n of [1,20,100,1000])button('Run '+n,()=>{if(total+n>1000000)return;for(let j=0;j<n;j++)counts[Math.floor(Math.random()*S.length)]++;total+=n;render()});button('Reset trials',()=>{counts.fill(0);total=0;render()});const fmt=v=>Number(v.toFixed(5)).toString();function reset(){S=spaces[Number(modes.value)];A=new Set([0]);B=new Set([1]);counts=S.map(()=>0);total=0;render()}function render(){grid.replaceChildren();out.replaceChildren();S.forEach((name,i)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.setAttribute('aria-pressed',String(active().has(i)));b.style.background=active().has(i)?'#dbeafe':'white';b.style.color='#111827';b.style.border='1px solid #94a3b8';b.style.borderRadius='6px';b.onclick=()=>{const a=active();a.has(i)?a.delete(i):a.add(i);render()};grid.append(b)});const add=s=>{const p=document.createElement('p');p.textContent=s;p.style.overflowWrap='anywhere';out.append(p)},intersection=[...A].filter(i=>B.has(i)),union=new Set([...A,...B]),hits=[...A].reduce((n,i)=>n+counts[i],0);add('Sample space S = {'+S.join(', ')+'}; n(S) = '+S.length);add('A = {'+[...A].map(i=>S[i]).join(', ')+'}; B = {'+[...B].map(i=>S[i]).join(', ')+'}');add('A is '+(A.size===0?'impossible':A.size===S.length?'sure':A.size===1?'elementary':'compound'));add('Complement A = {'+S.filter((_,i)=>!A.has(i)).join(', ')+'}');add('A and B are '+(intersection.length?'not mutually exclusive':'mutually exclusive')+' and '+(union.size===S.length?'exhaustive':'not exhaustive'));add('Theoretical P(A) = '+A.size+'/'+S.length+' = '+fmt(A.size/S.length));add('P(A complement) = '+(S.length-A.size)+'/'+S.length+' = '+fmt(1-A.size/S.length));add('Experimental P(A) = '+(total?hits+'/'+total+' = '+fmt(hits/total):'Run trials first'));add('Each trial is independent; card draws are with replacement.');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 220');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Outcome frequency graph');const el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [key,v] of Object.entries(attrs))q.setAttribute(key,v);svg.append(q);return q},max=Math.max(1,...counts),w=300/S.length;S.forEach((s,i)=>{const x=25+i*w,h=160*counts[i]/max;el('rect',{x,y:185-h,width:Math.max(1,w-1),height:h,fill:A.has(i)?'#2563eb':'#94a3b8'});if(S.length<=12){el('text',{x:x+w/2,y:200,'text-anchor':'middle','font-size':10,fill:'currentColor'}).textContent=s;el('text',{x:x+w/2,y:180-h,'text-anchor':'middle','font-size':10,fill:'currentColor'}).textContent=counts[i]}});out.append(svg);const details=document.createElement('details'),summary=document.createElement('summary');summary.textContent='Outcome frequency table';details.append(summary);S.forEach((s,i)=>{const p=document.createElement('p');p.textContent=s+': '+counts[i];details.append(p)});out.append(details);add('Blue bars belong to A. Total trials: '+total);}target.onchange=render;modes.onchange=reset;$('simCalculate').onclick=render;reset();}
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
w.SkillUpClass11RandomEvents={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
