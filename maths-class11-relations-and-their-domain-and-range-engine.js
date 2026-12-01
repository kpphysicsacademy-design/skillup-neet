/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-relations-and-their-domain-and-range","title":"Relations and Their Domain and Range","chapter":"Relations and Functions","cards":[["Relation","A relation from A to B is any subset of A × B. It may contain no pairs."],["Domain","The domain is the set of first coordinates appearing in the relation, not necessarily all of A."],["Range and codomain","The range contains second coordinates actually used. The codomain is B; the range is a subset of B."]]}];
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
function build(id){if(id!=="class11-relations-and-their-domain-and-range")throw Error('Unknown topic');return [{"q":"Find the domain of R = {(1, 4), (2, 4), (2, 5)}.","o":["{1, 2}","{4, 5}","{1, 2, 3}","{2}"],"a":0,"why":"The domain is the set of first coordinates that occur in R."},{"q":"Find the range of R = {(2, 5), (3, 5), (3, 6)}.","o":["{2, 3}","{5, 6}","{5}","{6}"],"a":1,"why":"The range is the set of second coordinates that occur in R."},{"q":"If n(A) = 4 and n(B) = 2, how many distinct relations from A to B are possible?","o":["16","8","256","128"],"a":2,"why":"Every relation is a subset of A × B, so there are 2 raised to n(A)n(B) possible relations."},{"q":"Find the domain of R = {(4, 7), (5, 7), (5, 8)}.","o":["{7, 8}","{4, 5, 6}","{5}","{4, 5}"],"a":3,"why":"The domain is the set of first coordinates that occur in R."},{"q":"Find the range of R = {(5, 8), (6, 8), (6, 9)}.","o":["{8, 9}","{5, 6}","{8}","{9}"],"a":0,"why":"The range is the set of second coordinates that occur in R."},{"q":"If n(A) = 7 and n(B) = 2, how many distinct relations from A to B are possible?","o":["128","16384","14","8192"],"a":1,"why":"Every relation is a subset of A × B, so there are 2 raised to n(A)n(B) possible relations."},{"q":"Find the domain of R = {(7, 10), (8, 10), (8, 11)}.","o":["{10, 11}","{7, 8, 9}","{7, 8}","{8}"],"a":2,"why":"The domain is the set of first coordinates that occur in R."},{"q":"Find the range of R = {(8, 11), (9, 11), (9, 12)}.","o":["{8, 9}","{11}","{12}","{11, 12}"],"a":3,"why":"The range is the set of second coordinates that occur in R."},{"q":"If n(A) = 10 and n(B) = 2, how many distinct relations from A to B are possible?","o":["1048576","1024","20","524288"],"a":0,"why":"Every relation is a subset of A × B, so there are 2 raised to n(A)n(B) possible relations."},{"q":"Find the domain of R = {(10, 13), (11, 13), (11, 14)}.","o":["{13, 14}","{10, 11}","{10, 11, 12}","{11}"],"a":1,"why":"The domain is the set of first coordinates that occur in R."},{"q":"Find the range of R = {(11, 14), (12, 14), (12, 15)}.","o":["{11, 12}","{14}","{14, 15}","{15}"],"a":2,"why":"The range is the set of second coordinates that occur in R."},{"q":"If n(A) = 13 and n(B) = 2, how many distinct relations from A to B are possible?","o":["8192","26","33554432","67108864"],"a":3,"why":"Every relation is a subset of A × B, so there are 2 raised to n(A)n(B) possible relations."},{"q":"Find the domain of R = {(13, 16), (14, 16), (14, 17)}.","o":["{13, 14}","{16, 17}","{13, 14, 15}","{14}"],"a":0,"why":"The domain is the set of first coordinates that occur in R."},{"q":"Find the range of R = {(14, 17), (15, 17), (15, 18)}.","o":["{14, 15}","{17, 18}","{17}","{18}"],"a":1,"why":"The range is the set of second coordinates that occur in R."},{"q":"If n(A) = 16 and n(B) = 2, how many distinct relations from A to B are possible?","o":["65536","32","4294967296","2147483648"],"a":2,"why":"Every relation is a subset of A × B, so there are 2 raised to n(A)n(B) possible relations."},{"q":"Find the domain of R = {(16, 19), (17, 19), (17, 20)}.","o":["{19, 20}","{16, 17, 18}","{17}","{16, 17}"],"a":3,"why":"The domain is the set of first coordinates that occur in R."},{"q":"Find the range of R = {(17, 20), (18, 20), (18, 21)}.","o":["{20, 21}","{17, 18}","{20}","{21}"],"a":0,"why":"The range is the set of second coordinates that occur in R."},{"q":"If n(A) = 19 and n(B) = 2, how many distinct relations from A to B are possible?","o":["524288","274877906944","38","137438953472"],"a":1,"why":"Every relation is a subset of A × B, so there are 2 raised to n(A)n(B) possible relations."},{"q":"Find the domain of R = {(19, 22), (20, 22), (20, 23)}.","o":["{22, 23}","{19, 20, 21}","{19, 20}","{20}"],"a":2,"why":"The domain is the set of first coordinates that occur in R."},{"q":"Find the range of R = {(20, 23), (21, 23), (21, 24)}.","o":["{20, 21}","{23}","{24}","{23, 24}"],"a":3,"why":"The range is the set of second coordinates that occur in R."},{"q":"If n(A) = 22 and n(B) = 2, how many distinct relations from A to B are possible?","o":["17592186044416","4194304","44","8796093022208"],"a":0,"why":"Every relation is a subset of A × B, so there are 2 raised to n(A)n(B) possible relations."},{"q":"Find the domain of R = {(22, 25), (23, 25), (23, 26)}.","o":["{25, 26}","{22, 23}","{22, 23, 24}","{23}"],"a":1,"why":"The domain is the set of first coordinates that occur in R."},{"q":"Find the range of R = {(23, 26), (24, 26), (24, 27)}.","o":["{23, 24}","{26}","{26, 27}","{27}"],"a":2,"why":"The range is the set of second coordinates that occur in R."},{"q":"If n(A) = 25 and n(B) = 2, how many distinct relations from A to B are possible?","o":["33554432","50","562949953421312","1125899906842624"],"a":3,"why":"Every relation is a subset of A × B, so there are 2 raised to n(A)n(B) possible relations."},{"q":"Find the domain of R = {(25, 28), (26, 28), (26, 29)}.","o":["{25, 26}","{28, 29}","{25, 26, 27}","{26}"],"a":0,"why":"The domain is the set of first coordinates that occur in R."},{"q":"Find the range of R = {(26, 29), (27, 29), (27, 30)}.","o":["{26, 27}","{29, 30}","{29}","{30}"],"a":1,"why":"The range is the set of second coordinates that occur in R."},{"q":"If n(A) = 28 and n(B) = 2, how many distinct relations from A to B are possible?","o":["268435456","56","72057594037927940","36028797018963970"],"a":2,"why":"Every relation is a subset of A × B, so there are 2 raised to n(A)n(B) possible relations."},{"q":"Find the domain of R = {(28, 31), (29, 31), (29, 32)}.","o":["{31, 32}","{28, 29, 30}","{29}","{28, 29}"],"a":3,"why":"The domain is the set of first coordinates that occur in R."},{"q":"Find the range of R = {(29, 32), (30, 32), (30, 33)}.","o":["{32, 33}","{29, 30}","{32}","{33}"],"a":0,"why":"The range is the set of second coordinates that occur in R."},{"q":"If n(A) = 31 and n(B) = 2, how many distinct relations from A to B are possible?","o":["2147483648","4611686018427388000","62","2305843009213694000"],"a":1,"why":"Every relation is a subset of A × B, so there are 2 raised to n(A)n(B) possible relations."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();for(const [name,value] of [['Set A','1,2,3'],['Set B','a,b,c'],['Relation pairs (x:y, comma separated)','1:a,2:a,2:b']]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.value=value;label.append(input);root.append(label)}['Mapping diagram','Domain and range','Number of possible relations'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){const [a,b,r]=[...root.querySelectorAll('input')].map(x=>x.value);const parse=s=>[...new Set(s.split(',').map(x=>x.trim()).filter(Boolean))],A=parse(a),B=parse(b),R=parse(r).map(s=>s.split(':').map(x=>x.trim()));out.replaceChildren();if(R.some(p=>p.length!==2||!A.includes(p[0])||!B.includes(p[1]))){out.textContent='Each pair must be x:y with x in A and y in B.';return}const D=A.filter(x=>R.some(p=>p[0]===x)),G=B.filter(y=>R.some(p=>p[1]===y)),fmt=x=>x.length?'{'+x.join(', ')+'}':'∅';const p=document.createElement('p');p.textContent='Domain = '+fmt(D)+'; Range = '+fmt(G)+'; Codomain = '+fmt(B);out.append(p);const pairs=document.createElement('p');pairs.textContent='R = '+(R.length?'{'+R.map(([x,y])=>'('+x+', '+y+')').join(', ')+'}':'∅');out.append(pairs);const n=A.length*B.length,count=document.createElement('p');count.textContent='n(A × B) = '+A.length+' × '+B.length+' = '+n+'; possible relations = 2^'+n+(n<=256?' = '+(2n**BigInt(n)).toString():'');out.append(count);if(Number(modes.value)||Math.max(A.length,B.length)>20)return;const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),height=Math.max(140,Math.max(A.length,B.length)*36+55);svg.setAttribute('viewBox','0 0 320 '+height);svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Relation mapping diagram');const el=(tag,attrs,parent=svg)=>{const x=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);parent.append(x);return x};const defs=el('defs',{}),marker=el('marker',{id:'relationArrow',markerWidth:8,markerHeight:8,refX:7,refY:3,orient:'auto'},defs);el('path',{d:'M0 0 L7 3 L0 6 Z',fill:'#15803d'},marker);for(const [x,y] of R)el('line',{x1:100,y1:45+A.indexOf(x)*36,x2:220,y2:45+B.indexOf(y)*36,stroke:'#15803d','stroke-width':1.5,'marker-end':'url(#relationArrow)'});for(const [items,x,name] of [[A,65,'A'],[B,255,'B']]){el('text',{x,y:18,'text-anchor':'middle',fill:'currentColor'}).textContent=name;items.forEach((v,i)=>{el('rect',{x:x-32,y:31+i*36,width:64,height:28,rx:6,fill:'#f0fdf4',stroke:'#64748b'});el('text',{x,y:50+i*36,'text-anchor':'middle',fill:'#111827','font-size':12}).textContent=v.length>9?v.slice(0,8)+'…':v;})}out.append(svg);}modes.onchange=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Relations={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
