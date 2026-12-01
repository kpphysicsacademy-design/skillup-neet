/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-coefficient-problems","title":"Coefficient Problems","chapter":"Binomial Theorem","cards":[["Exponent matching","In (ax^p+bx^q)^n, term r+1 has exponent pn+(q−p)r and coefficient C(n,r)a^(n−r)b^r. Solve for an integer r between 0 and n."],["Constant terms and negative powers","Set the exponent equal to zero for a term independent of x. Negative powers are allowed for x≠0. If p=q, all terms have the same exponent and their coefficients must be added."],["Coefficient equations","Match the desired exponent first, then equate the signed coefficient to the specified value. Check all admissible indices; different terms may share a coefficient."]]}];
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
function build(id){if(id!=="class11-coefficient-problems")throw Error('Unknown topic');return [{"q":"Find the coefficient of x² in (1+2x)^4.","o":["24","25","23","26"],"a":0,"why":"Use index 2 and multiply by 2²."},{"q":"Find the constant term of (x+1/x)^4.","o":["7","6","5","8"],"a":1,"why":"Set n−2r=0."},{"q":"Find the signed constant term of (x−1/x)^4.","o":["7","5","6","8"],"a":2,"why":"Use r=n/2 and sign (−1)^r."},{"q":"Find index r for the term independent of x in (x²+x⁻²)^4.","o":["3","1","4","2"],"a":3,"why":"Solve 2n−4r=0."},{"q":"Find the coefficient of x^0 in (x+1/x)^4.","o":["6","7","5","8"],"a":0,"why":"Solve n−2r=n−4."},{"q":"If the coefficient of x in (1+kx)^4 is 12, find k.","o":["4","3","2","5"],"a":1,"why":"The coefficient is nk."},{"q":"Find the coefficient of x² in (1+2x)^6.","o":["61","59","60","62"],"a":2,"why":"Use index 2 and multiply by 2²."},{"q":"Find the constant term of (x+1/x)^6.","o":["21","19","22","20"],"a":3,"why":"Set n−2r=0."},{"q":"Find the signed constant term of (x−1/x)^6.","o":["-20","-19","-21","-18"],"a":0,"why":"Use r=n/2 and sign (−1)^r."},{"q":"Find index r for the term independent of x in (x²+x⁻²)^6.","o":["4","3","2","5"],"a":1,"why":"Solve 2n−4r=0."},{"q":"Find the coefficient of x^2 in (x+1/x)^6.","o":["16","14","15","17"],"a":2,"why":"Solve n−2r=n−4."},{"q":"If the coefficient of x in (1+kx)^6 is 18, find k.","o":["4","2","5","3"],"a":3,"why":"The coefficient is nk."},{"q":"Find the coefficient of x² in (1+2x)^8.","o":["112","113","111","114"],"a":0,"why":"Use index 2 and multiply by 2²."},{"q":"Find the constant term of (x+1/x)^8.","o":["71","70","69","72"],"a":1,"why":"Set n−2r=0."},{"q":"Find the signed constant term of (x−1/x)^8.","o":["71","69","70","72"],"a":2,"why":"Use r=n/2 and sign (−1)^r."},{"q":"Find index r for the term independent of x in (x²+x⁻²)^8.","o":["5","3","6","4"],"a":3,"why":"Solve 2n−4r=0."},{"q":"Find the coefficient of x^4 in (x+1/x)^8.","o":["28","29","27","30"],"a":0,"why":"Solve n−2r=n−4."},{"q":"If the coefficient of x in (1+kx)^8 is 24, find k.","o":["4","3","2","5"],"a":1,"why":"The coefficient is nk."},{"q":"Find the coefficient of x² in (1+2x)^10.","o":["181","179","180","182"],"a":2,"why":"Use index 2 and multiply by 2²."},{"q":"Find the constant term of (x+1/x)^10.","o":["253","251","254","252"],"a":3,"why":"Set n−2r=0."},{"q":"Find the signed constant term of (x−1/x)^10.","o":["-252","-251","-253","-250"],"a":0,"why":"Use r=n/2 and sign (−1)^r."},{"q":"Find index r for the term independent of x in (x²+x⁻²)^10.","o":["6","5","4","7"],"a":1,"why":"Solve 2n−4r=0."},{"q":"Find the coefficient of x^6 in (x+1/x)^10.","o":["46","44","45","47"],"a":2,"why":"Solve n−2r=n−4."},{"q":"If the coefficient of x in (1+kx)^10 is 30, find k.","o":["4","2","5","3"],"a":3,"why":"The coefficient is nk."},{"q":"Find the coefficient of x² in (1+2x)^12.","o":["264","265","263","266"],"a":0,"why":"Use index 2 and multiply by 2²."},{"q":"Find the constant term of (x+1/x)^12.","o":["925","924","923","926"],"a":1,"why":"Set n−2r=0."},{"q":"Find the signed constant term of (x−1/x)^12.","o":["925","923","924","926"],"a":2,"why":"Use r=n/2 and sign (−1)^r."},{"q":"Find index r for the term independent of x in (x²+x⁻²)^12.","o":["7","5","8","6"],"a":3,"why":"Solve 2n−4r=0."},{"q":"Find the coefficient of x^8 in (x+1/x)^12.","o":["66","67","65","68"],"a":0,"why":"Solve n−2r=n−4."},{"q":"If the coefficient of x in (1+kx)^12 is 36, find k.","o":["4","3","2","5"],"a":1,"why":"The coefficient is nk."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Specific exponent / unknown index','Constant term','Coefficient equation: find matching indices'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max] of [['Power n',6,1,12],['Coefficient a',1,-10,10],['Exponent p',1,-5,5],['Coefficient b',1,-10,10],['Exponent q',-1,-5,5],['Target exponent',0,-60,60],['Target signed term coefficient',20,-1000000000000000,1000000000000000]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=min;input.max=max;input.step=1;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],C=(n,r)=>{let v=1;for(let i=1;i<=r;i++)v=v*(n-i+1)/i;return v};function calculate(){out.replaceChildren();const [n,a,p,b,q,t,c]=inputs.map(x=>Number(x.value)),m=Number(modes.value);root.children[5].hidden=m!==0;root.children[6].hidden=m!==2;if(inputs.slice(0,5).some(x=>!x.value.trim())||![n,a,p,b,q].every(Number.isInteger)||n<1||n>12||!a||!b||Math.abs(a)>10||Math.abs(b)>10||Math.abs(p)>5||Math.abs(q)>5||(m===0&&(!inputs[5].value.trim()||!Number.isInteger(t)||Math.abs(t)>60))||(m===2&&(!inputs[6].value.trim()||!Number.isSafeInteger(c)||Math.abs(c)>1000000000000000))){out.textContent='Enter valid integer inputs within the indicated ranges; a and b must be nonzero.';return}const target=m===1?0:t,terms=Array.from({length:n+1},(_,r)=>({r,exp:p*n+(q-p)*r,coef:BigInt(C(n,r))*BigInt(a)**BigInt(n-r)*BigInt(b)**BigInt(r)})),matches=terms.filter(z=>m===2?z.coef===BigInt(c):z.exp===target),add=(parent,s)=>{const p=document.createElement('p');p.textContent=s;p.style.overflowWrap='anywhere';parent.append(p)};add(out,'Expression: ('+a+'x^'+p+' + ('+b+')x^'+q+')^'+n);add(out,'Exponent = '+p*n+' + ('+(q-p)+')r');if(m!==2){add(out,'Solve '+p*n+' + ('+(q-p)+')r = '+target);add(out,p===q?'All terms have the same exponent. Combine matching coefficients.':'Candidate index r = '+(target-p*n)+' / '+(q-p)+' = '+(target-p*n)/(q-p));add(out,'Combined coefficient = '+matches.reduce((v,z)=>v+z.coef,0n))}else add(out,'Solve C(n,r) × a^(n−r) × b^r = '+c+' by checking all indices 0 through '+n);add(out,matches.length?'Matching term positions: '+matches.map(z=>z.r+1).join(', '):'No matching term.');const detail=document.createElement('div');detail.setAttribute('aria-live','polite');function select(z){detail.replaceChildren();add(detail,'T'+(z.r+1)+': r = '+z.r);add(detail,'Exponent = '+p+' × '+(n-z.r)+' + '+q+' × '+z.r+' = '+z.exp);add(detail,'Coefficient = '+C(n,z.r)+' × ('+a+')^'+(n-z.r)+' × ('+b+')^'+z.r+' = '+z.coef);add(detail,'Term = '+z.coef+'x^'+z.exp)}const list=document.createElement('div');list.style.display='flex';list.style.flexWrap='wrap';list.style.gap='6px';terms.forEach(z=>{const btn=document.createElement('button');btn.type='button';btn.textContent='T'+(z.r+1)+': '+z.coef+'x^'+z.exp;btn.style.border='1px solid #cbd5e1';btn.style.padding='6px';btn.style.borderRadius='5px';btn.style.overflowWrap='anywhere';if(matches.includes(z))btn.style.background='#dcfce7';btn.onclick=()=>select(z);list.append(btn)});out.append(list,detail);select(matches[0]||terms[0]);}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11CoefficientProblems={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
