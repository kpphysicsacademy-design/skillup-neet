/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-middle-term","title":"Middle Term","chapter":"Binomial Theorem","cards":[["Even powers","For even n there are n+1 terms, an odd number. The unique middle term has index r=n/2 and position r+1."],["Odd powers","For odd n there are n+1 terms, an even number. The two middle indices are (n−1)/2 and (n+1)/2; their binomial coefficients are equal by symmetry."],["Signed middle terms","Use T_(r+1)=C(n,r)(px)^(n−r)(±qy)^r. In a negative binomial the sign is negative for odd r and positive for even r. For (px+q)^n, set y=1; the middle positions remain unchanged. Equal middle binomial coefficients for odd n do not imply equal signed polynomial coefficients."]]}];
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
function build(id){if(id!=="class11-middle-term")throw Error('Unknown topic');return [{"q":"Which term is the middle term of (x+y)^4?","o":["3","4","2","5"],"a":0,"why":"Even n gives middle position n/2+1."},{"q":"What is the first middle term position of (x+y)^5?","o":["4","3","2","5"],"a":1,"why":"Odd n gives two middle positions (n+1)/2 and (n+3)/2."},{"q":"Find the coefficient of the middle term of (x+y)^4.","o":["7","5","6","8"],"a":2,"why":"Use the central binomial coefficient."},{"q":"Find the signed coefficient of the middle term of (x−y)^4.","o":["7","5","8","6"],"a":3,"why":"The sign is determined by the parity of r."},{"q":"Find the coefficient of the second middle term of (x+y)^5.","o":["10","11","9","12"],"a":0,"why":"Use index (n+1)/2 for the second middle term of an odd power."},{"q":"Find the coefficient of the middle term of (2x+y)^4.","o":["25","24","23","26"],"a":1,"why":"Multiply the central coefficient by 2 raised to n/2."},{"q":"Which term is the middle term of (x+y)^6?","o":["5","3","4","6"],"a":2,"why":"Even n gives middle position n/2+1."},{"q":"What is the first middle term position of (x+y)^7?","o":["5","3","6","4"],"a":3,"why":"Odd n gives two middle positions (n+1)/2 and (n+3)/2."},{"q":"Find the coefficient of the middle term of (x+y)^6.","o":["20","21","19","22"],"a":0,"why":"Use the central binomial coefficient."},{"q":"Find the signed coefficient of the middle term of (x−y)^6.","o":["-19","-20","-21","-18"],"a":1,"why":"The sign is determined by the parity of r."},{"q":"Find the coefficient of the second middle term of (x+y)^7.","o":["36","34","35","37"],"a":2,"why":"Use index (n+1)/2 for the second middle term of an odd power."},{"q":"Find the coefficient of the middle term of (2x+y)^6.","o":["161","159","162","160"],"a":3,"why":"Multiply the central coefficient by 2 raised to n/2."},{"q":"Which term is the middle term of (x+y)^8?","o":["5","6","4","7"],"a":0,"why":"Even n gives middle position n/2+1."},{"q":"What is the first middle term position of (x+y)^9?","o":["6","5","4","7"],"a":1,"why":"Odd n gives two middle positions (n+1)/2 and (n+3)/2."},{"q":"Find the coefficient of the middle term of (x+y)^8.","o":["71","69","70","72"],"a":2,"why":"Use the central binomial coefficient."},{"q":"Find the signed coefficient of the middle term of (x−y)^8.","o":["71","69","72","70"],"a":3,"why":"The sign is determined by the parity of r."},{"q":"Find the coefficient of the second middle term of (x+y)^9.","o":["126","127","125","128"],"a":0,"why":"Use index (n+1)/2 for the second middle term of an odd power."},{"q":"Find the coefficient of the middle term of (2x+y)^8.","o":["1121","1120","1119","1122"],"a":1,"why":"Multiply the central coefficient by 2 raised to n/2."},{"q":"Which term is the middle term of (x+y)^10?","o":["7","5","6","8"],"a":2,"why":"Even n gives middle position n/2+1."},{"q":"What is the first middle term position of (x+y)^11?","o":["7","5","8","6"],"a":3,"why":"Odd n gives two middle positions (n+1)/2 and (n+3)/2."},{"q":"Find the coefficient of the middle term of (x+y)^10.","o":["252","253","251","254"],"a":0,"why":"Use the central binomial coefficient."},{"q":"Find the signed coefficient of the middle term of (x−y)^10.","o":["-251","-252","-253","-250"],"a":1,"why":"The sign is determined by the parity of r."},{"q":"Find the coefficient of the second middle term of (x+y)^11.","o":["463","461","462","464"],"a":2,"why":"Use index (n+1)/2 for the second middle term of an odd power."},{"q":"Find the coefficient of the middle term of (2x+y)^10.","o":["8065","8063","8066","8064"],"a":3,"why":"Multiply the central coefficient by 2 raised to n/2."},{"q":"Which term is the middle term of (x+y)^12?","o":["7","8","6","9"],"a":0,"why":"Even n gives middle position n/2+1."},{"q":"What is the first middle term position of (x+y)^13?","o":["8","7","6","9"],"a":1,"why":"Odd n gives two middle positions (n+1)/2 and (n+3)/2."},{"q":"Find the coefficient of the middle term of (x+y)^12.","o":["925","923","924","926"],"a":2,"why":"Use the central binomial coefficient."},{"q":"Find the signed coefficient of the middle term of (x−y)^12.","o":["925","923","926","924"],"a":3,"why":"The sign is determined by the parity of r."},{"q":"Find the coefficient of the second middle term of (x+y)^13.","o":["1716","1717","1715","1718"],"a":0,"why":"Use index (n+1)/2 for the second middle term of an odd power."},{"q":"Find the coefficient of the middle term of (2x+y)^12.","o":["59137","59136","59135","59138"],"a":1,"why":"Multiply the central coefficient by 2 raised to n/2."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Positive binomial (px+qy)','Negative binomial (px−qy)','Polynomial (px+q)^n'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max] of [['Power n',5,1,12],['Coefficient p',2,1,10],['Coefficient q',3,-10,10],['Value of x',2,-10,10],['Value of y',1,-10,10]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=min;input.max=max;input.step=1;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],C=(n,r)=>{let v=1;for(let i=1;i<=r;i++)v=v*(n-i+1)/i;return v};function calculate(){out.replaceChildren();const [n,p,q,x,y]=inputs.map(x=>Number(x.value)),m=Number(modes.value);root.children[4].hidden=m===2;if(inputs.slice(0,m===2?4:5).some(x=>!x.value.trim())||![n,p,q,x,...(m===2?[]:[y])].every(Number.isInteger)||n<1||n>12||p<1||p>10||Math.abs(q)>10||Math.abs(x)>10||(m!==2&&Math.abs(y)>10)){out.textContent='Enter power 1 to 12, p from 1 to 10, and q and substitution values from −10 to 10.';return}const indices=n%2?[Math.floor(n/2),Math.ceil(n/2)]:[n/2],b=m===1?-Math.abs(q):m===0?Math.abs(q):q,coef=i=>BigInt(C(n,i))*BigInt(p)**BigInt(n-i)*BigInt(b)**BigInt(i),power=(s,j)=>j===0?'':j===1?s:s+'^'+j,term=i=>coef(i).toString()+power('x',n-i)+(m===2?'':power('y',i));const add=(parent,s)=>{const p=document.createElement('p');p.textContent=s;p.style.overflowWrap='anywhere';parent.append(p)};add(out,'Expression: ('+p+'x '+(b<0?'−':'+')+' '+Math.abs(b)+(m===2?'':'y')+')^'+n);add(out,'Total terms: '+(n+1)+'; '+(n%2?'odd power: two middle terms':'even power: one middle term'));add(out,'Middle positions: '+indices.map(i=>i+1).join(', '));const X=BigInt(x),Y=BigInt(m===2?1:y),numeric=i=>coef(i)*X**BigInt(n-i)*Y**BigInt(i);let row=[1n],product=[1n];const triangle=document.createElement('div');triangle.style.overflowX='auto';for(let j=0;j<=n;j++){const line=document.createElement('div');line.style.display='flex';line.style.justifyContent='center';line.style.minWidth=(n+1)*42+'px';line.style.gap='3px';row.forEach((v,i)=>{const cell=document.createElement('span');cell.textContent=String(v);cell.style.minWidth='39px';cell.style.textAlign='center';cell.style.padding='5px 2px';if(j===n&&indices.includes(i)){cell.style.background='#dcfce7';cell.style.color='#14532d';cell.style.fontWeight='bold'}line.append(cell)});triangle.append(line);if(j<n){const next=Array(row.length+1).fill(0n),prod=Array(product.length+1).fill(0n);row.forEach((v,i)=>{next[i]+=v;next[i+1]+=v});product.forEach((v,i)=>{prod[i]+=v*BigInt(p);prod[i+1]+=v*BigInt(b)});row=next;product=prod}}out.append(triangle);add(out,'Pascal recurrence: '+(row.every((v,i)=>v===BigInt(C(n,i)))?'all coefficients agree':'mismatch'));add(out,'Repeated multiplication: '+(product.every((v,i)=>v===coef(i))?'all signed coefficients agree':'mismatch'));const sum=Array.from({length:n+1},(_,i)=>numeric(i)).reduce((a,b)=>a+b,0n),direct=(BigInt(p)*X+BigInt(b)*Y)**BigInt(n);add(out,'Expanded sum = '+sum+'; direct power = '+direct+'; exact agreement: '+(sum===direct?'consistent':'mismatch'));const list=document.createElement('div');list.style.display='flex';list.style.flexWrap='wrap';list.style.gap='6px';const detail=document.createElement('div');detail.setAttribute('aria-live','polite');function select(i){detail.replaceChildren();add(detail,'Term '+(i+1)+': r = '+i);add(detail,'C('+n+','+i+') = '+C(n,i));add(detail,m===2?'Power of x: '+(n-i):'Powers of x and y: '+(n-i)+' and '+i);add(detail,'Signed coefficient: '+C(n,i)+' × '+p+'^'+(n-i)+' × ('+b+')^'+i+' = '+coef(i));add(detail,'T'+(i+1)+' = '+term(i));add(detail,'Numerical value = '+numeric(i));}for(let i=0;i<=n;i++){const btn=document.createElement('button');btn.type='button';btn.textContent='T'+(i+1);btn.style.border='1px solid #cbd5e1';btn.style.padding='6px';btn.style.borderRadius='5px';if(indices.includes(i))btn.style.background='#dcfce7';btn.onclick=()=>select(i);list.append(btn)}out.append(list);for(const i of indices)add(out,'Middle term T'+(i+1)+' = '+term(i));out.append(detail);select(indices[0]);}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11MiddleTerm={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
