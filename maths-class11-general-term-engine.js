/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-general-term","title":"General Term","chapter":"Binomial Theorem","cards":[["General term formula","T_(r+1)=C(n,r)a^(n−r)b^r for 0≤r≤n. Term number k corresponds to r=k−1."],["Exponents and coefficients","The powers of a and b are n−r and r. For (pa+qb)^n, the signed coefficient is C(n,r)p^(n−r)q^r."],["Negative binomial expressions","In (a−b)^n, substitute −b for b. Odd r gives a negative sign and even r a positive sign. The first term has r=0. In (px^u+qx^v)^n, the exponent is u(n−r)+vr. Set it equal to the desired exponent, or zero for a constant term; combine coefficients if several terms share that exponent."]]}];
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
function build(id){if(id!=="class11-general-term")throw Error('Unknown topic');return [{"q":"Find the coefficient of the third term of (a+b)^4.","o":["6","7","5","8"],"a":0,"why":"The third term has r=2."},{"q":"Find the exponent of x in the fourth term of (x+y)^4.","o":["2","1","0","3"],"a":1,"why":"The fourth term has r=3 and exponent n−r."},{"q":"Find the signed coefficient of the fourth term of (x−y)^4.","o":["-3","-5","-4","-2"],"a":2,"why":"The sign is (−1)^3."},{"q":"Which term contains y² in (x+y)^4?","o":["4","2","5","3"],"a":3,"why":"The term number is r+1."},{"q":"Find the coefficient of x² in (1+2x)^4.","o":["24","25","23","26"],"a":0,"why":"Multiply the binomial coefficient by 2²."},{"q":"Find the signed coefficient of x in (1−3x)^4.","o":["-11","-12","-13","-10"],"a":1,"why":"Use r=1 and the factor −3."},{"q":"Find the coefficient of the third term of (a+b)^5.","o":["11","9","10","12"],"a":2,"why":"The third term has r=2."},{"q":"Find the exponent of x in the fourth term of (x+y)^5.","o":["3","1","4","2"],"a":3,"why":"The fourth term has r=3 and exponent n−r."},{"q":"Find the signed coefficient of the fourth term of (x−y)^5.","o":["-10","-9","-11","-8"],"a":0,"why":"The sign is (−1)^3."},{"q":"Which term contains y² in (x+y)^5?","o":["4","3","2","5"],"a":1,"why":"The term number is r+1."},{"q":"Find the coefficient of x² in (1+2x)^5.","o":["41","39","40","42"],"a":2,"why":"Multiply the binomial coefficient by 2²."},{"q":"Find the signed coefficient of x in (1−3x)^5.","o":["-14","-16","-13","-15"],"a":3,"why":"Use r=1 and the factor −3."},{"q":"Find the coefficient of the third term of (a+b)^6.","o":["15","16","14","17"],"a":0,"why":"The third term has r=2."},{"q":"Find the exponent of x in the fourth term of (x+y)^6.","o":["4","3","2","5"],"a":1,"why":"The fourth term has r=3 and exponent n−r."},{"q":"Find the signed coefficient of the fourth term of (x−y)^6.","o":["-19","-21","-20","-18"],"a":2,"why":"The sign is (−1)^3."},{"q":"Which term contains y² in (x+y)^6?","o":["4","2","5","3"],"a":3,"why":"The term number is r+1."},{"q":"Find the coefficient of x² in (1+2x)^6.","o":["60","61","59","62"],"a":0,"why":"Multiply the binomial coefficient by 2²."},{"q":"Find the signed coefficient of x in (1−3x)^6.","o":["-17","-18","-19","-16"],"a":1,"why":"Use r=1 and the factor −3."},{"q":"Find the coefficient of the third term of (a+b)^7.","o":["22","20","21","23"],"a":2,"why":"The third term has r=2."},{"q":"Find the exponent of x in the fourth term of (x+y)^7.","o":["5","3","6","4"],"a":3,"why":"The fourth term has r=3 and exponent n−r."},{"q":"Find the signed coefficient of the fourth term of (x−y)^7.","o":["-35","-34","-36","-33"],"a":0,"why":"The sign is (−1)^3."},{"q":"Which term contains y² in (x+y)^7?","o":["4","3","2","5"],"a":1,"why":"The term number is r+1."},{"q":"Find the coefficient of x² in (1+2x)^7.","o":["85","83","84","86"],"a":2,"why":"Multiply the binomial coefficient by 2²."},{"q":"Find the signed coefficient of x in (1−3x)^7.","o":["-20","-22","-19","-21"],"a":3,"why":"Use r=1 and the factor −3."},{"q":"Find the coefficient of the third term of (a+b)^8.","o":["28","29","27","30"],"a":0,"why":"The third term has r=2."},{"q":"Find the exponent of x in the fourth term of (x+y)^8.","o":["6","5","4","7"],"a":1,"why":"The fourth term has r=3 and exponent n−r."},{"q":"Find the signed coefficient of the fourth term of (x−y)^8.","o":["-55","-57","-56","-54"],"a":2,"why":"The sign is (−1)^3."},{"q":"Which term contains y² in (x+y)^8?","o":["4","2","5","3"],"a":3,"why":"The term number is r+1."},{"q":"Find the coefficient of x² in (1+2x)^8.","o":["112","113","111","114"],"a":0,"why":"Multiply the binomial coefficient by 2²."},{"q":"Find the signed coefficient of x in (1−3x)^8.","o":["-23","-24","-25","-22"],"a":1,"why":"Use r=1 and the factor −3."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Positive binomial (px+qy)','Negative binomial (px−qy)','Polynomial (px+q)','Extract specific power of x','Constant term of Laurent binomial'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max] of [['Power n',5,1,12],['Term number k',3,1,13],['Coefficient p',2,1,10],['Coefficient q',3,-10,10],['Value of x',2,-10,10],['Value of y',1,-10,10],['First exponent u',1,-6,6],['Second exponent v',-1,-6,6],['Target exponent',0,-72,72]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=min;input.max=max;input.step=1;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],C=(n,r)=>{let v=1n;for(let i=1;i<=r;i++)v=v*BigInt(n-i+1)/BigInt(i);return v},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a),rat=(a,b=1n)=>{if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]},mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),pow=(a,n)=>n<0?pow([a[1],a[0]],-n):rat(a[0]**BigInt(n),a[1]**BigInt(n)),fmt=a=>a[1]===1n?String(a[0]):a[0]+'/'+a[1];function calculate(){out.replaceChildren();const m=Number(modes.value),[n,k,p,q,x,y,u0,v0,target0]=inputs.map(x=>Number(x.value)),u=m>=3?u0:1,v=m>=3?v0:0,target=m===4?0:target0,b=m===1?-Math.abs(q):m===0?Math.abs(q):q;const active=[0,2,3,4,...(m<3?[1]:[]),...(m<2?[5]:[]),...(m>=3?[6,7]:[]),...(m===3?[8]:[])];inputs.forEach((z,i)=>z.parentElement.hidden=!active.includes(i));if(active.some(i=>!inputs[i].value.trim()||!Number.isInteger(Number(inputs[i].value))||Number(inputs[i].value)<Number(inputs[i].min)||Number(inputs[i].value)>Number(inputs[i].max))||(m<3&&k>n+1)){out.textContent='Enter integers within the indicated ranges; term number must not exceed n+1.';return}const line=s=>{const p=document.createElement('p');p.textContent=s;p.style.overflowWrap='anywhere';out.append(p)},coef=i=>C(n,i)*BigInt(p)**BigInt(n-i)*BigInt(b)**BigInt(i),exponent=i=>u*(n-i)+v*i,power=(s,j)=>j===0?'':j===1?s:s+'^'+j,term=i=>String(coef(i))+(m<2?power('x',n-i)+power('y',i):power('x',exponent(i)));line('Expression: '+(m<2?'('+p+'x + ('+b+')y)^'+n:'('+p+'x^'+u+' + ('+b+')x^'+v+')^'+n));let matches=m<3?[k-1]:Array.from({length:n+1},(_,i)=>i).filter(i=>exponent(i)===target);if(!matches.length)line('No term has exponent '+target+'.');for(const r of matches){line('T'+(r+1)+': r = '+r+'; C('+n+','+r+') = '+C(n,r)+'; signed coefficient = '+coef(r)+'; term = '+term(r))}if(m>=3)line('Combined coefficient of x^'+target+': '+matches.reduce((a,i)=>a+coef(i),0n));let poly=new Map([[0,1n]]);if(m>=2){for(let j=0;j<n;j++){const next=new Map();for(const [d,c] of poly){next.set(d+u,(next.get(d+u)||0n)+c*BigInt(p));next.set(d+v,(next.get(d+v)||0n)+c*BigInt(b))}poly=next}const expected=new Map();for(let i=0;i<=n;i++){const d=exponent(i);expected.set(d,(expected.get(d)||0n)+coef(i))}line('Independent repeated multiplication: '+([...expected].every(([d,c])=>poly.get(d)===c)&&poly.size===expected.size?'all coefficients agree':'mismatch'));}if(x===0&&m>=3&&(u<0||v<0)){line('Numerical substitution undefined: negative powers require x ≠ 0.')}else{const X=[BigInt(x),1n],Y=[BigInt(y),1n],A=mul([BigInt(p),1n],m<2?X:pow(X,u)),B=mul([BigInt(b),1n],m<2?Y:pow(X,v)),values=Array.from({length:n+1},(_,i)=>mul([C(n,i),1n],mul(pow(A,n-i),pow(B,i)))),sum=values.reduce(add,[0n,1n]),direct=pow(add(A,B),n);line('Expanded sum = '+fmt(sum)+'; direct power = '+fmt(direct)+'; exact agreement: '+(sum[0]===direct[0]&&sum[1]===direct[1]?'consistent':'mismatch'));for(const i of matches)line('Numerical T'+(i+1)+' = '+fmt(values[i]))}const list=document.createElement('div');list.style.display='flex';list.style.flexWrap='wrap';list.style.gap='6px';for(let i=0;i<=n;i++){const btn=document.createElement('button');btn.type='button';btn.textContent='T'+(i+1)+': '+term(i);btn.style.border='1px solid #cbd5e1';btn.style.padding='6px';btn.style.borderRadius='5px';btn.style.overflowWrap='anywhere';if(matches.includes(i))btn.style.background='#dcfce7';btn.onclick=()=>{if(m<3)inputs[1].value=i+1;else{modes.value='3';inputs[8].value=exponent(i)}calculate()};list.append(btn)}out.append(list)}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11GeneralTerm={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
