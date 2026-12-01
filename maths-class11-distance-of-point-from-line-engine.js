/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-distance-of-point-from-line","title":"Distance of Point from Line","chapter":"Straight Lines","cards":[["Perpendicular and signed distance","For Ax+By+C=0, signed distance s=(Ax₀+By₀+C)/√(A²+B²); ordinary distance is |s|. From the origin it is |C|/√(A²+B²)."],["Foot of perpendicular","Let t=(Ax₀+By₀+C)/(A²+B²). The foot is (x₀−At,y₀−Bt). Horizontal and vertical lines are included."],["Parallel lines and applications","For Ax+By+C₁=0 and Ax+By+C₂=0, distance is |C₁−C₂|/√(A²+B²). First match the normal coefficients. Use perpendicular distance for roads and boundaries."]]}];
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
function build(id){if(id!=="class11-distance-of-point-from-line")throw Error('Unknown topic');return [{"q":"Find the distance from (2,0) to 3x+4y=0.","o":["1.2","2.2","0.2","3.2"],"a":0,"why":"Divide |3x+4y| by 5."},{"q":"Find the distance from the origin to 3x+4y−10=0.","o":["3","2","1","4"],"a":1,"why":"Divide the absolute constant by 5."},{"q":"Find the signed distance from (0,0) to 3x+4y−10=0 using the displayed normal.","o":["-1","-3","-2","0"],"a":2,"why":"Retain the sign of Ax+By+C."},{"q":"Find the x-coordinate of the perpendicular foot from (0,2) to x=2.","o":["3","1","4","2"],"a":3,"why":"The foot has the same y-coordinate and lies on the vertical line."},{"q":"Find the distance between 3x+4y=0 and 3x+4y=10.","o":["2","3","1","4"],"a":0,"why":"Subtract the constants and divide by 5."},{"q":"A horizontal road is y=2. How far is (3,6) from it in coordinate units?","o":["5","4","3","6"],"a":1,"why":"The perpendicular distance is the absolute difference in y."},{"q":"Find the distance from (3,0) to 3x+4y=0.","o":["2.8","0.8","1.8","3.8"],"a":2,"why":"Divide |3x+4y| by 5."},{"q":"Find the distance from the origin to 3x+4y−15=0.","o":["4","2","5","3"],"a":3,"why":"Divide the absolute constant by 5."},{"q":"Find the signed distance from (0,0) to 3x+4y−15=0 using the displayed normal.","o":["-3","-2","-4","-1"],"a":0,"why":"Retain the sign of Ax+By+C."},{"q":"Find the x-coordinate of the perpendicular foot from (0,2) to x=3.","o":["4","3","2","5"],"a":1,"why":"The foot has the same y-coordinate and lies on the vertical line."},{"q":"Find the distance between 3x+4y=0 and 3x+4y=15.","o":["4","2","3","5"],"a":2,"why":"Subtract the constants and divide by 5."},{"q":"A horizontal road is y=3. How far is (3,7) from it in coordinate units?","o":["5","3","6","4"],"a":3,"why":"The perpendicular distance is the absolute difference in y."},{"q":"Find the distance from (4,0) to 3x+4y=0.","o":["2.4","3.4","1.4","4.4"],"a":0,"why":"Divide |3x+4y| by 5."},{"q":"Find the distance from the origin to 3x+4y−20=0.","o":["5","4","3","6"],"a":1,"why":"Divide the absolute constant by 5."},{"q":"Find the signed distance from (0,0) to 3x+4y−20=0 using the displayed normal.","o":["-3","-5","-4","-2"],"a":2,"why":"Retain the sign of Ax+By+C."},{"q":"Find the x-coordinate of the perpendicular foot from (0,2) to x=4.","o":["5","3","6","4"],"a":3,"why":"The foot has the same y-coordinate and lies on the vertical line."},{"q":"Find the distance between 3x+4y=0 and 3x+4y=20.","o":["4","5","3","6"],"a":0,"why":"Subtract the constants and divide by 5."},{"q":"A horizontal road is y=4. How far is (3,8) from it in coordinate units?","o":["5","4","3","6"],"a":1,"why":"The perpendicular distance is the absolute difference in y."},{"q":"Find the distance from (5,0) to 3x+4y=0.","o":["4","2","3","5"],"a":2,"why":"Divide |3x+4y| by 5."},{"q":"Find the distance from the origin to 3x+4y−25=0.","o":["6","4","7","5"],"a":3,"why":"Divide the absolute constant by 5."},{"q":"Find the signed distance from (0,0) to 3x+4y−25=0 using the displayed normal.","o":["-5","-4","-6","-3"],"a":0,"why":"Retain the sign of Ax+By+C."},{"q":"Find the x-coordinate of the perpendicular foot from (0,2) to x=5.","o":["6","5","4","7"],"a":1,"why":"The foot has the same y-coordinate and lies on the vertical line."},{"q":"Find the distance between 3x+4y=0 and 3x+4y=25.","o":["6","4","5","7"],"a":2,"why":"Subtract the constants and divide by 5."},{"q":"A horizontal road is y=5. How far is (3,9) from it in coordinate units?","o":["5","3","6","4"],"a":3,"why":"The perpendicular distance is the absolute difference in y."},{"q":"Find the distance from (6,0) to 3x+4y=0.","o":["3.6","4.6","2.6","5.6"],"a":0,"why":"Divide |3x+4y| by 5."},{"q":"Find the distance from the origin to 3x+4y−30=0.","o":["7","6","5","8"],"a":1,"why":"Divide the absolute constant by 5."},{"q":"Find the signed distance from (0,0) to 3x+4y−30=0 using the displayed normal.","o":["-5","-7","-6","-4"],"a":2,"why":"Retain the sign of Ax+By+C."},{"q":"Find the x-coordinate of the perpendicular foot from (0,2) to x=6.","o":["7","5","8","6"],"a":3,"why":"The foot has the same y-coordinate and lies on the vertical line."},{"q":"Find the distance between 3x+4y=0 and 3x+4y=30.","o":["6","7","5","8"],"a":0,"why":"Subtract the constants and divide by 5."},{"q":"A horizontal road is y=6. How far is (3,10) from it in coordinate units?","o":["5","4","3","6"],"a":1,"why":"The perpendicular distance is the absolute difference in y."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Point to line','Distance from origin','Signed distance and foot','Parallel lines','Road or boundary distance'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value] of [['A',3],['B',4],['C',-5],['Point x',2],['Point y',3],['Second constant C₂',10]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.step='any';input.min=-100;input.max=100;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fmt=v=>Number(v.toFixed(5)).toString();function calculate(){out.replaceChildren();const m=Number(modes.value),v=inputs.map(x=>Number(x.value)),[A,B,C,x,y,C2]=v;root.children[3].hidden=root.children[4].hidden=m===1||m===3;root.children[5].hidden=m!==3;const used=m===3?[0,1,2,5]:m===1?[0,1,2]:[0,1,2,3,4];const add=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(used.some(i=>!inputs[i].value.trim()||!Number.isFinite(v[i])||Math.abs(v[i])>100)||(!A&&!B)){add('Enter values from −100 to 100; A and B cannot both be zero.');return}const L=Math.hypot(A,B),px=m===1?0:m===3?-C2*A/(L*L):x,py=m===1?0:m===3?-C2*B/(L*L):y,N=m===3?C-C2:A*px+B*py+C,s=N/L,t=N/(L*L),fx=px-A*t,fy=py-B*t;add('Line: '+A+'x + ('+B+')y + ('+C+') = 0');if(m===3)add('Second line: '+A+'x + ('+B+')y + ('+C2+') = 0');add('Normal length = √('+A+'² + '+B+'²) = '+fmt(L));add(m===3?'Constant difference = '+C+' − ('+C2+') = '+fmt(N):'Substitution: '+A+' × '+fmt(px)+' + '+B+' × '+fmt(py)+' + ('+C+') = '+fmt(N));add('Signed distance = '+fmt(N)+' / '+fmt(L)+' = '+fmt(s));add('Perpendicular distance = '+fmt(Math.abs(s))+(m===4?' coordinate units':''));add('Projection factor = '+fmt(t));add('Foot = ('+fmt(px)+' − '+A+' × '+fmt(t)+', '+fmt(py)+' − '+B+' × '+fmt(t)+') = ('+fmt(fx)+', '+fmt(fy)+')');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 340');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Perpendicular projection onto line');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z},R=Math.max(10,1.3*Math.max(Math.abs(px),Math.abs(py),Math.abs(fx),Math.abs(fy))),X=x=>170+150*x/R,Y=y=>170-150*y/R;for(let i=-10;i<=10;i++){el('line',{x1:X(i*R/10),x2:X(i*R/10),y1:20,y2:320,stroke:'#94a3b8','stroke-opacity':i===0?1:.2});el('line',{x1:20,x2:320,y1:Y(i*R/10),y2:Y(i*R/10),stroke:'#94a3b8','stroke-opacity':i===0?1:.2})}function plot(z,w,color){const u=B/L,j=-A/L;let l=-Infinity,r=Infinity;for(const [p,q] of [[z,u],[w,j]])if(q){const a=(-R-p)/q,b=(R-p)/q;l=Math.max(l,Math.min(a,b));r=Math.min(r,Math.max(a,b))}if(l<=r)el('line',{x1:X(z+l*u),y1:Y(w+l*j),x2:X(z+r*u),y2:Y(w+r*j),stroke:color,'stroke-width':2.5})}plot(fx,fy,'#2563eb');if(m===3)plot(px,py,'#9333ea');el('line',{x1:X(px),y1:Y(py),x2:X(fx),y2:Y(fy),stroke:'#16a34a','stroke-width':2.5,'stroke-dasharray':'5 3'});for(const [z,w,label,color] of [[px,py,'P','#9333ea'],[fx,fy,'H','#16a34a']]){el('circle',{cx:X(z),cy:Y(w),r:4,fill:color});el('text',{x:X(z)+6,y:Y(w)-7,'font-size':12,fill:'currentColor'}).textContent=label}out.append(svg);add('Graph axis range: ±'+fmt(R));}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11PointLineDistance={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
