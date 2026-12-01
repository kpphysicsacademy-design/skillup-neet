/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"mean-of-grouped-data","title":"Mean of Grouped Data","chapter":"Statistics","cards":[["Class mark","The midpoint of a class interval is (lower limit + upper limit)/2."],["Weighted total","Multiply each class mark by its frequency and add the products."],["Direct method","Estimated mean = sum of frequency × class mark divided by total frequency."]]}];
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
function build(id){if(id!=='mean-of-grouped-data')throw Error('Unknown topic');const bank=[];for(let i=0;i<30;i++){const n=1+Math.floor(i/5),k=i%5,L=10*n,rows=[[L,L+10,n+1],[L+10,L+20,n+3],[L+20,L+30,n+2]],total=rows.reduce((s,r)=>s+r[2],0),weighted=rows.reduce((s,r)=>s+(r[0]+r[1])*r[2]/2,0);const base='Class intervals and frequencies: '+rows.map(r=>r[0]+'–'+r[1]+': '+r[2]).join('; ')+'. ';let q,v,ex;if(k===0){q=base+'Find the estimated mean.';v=weighted/total;ex='Divide the sum of frequency times midpoint by total frequency.';}else if(k===1){q=base+'Find the class mark of the second interval.';v=L+15;ex='Average the lower and upper limits of the second interval.';}else if(k===2){q=base+'Find the total frequency.';v=total;ex='Add the three class frequencies.';}else if(k===3){q=base+'Find the sum of frequency times class mark.';v=weighted;ex='Multiply each midpoint by its frequency and sum the products.';}else{q=base+'Find the estimated mean if every frequency is doubled.';v=weighted/total;ex='Doubling every frequency doubles both numerator and denominator, leaving the mean unchanged.';}q+=' Round to 2 decimal places.';const fmt=x=>x.toFixed(2);bank.push(question(q,fmt(v),[fmt(v+1),fmt(v+3),fmt(v+5)],ex+' Result: '+fmt(v)+'.',i));}return bank;}
function boot(){
 const id=document.body.dataset.topic,cfg=byId[id];
 if(!cfg)throw Error('Unknown topic '+id);
 const questions=build(id),$=x=>document.getElementById(x);
 document.title=cfg.title+' | SkillUp Maths';
 $('title').textContent=cfg.title;$('chapter').textContent='CLASS 10 · '+cfg.chapter;
 const state={index:0,chosen:null,locked:false,answers:[],wrong:[],score:0,streak:0,partial:false,finished:false,owner:null,sessionValid:false,epoch:0,mode:'quiz'};
 const original=questions.slice();let active=original.slice();let adapter=null,auth=null;
 function key(){return 'skillup.maths.attempt.v1:'+encodeURIComponent(state.owner)+':'+id}
 function authOk(){return state.sessionValid&&auth?.auth?.currentUser?.uid===state.owner&&state.epoch===0}
 function saveAttempt(){if(!authOk()||state.partial)return;try{sessionStorage.setItem(key(),JSON.stringify({index:state.index,answers:state.answers.slice()}))}catch(_){}}
 function clearAttempt(){if(!authOk())return;try{sessionStorage.removeItem(key())}catch(_){}}
 function mode(name){state.mode=name;for(const key of ['quiz','learn','simulator']){$(key+'Panel').hidden=key!==name;$('tab'+key).setAttribute('aria-pressed',String(key===name))}if(name==='learn')makeLearn();if(name==='simulator')makeSimulator()}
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
  if(!state.partial){if(authOk()&&adapter){const save=adapter;save($('completion'),state.score,active.length,false)}else $('completionNote').textContent='Progress service unavailable; result not confirmed saved.'}
 });
 function restart(onlyWrong){
 if(state.owner&&!authOk())return;
  const previous=state.wrong.slice();state.partial=onlyWrong;state.finished=false;state.answers=[];state.index=0;state.chosen=null;state.locked=false;state.score=0;state.streak=0;state.wrong=[];active=onlyWrong?previous:original.slice();
  $('completion').hidden=true;$('quizQuestions').hidden=false;render();saveAttempt();mode('quiz')
 }
 $('retryAll').addEventListener('click',()=>restart(false));$('retryWrong').addEventListener('click',()=>restart(true));
 function makeSimulator(){const root=$('simFields');root.replaceChildren();root.style.display='block';const modes=$('simMode');modes.replaceChildren();['Estimated mean','Weighted total'].forEach((v,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=v;modes.append(o)});const table=document.createElement('table');table.style.cssText='width:100%;table-layout:fixed;border-collapse:collapse;font-size:12px';const head=table.createTHead().insertRow();for(const name of ['Lower','Upper','Freq.','Mark','f × x']){const th=document.createElement('th');th.scope='col';th.textContent=name;head.append(th)}const body=table.createTBody(),rows=[];for(let i=0;i<3;i++){const tr=body.insertRow(),inputs=[];for(let j=0;j<3;j++){const cell=tr.insertCell(),input=document.createElement('input');input.type='number';input.style.cssText='width:100%;min-width:0;padding:4px;box-sizing:border-box';input.setAttribute('aria-label',['Lower limit','Upper limit','Frequency'][j]+' row '+(i+1));input.value=String(j===0?i*10:j===1?(i+1)*10:[2,3,5][i]);cell.append(input);inputs.push(input)}rows.push({inputs,mark:tr.insertCell(),product:tr.insertCell()})}root.append(table);function calculate(){let F=0,S=0,prev=-Infinity;for(const row of rows){row.mark.textContent='';row.product.textContent=''}for(const row of rows){const [lo,hi,f]=row.inputs.map(x=>Number(x.value));if(row.inputs.some(x=>!x.value.trim())||![lo,hi,f].every(Number.isFinite)||hi<=lo||lo<prev||!Number.isSafeInteger(f)||f<0){$('simOutput').textContent='Enter ordered non-overlapping intervals and nonnegative whole frequencies.';return}prev=hi;const x=(lo+hi)/2;F+=f;S+=f*x;row.mark.textContent=x.toFixed(2);row.product.textContent=(f*x).toFixed(2)}if(!F||!Number.isFinite(S)){$('simOutput').textContent='Total frequency must be positive and totals finite.';return}$('simOutput').textContent=modes.value==='0'?'Estimated mean = '+(S/F).toFixed(2):'Weighted total = '+S.toFixed(2)+'; total frequency = '+F;}modes.onchange=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpGroupedMean={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
