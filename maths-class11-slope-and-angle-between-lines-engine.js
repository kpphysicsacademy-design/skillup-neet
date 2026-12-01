/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-slope-and-angle-between-lines","title":"Slope and Angle Between Lines","chapter":"Straight Lines","cards":[["Slope from coordinates","m=(y₂−y₁)/(x₂−x₁) for distinct points with x₂≠x₁. Positive slope rises, negative slope falls, horizontal slope is zero, and vertical slope is undefined."],["Inclination","The inclination θ is measured counterclockwise from the positive x-axis, 0≤θ<180°. For nonvertical lines m=tan θ; vertical lines have inclination 90°."],["Angle between lines","The smaller angle between two lines lies between 0° and 90°. For finite slopes, tan φ=|(m₂−m₁)/(1+m₁m₂)| when the denominator is nonzero. A zero denominator gives 90°. Direction vectors also handle vertical lines."]]}];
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
function build(id){if(id!=="class11-slope-and-angle-between-lines")throw Error('Unknown topic');return [{"q":"Find the slope through (1,2) and (3,4).","o":["1","2","0","3"],"a":0,"why":"Divide change in y by change in x."},{"q":"Find the slope through (0,1) and (2,-1).","o":["0","-1","-2","1"],"a":1,"why":"The rise is −2k and the run is 2."},{"q":"What is the slope of y=1?","o":["1","-1","0","2"],"a":2,"why":"Horizontal lines have zero slope."},{"q":"What is the slope of x=1?","o":["0","1","−1","Undefined"],"a":3,"why":"Vertical lines have zero horizontal change."},{"q":"Find the inclination in degrees of y=x+1.","o":["45","0","30","60"],"a":0,"why":"tan θ=1 and 0≤θ<180°."},{"q":"Find the acute or right angle in degrees between y=1x and y=−x/1+2.","o":["0","90","30","60"],"a":1,"why":"The slopes have product −1, so the lines are perpendicular."},{"q":"Find the slope through (2,2) and (4,6).","o":["3","1","2","4"],"a":2,"why":"Divide change in y by change in x."},{"q":"Find the slope through (0,2) and (2,-2).","o":["-1","-3","0","-2"],"a":3,"why":"The rise is −2k and the run is 2."},{"q":"What is the slope of y=2?","o":["0","1","-1","2"],"a":0,"why":"Horizontal lines have zero slope."},{"q":"What is the slope of x=2?","o":["0","Undefined","1","−1"],"a":1,"why":"Vertical lines have zero horizontal change."},{"q":"Find the inclination in degrees of y=x+2.","o":["0","30","45","60"],"a":2,"why":"tan θ=1 and 0≤θ<180°."},{"q":"Find the acute or right angle in degrees between y=2x and y=−x/2+2.","o":["0","30","60","90"],"a":3,"why":"The slopes have product −1, so the lines are perpendicular."},{"q":"Find the slope through (3,2) and (5,8).","o":["3","4","2","5"],"a":0,"why":"Divide change in y by change in x."},{"q":"Find the slope through (0,3) and (2,-3).","o":["-2","-3","-4","-1"],"a":1,"why":"The rise is −2k and the run is 2."},{"q":"What is the slope of y=3?","o":["1","-1","0","2"],"a":2,"why":"Horizontal lines have zero slope."},{"q":"What is the slope of x=3?","o":["0","1","−1","Undefined"],"a":3,"why":"Vertical lines have zero horizontal change."},{"q":"Find the inclination in degrees of y=x+3.","o":["45","0","30","60"],"a":0,"why":"tan θ=1 and 0≤θ<180°."},{"q":"Find the acute or right angle in degrees between y=3x and y=−x/3+2.","o":["0","90","30","60"],"a":1,"why":"The slopes have product −1, so the lines are perpendicular."},{"q":"Find the slope through (4,2) and (6,10).","o":["5","3","4","6"],"a":2,"why":"Divide change in y by change in x."},{"q":"Find the slope through (0,4) and (2,-4).","o":["-3","-5","-2","-4"],"a":3,"why":"The rise is −2k and the run is 2."},{"q":"What is the slope of y=4?","o":["0","1","-1","2"],"a":0,"why":"Horizontal lines have zero slope."},{"q":"What is the slope of x=4?","o":["0","Undefined","1","−1"],"a":1,"why":"Vertical lines have zero horizontal change."},{"q":"Find the inclination in degrees of y=x+4.","o":["0","30","45","60"],"a":2,"why":"tan θ=1 and 0≤θ<180°."},{"q":"Find the acute or right angle in degrees between y=4x and y=−x/4+2.","o":["0","30","60","90"],"a":3,"why":"The slopes have product −1, so the lines are perpendicular."},{"q":"Find the slope through (5,2) and (7,12).","o":["5","6","4","7"],"a":0,"why":"Divide change in y by change in x."},{"q":"Find the slope through (0,5) and (2,-5).","o":["-4","-5","-6","-3"],"a":1,"why":"The rise is −2k and the run is 2."},{"q":"What is the slope of y=5?","o":["1","-1","0","2"],"a":2,"why":"Horizontal lines have zero slope."},{"q":"What is the slope of x=5?","o":["0","1","−1","Undefined"],"a":3,"why":"Vertical lines have zero horizontal change."},{"q":"Find the inclination in degrees of y=x+5.","o":["45","0","30","60"],"a":0,"why":"tan θ=1 and 0≤θ<180°."},{"q":"Find the acute or right angle in degrees between y=5x and y=−x/5+2.","o":["0","90","30","60"],"a":1,"why":"The slopes have product −1, so the lines are perpendicular."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Slope and inclination from points','Angle between two lines'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value] of [['x₁',-2],['y₁',-1],['x₂',2],['y₂',3],['x₃',-2],['y₃',2],['x₄',2],['y₄',-2]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=-10;input.max=10;input.step=1;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fmt=v=>Number(v.toFixed(4)).toString();function calculate(){out.replaceChildren();const m=Number(modes.value),v=inputs.map(x=>Number(x.value));for(let i=4;i<8;i++)root.children[i].hidden=m===0;if(inputs.slice(0,m?8:4).some(x=>!x.value.trim())||!v.slice(0,m?8:4).every(x=>Number.isInteger(x)&&Math.abs(x)<=10)){out.textContent='Enter integer coordinates from −10 to 10.';return}const [x1,y1,x2,y2,x3,y3,x4,y4]=v,dx=x2-x1,dy=y2-y1,ex=x4-x3,ey=y4-y3,add=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if((!dx&&!dy)||(m&&!ex&&!ey)){add('Each line requires two distinct points.');return}const angle=(x,y)=>(Math.atan2(y,x)*180/Math.PI+180)%180;add('Rise = '+y2+' − ('+y1+') = '+dy+'; run = '+x2+' − ('+x1+') = '+dx);add(dx?'Slope = '+dy+' / '+dx+' = '+fmt(dy/dx):'Slope undefined: vertical line');add('Inclination = '+fmt(angle(dx,dy))+'°');if(m){add('Second slope = '+(ex?fmt(ey/ex):'undefined'));add('Second inclination = '+fmt(angle(ex,ey))+'°');add('Absolute cross product = '+Math.abs(dx*ey-dy*ex)+'; absolute dot product = '+Math.abs(dx*ex+dy*ey));add('Smaller angle = '+fmt(Math.atan2(Math.abs(dx*ey-dy*ex),Math.abs(dx*ex+dy*ey))*180/Math.PI)+'°')}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 340');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Coordinate graph of lines');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z},X=x=>170+14*x,Y=y=>170-14*y;for(let i=-10;i<=10;i++){el('line',{x1:X(i),x2:X(i),y1:16,y2:324,stroke:'#94a3b8','stroke-opacity':i===0?1:.2});el('line',{x1:16,x2:324,y1:Y(i),y2:Y(i),stroke:'#94a3b8','stroke-opacity':i===0?1:.2})}function plot(x,y,u,w,color){const len=Math.hypot(u,w),p=u/len,q=w/len;let t0=-100,t1=100;for(const [z,j] of [[x,p],[y,q]])if(j){const l=(-11-z)/j,r=(11-z)/j;t0=Math.max(t0,Math.min(l,r));t1=Math.min(t1,Math.max(l,r))}el('line',{x1:X(x+t0*p),y1:Y(y+t0*q),x2:X(x+t1*p),y2:Y(y+t1*q),stroke:color,'stroke-width':2.5});for(const [i,j] of [[x,y],[x+u,y+w]])el('circle',{cx:X(i),cy:Y(j),r:4,fill:color})}plot(x1,y1,dx,dy,'#2563eb');if(m)plot(x3,y3,ex,ey,'#9333ea');el('path',{d:'M'+X(x1)+' '+Y(y1)+' H'+X(x2)+' V'+Y(y2),fill:'none',stroke:'#16a34a','stroke-dasharray':'5 3'});out.append(svg);}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11SlopeAngle={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
