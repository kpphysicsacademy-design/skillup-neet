/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-probability-distribution","title":"Probability Distribution","chapter":"Probability","cards":[["Valid PMF","Every probability is nonnegative and their sum is exactly one."],["Normalization","For masses proportional to weights wᵢ, divide each by their positive total. For unknown k, solve the sum-to-one equation."],["CDF and intervals","F(t)=P(X≤t). For a<b, P(a<X≤b)=F(b)−F(a). The CDF is a nondecreasing right-continuous step function."]]}];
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
function build(id){if(id!=="class12-probability-distribution")throw Error('Unknown topic');return [{"q":"Weights 1 and 2 define a PMF. Probability of the first outcome?","o":["1/3","1/2","2/3","0"],"a":0,"why":"Divide by total weight."},{"q":"Masses k and 2k sum to one. Find k.","o":["1/2","1/3","1/4","1"],"a":1,"why":"Solve (n+1)k=1."},{"q":"Masses 2/10 and 7/10 leave what missing probability?","o":["0","2/10","1/10","9/10"],"a":2,"why":"Subtract the known sum from one."},{"q":"A proposed PMF contains −1/2. Is it valid?","o":["Yes","Only for positive X","Only for integer X","No"],"a":3,"why":"Masses cannot be negative."},{"q":"Uniform discrete X on 1 through 4. P(1<X≤2)?","o":["1/4","2/4","1/5","3/4"],"a":0,"why":"Count the included integers."},{"q":"Fair die with 6 faces. F(2)?","o":["1/6","2/6","3/6","1"],"a":1,"why":"Two faces are at most two."},{"q":"Weights 1 and 3 define a PMF. Probability of the first outcome?","o":["1/3","3/4","1/4","0"],"a":2,"why":"Divide by total weight."},{"q":"Masses k and 3k sum to one. Find k.","o":["1/3","1/5","1","1/4"],"a":3,"why":"Solve (n+1)k=1."},{"q":"Masses 3/10 and 6/10 leave what missing probability?","o":["1/10","0","2/10","9/10"],"a":0,"why":"Subtract the known sum from one."},{"q":"A proposed PMF contains −1/3. Is it valid?","o":["Yes","No","Only for positive X","Only for integer X"],"a":1,"why":"Masses cannot be negative."},{"q":"Uniform discrete X on 1 through 5. P(1<X≤3)?","o":["3/5","1/6","2/5","4/5"],"a":2,"why":"Count the included integers."},{"q":"Fair die with 7 faces. F(2)?","o":["1/7","3/7","1","2/7"],"a":3,"why":"Two faces are at most two."},{"q":"Weights 1 and 4 define a PMF. Probability of the first outcome?","o":["1/5","1/4","4/5","0"],"a":0,"why":"Divide by total weight."},{"q":"Masses k and 4k sum to one. Find k.","o":["1/4","1/5","1/6","1"],"a":1,"why":"Solve (n+1)k=1."},{"q":"Masses 4/10 and 5/10 leave what missing probability?","o":["0","2/10","1/10","9/10"],"a":2,"why":"Subtract the known sum from one."},{"q":"A proposed PMF contains −1/4. Is it valid?","o":["Yes","Only for positive X","Only for integer X","No"],"a":3,"why":"Masses cannot be negative."},{"q":"Uniform discrete X on 1 through 6. P(1<X≤4)?","o":["3/6","4/6","1/7","5/6"],"a":0,"why":"Count the included integers."},{"q":"Fair die with 8 faces. F(2)?","o":["1/8","2/8","3/8","1"],"a":1,"why":"Two faces are at most two."},{"q":"Weights 1 and 5 define a PMF. Probability of the first outcome?","o":["1/5","5/6","1/6","0"],"a":2,"why":"Divide by total weight."},{"q":"Masses k and 5k sum to one. Find k.","o":["1/5","1/7","1","1/6"],"a":3,"why":"Solve (n+1)k=1."},{"q":"Masses 5/10 and 4/10 leave what missing probability?","o":["1/10","0","2/10","9/10"],"a":0,"why":"Subtract the known sum from one."},{"q":"A proposed PMF contains −1/5. Is it valid?","o":["Yes","No","Only for positive X","Only for integer X"],"a":1,"why":"Masses cannot be negative."},{"q":"Uniform discrete X on 1 through 7. P(1<X≤5)?","o":["5/7","1/8","4/7","6/7"],"a":2,"why":"Count the included integers."},{"q":"Fair die with 9 faces. F(2)?","o":["1/9","3/9","1","2/9"],"a":3,"why":"Two faces are at most two."},{"q":"Weights 1 and 6 define a PMF. Probability of the first outcome?","o":["1/7","1/6","6/7","0"],"a":0,"why":"Divide by total weight."},{"q":"Masses k and 6k sum to one. Find k.","o":["1/6","1/7","1/8","1"],"a":1,"why":"Solve (n+1)k=1."},{"q":"Masses 6/10 and 3/10 leave what missing probability?","o":["0","2/10","1/10","9/10"],"a":2,"why":"Subtract the known sum from one."},{"q":"A proposed PMF contains −1/6. Is it valid?","o":["Yes","Only for positive X","Only for integer X","No"],"a":3,"why":"Masses cannot be negative."},{"q":"Uniform discrete X on 1 through 8. P(1<X≤6)?","o":["5/8","6/8","1/9","7/8"],"a":0,"why":"Count the included integers."},{"q":"Fair die with 10 faces. F(2)?","o":["1/10","2/10","3/10","1"],"a":1,"why":"Two faces are at most two."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Coins: head count','Dice: sum','Cards: rank','Balls: red indicator','Custom outcome mapping','Validate PMF / missing mass'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const defs=[[['Tosses',3],['Head weight',1],['Tail weight',1],['CDF threshold',2]],[['Sides',6],['Dice count',2],['CDF threshold',7]],[['CDF rank threshold',7]],[['Red balls',4],['Other balls',6],['CDF threshold',0]],[['Outcome 1 value',0],['Outcome 1 weight',2],['Outcome 2 value',1],['Outcome 2 weight',3],['Outcome 3 value',1],['Outcome 3 weight',5],['CDF threshold',0]],[['Common denominator',10],['Mass 0 numerator',2],['Mass 1 numerator',3],['Mass 2 numerator (−1 = missing)',-1],['CDF threshold',1]]][+mode.value];fields=defs.map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='1';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},v=fields.map(i=>Number(i.value)),m=+mode.value;if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isSafeInteger(z)&&Math.abs(z)<=10000)){line('Use integer inputs from −10000 to 10000.');return}const gcd=(a,b)=>b?gcd(b,a%b):a,frac=(a,b)=>{const g=gcd(a,b);return (a/g)+'/'+(b/g)},map=new Map(),add=(x,w)=>map.set(x,(map.get(x)||0n)+w),t=v[v.length-1];const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 200');svg.setAttribute('role','img');svg.setAttribute('aria-label','Probability distribution graph');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt!==undefined)z.textContent=txt;svg.append(z)}if(m===5){let [d,a,b,k]=v;if(d<=0||a<0||b<0||k< -1){line('Invalid probability inputs.');return}if(k===-1){k=d-a-b;line('Missing numerator = '+d+' − '+a+' − '+b+' = '+k)}if(k<0||a+b+k!==d){line('Invalid PMF: nonnegative masses must sum to one.');return}add(0,BigInt(a));add(1,BigInt(b));add(2,BigInt(k));line('Valid PMF.')}if(m===0||m===1){const [n,a,b]=m===0?v:[v[1],v[0],0];if(n<1||n>8||a<0||b<0||(m===0&&!a&&!b)||(m===1&&(a<2||a>20))){line('Use 1–8 trials, valid weights or 2–20 die sides.');return}let dist=new Map([[0,1n]]);for(let i=0;i<n;i++){const next=new Map();for(const [x,w] of dist){const choices=m===0?[[0,b],[1,a]]:Array.from({length:a},(_,j)=>[j+1,1]);for(const [y,k] of choices)next.set(x+y,(next.get(x+y)||0n)+w*BigInt(k))}dist=next}dist.forEach((w,x)=>add(x,w))}else if(m===2){for(let i=1;i<=13;i++)add(i,4n)}else if(m===3){if(v[0]<0||v[1]<0){line('Counts must be nonnegative.');return}add(1,BigInt(v[0]));add(0,BigInt(v[1]))}else if(m===4){for(let i=0;i<6;i+=2){if(v[i+1]<0){line('Weights must be nonnegative.');return}add(v[i],BigInt(v[i+1]))}}const rows=[...map].filter(([x,w])=>w>0n).sort((a,b)=>a[0]-b[0]),T=rows.reduce((s,r)=>s+r[1],0n);if(!T){line('Total weight must be positive.');return}line('Step 1: group outcomes by mapped value; support: '+rows.map(r=>r[0]).join(', '));line('Step 2: divide each weight by total '+T);const table=document.createElement('table');let cum=0n,F=0n,check=0;function row(items){const tr=document.createElement('tr');items.forEach(s=>{const td=document.createElement('td');td.textContent=s;td.style.padding='5px';tr.append(td)});table.append(tr)}row(['X','Weight','PMF','CDF']);rows.forEach(([x,w])=>{cum+=w;if(x<=t)F+=w;check+=Number(w)/Number(T);row([x,String(w),frac(w,T),frac(cum,T)])});out.append(table);line('Step 3: F('+t+') = '+frac(F,T)+' = '+Number(F)/Number(T));line('PMF sum check: '+check.toPrecision(10));const lower=t-1;const interval=rows.filter(([x])=>x>lower&&x<=t).reduce((s,[x,w])=>s+w,0n);line('Interval P('+lower+' < X ≤ '+t+') = '+frac(interval,T));const dx=300/rows.length;rows.forEach(([x,w],i)=>{const height=140*Number(w)/Number(T);el('rect',{x:20+i*dx,y:165-height,width:Math.max(1,dx*.7),height,fill:x<=t?'#16a34a':'#64748b'});if(rows.length<=20)el('text',{x:20+i*dx,y:182,fill:'currentColor','font-size':10},String(x))});out.append(svg);const graph=svg.cloneNode(false);graph.setAttribute('aria-label','CDF step graph');const lo=rows[0][0]-1,hi=rows[rows.length-1][0]+1,xx=x=>20+300*(x-lo)/(hi-lo),yy=w=>165-140*Number(w)/Number(T);let s=0n,path='M20 165';rows.forEach(([x,w])=>{path+=' H'+xx(x);s+=w;path+=' V'+yy(s)});path+=' H320';const curve=document.createElementNS(ns,'path');curve.setAttribute('d',path);curve.setAttribute('stroke','#2563eb');curve.setAttribute('stroke-width','2');curve.setAttribute('fill','none');graph.append(curve);out.append(graph);line('Green bars contribute to the CDF. Blue step graph shows cumulative mass.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Distribution={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
