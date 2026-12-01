/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-arithmetic-progression","title":"Arithmetic Progression","chapter":"Sequences and Series","cards":[["Arithmetic sequences","An AP has a constant difference d between consecutive terms. Its nth term is a+(n−1)d. A negative difference gives a decreasing sequence."],["Sum of terms","S_n=n(a+l)/2=n[2a+(n−1)d]/2, where l is the nth term. Pair the sequence with its reverse to derive the formula."],["Missing terms and applications","Between two equally spaced known terms, divide their difference by the number of intervals. For a missing middle term, average its neighbours. Savings and regularly increasing quantities can form APs."]]}];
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
function build(id){if(id!=="class11-arithmetic-progression")throw Error('Unknown topic');return [{"q":"Find term 5 of the AP starting 2, 4, 6.","o":["10","11","9","12"],"a":0,"why":"Use a+(n−1)d."},{"q":"Find the common difference of 2, 0, -2.","o":["-1","-2","-3","0"],"a":1,"why":"Subtract the preceding term."},{"q":"Find the sum of the first 5 terms of an AP with a=2, d=2.","o":["31","29","30","32"],"a":2,"why":"Use n[2a+(n−1)d]/2."},{"q":"Find the missing middle term: 2, ?, 6.","o":["5","3","6","4"],"a":3,"why":"The middle term is the average of its neighbours."},{"q":"A student saves ₹2 on day one and increases daily savings by ₹2. Find total savings over 5 days.","o":["30","31","29","32"],"a":0,"why":"Daily savings form an AP."},{"q":"Which term of the AP 2, 4, ... equals 10?","o":["6","5","4","7"],"a":1,"why":"Solve n=1+(term−a)/d."},{"q":"Find term 6 of the AP starting 3, 6, 9.","o":["19","17","18","20"],"a":2,"why":"Use a+(n−1)d."},{"q":"Find the common difference of 3, 0, -3.","o":["-2","-4","-1","-3"],"a":3,"why":"Subtract the preceding term."},{"q":"Find the sum of the first 6 terms of an AP with a=3, d=3.","o":["63","64","62","65"],"a":0,"why":"Use n[2a+(n−1)d]/2."},{"q":"Find the missing middle term: 3, ?, 9.","o":["7","6","5","8"],"a":1,"why":"The middle term is the average of its neighbours."},{"q":"A student saves ₹3 on day one and increases daily savings by ₹3. Find total savings over 6 days.","o":["64","62","63","65"],"a":2,"why":"Daily savings form an AP."},{"q":"Which term of the AP 3, 6, ... equals 18?","o":["7","5","8","6"],"a":3,"why":"Solve n=1+(term−a)/d."},{"q":"Find term 7 of the AP starting 4, 8, 12.","o":["28","29","27","30"],"a":0,"why":"Use a+(n−1)d."},{"q":"Find the common difference of 4, 0, -4.","o":["-3","-4","-5","-2"],"a":1,"why":"Subtract the preceding term."},{"q":"Find the sum of the first 7 terms of an AP with a=4, d=4.","o":["113","111","112","114"],"a":2,"why":"Use n[2a+(n−1)d]/2."},{"q":"Find the missing middle term: 4, ?, 12.","o":["9","7","10","8"],"a":3,"why":"The middle term is the average of its neighbours."},{"q":"A student saves ₹4 on day one and increases daily savings by ₹4. Find total savings over 7 days.","o":["112","113","111","114"],"a":0,"why":"Daily savings form an AP."},{"q":"Which term of the AP 4, 8, ... equals 28?","o":["8","7","6","9"],"a":1,"why":"Solve n=1+(term−a)/d."},{"q":"Find term 8 of the AP starting 5, 10, 15.","o":["41","39","40","42"],"a":2,"why":"Use a+(n−1)d."},{"q":"Find the common difference of 5, 0, -5.","o":["-4","-6","-3","-5"],"a":3,"why":"Subtract the preceding term."},{"q":"Find the sum of the first 8 terms of an AP with a=5, d=5.","o":["180","181","179","182"],"a":0,"why":"Use n[2a+(n−1)d]/2."},{"q":"Find the missing middle term: 5, ?, 15.","o":["11","10","9","12"],"a":1,"why":"The middle term is the average of its neighbours."},{"q":"A student saves ₹5 on day one and increases daily savings by ₹5. Find total savings over 8 days.","o":["181","179","180","182"],"a":2,"why":"Daily savings form an AP."},{"q":"Which term of the AP 5, 10, ... equals 40?","o":["9","7","10","8"],"a":3,"why":"Solve n=1+(term−a)/d."},{"q":"Find term 9 of the AP starting 6, 12, 18.","o":["54","55","53","56"],"a":0,"why":"Use a+(n−1)d."},{"q":"Find the common difference of 6, 0, -6.","o":["-5","-6","-7","-4"],"a":1,"why":"Subtract the preceding term."},{"q":"Find the sum of the first 9 terms of an AP with a=6, d=6.","o":["271","269","270","272"],"a":2,"why":"Use n[2a+(n−1)d]/2."},{"q":"Find the missing middle term: 6, ?, 18.","o":["13","11","14","12"],"a":3,"why":"The middle term is the average of its neighbours."},{"q":"A student saves ₹6 on day one and increases daily savings by ₹6. Find total savings over 9 days.","o":["270","271","269","272"],"a":0,"why":"Daily savings form an AP."},{"q":"Which term of the AP 6, 12, ... equals 54?","o":["10","9","8","11"],"a":1,"why":"Solve n=1+(term−a)/d."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Nth term and sequence','Sum of terms','Missing middle term','Daily savings application'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max] of [['First term a',2,-100,100],['Common difference d',3,-100,100],['Number of terms n',6,1,30]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=min;input.max=max;input.step=1;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')];function calculate(){out.replaceChildren();const [a,d,n]=inputs.map(x=>Number(x.value)),m=Number(modes.value);if(inputs.some(x=>!x.value.trim())||![a,d,n].every(Number.isInteger)||Math.abs(a)>100||Math.abs(d)>100||n<1||n>30||(m===2&&n<3)||(m===3&&(a<0||a+(n-1)*d<0))){out.textContent='Enter integer a and d from −100 to 100, n from 1 to 30 (at least 3 for missing terms), and nonnegative daily savings.';return}const vals=Array.from({length:n},(_,i)=>a+i*d),last=vals[n-1],sum=n*(a+last)/2,add=(parent,s)=>{const p=document.createElement('p');p.textContent=s;p.style.overflowWrap='anywhere';parent.append(p)};add(out,'Common difference = '+d);add(out,'a'+n+' = '+a+' + ('+n+'−1) × ('+d+') = '+last);if(m===1||m===3)add(out,'Sum = '+n+' × ('+a+' + '+last+') / 2 = '+(m===3?'₹':'')+sum);const mid=Math.floor(n/2);if(m===2)add(out,'Missing term at position '+(mid+1)+' = ('+vals[mid-1]+' + '+vals[mid+1]+') / 2 = '+vals[mid]);const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 360 220');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Arithmetic progression graph');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z},lo=Math.min(...vals),hi=Math.max(...vals),x=i=>n===1?180:30+300*i/(n-1),y=v=>hi===lo?100:180-150*(v-lo)/(hi-lo);el('line',{x1:30,y1:185,x2:330,y2:185,stroke:'#94a3b8'});el('polyline',{points:vals.map((v,i)=>x(i)+','+y(v)).join(' '),fill:'none',stroke:'#2563eb','stroke-width':2});vals.forEach((v,i)=>{el('circle',{cx:x(i),cy:y(v),r:3,fill:'#2563eb'});if(n<=10||i===0||i===n-1)el('text',{x:x(i),y:y(v)-8,'text-anchor':'middle','font-size':10,fill:'currentColor'}).textContent=v});el('text',{x:180,y:210,'text-anchor':'middle','font-size':11,fill:'currentColor'}).textContent='Term position';out.append(svg);const list=document.createElement('div');list.style.display='flex';list.style.flexWrap='wrap';list.style.gap='6px';const detail=document.createElement('p');detail.setAttribute('aria-live','polite');vals.forEach((v,i)=>{const btn=document.createElement('button');btn.type='button';btn.textContent='T'+(i+1)+': '+(m===2&&i===mid?'?':v);btn.style.border='1px solid #cbd5e1';btn.style.padding='6px';btn.style.borderRadius='5px';btn.onclick=()=>{detail.textContent='Term '+(i+1)+' = '+a+' + '+i+' × ('+d+') = '+v};list.append(btn)});out.append(list,detail);list.firstChild.click();}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11ArithmeticProgression={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
