/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-binomial-coefficients","title":"Binomial Coefficients","chapter":"Binomial Theorem","cards":[["Symmetry and Pascal's identity","C(n,r)=n!/(r!(n−r)!), with 0!=1. C(n,r)=C(n,n−r). For n≥1, C(n,r)=C(n−1,r−1)+C(n−1,r), with out-of-range coefficients zero."],["Successive ratios and maximum","C(n,r+1)/C(n,r)=(n−r)/(r+1). Maximum coefficients occur at the central index for even n and both central indices for odd n."],["Coefficient sums","For n≥1, the sum of all coefficients is 2^n. Substituting −1 gives alternating sum zero, so even-index and odd-index sums each equal 2^(n−1)."]]}];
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
function build(id){if(id!=="class11-binomial-coefficients")throw Error('Unknown topic');return [{"q":"Find the sum of all binomial coefficients in row 5.","o":["32","33","31","34"],"a":0,"why":"Substitute x=1 in (1+x)^n."},{"q":"Find the sum of coefficients with even indices in row 5.","o":["17","16","15","18"],"a":1,"why":"The alternating sum is zero, so even and odd sums are equal."},{"q":"Find the maximum binomial coefficient in row 5.","o":["11","9","10","12"],"a":2,"why":"Coefficients increase toward the centre and then decrease."},{"q":"Evaluate C(5,2)+C(5,3).","o":["21","19","22","20"],"a":3,"why":"Apply Pascal's identity."},{"q":"Find k other than 2 such that C(5,k)=C(5,2).","o":["3","4","2","5"],"a":0,"why":"Use symmetry."},{"q":"Evaluate C(5,2)/C(5,1).","o":["3","2","1","4"],"a":1,"why":"Successive ratio is (n−r)/(r+1), with r=1."},{"q":"Find the sum of all binomial coefficients in row 6.","o":["65","63","64","66"],"a":2,"why":"Substitute x=1 in (1+x)^n."},{"q":"Find the sum of coefficients with even indices in row 6.","o":["33","31","34","32"],"a":3,"why":"The alternating sum is zero, so even and odd sums are equal."},{"q":"Find the maximum binomial coefficient in row 6.","o":["20","21","19","22"],"a":0,"why":"Coefficients increase toward the centre and then decrease."},{"q":"Evaluate C(6,2)+C(6,3).","o":["36","35","34","37"],"a":1,"why":"Apply Pascal's identity."},{"q":"Find k other than 2 such that C(6,k)=C(6,2).","o":["5","3","4","6"],"a":2,"why":"Use symmetry."},{"q":"Evaluate C(6,2)/C(6,1).","o":["3.5","1.5","4.5","2.5"],"a":3,"why":"Successive ratio is (n−r)/(r+1), with r=1."},{"q":"Find the sum of all binomial coefficients in row 7.","o":["128","129","127","130"],"a":0,"why":"Substitute x=1 in (1+x)^n."},{"q":"Find the sum of coefficients with even indices in row 7.","o":["65","64","63","66"],"a":1,"why":"The alternating sum is zero, so even and odd sums are equal."},{"q":"Find the maximum binomial coefficient in row 7.","o":["36","34","35","37"],"a":2,"why":"Coefficients increase toward the centre and then decrease."},{"q":"Evaluate C(7,2)+C(7,3).","o":["57","55","58","56"],"a":3,"why":"Apply Pascal's identity."},{"q":"Find k other than 2 such that C(7,k)=C(7,2).","o":["5","6","4","7"],"a":0,"why":"Use symmetry."},{"q":"Evaluate C(7,2)/C(7,1).","o":["4","3","2","5"],"a":1,"why":"Successive ratio is (n−r)/(r+1), with r=1."},{"q":"Find the sum of all binomial coefficients in row 8.","o":["257","255","256","258"],"a":2,"why":"Substitute x=1 in (1+x)^n."},{"q":"Find the sum of coefficients with even indices in row 8.","o":["129","127","130","128"],"a":3,"why":"The alternating sum is zero, so even and odd sums are equal."},{"q":"Find the maximum binomial coefficient in row 8.","o":["70","71","69","72"],"a":0,"why":"Coefficients increase toward the centre and then decrease."},{"q":"Evaluate C(8,2)+C(8,3).","o":["85","84","83","86"],"a":1,"why":"Apply Pascal's identity."},{"q":"Find k other than 2 such that C(8,k)=C(8,2).","o":["7","5","6","8"],"a":2,"why":"Use symmetry."},{"q":"Evaluate C(8,2)/C(8,1).","o":["4.5","2.5","5.5","3.5"],"a":3,"why":"Successive ratio is (n−r)/(r+1), with r=1."},{"q":"Find the sum of all binomial coefficients in row 9.","o":["512","513","511","514"],"a":0,"why":"Substitute x=1 in (1+x)^n."},{"q":"Find the sum of coefficients with even indices in row 9.","o":["257","256","255","258"],"a":1,"why":"The alternating sum is zero, so even and odd sums are equal."},{"q":"Find the maximum binomial coefficient in row 9.","o":["127","125","126","128"],"a":2,"why":"Coefficients increase toward the centre and then decrease."},{"q":"Evaluate C(9,2)+C(9,3).","o":["121","119","122","120"],"a":3,"why":"Apply Pascal's identity."},{"q":"Find k other than 2 such that C(9,k)=C(9,2).","o":["7","8","6","9"],"a":0,"why":"Use symmetry."},{"q":"Evaluate C(9,2)/C(9,1).","o":["5","4","3","6"],"a":1,"why":"Successive ratio is (n−r)/(r+1), with r=1."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Symmetry and Pascal identity','Successive ratio','Maximum coefficients','Coefficient sums','Factorial calculation'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value] of [['Power n',6],['Index r',2]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=0;input.max=12;input.step=1;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],C=(n,r)=>{if(r<0||r>n)return 0;let v=1;for(let i=1;i<=r;i++)v=v*(n-i+1)/i;return v};function calculate(){out.replaceChildren();const [n,r]=inputs.map(x=>Number(x.value)),m=Number(modes.value);if(inputs.some(x=>!x.value.trim())||![n,r].every(Number.isInteger)||n<1||n>12||r<0||r>n){out.textContent='Enter n from 1 to 12 and index r from 0 to n.';return}const vals=Array.from({length:n+1},(_,i)=>C(n,i)),max=Math.max(...vals),peaks=vals.map((v,i)=>v===max?i:-1).filter(i=>i>=0),v=vals[r],add=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};add('C('+n+','+r+') = '+v);if(m===0){add('Symmetry: C('+n+','+(n-r)+') = '+v);add('Pascal identity: '+C(n-1,r-1)+' + '+C(n-1,r)+' = '+v)}if(m===1)add(r===n?'No next coefficient at the final index.':'C(n,r+1)/C(n,r) = ('+n+'−'+r+')/('+r+'+1) = '+(n-r)+'/'+(r+1)+' = '+vals[r+1]+'/'+v);if(m===2)add('Maximum coefficient '+max+' at indices '+peaks.join(', '));if(m===3){add('Total = 2^'+n+' = '+2**n);add('Even-index sum = odd-index sum = 2^'+(n-1)+' = '+2**(n-1));add('Alternating sum = 0')}const fact=k=>{let v=1n;for(let i=2;i<=k;i++)v*=BigInt(i);return v},exact=fact(n)/(fact(r)*fact(n-r));if(m===4)add(n+'! / ('+r+'! × '+(n-r)+'!) = '+fact(n)+' / '+(fact(r)*fact(n-r))+' = '+exact);let row=[1n];const triangle=document.createElement('div');triangle.style.overflowX='auto';for(let j=0;j<=n;j++){const line=document.createElement('div');line.style.display='flex';line.style.justifyContent='center';line.style.minWidth=(n+1)*42+'px';line.style.gap='3px';row.forEach((v,i)=>{const cell=document.createElement('button');cell.type='button';cell.textContent=String(v);cell.style.minWidth='39px';cell.style.padding='4px';cell.style.border='1px solid #cbd5e1';cell.style.borderRadius='4px';if(j===n&&i===r||m===0&&j===n-1&&(i===r||i===r-1)||m===2&&j===n&&peaks.includes(i)){cell.style.background='#dcfce7';cell.style.color='#14532d'}cell.onclick=()=>{if(j===0)return;inputs[0].value=j;inputs[1].value=i;calculate()};line.append(cell)});triangle.append(line);if(j<n){const next=Array(row.length+1).fill(0n);row.forEach((v,i)=>{next[i]+=v;next[i+1]+=v});row=next}}out.append(triangle);const total=row.reduce((a,b)=>a+b,0n),even=row.reduce((a,b,i)=>a+(i%2===0?b:0n),0n),odd=total-even;add('Exact factorial and Pascal recurrence agreement: '+(exact===row[r]&&row.every((v,i)=>v===BigInt(vals[i]))?'consistent':'mismatch'));add('Enumerated coefficient sums: total '+total+', even '+even+', odd '+odd+', alternating '+(even-odd));add('Sum identities: '+(total===2n**BigInt(n)&&even===odd?'consistent':'mismatch'));if(r<n)add('Ratio cross multiplication: '+(row[r+1]*BigInt(r+1)===row[r]*BigInt(n-r)?'consistent':'mismatch'));add('Symmetry: '+(row.every((v,i)=>v===row[n-i])?'consistent':'mismatch'));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 360 220');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Binomial coefficient distribution');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z};const w=330/(n+1);el('line',{x1:15,y1:185,x2:345,y2:185,stroke:'#94a3b8'});vals.forEach((v,i)=>{const x=15+i*w,hh=150*v/max;el('rect',{x:x+2,y:185-hh,width:w-4,height:hh,rx:3,fill:i===r?'#15803d':peaks.includes(i)?'#2563eb':'#94a3b8'});el('text',{x:x+w/2,y:180-hh,'text-anchor':'middle','font-size':9,fill:'currentColor'}).textContent=v;el('text',{x:x+w/2,y:201,'text-anchor':'middle','font-size':10,fill:'currentColor'}).textContent=i});out.append(svg);const list=document.createElement('div');list.style.display='flex';list.style.flexWrap='wrap';list.style.gap='6px';vals.forEach((v,i)=>{const btn=document.createElement('button');btn.type='button';btn.textContent='r='+i+': '+v;btn.style.border='1px solid #cbd5e1';btn.style.padding='6px';btn.style.borderRadius='5px';if(i===r)btn.style.background='#dcfce7';btn.onclick=()=>{inputs[1].value=i;calculate()};list.append(btn)});out.append(list);}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11BinomialCoefficients={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
