/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-composition-and-graphs-of-functions","title":"Composition and Graphs of Functions","chapter":"Relations and Functions","cards":[["Composition","(f ∘ g)(x) = f(g(x)). Apply g first, then f."],["Order matters","(g ∘ f)(x) = g(f(x)). In general the two compositions differ. The inner output must belong to the outer domain."],["Graphs","Plot points (x, h(x)) for a function h. A vertical line intersects a function graph at most once."]]}];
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
function build(id){if(id!=="class11-composition-and-graphs-of-functions")throw Error('Unknown topic');return [{"q":"If f(x) = 2x + 1 and g(x) = x², find f(g(-2)).","o":["9","10","8","11"],"a":0,"why":"First square -2, then multiply by 2 and add 1."},{"q":"If f(x) = x + 2 and g(x) = x², find g(f(-1)).","o":["2","1","0","3"],"a":1,"why":"First add 2 to -1, then square the result."},{"q":"What is the y-intercept of y = 3x + 3?","o":["4","2","3","5"],"a":2,"why":"At the y-intercept x = 0."},{"q":"If f(x) = 2x + 4 and g(x) = x², find f(g(1)).","o":["7","5","8","6"],"a":3,"why":"First square 1, then multiply by 2 and add 4."},{"q":"If f(x) = x + 5 and g(x) = x², find g(f(2)).","o":["49","50","48","51"],"a":0,"why":"First add 5 to 2, then square the result."},{"q":"What is the y-intercept of y = 3x + 6?","o":["7","6","5","8"],"a":1,"why":"At the y-intercept x = 0."},{"q":"If f(x) = 2x + 7 and g(x) = x², find f(g(-1)).","o":["10","8","9","11"],"a":2,"why":"First square -1, then multiply by 2 and add 7."},{"q":"If f(x) = x + 8 and g(x) = x², find g(f(0)).","o":["65","63","66","64"],"a":3,"why":"First add 8 to 0, then square the result."},{"q":"What is the y-intercept of y = 3x + 9?","o":["9","10","8","11"],"a":0,"why":"At the y-intercept x = 0."},{"q":"If f(x) = 2x + 10 and g(x) = x², find f(g(2)).","o":["19","18","17","20"],"a":1,"why":"First square 2, then multiply by 2 and add 10."},{"q":"If f(x) = x + 11 and g(x) = x², find g(f(-2)).","o":["82","80","81","83"],"a":2,"why":"First add 11 to -2, then square the result."},{"q":"What is the y-intercept of y = 3x + 12?","o":["13","11","14","12"],"a":3,"why":"At the y-intercept x = 0."},{"q":"If f(x) = 2x + 13 and g(x) = x², find f(g(0)).","o":["13","14","12","15"],"a":0,"why":"First square 0, then multiply by 2 and add 13."},{"q":"If f(x) = x + 14 and g(x) = x², find g(f(1)).","o":["226","225","224","227"],"a":1,"why":"First add 14 to 1, then square the result."},{"q":"What is the y-intercept of y = 3x + 15?","o":["16","14","15","17"],"a":2,"why":"At the y-intercept x = 0."},{"q":"If f(x) = 2x + 16 and g(x) = x², find f(g(-2)).","o":["25","23","26","24"],"a":3,"why":"First square -2, then multiply by 2 and add 16."},{"q":"If f(x) = x + 17 and g(x) = x², find g(f(-1)).","o":["256","257","255","258"],"a":0,"why":"First add 17 to -1, then square the result."},{"q":"What is the y-intercept of y = 3x + 18?","o":["19","18","17","20"],"a":1,"why":"At the y-intercept x = 0."},{"q":"If f(x) = 2x + 19 and g(x) = x², find f(g(1)).","o":["22","20","21","23"],"a":2,"why":"First square 1, then multiply by 2 and add 19."},{"q":"If f(x) = x + 20 and g(x) = x², find g(f(2)).","o":["485","483","486","484"],"a":3,"why":"First add 20 to 2, then square the result."},{"q":"What is the y-intercept of y = 3x + 21?","o":["21","22","20","23"],"a":0,"why":"At the y-intercept x = 0."},{"q":"If f(x) = 2x + 22 and g(x) = x², find f(g(-1)).","o":["25","24","23","26"],"a":1,"why":"First square -1, then multiply by 2 and add 22."},{"q":"If f(x) = x + 23 and g(x) = x², find g(f(0)).","o":["530","528","529","531"],"a":2,"why":"First add 23 to 0, then square the result."},{"q":"What is the y-intercept of y = 3x + 24?","o":["25","23","26","24"],"a":3,"why":"At the y-intercept x = 0."},{"q":"If f(x) = 2x + 25 and g(x) = x², find f(g(2)).","o":["33","34","32","35"],"a":0,"why":"First square 2, then multiply by 2 and add 25."},{"q":"If f(x) = x + 26 and g(x) = x², find g(f(-2)).","o":["577","576","575","578"],"a":1,"why":"First add 26 to -2, then square the result."},{"q":"What is the y-intercept of y = 3x + 27?","o":["28","26","27","29"],"a":2,"why":"At the y-intercept x = 0."},{"q":"If f(x) = 2x + 28 and g(x) = x², find f(g(0)).","o":["29","27","30","28"],"a":3,"why":"First square 0, then multiply by 2 and add 28."},{"q":"If f(x) = x + 29 and g(x) = x², find g(f(1)).","o":["900","901","899","902"],"a":0,"why":"First add 29 to 1, then square the result."},{"q":"What is the y-intercept of y = 3x + 30?","o":["31","30","29","32"],"a":1,"why":"At the y-intercept x = 0."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();for(const [name,value] of [['Slope a of f(x)=ax+b',2],['Intercept b',1],['Constant c of g(x)=x²+c',0],['Test x',2]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.step='any';input.value=value;label.append(input);root.append(label)}['f(g(x))','g(f(x))','Compare both'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){const inputs=[...root.querySelectorAll('input')],[a,b,c,x]=inputs.map(i=>Number(i.value));out.replaceChildren();if(inputs.some(i=>!i.value.trim())||![a,b,c,x].every(v=>Number.isFinite(v)&&Math.abs(v)<=10000)){out.textContent='Enter finite numbers between −10000 and 10000.';return}const fg=t=>a*(t*t+c)+b,gf=t=>(a*t+b)**2+c,m=Number(modes.value),p=document.createElement('p');p.textContent='f(g('+x+')) = '+fg(x)+'; g(f('+x+')) = '+gf(x);out.append(p);const fs=m===0?[fg]:m===1?[gf]:[fg,gf],colors=m===1?['#2563eb']:['#15803d','#2563eb'],xs=Array.from({length:101},(_,i)=>-5+i/10),ys=fs.flatMap(f=>xs.map(f)),lo=Math.min(0,...ys),hi=Math.max(0,...ys),span=hi-lo||1,X=t=>35+(t+5)*25,Y=t=>190-(t-lo)/span*165,ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 220');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Composition graphs for x from minus five to five');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z};el('rect',{x:35,y:25,width:250,height:165,fill:'#fff',stroke:'#cbd5e1'});el('line',{x1:35,y1:Y(0),x2:285,y2:Y(0),stroke:'#64748b'});el('line',{x1:X(0),y1:25,x2:X(0),y2:190,stroke:'#64748b'});fs.forEach((f,i)=>el('polyline',{points:xs.map(t=>X(t)+','+Y(f(t))).join(' '),fill:'none',stroke:colors[i],'stroke-width':2}));for(const [xx,yy,t] of [[35,207,'−5'],[160,207,'0'],[285,207,'5'],[30,25,hi.toPrecision(3)],[30,190,lo.toPrecision(3)]])el('text',{x:xx,y:yy,'text-anchor':'middle','font-size':10,fill:'currentColor'}).textContent=t;out.append(svg);const legend=document.createElement('p');legend.textContent=m===0?'Green: f(g(x))':m===1?'Blue: g(f(x))':'Green: f(g(x)); Blue: g(f(x))';out.append(legend);}modes.onchange=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Composition={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
