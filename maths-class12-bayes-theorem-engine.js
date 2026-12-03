/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-bayes-theorem","title":"Bayes’ Theorem","chapter":"Probability","cards":[["Prior and likelihood","A prior P(H) describes a hypothesis before evidence. Likelihood P(E|H) describes evidence under that hypothesis."],["Evidence and posterior","For exhaustive disjoint hypotheses, P(E)=Σ P(Hᵢ)P(E|Hᵢ). If P(E)>0, posterior P(Hᵢ|E)=P(Hᵢ)P(E|Hᵢ)/P(E)."],["Screening and applications","Sensitivity is P(positive|condition); false negative rate is its complement. False positive rate is P(positive|no condition). Posterior depends on prevalence as well as test rates."]]}];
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
function build(id){if(id!=="class12-bayes-theorem")throw Error('Unknown topic');return [{"q":"Prior P(H)=2/10. Both hypotheses have likelihood 1/2. Posterior P(H|E)?","o":["2/10","3/10","1/10","1"],"a":0,"why":"Equal likelihoods leave the prior unchanged."},{"q":"Two equally likely machines have defect rates 2/10 and 1/10. Given a defect, probability it came from the first?","o":["1/3","2/3","2/4","1"],"a":1,"why":"Divide first joint contribution by total evidence."},{"q":"Three equally likely bags have red rates 2/10, 1/10, 2/10. Given red, probability first bag?","o":["1/5","2/6","2/5","3/5"],"a":2,"why":"Normalize the three likelihoods."},{"q":"Hypothetical sensitivity is 5/10. False negative rate?","o":["6/10","4/10","1","5/10"],"a":3,"why":"Subtract sensitivity from one."},{"q":"Hypothetical specificity is 5/10. False positive rate?","o":["5/10","6/10","4/10","1"],"a":0,"why":"Subtract specificity from one."},{"q":"P(H∩E)=2/100 and P(E)=10/100. Posterior?","o":["3/10","2/10","1/10","1"],"a":1,"why":"Divide joint probability by evidence."},{"q":"Prior P(H)=3/10. Both hypotheses have likelihood 1/2. Posterior P(H|E)?","o":["4/10","2/10","3/10","1"],"a":2,"why":"Equal likelihoods leave the prior unchanged."},{"q":"Two equally likely machines have defect rates 3/10 and 1/10. Given a defect, probability it came from the first?","o":["1/4","3/5","1","3/4"],"a":3,"why":"Divide first joint contribution by total evidence."},{"q":"Three equally likely bags have red rates 3/10, 1/10, 2/10. Given red, probability first bag?","o":["3/6","1/6","3/7","4/6"],"a":0,"why":"Normalize the three likelihoods."},{"q":"Hypothetical sensitivity is 6/10. False negative rate?","o":["5/10","4/10","3/10","1"],"a":1,"why":"Subtract sensitivity from one."},{"q":"Hypothetical specificity is 6/10. False positive rate?","o":["5/10","3/10","4/10","1"],"a":2,"why":"Subtract specificity from one."},{"q":"P(H∩E)=3/100 and P(E)=10/100. Posterior?","o":["4/10","2/10","1","3/10"],"a":3,"why":"Divide joint probability by evidence."},{"q":"Prior P(H)=4/10. Both hypotheses have likelihood 1/2. Posterior P(H|E)?","o":["4/10","5/10","3/10","1"],"a":0,"why":"Equal likelihoods leave the prior unchanged."},{"q":"Two equally likely machines have defect rates 4/10 and 1/10. Given a defect, probability it came from the first?","o":["1/5","4/5","4/6","1"],"a":1,"why":"Divide first joint contribution by total evidence."},{"q":"Three equally likely bags have red rates 4/10, 1/10, 2/10. Given red, probability first bag?","o":["1/7","4/8","4/7","5/7"],"a":2,"why":"Normalize the three likelihoods."},{"q":"Hypothetical sensitivity is 7/10. False negative rate?","o":["4/10","2/10","1","3/10"],"a":3,"why":"Subtract sensitivity from one."},{"q":"Hypothetical specificity is 7/10. False positive rate?","o":["3/10","4/10","2/10","1"],"a":0,"why":"Subtract specificity from one."},{"q":"P(H∩E)=4/100 and P(E)=10/100. Posterior?","o":["5/10","4/10","3/10","1"],"a":1,"why":"Divide joint probability by evidence."},{"q":"Prior P(H)=5/10. Both hypotheses have likelihood 1/2. Posterior P(H|E)?","o":["6/10","4/10","5/10","1"],"a":2,"why":"Equal likelihoods leave the prior unchanged."},{"q":"Two equally likely machines have defect rates 5/10 and 1/10. Given a defect, probability it came from the first?","o":["1/6","5/7","1","5/6"],"a":3,"why":"Divide first joint contribution by total evidence."},{"q":"Three equally likely bags have red rates 5/10, 1/10, 2/10. Given red, probability first bag?","o":["5/8","1/8","5/9","6/8"],"a":0,"why":"Normalize the three likelihoods."},{"q":"Hypothetical sensitivity is 8/10. False negative rate?","o":["3/10","2/10","1/10","1"],"a":1,"why":"Subtract sensitivity from one."},{"q":"Hypothetical specificity is 8/10. False positive rate?","o":["3/10","1/10","2/10","1"],"a":2,"why":"Subtract specificity from one."},{"q":"P(H∩E)=5/100 and P(E)=10/100. Posterior?","o":["6/10","4/10","1","5/10"],"a":3,"why":"Divide joint probability by evidence."},{"q":"Prior P(H)=6/10. Both hypotheses have likelihood 1/2. Posterior P(H|E)?","o":["6/10","7/10","5/10","1"],"a":0,"why":"Equal likelihoods leave the prior unchanged."},{"q":"Two equally likely machines have defect rates 6/10 and 1/10. Given a defect, probability it came from the first?","o":["1/7","6/7","6/8","1"],"a":1,"why":"Divide first joint contribution by total evidence."},{"q":"Three equally likely bags have red rates 6/10, 1/10, 2/10. Given red, probability first bag?","o":["1/9","6/10","6/9","7/9"],"a":2,"why":"Normalize the three likelihoods."},{"q":"Hypothetical sensitivity is 9/10. False negative rate?","o":["2/10","0/10","1","1/10"],"a":3,"why":"Subtract sensitivity from one."},{"q":"Hypothetical specificity is 9/10. False positive rate?","o":["1/10","2/10","0/10","1"],"a":0,"why":"Subtract specificity from one."},{"q":"P(H∩E)=6/100 and P(E)=10/100. Posterior?","o":["7/10","6/10","5/10","1"],"a":1,"why":"Divide joint probability by evidence."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Two hypotheses','Three hypotheses','Manufacturing defects','Multiple bags','Hypothetical medical screening'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=+mode.value,defs=[[[3,1,5],[7,2,5]],[[2,1,4],[3,2,5],[5,3,8]],[[60,2,100],[40,5,100]],[[1,3,8],[1,4,9],[1,2,7]],[[1,95,100],[99,5,100]]][m];fields=defs.flatMap(([w,a,b],i)=>[['Group '+(i+1)+' selection weight',w],['Event numerator '+(i+1),a],['Event denominator '+(i+1),b]]).map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='1';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isSafeInteger(z)&&z>=0&&z<=10000)){line('Use integer weights from 0 to 10000.');return}const groups=[];for(let i=0;i<v.length;i+=3)groups.push(v.slice(i,i+3));if(groups.some(([w,a,b])=>!b||a>b)){line('Each conditional rate needs 0 ≤ numerator ≤ positive denominator.');return}const T=groups.reduce((s,g)=>s+BigInt(g[0]),0n);if(!T){line('Selection weights must have positive sum.');return}const gcd=(a,b)=>b?gcd(b,a%b):a,reduce=(a,b)=>{const g=gcd(a,b);return [a/g,b/g]},frac=(a,b)=>reduce(a,b).join('/');let N=0n,D=1n,check=0;const joints=[];line('Step 1: mutually exclusive group labels form an exhaustive partition; normalize weights by '+T+'.');groups.forEach(([w,a,b],i)=>{const n=BigInt(w)*BigInt(a),d=T*BigInt(b);joints.push([n,d]);[N,D]=reduce(N*d+n*D,D*d);check+=w/Number(T)*a/b;line('Step '+(i+2)+': group '+(i+1)+': '+frac(BigInt(w),T)+' × '+frac(BigInt(a),BigInt(b))+' = '+frac(n,d)+(w===0?' (zero-weight group; conditional rate is only a model input)':''))});line('Add disjoint contributions: P(E) = '+frac(N,D));line('Complement = '+frac(D-N,D));if(N===0n)line('Posterior undefined: evidence probability is zero.');else{let sum=0;groups.forEach(([w,a,b],i)=>{const [n,d]=joints[i],pn=n*D,pd=d*N,decimal=Number(pn)/Number(pd);sum+=decimal;line('Posterior H'+(i+1)+' given E = '+frac(n,d)+' / '+frac(N,D)+' = '+frac(pn,pd)+' = '+decimal.toPrecision(8));line('Decimal Bayes check: '+(w/Number(T)*a/b/check).toPrecision(8))});line('Posterior sum check: '+sum.toPrecision(10))}if(+mode.value===4){const [,a,b]=groups[0], [,f,g]=groups[1];line('Sensitivity: '+frac(BigInt(a),BigInt(b))+'; false negative rate: '+frac(BigInt(b-a),BigInt(b)));line('False positive rate: '+frac(BigInt(f),BigInt(g))+'; specificity: '+frac(BigInt(g-f),BigInt(g)))}line('Decimal = '+(Number(N)/Number(D)).toPrecision(10)+'; weighted sum check = '+check.toPrecision(10));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 240');svg.setAttribute('role','img');svg.setAttribute('aria-label','Partition probability tree');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt!==undefined)z.textContent=txt;svg.append(z)}groups.forEach(([w,a,b],i)=>{const y=40+i*80;el('line',{x1:15,y1:120,x2:125,y2:y,stroke:'#64748b'});el('text',{x:55,y:(120+y)/2-4,fill:'currentColor','font-size':11},frac(BigInt(w),T));el('text',{x:125,y:y-4,fill:'currentColor','font-size':11},'G'+(i+1));[[a,y-20,'E','#16a34a'],[b-a,y+20,'Not E','#64748b']].forEach(([k,z,label,color])=>{el('line',{x1:140,y1:y,x2:260,y2:z,stroke:color,'stroke-width':2});el('text',{x:180,y:(y+z)/2-4,fill:'currentColor','font-size':10},frac(BigInt(k),BigInt(b)));el('text',{x:265,y:z+3,fill:'currentColor','font-size':10},label)})});out.append(svg);if(+mode.value===4)line('Illustrative mathematical screening model, not clinical advice.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Bayes={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
