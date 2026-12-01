/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-axiomatic-basics","title":"Axiomatic Basics of Probability","chapter":"Probability","cards":[["Probability axioms","Every event has nonnegative probability. P(S)=1. For pairwise disjoint events, probability of their union is the sum of their probabilities."],["Consequences","P(∅)=0; 0≤P(A)≤1; P(Aᶜ)=1−P(A). For disjoint A and B, P(A∪B)=P(A)+P(B)."],["Finite probability distributions","Assign nonnegative probabilities to individual outcomes with total one. Event probability is the sum of its outcome probabilities. Equal probabilities are a special case."]]}];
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
function build(id){if(id!=="class11-axiomatic-basics")throw Error('Unknown topic');return [{"q":"If P(A)=1/10, find P(A complement) as a percentage.","o":["91","90","92","93"],"a":1,"why":"Complement probabilities sum to one."},{"q":"Disjoint events have probabilities 1/20 and 3/20. Find union probability as a percentage.","o":["21","22","20","23"],"a":2,"why":"Add probabilities of disjoint events."},{"q":"Two outcomes have probabilities 1/10 and p. Find p as a percentage.","o":["91","92","93","90"],"a":3,"why":"Total probability must equal one."},{"q":"Among 6 equally likely outcomes, 1 belong to A. Find the numerator of P(A) when expressed with denominator 6.","o":["1","2","3","4"],"a":0,"why":"Count favorable outcomes."},{"q":"A sure event in a space of 3 outcomes has probability equal to what percentage?","o":["90","100","80","70"],"a":1,"why":"Normalization gives P(S)=1."},{"q":"An impossible event in a space of 4 outcomes has probability equal to what percentage?","o":["1","2","0","3"],"a":2,"why":"The empty event has probability zero."},{"q":"If P(A)=2/10, find P(A complement) as a percentage.","o":["81","82","80","83"],"a":2,"why":"Complement probabilities sum to one."},{"q":"Disjoint events have probabilities 2/20 and 3/20. Find union probability as a percentage.","o":["26","27","28","25"],"a":3,"why":"Add probabilities of disjoint events."},{"q":"Two outcomes have probabilities 2/10 and p. Find p as a percentage.","o":["80","81","82","83"],"a":0,"why":"Total probability must equal one."},{"q":"Among 7 equally likely outcomes, 2 belong to A. Find the numerator of P(A) when expressed with denominator 7.","o":["3","2","4","5"],"a":1,"why":"Count favorable outcomes."},{"q":"A sure event in a space of 4 outcomes has probability equal to what percentage?","o":["90","80","100","70"],"a":2,"why":"Normalization gives P(S)=1."},{"q":"An impossible event in a space of 5 outcomes has probability equal to what percentage?","o":["1","2","3","0"],"a":3,"why":"The empty event has probability zero."},{"q":"If P(A)=3/10, find P(A complement) as a percentage.","o":["71","72","73","70"],"a":3,"why":"Complement probabilities sum to one."},{"q":"Disjoint events have probabilities 3/20 and 3/20. Find union probability as a percentage.","o":["30","31","32","33"],"a":0,"why":"Add probabilities of disjoint events."},{"q":"Two outcomes have probabilities 3/10 and p. Find p as a percentage.","o":["71","70","72","73"],"a":1,"why":"Total probability must equal one."},{"q":"Among 8 equally likely outcomes, 3 belong to A. Find the numerator of P(A) when expressed with denominator 8.","o":["4","5","3","6"],"a":2,"why":"Count favorable outcomes."},{"q":"A sure event in a space of 5 outcomes has probability equal to what percentage?","o":["90","80","70","100"],"a":3,"why":"Normalization gives P(S)=1."},{"q":"An impossible event in a space of 6 outcomes has probability equal to what percentage?","o":["0","1","2","3"],"a":0,"why":"The empty event has probability zero."},{"q":"If P(A)=4/10, find P(A complement) as a percentage.","o":["60","61","62","63"],"a":0,"why":"Complement probabilities sum to one."},{"q":"Disjoint events have probabilities 4/20 and 3/20. Find union probability as a percentage.","o":["36","35","37","38"],"a":1,"why":"Add probabilities of disjoint events."},{"q":"Two outcomes have probabilities 4/10 and p. Find p as a percentage.","o":["61","62","60","63"],"a":2,"why":"Total probability must equal one."},{"q":"Among 9 equally likely outcomes, 4 belong to A. Find the numerator of P(A) when expressed with denominator 9.","o":["5","6","7","4"],"a":3,"why":"Count favorable outcomes."},{"q":"A sure event in a space of 6 outcomes has probability equal to what percentage?","o":["100","90","80","70"],"a":0,"why":"Normalization gives P(S)=1."},{"q":"An impossible event in a space of 7 outcomes has probability equal to what percentage?","o":["1","0","2","3"],"a":1,"why":"The empty event has probability zero."},{"q":"If P(A)=5/10, find P(A complement) as a percentage.","o":["51","50","52","53"],"a":1,"why":"Complement probabilities sum to one."},{"q":"Disjoint events have probabilities 5/20 and 3/20. Find union probability as a percentage.","o":["41","42","40","43"],"a":2,"why":"Add probabilities of disjoint events."},{"q":"Two outcomes have probabilities 5/10 and p. Find p as a percentage.","o":["51","52","53","50"],"a":3,"why":"Total probability must equal one."},{"q":"Among 10 equally likely outcomes, 5 belong to A. Find the numerator of P(A) when expressed with denominator 10.","o":["5","6","7","8"],"a":0,"why":"Count favorable outcomes."},{"q":"A sure event in a space of 7 outcomes has probability equal to what percentage?","o":["90","100","80","70"],"a":1,"why":"Normalization gives P(S)=1."},{"q":"An impossible event in a space of 8 outcomes has probability equal to what percentage?","o":["1","2","0","3"],"a":2,"why":"The empty event has probability zero."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Equally likely outcomes','Unequal probabilities','Custom distribution'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});const label=document.createElement('label'),input=document.createElement('textarea');label.textContent='Outcome probabilities (comma separated)';input.rows=3;label.append(input);root.append(label);const grid=document.createElement('div');root.append(grid);let A=new Set([0]),B=new Set([1]);const normalize=document.createElement('button');normalize.type='button';normalize.textContent='Normalize nonnegative weights';root.append(normalize);const fmt=x=>Number(x.toPrecision(9)).toString(),parse=()=>input.value.split(',').map(x=>x.trim()===''?NaN:Number(x));function render(){out.replaceChildren();grid.replaceChildren();const p=parse(),sum=p.reduce((a,b)=>a+b,0),add=s=>{const q=document.createElement('p');q.textContent=s;out.append(q)};if(p.length<1||p.length>20||p.some(x=>!Number.isFinite(x)||x<0||x>1)||Math.abs(sum-1)>1e-8){add('Invalid probability distribution: use 1–20 nonnegative probabilities no greater than one, summing to one. Total = '+sum);return}A=new Set([...A].filter(i=>i<p.length));B=new Set([...B].filter(i=>i<p.length));for(const [name,set] of [['A',A],['B',B]]){const row=document.createElement('div');row.textContent='Event '+name+' ';for(let i=0;i<p.length;i++){const b=document.createElement('button');b.type='button';b.textContent='ω'+(i+1);b.setAttribute('aria-pressed',String(set.has(i)));b.style.background=set.has(i)?'#dbeafe':'white';b.style.color='#111827';b.onclick=()=>{set.has(i)?set.delete(i):set.add(i);render()};row.append(b)}grid.append(row)}const prob=s=>[...s].reduce((v,i)=>v+p[i],0),I=new Set([...A].filter(i=>B.has(i))),U=new Set([...A,...B]),C=new Set(p.map((_,i)=>i).filter(i=>!A.has(i)));add('All probabilities nonnegative; Σp = '+fmt(sum)+'; P(S)=1; P(∅)=0.');add('P(A) = '+([...A].map(i=>fmt(p[i])).join(' + ')||'0')+' = '+fmt(prob(A)));add('P(B) = '+fmt(prob(B)));add('P(A complement) = 1 − P(A) = '+fmt(prob(C)));add('P(A ∩ B) = '+fmt(prob(I)));add('P(A ∪ B) = '+fmt(prob(U)));add(I.size===0?'Disjoint events: finite additivity gives '+fmt(prob(A))+' + '+fmt(prob(B))+' = '+fmt(prob(U)):'Events overlap; disjoint additivity does not apply.');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 220');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Probability distribution');const el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))q.setAttribute(k,v);svg.append(q);return q};const w=300/p.length;for(let i=0;i<p.length;i++){el('rect',{x:25+i*w,y:185-160*p[i],width:w-2,height:160*p[i],fill:A.has(i)?'#2563eb':'#94a3b8'});el('text',{x:25+(i+.5)*w,y:200,'font-size':9,'text-anchor':'middle',fill:'currentColor'}).textContent=i+1}out.append(svg);add('Blue bars belong to A; vertical scale is 0 to 1.');}normalize.onclick=()=>{const p=parse(),s=p.reduce((a,b)=>a+b,0);if(p.length<=20&&p.every(x=>Number.isFinite(x)&&x>=0)&&Number.isFinite(s)&&s>0)input.value=p.map(x=>x/s).join(', ');render()};modes.onchange=()=>{input.value=['0.25,0.25,0.25,0.25','0.1,0.2,0.3,0.4','0.15,0.35,0.5'][Number(modes.value)];A=new Set([0]);B=new Set([1]);render()};input.oninput=render;$('simCalculate').onclick=render;modes.onchange();}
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
w.SkillUpClass11Axiomatic={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
