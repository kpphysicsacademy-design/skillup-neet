/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-venn-diagrams","title":"Venn Diagrams","chapter":"Sets","cards":[["Four regions","A only, B only, both, and neither partition the universal set."],["Counting union","n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Subtract the overlap once."],["Complement and exclusive regions","Neither = n(U) − n(A ∪ B). Exactly one = n(A) + n(B) − 2n(A ∩ B)."]]}];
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
function build(id){if(id!=="class11-venn-diagrams")throw Error('Unknown topic');return [{"q":"In a universal set of 27 elements, n(A) = 12, n(B) = 10, and n(A ∩ B) = 3. Find n(A ∪ B).","o":["19","20","21","18"],"a":0,"why":"12 + 10 − 3 = 19."},{"q":"In a universal set of 29 elements, n(A) = 13, n(B) = 11, and n(A ∩ B) = 4. Find the number in A only.","o":["10","9","11","8"],"a":1,"why":"13 − 4 = 9."},{"q":"In a universal set of 31 elements, n(A) = 14, n(B) = 12, and n(A ∩ B) = 5. Find the number in B only.","o":["8","9","7","6"],"a":2,"why":"12 − 5 = 7."},{"q":"In a universal set of 30 elements, n(A) = 15, n(B) = 13, and n(A ∩ B) = 6. Find the number in neither set.","o":["9","10","7","8"],"a":3,"why":"30 − (15 + 13 − 6) = 8."},{"q":"In a universal set of 32 elements, n(A) = 16, n(B) = 14, and n(A ∩ B) = 7. Find the number in exactly one set.","o":["16","17","18","15"],"a":0,"why":"16 + 14 − 2 × 7 = 16."},{"q":"In a universal set of 39 elements, n(A) = 17, n(B) = 15, and n(A ∩ B) = 3. Find the number in both sets.","o":["4","3","5","2"],"a":1,"why":"The intersection contains 3 elements."},{"q":"In a universal set of 38 elements, n(A) = 18, n(B) = 16, and n(A ∩ B) = 4. Find n(A ∪ B).","o":["31","32","30","29"],"a":2,"why":"18 + 16 − 4 = 30."},{"q":"In a universal set of 40 elements, n(A) = 19, n(B) = 17, and n(A ∩ B) = 5. Find the number in A only.","o":["15","16","13","14"],"a":3,"why":"19 − 5 = 14."},{"q":"In a universal set of 42 elements, n(A) = 20, n(B) = 18, and n(A ∩ B) = 6. Find the number in B only.","o":["12","13","14","11"],"a":0,"why":"18 − 6 = 12."},{"q":"In a universal set of 41 elements, n(A) = 21, n(B) = 19, and n(A ∩ B) = 7. Find the number in neither set.","o":["9","8","10","7"],"a":1,"why":"41 − (21 + 19 − 7) = 8."},{"q":"In a universal set of 48 elements, n(A) = 22, n(B) = 20, and n(A ∩ B) = 3. Find the number in exactly one set.","o":["37","38","36","35"],"a":2,"why":"22 + 20 − 2 × 3 = 36."},{"q":"In a universal set of 50 elements, n(A) = 23, n(B) = 21, and n(A ∩ B) = 4. Find the number in both sets.","o":["5","6","3","4"],"a":3,"why":"The intersection contains 4 elements."},{"q":"In a universal set of 49 elements, n(A) = 24, n(B) = 22, and n(A ∩ B) = 5. Find n(A ∪ B).","o":["41","42","43","40"],"a":0,"why":"24 + 22 − 5 = 41."},{"q":"In a universal set of 51 elements, n(A) = 25, n(B) = 23, and n(A ∩ B) = 6. Find the number in A only.","o":["20","19","21","18"],"a":1,"why":"25 − 6 = 19."},{"q":"In a universal set of 53 elements, n(A) = 26, n(B) = 24, and n(A ∩ B) = 7. Find the number in B only.","o":["18","19","17","16"],"a":2,"why":"24 − 7 = 17."},{"q":"In a universal set of 57 elements, n(A) = 27, n(B) = 25, and n(A ∩ B) = 3. Find the number in neither set.","o":["9","10","7","8"],"a":3,"why":"57 − (27 + 25 − 3) = 8."},{"q":"In a universal set of 59 elements, n(A) = 28, n(B) = 26, and n(A ∩ B) = 4. Find the number in exactly one set.","o":["46","47","48","45"],"a":0,"why":"28 + 26 − 2 × 4 = 46."},{"q":"In a universal set of 61 elements, n(A) = 29, n(B) = 27, and n(A ∩ B) = 5. Find the number in both sets.","o":["6","5","7","4"],"a":1,"why":"The intersection contains 5 elements."},{"q":"In a universal set of 60 elements, n(A) = 30, n(B) = 28, and n(A ∩ B) = 6. Find n(A ∪ B).","o":["53","54","52","51"],"a":2,"why":"30 + 28 − 6 = 52."},{"q":"In a universal set of 62 elements, n(A) = 31, n(B) = 29, and n(A ∩ B) = 7. Find the number in A only.","o":["25","26","23","24"],"a":3,"why":"31 − 7 = 24."},{"q":"In a universal set of 69 elements, n(A) = 32, n(B) = 30, and n(A ∩ B) = 3. Find the number in B only.","o":["27","28","29","26"],"a":0,"why":"30 − 3 = 27."},{"q":"In a universal set of 68 elements, n(A) = 33, n(B) = 31, and n(A ∩ B) = 4. Find the number in neither set.","o":["9","8","10","7"],"a":1,"why":"68 − (33 + 31 − 4) = 8."},{"q":"In a universal set of 70 elements, n(A) = 34, n(B) = 32, and n(A ∩ B) = 5. Find the number in exactly one set.","o":["57","58","56","55"],"a":2,"why":"34 + 32 − 2 × 5 = 56."},{"q":"In a universal set of 72 elements, n(A) = 35, n(B) = 33, and n(A ∩ B) = 6. Find the number in both sets.","o":["7","8","5","6"],"a":3,"why":"The intersection contains 6 elements."},{"q":"In a universal set of 71 elements, n(A) = 36, n(B) = 34, and n(A ∩ B) = 7. Find n(A ∪ B).","o":["63","64","65","62"],"a":0,"why":"36 + 34 − 7 = 63."},{"q":"In a universal set of 78 elements, n(A) = 37, n(B) = 35, and n(A ∩ B) = 3. Find the number in A only.","o":["35","34","36","33"],"a":1,"why":"37 − 3 = 34."},{"q":"In a universal set of 80 elements, n(A) = 38, n(B) = 36, and n(A ∩ B) = 4. Find the number in B only.","o":["33","34","32","31"],"a":2,"why":"36 − 4 = 32."},{"q":"In a universal set of 79 elements, n(A) = 39, n(B) = 37, and n(A ∩ B) = 5. Find the number in neither set.","o":["9","10","7","8"],"a":3,"why":"79 − (39 + 37 − 5) = 8."},{"q":"In a universal set of 81 elements, n(A) = 40, n(B) = 38, and n(A ∩ B) = 6. Find the number in exactly one set.","o":["66","67","68","65"],"a":0,"why":"40 + 38 − 2 × 6 = 66."},{"q":"In a universal set of 83 elements, n(A) = 41, n(B) = 39, and n(A ∩ B) = 7. Find the number in both sets.","o":["8","7","9","6"],"a":1,"why":"The intersection contains 7 elements."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();for(const [name,value] of [['Universal set size',30],['Set A size',15],['Set B size',12],['Intersection size',5]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=0;input.step=1;input.value=value;label.append(input);root.append(label)}['Union','Intersection','A only','B only','Neither','Exactly one'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){const inputs=[...root.querySelectorAll('input')],[u,a,b,c]=inputs.map(x=>Number(x.value));out.replaceChildren();if(inputs.some(x=>!x.value.trim())||![u,a,b,c].every(x=>Number.isSafeInteger(x)&&x>=0)||c>Math.min(a,b)||a+b-c>u){out.textContent='Enter consistent nonnegative integer set sizes.';return}const m=Number(modes.value),r=[a+b-c,c,a-c,b-c,u-a-b+c,a+b-2*c];const p=document.createElement('p');p.textContent=modes.options[m].textContent+' = '+r[m];out.append(p);const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 210');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','A only '+(a-c)+', both '+c+', B only '+(b-c)+', neither '+(u-a-b+c));const el=(tag,attrs,parent=svg)=>{const x=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);parent.append(x);return x};const defs=el('defs',{}),clip=el('clipPath',{id:'vennA'},defs);el('circle',{cx:120,cy:105,r:65},clip);const mask=el('mask',{id:'vennNotB'},defs);el('rect',{width:320,height:210,fill:'white'},mask);el('circle',{cx:200,cy:105,r:65,fill:'black'},mask);const mask2=el('mask',{id:'vennNotA'},defs);el('rect',{width:320,height:210,fill:'white'},mask2);el('circle',{cx:120,cy:105,r:65,fill:'black'},mask2);el('rect',{x:8,y:8,width:304,height:194,rx:8,fill:m===4?'#bbf7d0':'#fff',stroke:'#111827'});el('circle',{cx:120,cy:105,r:65,fill:'#fff'});el('circle',{cx:200,cy:105,r:65,fill:'#fff'});if([0,2,5].includes(m))el('circle',{cx:120,cy:105,r:65,fill:'#bbf7d0',mask:'url(#vennNotB)'});if([0,3,5].includes(m))el('circle',{cx:200,cy:105,r:65,fill:'#bbf7d0',mask:'url(#vennNotA)'});if([0,1].includes(m))el('circle',{cx:200,cy:105,r:65,fill:'#bbf7d0','clip-path':'url(#vennA)'});for(const cx of [120,200])el('circle',{cx,cy:105,r:65,fill:'none',stroke:'#111827'});for(const [x,y,t] of [[20,25,'U'],[95,60,'A'],[225,60,'B'],[95,110,a-c],[160,110,c],[225,110,b-c],[270,185,u-a-b+c]])el('text',{x,y,fill:'#111827','text-anchor':'middle','font-size':14}).textContent=t;out.append(svg);}modes.onchange=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Venn={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
