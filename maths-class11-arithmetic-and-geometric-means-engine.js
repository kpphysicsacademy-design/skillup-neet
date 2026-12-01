/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-arithmetic-and-geometric-means","title":"Arithmetic and Geometric Means","chapter":"Sequences and Series","cards":[["Arithmetic and geometric means","For positive a,b, AM=(a+b)/2 and GM=√(ab). AM≥GM because (√a−√b)²≥0; equality holds exactly when a=b."],["Inserting means","To insert k arithmetic means, use d=(b−a)/(k+1). To insert k positive geometric means between positive endpoints, use r=(b/a)^(1/(k+1)). Each inserted term follows the corresponding progression."],["Missing terms and applications","If AM=M and one endpoint is a, the other is 2M−a. If positive GM=G, the other is G²/a. For a fixed positive sum, the product is largest when the two numbers are equal."]]}];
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
function build(id){if(id!=="class11-arithmetic-and-geometric-means")throw Error('Unknown topic');return [{"q":"Find the arithmetic mean of 2 and 8.","o":["5","6","4","7"],"a":0,"why":"Add the two numbers and divide by two."},{"q":"Find the positive geometric mean of 2 and 8.","o":["5","4","3","6"],"a":1,"why":"Take the positive square root of their product."},{"q":"Insert two arithmetic means between 2 and 8. What is the first inserted mean?","o":["5","3","4","6"],"a":2,"why":"The common difference is (b−a)/3."},{"q":"Insert one positive geometric mean between 2 and 18.","o":["7","5","8","6"],"a":3,"why":"The mean is the square root of the product."},{"q":"If the arithmetic mean of 2 and x is 6, find x.","o":["10","11","9","12"],"a":0,"why":"Solve (a+x)/2=3a."},{"q":"A rectangle has perimeter 8. What is its maximum area?","o":["5","4","3","6"],"a":1,"why":"AM–GM gives maximum product for equal sides."},{"q":"Find the arithmetic mean of 3 and 12.","o":["8.5","6.5","7.5","9.5"],"a":2,"why":"Add the two numbers and divide by two."},{"q":"Find the positive geometric mean of 3 and 12.","o":["7","5","8","6"],"a":3,"why":"Take the positive square root of their product."},{"q":"Insert two arithmetic means between 3 and 12. What is the first inserted mean?","o":["6","7","5","8"],"a":0,"why":"The common difference is (b−a)/3."},{"q":"Insert one positive geometric mean between 3 and 27.","o":["10","9","8","11"],"a":1,"why":"The mean is the square root of the product."},{"q":"If the arithmetic mean of 3 and x is 9, find x.","o":["16","14","15","17"],"a":2,"why":"Solve (a+x)/2=3a."},{"q":"A rectangle has perimeter 12. What is its maximum area?","o":["10","8","11","9"],"a":3,"why":"AM–GM gives maximum product for equal sides."},{"q":"Find the arithmetic mean of 4 and 16.","o":["10","11","9","12"],"a":0,"why":"Add the two numbers and divide by two."},{"q":"Find the positive geometric mean of 4 and 16.","o":["9","8","7","10"],"a":1,"why":"Take the positive square root of their product."},{"q":"Insert two arithmetic means between 4 and 16. What is the first inserted mean?","o":["9","7","8","10"],"a":2,"why":"The common difference is (b−a)/3."},{"q":"Insert one positive geometric mean between 4 and 36.","o":["13","11","14","12"],"a":3,"why":"The mean is the square root of the product."},{"q":"If the arithmetic mean of 4 and x is 12, find x.","o":["20","21","19","22"],"a":0,"why":"Solve (a+x)/2=3a."},{"q":"A rectangle has perimeter 16. What is its maximum area?","o":["17","16","15","18"],"a":1,"why":"AM–GM gives maximum product for equal sides."},{"q":"Find the arithmetic mean of 5 and 20.","o":["13.5","11.5","12.5","14.5"],"a":2,"why":"Add the two numbers and divide by two."},{"q":"Find the positive geometric mean of 5 and 20.","o":["11","9","12","10"],"a":3,"why":"Take the positive square root of their product."},{"q":"Insert two arithmetic means between 5 and 20. What is the first inserted mean?","o":["10","11","9","12"],"a":0,"why":"The common difference is (b−a)/3."},{"q":"Insert one positive geometric mean between 5 and 45.","o":["16","15","14","17"],"a":1,"why":"The mean is the square root of the product."},{"q":"If the arithmetic mean of 5 and x is 15, find x.","o":["26","24","25","27"],"a":2,"why":"Solve (a+x)/2=3a."},{"q":"A rectangle has perimeter 20. What is its maximum area?","o":["26","24","27","25"],"a":3,"why":"AM–GM gives maximum product for equal sides."},{"q":"Find the arithmetic mean of 6 and 24.","o":["15","16","14","17"],"a":0,"why":"Add the two numbers and divide by two."},{"q":"Find the positive geometric mean of 6 and 24.","o":["13","12","11","14"],"a":1,"why":"Take the positive square root of their product."},{"q":"Insert two arithmetic means between 6 and 24. What is the first inserted mean?","o":["13","11","12","14"],"a":2,"why":"The common difference is (b−a)/3."},{"q":"Insert one positive geometric mean between 6 and 54.","o":["19","17","20","18"],"a":3,"why":"The mean is the square root of the product."},{"q":"If the arithmetic mean of 6 and x is 18, find x.","o":["30","31","29","32"],"a":0,"why":"Solve (a+x)/2=3a."},{"q":"A rectangle has perimeter 24. What is its maximum area?","o":["37","36","35","38"],"a":1,"why":"AM–GM gives maximum product for equal sides."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['AM–GM comparison','Insert arithmetic means','Insert geometric means','Recover missing endpoint from AM','Recover missing endpoint from GM','Maximum rectangle area'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max,step] of [['First endpoint / known value',4,0.1,100,0.1],['Second endpoint / given mean',16,0.1,100,0.1],['Number of inserted means',3,1,10,1]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=min;input.max=max;input.step=step;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fmt=v=>Number(v.toPrecision(10)).toString();function calculate(){out.replaceChildren();const [a,b,k]=inputs.map(x=>Number(x.value)),m=Number(modes.value);root.children[2].hidden=m!==1&&m!==2;root.children[1].hidden=m===5;if(inputs.slice(0,m===5?1:2).some(x=>!x.value.trim())||!Number.isFinite(a)||a<0.1||a>100||(m!==5&&(!Number.isFinite(b)||b<0.1||b>100))||((m===1||m===2)&&(!Number.isInteger(k)||k<1||k>10))){out.textContent='Enter positive values from 0.1 to 100 and 1 to 10 inserted means.';return}const am=(a+b)/2,gm=Math.sqrt(a*b),add=s=>{const p=document.createElement('p');p.textContent=s;p.style.overflowWrap='anywhere';out.append(p)};let vals=[],labels=[];if(m===0){add('AM = ('+a+' + '+b+') / 2 = '+fmt(am));add('GM = √('+a+' × '+b+') = '+fmt(gm));add('AM − GM = (√a − √b)² / 2 = '+fmt(Math.max(0,am-gm)));add(a===b?'Equality: a = b':'AM > GM');vals=[am,gm];labels=['AM','GM']}if(m===1||m===2){const d=(b-a)/(k+1),r=(b/a)**(1/(k+1));add(m===1?'d = ('+b+' − '+a+') / '+(k+1)+' = '+fmt(d):'r = ('+b+' / '+a+')^(1/'+(k+1)+') = '+fmt(r));vals=Array.from({length:k+2},(_,i)=>i===k+1?b:m===1?a+i*d:a*r**i);labels=vals.map((_,i)=>'T'+(i+1));add('Inserted means: '+vals.slice(1,-1).map(fmt).join(', '));vals.slice(1,-1).forEach((v,i)=>add('Mean '+(i+1)+' = '+a+(m===1?' + '+(i+1)+' × '+fmt(d):' × '+fmt(r)+'^'+(i+1))+' = '+fmt(v)))}if(m===3||m===4){const missing=m===3?2*b-a:b*b/a;if(missing<=0){add('No positive missing endpoint for these inputs.');return}add(m===3?'Missing endpoint = 2 × '+b+' − '+a+' = '+fmt(missing):'Missing endpoint = '+b+'² / '+a+' = '+fmt(missing));vals=[a,missing];labels=['Known','Missing']}if(m===5){const side=a/4;add('Perimeter = '+a+'; sum of sides = '+a/2);add('Maximum area occurs for equal sides = '+fmt(side));add('Maximum area = '+fmt(side)+'² = '+fmt(side*side));vals=[side,side];labels=['Length','Width']}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 360 210');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Mean comparison graph');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z},max=Math.max(...vals),w=330/vals.length;el('line',{x1:15,y1:175,x2:345,y2:175,stroke:'#94a3b8'});vals.forEach((v,i)=>{const x=15+i*w,hh=140*v/max;el('rect',{x:x+3,y:175-hh,width:w-6,height:hh,rx:3,fill:i===0?'#2563eb':'#16a34a'});el('text',{x:x+w/2,y:170-hh,'text-anchor':'middle','font-size':9,fill:'currentColor'}).textContent=Number(v.toPrecision(3));el('text',{x:x+w/2,y:192,'text-anchor':'middle','font-size':10,fill:'currentColor'}).textContent=labels[i]});out.append(svg);}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Means={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
