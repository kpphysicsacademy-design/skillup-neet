/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-binomial-distribution","title":"Binomial Distribution","chapter":"Probability","cards":[["Binomial probability","For n independent trials with constant success probability p, P(X=k)=C(n,k)p^k(1−p)^(n−k)."],["Cumulative and complementary probabilities","Add masses for at most or at least events. P(X≥k)=1−P(X≤k−1)."],["Moments and shape","Mean np, variance np(1−p), SD √variance. For 0<p<1 the mode is floor((n+1)p), with two adjacent modes if (n+1)p is integral. At p=1/2 the distribution is symmetric."]]}];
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
function build(id){if(id!=="class12-binomial-distribution")throw Error('Unknown topic');return [{"q":"For 3 fair coin tosses, probability of exactly one head?","o":["3/8","1/8","4/8","2/8"],"a":0,"why":"Choose the position of the head."},{"q":"For 3 fair coin tosses, probability of at least one head?","o":["1/8","7/8","6/8","1"],"a":1,"why":"Subtract the probability of zero heads."},{"q":"For 3 fair coin tosses, probability of at most one head?","o":["3/8","1/8","4/8","5/8"],"a":2,"why":"Add zero and one head probabilities."},{"q":"X is binomial with n=3, p=1/2. Mean?","o":["3/4","3/3","0","3/2"],"a":3,"why":"Mean is np."},{"q":"X is binomial with n=3, p=1/2. Variance?","o":["3/4","3/2","3/8","0"],"a":0,"why":"Variance is npq."},{"q":"X is binomial with n=3, p=1/2. Standard deviation?","o":["√3/4","√3/2","3/2","0"],"a":1,"why":"Take the square root of n/4."},{"q":"For 4 fair coin tosses, probability of exactly one head?","o":["1/16","5/16","4/16","3/16"],"a":2,"why":"Choose the position of the head."},{"q":"For 4 fair coin tosses, probability of at least one head?","o":["1/16","14/16","1","15/16"],"a":3,"why":"Subtract the probability of zero heads."},{"q":"For 4 fair coin tosses, probability of at most one head?","o":["5/16","4/16","1/16","6/16"],"a":0,"why":"Add zero and one head probabilities."},{"q":"X is binomial with n=4, p=1/2. Mean?","o":["4/4","4/2","4/3","0"],"a":1,"why":"Mean is np."},{"q":"X is binomial with n=4, p=1/2. Variance?","o":["4/2","4/8","4/4","0"],"a":2,"why":"Variance is npq."},{"q":"X is binomial with n=4, p=1/2. Standard deviation?","o":["√4/4","4/2","0","√4/2"],"a":3,"why":"Take the square root of n/4."},{"q":"For 5 fair coin tosses, probability of exactly one head?","o":["5/32","1/32","6/32","4/32"],"a":0,"why":"Choose the position of the head."},{"q":"For 5 fair coin tosses, probability of at least one head?","o":["1/32","31/32","30/32","1"],"a":1,"why":"Subtract the probability of zero heads."},{"q":"For 5 fair coin tosses, probability of at most one head?","o":["5/32","1/32","6/32","7/32"],"a":2,"why":"Add zero and one head probabilities."},{"q":"X is binomial with n=5, p=1/2. Mean?","o":["5/4","5/3","0","5/2"],"a":3,"why":"Mean is np."},{"q":"X is binomial with n=5, p=1/2. Variance?","o":["5/4","5/2","5/8","0"],"a":0,"why":"Variance is npq."},{"q":"X is binomial with n=5, p=1/2. Standard deviation?","o":["√5/4","√5/2","5/2","0"],"a":1,"why":"Take the square root of n/4."},{"q":"For 6 fair coin tosses, probability of exactly one head?","o":["1/64","7/64","6/64","5/64"],"a":2,"why":"Choose the position of the head."},{"q":"For 6 fair coin tosses, probability of at least one head?","o":["1/64","62/64","1","63/64"],"a":3,"why":"Subtract the probability of zero heads."},{"q":"For 6 fair coin tosses, probability of at most one head?","o":["7/64","6/64","1/64","8/64"],"a":0,"why":"Add zero and one head probabilities."},{"q":"X is binomial with n=6, p=1/2. Mean?","o":["6/4","6/2","6/3","0"],"a":1,"why":"Mean is np."},{"q":"X is binomial with n=6, p=1/2. Variance?","o":["6/2","6/8","6/4","0"],"a":2,"why":"Variance is npq."},{"q":"X is binomial with n=6, p=1/2. Standard deviation?","o":["√6/4","6/2","0","√6/2"],"a":3,"why":"Take the square root of n/4."},{"q":"For 7 fair coin tosses, probability of exactly one head?","o":["7/128","1/128","8/128","6/128"],"a":0,"why":"Choose the position of the head."},{"q":"For 7 fair coin tosses, probability of at least one head?","o":["1/128","127/128","126/128","1"],"a":1,"why":"Subtract the probability of zero heads."},{"q":"For 7 fair coin tosses, probability of at most one head?","o":["7/128","1/128","8/128","9/128"],"a":2,"why":"Add zero and one head probabilities."},{"q":"X is binomial with n=7, p=1/2. Mean?","o":["7/4","7/3","0","7/2"],"a":3,"why":"Mean is np."},{"q":"X is binomial with n=7, p=1/2. Variance?","o":["7/4","7/2","7/8","0"],"a":0,"why":"Variance is npq."},{"q":"X is binomial with n=7, p=1/2. Standard deviation?","o":["√7/4","√7/2","7/2","0"],"a":1,"why":"Take the square root of n/4."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');mode.replaceChildren();['Single trial','Binomial success count','Coins','Dice','Manufacturing defects'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=+mode.value;fields=[['Trials',m===0?1:4],['Success weight',[1,3,1,1,2][m]],['Failure weight',[1,7,1,5,98][m]],['Target successes',1]].map(([name,v],j)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='1';i.value=v;i.disabled=m===0&&j===0;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},v=fields.map(i=>Number(i.value)),[n,a,b,k]=v;if(fields.some(i=>!i.value.trim())||!v.every(Number.isSafeInteger)||n<1||n>20||a<0||b<0||a>10000||b>10000||a+b===0||k<0||k>n){line('Use 1–20 trials, nonnegative integer weights up to 10000, and target successes from 0 to n.');return}const A=BigInt(a),B=BigInt(b),T=A+B,D=T**BigInt(n),gcd=(x,y)=>y?gcd(y,x%y):x,frac=(x,y)=>{const g=gcd(x,y);return (x/g)+'/'+(y/g)},choose=(n,k)=>{let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z};const rows=Array.from({length:n+1},(_,j)=>choose(n,j)*A**BigInt(j)*B**BigInt(n-j));line('Step 1: p = '+frac(A,T)+'; q = '+frac(B,T)+'; independent trials with constant p.');line('Step 2: a specified sequence of '+k+' successes has probability '+frac(A**BigInt(k)*B**BigInt(n-k),D));line('Step 3: multiply by '+choose(n,k)+' possible sequences: P(X='+k+') = '+frac(rows[k],D));line('Expected successes = '+frac(BigInt(n)*A,T)+'; variance = '+frac(BigInt(n)*A*B,T*T));line('Exact normalization check: '+frac(rows.reduce((s,w)=>s+w,0n),D));const p=a/(a+b),q=1-p;line('Numerical check: '+(Number(choose(n,k))*p**k*q**(n-k)).toPrecision(10));const le=rows.slice(0,k+1).reduce((s,w)=>s+w,0n),ge=rows.slice(k).reduce((s,w)=>s+w,0n),max=rows.reduce((s,w)=>w>s?w:s,0n);line('At most '+k+': '+frac(le,D));line('At least '+k+': '+frac(ge,D));line('Complement P(X>'+k+') = '+frac(D-le,D));line('Standard deviation = √('+frac(BigInt(n)*A*B,T*T)+') ≈ '+Math.sqrt(n*p*q));line('Mode(s): '+rows.map((w,j)=>w===max?j:null).filter(j=>j!==null).join(', '));line('Symmetric about n/2: '+(A===B?'yes':'no'));line('Cumulative numerical check: '+rows.slice(0,k+1).reduce((s,w,j)=>s+Number(choose(n,j))*p**j*q**(n-j),0));const table=document.createElement('table');let cumulative=0n;rows.forEach((w,j)=>{const tr=document.createElement('tr');[j,frac(w,D),(Number(w)/Number(D)).toPrecision(6),frac(cumulative+=w,D)].forEach(s=>{const td=document.createElement('td');td.textContent=s;td.style.padding='4px';tr.append(td)});table.append(tr)});line('Table columns: successes, exact PMF, decimal PMF, exact CDF');out.append(table);const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 330');svg.setAttribute('role','img');svg.setAttribute('aria-label','Success count distribution and probability tree');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt!==undefined)z.textContent=txt;svg.append(z)}const dx=300/rows.length;rows.forEach((w,j)=>{const ht=120*Number(w)/Number(D);el('rect',{x:20+j*dx,y:140-ht,width:dx*.75,height:ht,fill:j===k?'#16a34a':'#64748b'});el('text',{x:20+j*dx,y:155,fill:'currentColor','font-size':10},j)});el('text',{x:20,y:180,fill:'currentColor','font-size':11},'Probability tree (first '+Math.min(n,2)+' trials)');function branch(x,y,z,w,label,color){el('line',{x1:x,y1:y,x2:z,y2:w,stroke:color,'stroke-width':2});el('text',{x:(x+z)/2,y:(y+w)/2-5,fill:'currentColor','font-size':10},label)}branch(15,250,120,215,frac(A,T),'#16a34a');branch(15,250,120,285,frac(B,T),'#64748b');el('text',{x:125,y:215,fill:'currentColor','font-size':10},'S');el('text',{x:125,y:285,fill:'currentColor','font-size':10},'F');if(n>1){[215,285].forEach(y=>{branch(140,y,280,y-17,frac(A,T),'#16a34a');branch(140,y,280,y+17,frac(B,T),'#64748b')})}out.append(svg);const graph=svg.cloneNode(false);graph.setAttribute('viewBox','0 0 340 190');graph.setAttribute('aria-label','Cumulative probability step graph');let sum=0n,path='M10 160';rows.forEach((w,j)=>{path+=' H'+(20+j*dx);sum+=w;path+=' V'+(160-140*Number(sum)/Number(D))});path+=' H330';const curve=document.createElementNS(ns,'path');curve.setAttribute('d',path);curve.setAttribute('fill','none');curve.setAttribute('stroke','#2563eb');curve.setAttribute('stroke-width','3');graph.append(curve);out.append(graph)}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Binomial={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
