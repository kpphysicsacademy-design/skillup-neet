/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-multiplication-theorem-of-probability","title":"Multiplication Theorem of Probability","chapter":"Probability","cards":[["Two events","P(A∩B)=P(A)P(B|A), when P(A)>0. For independent events, P(B|A)=P(B)."],["Three events","P(A∩B∩C)=P(A)P(B|A)P(C|A∩B). Multiply along a tree path."],["Successive draws","Replacement restores the original composition; without replacement the remaining counts change. Use conditional factors at each draw."]]}];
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
function build(id){if(id!=="class12-multiplication-theorem-of-probability")throw Error('Unknown topic');return [{"q":"P(A)=2/10 and P(B|A)=1/2. Joint probability as a fraction with denominator 20?","o":["2/20","3/20","12/20","4/20"],"a":0,"why":"Multiply the two probabilities."},{"q":"Three independent events each have probability 1/2. Joint probability?","o":["1/4","1/8","1/2","1/9"],"a":1,"why":"Multiply all three factors."},{"q":"A bag contains 2 red and 7 blue balls. Two red draws without replacement: numerator over (9)(8)?","o":["4","6","2","0"],"a":2,"why":"Red count decreases by one."},{"q":"Two red draws with replacement from 2 red and 7 blue balls: numerator over (9)²?","o":["2","6","0","4"],"a":3,"why":"The red count stays unchanged."},{"q":"Two independent fair 6-sided dice: probability both show 1?","o":["1/36","1/6","1/37","0"],"a":0,"why":"Multiply independent face probabilities."},{"q":"P(A)=1/2, P(B|A)=1/3, P(C|A∩B)=1/5. Joint probability?","o":["1/6","1/30","1/10","1/31"],"a":1,"why":"Use the three-event chain rule."},{"q":"P(A)=3/10 and P(B|A)=1/2. Joint probability as a fraction with denominator 20?","o":["4/20","13/20","3/20","6/20"],"a":2,"why":"Multiply the two probabilities."},{"q":"Three independent events each have probability 1/3. Joint probability?","o":["1/9","1/3","1/28","1/27"],"a":3,"why":"Multiply all three factors."},{"q":"A bag contains 3 red and 7 blue balls. Two red draws without replacement: numerator over (10)(9)?","o":["6","9","12","0"],"a":0,"why":"Red count decreases by one."},{"q":"Two red draws with replacement from 3 red and 7 blue balls: numerator over (10)²?","o":["6","9","12","0"],"a":1,"why":"The red count stays unchanged."},{"q":"Two independent fair 7-sided dice: probability both show 1?","o":["1/7","1/50","1/49","0"],"a":2,"why":"Multiply independent face probabilities."},{"q":"P(A)=1/3, P(B|A)=1/3, P(C|A∩B)=1/5. Joint probability?","o":["1/9","1/15","1/46","1/45"],"a":3,"why":"Use the three-event chain rule."},{"q":"P(A)=4/10 and P(B|A)=1/2. Joint probability as a fraction with denominator 20?","o":["4/20","5/20","14/20","8/20"],"a":0,"why":"Multiply the two probabilities."},{"q":"Three independent events each have probability 1/4. Joint probability?","o":["1/16","1/64","1/4","1/65"],"a":1,"why":"Multiply all three factors."},{"q":"A bag contains 4 red and 7 blue balls. Two red draws without replacement: numerator over (11)(10)?","o":["16","20","12","0"],"a":2,"why":"Red count decreases by one."},{"q":"Two red draws with replacement from 4 red and 7 blue balls: numerator over (11)²?","o":["12","20","0","16"],"a":3,"why":"The red count stays unchanged."},{"q":"Two independent fair 8-sided dice: probability both show 1?","o":["1/64","1/8","1/65","0"],"a":0,"why":"Multiply independent face probabilities."},{"q":"P(A)=1/4, P(B|A)=1/3, P(C|A∩B)=1/5. Joint probability?","o":["1/12","1/60","1/20","1/61"],"a":1,"why":"Use the three-event chain rule."},{"q":"P(A)=5/10 and P(B|A)=1/2. Joint probability as a fraction with denominator 20?","o":["6/20","15/20","5/20","10/20"],"a":2,"why":"Multiply the two probabilities."},{"q":"Three independent events each have probability 1/5. Joint probability?","o":["1/25","1/5","1/126","1/125"],"a":3,"why":"Multiply all three factors."},{"q":"A bag contains 5 red and 7 blue balls. Two red draws without replacement: numerator over (12)(11)?","o":["20","25","30","0"],"a":0,"why":"Red count decreases by one."},{"q":"Two red draws with replacement from 5 red and 7 blue balls: numerator over (12)²?","o":["20","25","30","0"],"a":1,"why":"The red count stays unchanged."},{"q":"Two independent fair 9-sided dice: probability both show 1?","o":["1/9","1/82","1/81","0"],"a":2,"why":"Multiply independent face probabilities."},{"q":"P(A)=1/5, P(B|A)=1/3, P(C|A∩B)=1/5. Joint probability?","o":["1/15","1/25","1/76","1/75"],"a":3,"why":"Use the three-event chain rule."},{"q":"P(A)=6/10 and P(B|A)=1/2. Joint probability as a fraction with denominator 20?","o":["6/20","7/20","16/20","12/20"],"a":0,"why":"Multiply the two probabilities."},{"q":"Three independent events each have probability 1/6. Joint probability?","o":["1/36","1/216","1/6","1/217"],"a":1,"why":"Multiply all three factors."},{"q":"A bag contains 6 red and 7 blue balls. Two red draws without replacement: numerator over (13)(12)?","o":["36","42","30","0"],"a":2,"why":"Red count decreases by one."},{"q":"Two red draws with replacement from 6 red and 7 blue balls: numerator over (13)²?","o":["30","42","0","36"],"a":3,"why":"The red count stays unchanged."},{"q":"Two independent fair 10-sided dice: probability both show 1?","o":["1/100","1/10","1/101","0"],"a":0,"why":"Multiply independent face probabilities."},{"q":"P(A)=1/6, P(B|A)=1/3, P(C|A∩B)=1/5. Joint probability?","o":["1/18","1/90","1/30","1/91"],"a":1,"why":"Use the three-event chain rule."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Two dependent events','Three-event chain','Independent events','Balls with replacement','Balls without replacement','Cards without replacement','Independent dice'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=+mode.value,defs=m<3?[['A numerator',3],['A denominator',5],['B '+(m===2?'':'given A ')+'numerator',2],['B denominator',4],...(m===1?[['C given A and B numerator',1],['C denominator',3]]:[])]:m===6?[['Die sides',6],['Favourable faces',2],['Number of rolls',3]]:m===5?[['Target cards',13],['Number of draws',2]]:[['Red balls',4],['Other balls',6],['Number of draws',2]];fields=defs.map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='1';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},v=fields.map(i=>Number(i.value)),m=+mode.value;if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isSafeInteger(z)&&z>=0&&z<=10000)){line('Use integer weights from 0 to 10000.');return}let factors=[];if(m<3){for(let i=0;i<v.length;i+=2)factors.push([v[i],v[i+1]])}else{let total,target,n;if(m===6){[total,target,n]=v}else if(m===5){[target,n]=v;total=52}else{target=v[0];total=v[0]+v[1];n=v[2]}const replace=m===3||m===6;if(n<1||n>3||target>total||!total||(!replace&&n>total)){line('Use 1–3 draws, valid target count and nonempty population.');return}for(let i=0;i<n;i++){factors.push([Math.max(0,target-(replace?0:i)),total-(replace?0:i)])}}if(factors.some(([a,b])=>!b||a>b)){line('Each probability requires 0 ≤ numerator ≤ positive denominator.');return}const gcd=(a,b)=>b?gcd(b,a%b):a,frac=(a,b)=>{const g=gcd(a,b);return (a/g)+'/'+(b/g)};let N=1n,D=1n,check=1;factors.forEach(([a,b],i)=>{N*=BigInt(a);D*=BigInt(b);check*=a/b;line('Step '+(i+1)+': '+(m===2||m===6?'Independent factor':i===0?'First event':'Conditional factor')+' = '+frac(BigInt(a),BigInt(b))+'; joint so far = '+frac(N,D))});line('Joint probability = '+frac(N,D));line('Decimal = '+(Number(N)/Number(D)).toPrecision(10));line('Numerical multiplication check = '+check.toPrecision(10));if(factors.slice(0,-1).some(([a])=>a===0))line('The joint event is impossible; later conditional probabilities on that zero-probability path are not defined.');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Probability tree highlighting joint success path');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt!==undefined)z.textContent=txt;svg.append(z)}const dx=290/factors.length;factors.forEach(([a,b],i)=>{const x=15+i*dx,y=35+i*20;el('line',{x1:x,y1:y,x2:x+dx,y2:y+20,stroke:'#16a34a','stroke-width':3});el('line',{x1:x,y1:y,x2:x+dx*.8,y2:155,stroke:'#64748b'});el('text',{x:x+dx*.35,y:y-5,fill:'currentColor','font-size':11},frac(BigInt(a),BigInt(b)));el('text',{x:x+dx*.35,y:145,fill:'currentColor','font-size':10},frac(BigInt(b-a),BigInt(b)));el('circle',{cx:x,cy:y,r:4,fill:'#16a34a'});el('circle',{cx:x+dx,cy:y+20,r:4,fill:'#16a34a'})});out.append(svg);line('Green path: all target events occur. Grey branches: first failure.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12MultiplyProbability={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
