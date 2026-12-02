/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-binomial-expansion-for-positive-integer-index","title":"Binomial Expansion for Positive Integer Index","chapter":"Binomial Theorem","cards":[["Binomial theorem","For positive integer n, (a+b)^n is the sum of C(n,r)a^(n−r)b^r for r=0 through n."],["Pascal's triangle","Row n gives the coefficients C(n,r). The edges are 1 and each interior entry is the sum of its two parents."],["Exponent patterns","The exponent of a decreases from n to 0 while that of b increases from 0 to n. Each term has total degree n and there are n+1 formal terms. For (ax+b)^n, the coefficient of x^(n−r) is C(n,r)a^(n−r)b^r. Repeated polynomial multiplication and direct numerical substitution provide independent checks."]]}];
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
function build(id){if(id!=="class11-binomial-expansion-for-positive-integer-index")throw Error('Unknown topic');return [{"q":"Find the coefficient of a^1b² in (a+b)^3.","o":["3","4","5","6"],"a":0,"why":"Choose two factors contributing b."},{"q":"How many terms are in the formal expansion of (a+b)^3?","o":["5","4","6","7"],"a":1,"why":"The index runs from zero to n."},{"q":"Find the sum of coefficients of (x+1)^3.","o":["9","10","8","11"],"a":2,"why":"Substitute x=1."},{"q":"Find the coefficient of x in (1+x)^3.","o":["4","5","6","3"],"a":3,"why":"The coefficient is nC1."},{"q":"Find the coefficient of x² in (1+2x)^3.","o":["12","13","14","15"],"a":0,"why":"Multiply nC2 by 2²."},{"q":"Find the exponent of a in term number 3 of (a+b)^3.","o":["2","1","3","4"],"a":1,"why":"The third term has index r=2."},{"q":"Find the coefficient of a^2b² in (a+b)^4.","o":["7","8","6","9"],"a":2,"why":"Choose two factors contributing b."},{"q":"How many terms are in the formal expansion of (a+b)^4?","o":["6","7","8","5"],"a":3,"why":"The index runs from zero to n."},{"q":"Find the sum of coefficients of (x+1)^4.","o":["16","17","18","19"],"a":0,"why":"Substitute x=1."},{"q":"Find the coefficient of x in (1+x)^4.","o":["5","4","6","7"],"a":1,"why":"The coefficient is nC1."},{"q":"Find the coefficient of x² in (1+2x)^4.","o":["25","26","24","27"],"a":2,"why":"Multiply nC2 by 2²."},{"q":"Find the exponent of a in term number 3 of (a+b)^4.","o":["3","4","5","2"],"a":3,"why":"The third term has index r=2."},{"q":"Find the coefficient of a^3b² in (a+b)^5.","o":["10","11","12","13"],"a":0,"why":"Choose two factors contributing b."},{"q":"How many terms are in the formal expansion of (a+b)^5?","o":["7","6","8","9"],"a":1,"why":"The index runs from zero to n."},{"q":"Find the sum of coefficients of (x+1)^5.","o":["33","34","32","35"],"a":2,"why":"Substitute x=1."},{"q":"Find the coefficient of x in (1+x)^5.","o":["6","7","8","5"],"a":3,"why":"The coefficient is nC1."},{"q":"Find the coefficient of x² in (1+2x)^5.","o":["40","41","42","43"],"a":0,"why":"Multiply nC2 by 2²."},{"q":"Find the exponent of a in term number 3 of (a+b)^5.","o":["4","3","5","6"],"a":1,"why":"The third term has index r=2."},{"q":"Find the coefficient of a^4b² in (a+b)^6.","o":["16","17","15","18"],"a":2,"why":"Choose two factors contributing b."},{"q":"How many terms are in the formal expansion of (a+b)^6?","o":["8","9","10","7"],"a":3,"why":"The index runs from zero to n."},{"q":"Find the sum of coefficients of (x+1)^6.","o":["64","65","66","67"],"a":0,"why":"Substitute x=1."},{"q":"Find the coefficient of x in (1+x)^6.","o":["7","6","8","9"],"a":1,"why":"The coefficient is nC1."},{"q":"Find the coefficient of x² in (1+2x)^6.","o":["61","62","60","63"],"a":2,"why":"Multiply nC2 by 2²."},{"q":"Find the exponent of a in term number 3 of (a+b)^6.","o":["5","6","7","4"],"a":3,"why":"The third term has index r=2."},{"q":"Find the coefficient of a^5b² in (a+b)^7.","o":["21","22","23","24"],"a":0,"why":"Choose two factors contributing b."},{"q":"How many terms are in the formal expansion of (a+b)^7?","o":["9","8","10","11"],"a":1,"why":"The index runs from zero to n."},{"q":"Find the sum of coefficients of (x+1)^7.","o":["129","130","128","131"],"a":2,"why":"Substitute x=1."},{"q":"Find the coefficient of x in (1+x)^7.","o":["8","9","10","7"],"a":3,"why":"The coefficient is nC1."},{"q":"Find the coefficient of x² in (1+2x)^7.","o":["84","85","86","87"],"a":0,"why":"Multiply nC2 by 2²."},{"q":"Find the exponent of a in term number 3 of (a+b)^7.","o":["6","5","7","8"],"a":1,"why":"The third term has index r=2."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Symbolic expansion','Numerical substitution','Polynomial expansion (ax+b)^n'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max] of [['Positive integer power n',5,1,12],['Value of a',2,-10,10],['Value of b',1,-10,10],['Substitution x',2,-10,10]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=min;input.max=max;input.step=1;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],C=(n,r)=>{let v=1;for(let i=1;i<=r;i++)v=v*(n-i+1)/i;return v};function calculate(){out.replaceChildren();const [n,a,b,x]=inputs.map(x=>Number(x.value)),m=Number(modes.value);root.children[1].hidden=root.children[2].hidden=m===0;root.children[3].hidden=m!==2;root.children[1].firstChild.textContent=m===2?'Coefficient a':'Value of a';if(!inputs[0].value.trim()||!Number.isInteger(n)||n<1||n>12||(m&&(!inputs[1].value.trim()||!inputs[2].value.trim()||![a,b].every(x=>Number.isInteger(x)&&Math.abs(x)<=10)))||(m===2&&(!inputs[3].value.trim()||!Number.isInteger(x)||Math.abs(x)>10))){out.textContent='Enter n from 1 to 12 and integer values from −10 to 10.';return}const pow=(s,k)=>k===0?'':k===1?s:s+'^'+k,term=r=>(C(n,r)===1?'':C(n,r))+pow('a',n-r)+pow('b',r),values=Array.from({length:n+1},(_,r)=>BigInt(C(n,r))*(BigInt(m===0?0:a)*BigInt(m===2?x:1))**BigInt(n-r)*BigInt(m===0?0:b)**BigInt(r));for(const s of ['(a+b)^'+n+' = '+Array.from({length:n+1},(_,r)=>term(r)).join(' + '),'Number of terms: '+(n+1),m?'Numerical expansion: '+values.join(' + ')+' = '+values.reduce((x,y)=>x+y,0n):'Select a coefficient in the final row to inspect its term.']){const p=document.createElement('p');p.textContent=s;p.style.overflowWrap='anywhere';out.append(p)}const add=s=>{const p=document.createElement('p');p.textContent=s;p.style.overflowWrap='anywhere';out.append(p)};let row=[1n];for(let i=0;i<n;i++){const next=Array(row.length+1).fill(0n);row.forEach((v,j)=>{next[j]+=v;next[j+1]+=v});row=next}add('Pascal recurrence versus formula: '+(row.every((v,j)=>v===BigInt(C(n,j)))?'consistent':'mismatch'));add('Coefficient sum: '+row.reduce((u,v)=>u+v,0n)+' = 2^'+n);if(m){const direct=(BigInt(a)*BigInt(m===2?x:1)+BigInt(b))**BigInt(n),sum=values.reduce((u,v)=>u+v,0n);add('Direct power: '+direct+'; expanded sum: '+sum+'; exact agreement: '+(direct===sum?'consistent':'mismatch'))}if(m===2){const A=BigInt(a),B=BigInt(b),coeff=Array.from({length:n+1},(_,j)=>BigInt(C(n,j))*A**BigInt(n-j)*B**BigInt(j));let product=[1n];for(let i=0;i<n;i++){const next=Array(product.length+1).fill(0n);product.forEach((v,j)=>{next[j]+=v*A;next[j+1]+=v*B});product=next}const pieces=[];coeff.forEach((v,j)=>{if(v===0n)return;const d=n-j,abs=v<0n?-v:v,body=(abs===1n&&d?'':String(abs))+(d===0?'':d===1?'x':'x^'+d);pieces.push((v<0n?' − ':pieces.length?' + ':'')+body)});add('Polynomial: ('+a+'x + ('+b+'))^'+n+' = '+(pieces.join('').trim()||'0'));add('Repeated polynomial multiplication: '+(product.every((v,j)=>v===coeff[j])?'all coefficients agree':'mismatch'));add('Substitution x = '+x)}const detail=document.createElement('p');detail.setAttribute('aria-live','polite');const triangle=document.createElement('div');triangle.style.overflowX='auto';function select(r){detail.textContent='Term '+(r+1)+': C('+n+','+r+') × a^'+(n-r)+' × b^'+r+' = '+term(r)+(m?' = '+values[r]:'')+'; exponent sum = '+n;triangle.querySelectorAll('button').forEach(x=>x.style.background=Number(x.dataset.index)===r?'#dcfce7':'')}for(let i=0;i<=n;i++){const row=document.createElement('div');row.style.display='flex';row.style.justifyContent='center';row.style.gap='3px';row.style.minWidth=(n+1)*42+'px';for(let j=0;j<=i;j++){const btn=document.createElement(i===n?'button':'span');btn.textContent=C(i,j);btn.style.minWidth='39px';btn.style.textAlign='center';btn.style.padding='5px 2px';btn.style.border='1px solid #cbd5e1';btn.style.borderRadius='5px';if(i===n){btn.type='button';btn.dataset.index=j;btn.onclick=()=>select(j);btn.setAttribute('aria-label','Term '+(j+1)+', coefficient '+C(i,j))}row.append(btn)}triangle.append(row)}out.append(triangle,detail);select(0);}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11BinomialExpansion={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
