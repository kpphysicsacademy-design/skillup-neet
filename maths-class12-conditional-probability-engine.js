/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-conditional-probability","title":"Conditional Probability","chapter":"Probability","cards":[["Restricted sample space","Given B, only outcomes in B remain possible. For equally likely outcomes, P(A|B)=n(A∩B)/n(B)."],["Conditional formula","P(A|B)=P(A∩B)/P(B), provided P(B)>0. P(A|B) need not equal P(B|A)."],["Tables and trees","In a contingency table use the conditioning column total as denominator. In a probability tree multiply branch probabilities to find joint events."]]}];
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
function build(id){if(id!=="class12-conditional-probability")throw Error('Unknown topic');return [{"q":"Among 7 outcomes in B, 2 are in A. P(A|B)?","o":["2/7","2/ 8","5/7","7/2"],"a":0,"why":"Divide intersection count by B count."},{"q":"P(B)=0.2, P(A∩B)=0.2. P(A|B)?","o":["0","1","0.2","0.5"],"a":1,"why":"The two probabilities are equal."},{"q":"A fair die is known to show a number ≥2. How many outcomes remain?","o":["6","6","5","0"],"a":2,"why":"Count integers from the threshold to six."},{"q":"A bag has 2 red and 7 blue balls. Given a red ball was drawn, probability it is blue?","o":["1","2/9","7/9","0"],"a":3,"why":"The colors are mutually exclusive."},{"q":"A standard deck: given a heart, how many possible cards have rank among the first 2 ranks (Ace, 2, ...)?","o":["2","3","13","8"],"a":0,"why":"Each rank has exactly one heart."},{"q":"A table has 2 A-and-B cases and 10 not-A-and-B cases. P(A|B)?","o":["10/12","2/12","2/13","12/2"],"a":1,"why":"Use the B column total."},{"q":"Among 8 outcomes in B, 3 are in A. P(A|B)?","o":["3/ 9","5/8","3/8","8/3"],"a":2,"why":"Divide intersection count by B count."},{"q":"P(B)=0.3, P(A∩B)=0.3. P(A|B)?","o":["0","0.3","0.5","1"],"a":3,"why":"The two probabilities are equal."},{"q":"A fair die is known to show a number ≥3. How many outcomes remain?","o":["4","5","6","0"],"a":0,"why":"Count integers from the threshold to six."},{"q":"A bag has 3 red and 7 blue balls. Given a red ball was drawn, probability it is blue?","o":["1","0","3/10","7/10"],"a":1,"why":"The colors are mutually exclusive."},{"q":"A standard deck: given a heart, how many possible cards have rank among the first 3 ranks (Ace, 2, ...)?","o":["4","13","3","12"],"a":2,"why":"Each rank has exactly one heart."},{"q":"A table has 3 A-and-B cases and 10 not-A-and-B cases. P(A|B)?","o":["10/13","3/14","13/3","3/13"],"a":3,"why":"Use the B column total."},{"q":"Among 9 outcomes in B, 4 are in A. P(A|B)?","o":["4/9","4/ 10","5/9","9/4"],"a":0,"why":"Divide intersection count by B count."},{"q":"P(B)=0.4, P(A∩B)=0.4. P(A|B)?","o":["0","1","0.4","0.5"],"a":1,"why":"The two probabilities are equal."},{"q":"A fair die is known to show a number ≥4. How many outcomes remain?","o":["4","6","3","0"],"a":2,"why":"Count integers from the threshold to six."},{"q":"A bag has 4 red and 7 blue balls. Given a red ball was drawn, probability it is blue?","o":["1","4/11","7/11","0"],"a":3,"why":"The colors are mutually exclusive."},{"q":"A standard deck: given a heart, how many possible cards have rank among the first 4 ranks (Ace, 2, ...)?","o":["4","5","13","16"],"a":0,"why":"Each rank has exactly one heart."},{"q":"A table has 4 A-and-B cases and 10 not-A-and-B cases. P(A|B)?","o":["10/14","4/14","4/15","14/4"],"a":1,"why":"Use the B column total."},{"q":"Among 10 outcomes in B, 5 are in A. P(A|B)?","o":["5/ 11","3/10","5/10","10/5"],"a":2,"why":"Divide intersection count by B count."},{"q":"P(B)=0.5, P(A∩B)=0.5. P(A|B)?","o":["0","0.25","0.75","1"],"a":3,"why":"The two probabilities are equal."},{"q":"A fair die is known to show a number ≥5. How many outcomes remain?","o":["2","3","6","0"],"a":0,"why":"Count integers from the threshold to six."},{"q":"A bag has 5 red and 7 blue balls. Given a red ball was drawn, probability it is blue?","o":["1","0","5/12","7/12"],"a":1,"why":"The colors are mutually exclusive."},{"q":"A standard deck: given a heart, how many possible cards have rank among the first 5 ranks (Ace, 2, ...)?","o":["6","13","5","20"],"a":2,"why":"Each rank has exactly one heart."},{"q":"A table has 5 A-and-B cases and 10 not-A-and-B cases. P(A|B)?","o":["10/15","5/16","15/5","5/15"],"a":3,"why":"Use the B column total."},{"q":"Among 11 outcomes in B, 6 are in A. P(A|B)?","o":["6/11","6/ 12","5/11","11/6"],"a":0,"why":"Divide intersection count by B count."},{"q":"P(B)=0.6, P(A∩B)=0.6. P(A|B)?","o":["0","1","0.6","0.5"],"a":1,"why":"The two probabilities are equal."},{"q":"A fair die is known to show a number ≥6. How many outcomes remain?","o":["2","6","1","0"],"a":2,"why":"Count integers from the threshold to six."},{"q":"A bag has 6 red and 7 blue balls. Given a red ball was drawn, probability it is blue?","o":["1","6/13","7/13","0"],"a":3,"why":"The colors are mutually exclusive."},{"q":"A standard deck: given a heart, how many possible cards have rank among the first 6 ranks (Ace, 2, ...)?","o":["6","7","13","24"],"a":0,"why":"Each rank has exactly one heart."},{"q":"A table has 6 A-and-B cases and 10 not-A-and-B cases. P(A|B)?","o":["10/16","6/16","6/17","16/6"],"a":1,"why":"Use the B column total."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Venn / event weights','Contingency table','Dice','Cards','Balls without replacement','Probability tree'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=+mode.value,defs=m===2?[['Die sides',6],['B: minimum face',3],['A: divisible by',2]]:m===3?[['B: suits included',2],['A: ranks included',3]]:m===4?[['Red balls',4],['Blue balls',6]]:m===5?[['B branch weight',6],['Not B branch weight',4],['A given B weight',3],['Not A given B weight',7],['A given not B weight',2],['Not A given not B weight',8]]:[['A and B',3],['Not A and B',7],['A and not B',2],['Neither',8]];fields=defs.map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='1';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},v=fields.map(i=>Number(i.value)),m=+mode.value;if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isSafeInteger(z)&&z>=0&&z<=10000)){line('Use integer counts or probability weights from 0 to 10000.');return}let [a,b,c,d]=v;let cells,desc='A given B';if(m===2){if(a<1||b<1||b>a||c<1){line('Invalid die parameters.');return}cells=[0,0,0,0];for(let k=1;k<=a;k++)cells[(k>=b?0:2)+(k%c===0?0:1)]++;line('Restricted faces: '+Array.from({length:a-b+1},(_,i)=>i+b).slice(0,100).join(', ')+(a-b>=100?' …':''))}else if(m===3){if(a<1||a>4||b>13){line('Use 1–4 suits and 0–13 ranks.');return}cells=[a*b,a*(13-b),(4-a)*b,(4-a)*(13-b)];line('Standard deck: 4 suits × 13 ranks.')}else if(m===4){if(a+b<2){line('At least two balls required.');return}cells=[a*Math.max(0,a-1),a*b,b*a,b*Math.max(0,b-1)];desc='Second red given first red';line('Ordered draws without replacement.')}else if(m===5){const [w,t,u,z,j,k]=v;if(!w&&!t||!u&&!z||!j&&!k){line('Each branch pair needs positive total weight.');return}cells=[w*u*(j+k),w*z*(j+k),t*j*(u+z),t*k*(u+z)];line('Tree branches multiplied using common denominators.')}else cells=v;const [ab,nb,an,nn]=cells.map(BigInt),B=ab+nb,T=B+an+nn,gcd=(x,y)=>y?gcd(y,x%y):x,frac=(x,y)=>{if(!y)return 'undefined';const g=gcd(x,y);return (x/g)+'/'+(y/g)};if(!T){line('Empty sample space.');return}line('Step 1: total outcome weight '+T+'; conditioning event B weight '+B);line('Step 2: intersection A∩B weight '+ab);line('P(B)='+frac(B,T)+'; P(A∩B)='+frac(ab,T));if(!B)line('Conditional probability undefined because P(B)=0.');else{line('Step 3: '+desc+' = '+frac(ab,B)+' = '+(Number(ab)/Number(B)).toPrecision(8));line('Numerical check: '+(Number(ab)/Number(T)/(Number(B)/Number(T))).toPrecision(8));line('Complement within B: '+frac(nb,B))}const table=document.createElement('table');[['','B','Not B'],['A',String(ab),String(an)],['Not A',String(nb),String(nn)]].forEach(row=>{const tr=document.createElement('tr');row.forEach(s=>{const td=document.createElement('td');td.textContent=s;td.style.padding='6px';tr.append(td)});table.append(tr)});out.append(table);const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 190');svg.setAttribute('role','img');svg.setAttribute('aria-label',m===5||m===4?'Probability tree':'Venn diagram schematic');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt!==undefined)z.textContent=txt;svg.append(z)}if(m===5||m===4){[[20,95,105,45],[20,95,105,145],[105,45,250,20],[105,45,250,70],[105,145,250,120],[105,145,250,170]].forEach(([x1,y1,x2,y2])=>el('line',{x1,y1,x2,y2,stroke:'#64748b'}));[[65,55,frac(B,T)],[65,140,frac(T-B,T)],[180,25,frac(ab,B)],[180,65,frac(nb,B)],[180,125,frac(an,T-B)],[180,170,frac(nn,T-B)]].forEach(([x,y,s])=>el('text',{x,y,fill:'currentColor','font-size':11},s));[[105,40,'B'],[105,140,'Not B'],[255,20,'A'],[255,70,'Not A'],[255,120,'A'],[255,170,'Not A']].forEach(([x,y,s])=>el('text',{x,y,fill:'currentColor','font-size':11},s))}else{el('rect',{x:8,y:8,width:304,height:174,rx:8,fill:'none',stroke:'currentColor'});el('circle',{cx:120,cy:90,r:65,fill:'#60a5fa','fill-opacity':.3,stroke:'#2563eb'});el('circle',{cx:200,cy:90,r:65,fill:'#86efac','fill-opacity':.4,stroke:'#16a34a'});[[90,90,String(an)],[160,90,String(ab)],[230,90,String(nb)],[280,160,String(nn)],[90,35,'A'],[230,35,'B']].forEach(([x,y,s])=>el('text',{x,y,'text-anchor':'middle',fill:'currentColor','font-size':12},s))}out.append(svg);line('Diagram is schematic, not area-proportional.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Conditional={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
