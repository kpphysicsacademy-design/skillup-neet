/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-trigonometric-graphs","title":"Trigonometric Graphs","chapter":"Trigonometric Functions","cards":[["Sine and cosine graphs","Both have range [−1,1] and fundamental period 2π. For y = A sin(kx) or A cos(kx), amplitude is |A| and period is 2π/|k| for nonzero A and k."],["Tangent graph","tan x has period π and is undefined at π/2 + nπ. Its graph has vertical asymptotes there. Cotangent has period π and poles at nπ; secant and cosecant have period 2π, with poles where cosine and sine respectively vanish."],["Fundamental identity","sin²x + cos²x = 1 for every real x. The unit circle explains this identity. In y=A f(k(x−h))+c, h shifts horizontally, c vertically, and nonzero k changes the period."]]}];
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
function build(id){if(id!=="class11-trigonometric-graphs")throw Error('Unknown topic');return [{"q":"Find the amplitude of y = 1 sin x.","o":["1","2","3","4"],"a":0,"why":"Amplitude is the absolute value of the coefficient of sine."},{"q":"Find the fundamental period of y = cos(2x).","o":["π/2","2π/2","4π/2","2π"],"a":1,"why":"The period of cos(kx) is 2π/|k|."},{"q":"Find the fundamental period of y = tan(3x).","o":["2π/3","3π/3","π/3","4π/3"],"a":2,"why":"The period of tan(kx) is π/|k|."},{"q":"Find the amplitude of y = 4 sin x.","o":["5","6","7","4"],"a":3,"why":"Amplitude is the absolute value of the coefficient of sine."},{"q":"Find the fundamental period of y = cos(5x).","o":["2π/5","π/5","4π/5","5π"],"a":0,"why":"The period of cos(kx) is 2π/|k|."},{"q":"Find the fundamental period of y = tan(6x).","o":["2π/6","π/6","3π/6","4π/6"],"a":1,"why":"The period of tan(kx) is π/|k|."},{"q":"Find the amplitude of y = 7 sin x.","o":["8","9","7","10"],"a":2,"why":"Amplitude is the absolute value of the coefficient of sine."},{"q":"Find the fundamental period of y = cos(8x).","o":["π/8","4π/8","8π","2π/8"],"a":3,"why":"The period of cos(kx) is 2π/|k|."},{"q":"Find the fundamental period of y = tan(9x).","o":["π/9","2π/9","3π/9","4π/9"],"a":0,"why":"The period of tan(kx) is π/|k|."},{"q":"Find the amplitude of y = 10 sin x.","o":["11","10","12","13"],"a":1,"why":"Amplitude is the absolute value of the coefficient of sine."},{"q":"Find the fundamental period of y = cos(11x).","o":["π/11","4π/11","2π/11","11π"],"a":2,"why":"The period of cos(kx) is 2π/|k|."},{"q":"Find the fundamental period of y = tan(12x).","o":["2π/12","3π/12","4π/12","π/12"],"a":3,"why":"The period of tan(kx) is π/|k|."},{"q":"Find the amplitude of y = 13 sin x.","o":["13","14","15","16"],"a":0,"why":"Amplitude is the absolute value of the coefficient of sine."},{"q":"Find the fundamental period of y = cos(14x).","o":["π/14","2π/14","4π/14","14π"],"a":1,"why":"The period of cos(kx) is 2π/|k|."},{"q":"Find the fundamental period of y = tan(15x).","o":["2π/15","3π/15","π/15","4π/15"],"a":2,"why":"The period of tan(kx) is π/|k|."},{"q":"Find the amplitude of y = 16 sin x.","o":["17","18","19","16"],"a":3,"why":"Amplitude is the absolute value of the coefficient of sine."},{"q":"Find the fundamental period of y = cos(17x).","o":["2π/17","π/17","4π/17","17π"],"a":0,"why":"The period of cos(kx) is 2π/|k|."},{"q":"Find the fundamental period of y = tan(18x).","o":["2π/18","π/18","3π/18","4π/18"],"a":1,"why":"The period of tan(kx) is π/|k|."},{"q":"Find the amplitude of y = 19 sin x.","o":["20","21","19","22"],"a":2,"why":"Amplitude is the absolute value of the coefficient of sine."},{"q":"Find the fundamental period of y = cos(20x).","o":["π/20","4π/20","20π","2π/20"],"a":3,"why":"The period of cos(kx) is 2π/|k|."},{"q":"Find the fundamental period of y = tan(21x).","o":["π/21","2π/21","3π/21","4π/21"],"a":0,"why":"The period of tan(kx) is π/|k|."},{"q":"Find the amplitude of y = 22 sin x.","o":["23","22","24","25"],"a":1,"why":"Amplitude is the absolute value of the coefficient of sine."},{"q":"Find the fundamental period of y = cos(23x).","o":["π/23","4π/23","2π/23","23π"],"a":2,"why":"The period of cos(kx) is 2π/|k|."},{"q":"Find the fundamental period of y = tan(24x).","o":["2π/24","3π/24","4π/24","π/24"],"a":3,"why":"The period of tan(kx) is π/|k|."},{"q":"Find the amplitude of y = 25 sin x.","o":["25","26","27","28"],"a":0,"why":"Amplitude is the absolute value of the coefficient of sine."},{"q":"Find the fundamental period of y = cos(26x).","o":["π/26","2π/26","4π/26","26π"],"a":1,"why":"The period of cos(kx) is 2π/|k|."},{"q":"Find the fundamental period of y = tan(27x).","o":["2π/27","3π/27","π/27","4π/27"],"a":2,"why":"The period of tan(kx) is π/|k|."},{"q":"Find the amplitude of y = 28 sin x.","o":["29","30","31","28"],"a":3,"why":"Amplitude is the absolute value of the coefficient of sine."},{"q":"Find the fundamental period of y = cos(29x).","o":["2π/29","π/29","4π/29","29π"],"a":0,"why":"The period of cos(kx) is 2π/|k|."},{"q":"Find the fundamental period of y = tan(30x).","o":["2π/30","π/30","3π/30","4π/30"],"a":1,"why":"The period of tan(kx) is π/|k|."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();const inputs=[];for(const [name,value] of [['Amplitude / scale A',1],['Frequency k',1],['Test angle (degrees)',45],['Phase shift h (degrees)',0],['Vertical translation c',0]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=value;l.append(i);root.append(l);inputs.push(i)}['Sine','Cosine','Tangent','Pythagorean identity','Cotangent','Secant','Cosecant'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){out.replaceChildren();const [a,k,d,h,c]=inputs.map(i=>Number(i.value)),m=Number(modes.value),identity=m===3; if(inputs.some(i=>!i.value.trim())||![a,k,d,h,c].every(Number.isFinite)||Math.abs(a)>10||Math.abs(k)>10||Math.abs(c)>10||Math.abs(d)>1e6||Math.abs(h)>1e6||k===0){out.textContent='Enter finite values: |A|, |k|, |c| ≤ 10, k nonzero; angles within ±1000000 degrees.';return}const H=h*Math.PI/180,T=d*Math.PI/180,u=x=>k*(x-H),cosPole=m===2||m===5,sinPole=m===4||m===6,pole=cosPole||sinPole,offset=cosPole?Math.PI/2:0,base=z=>m===0?Math.sin(z):m===1?Math.cos(z):m===2?Math.tan(z):m===4?Math.cos(z)/Math.sin(z):m===5?1/Math.cos(z):1/Math.sin(z),f=x=>pole&&Math.abs(cosPole?Math.cos(u(x)):Math.sin(u(x)))<1e-10?NaN:a*base(u(x))+c,fmt=x=>Number(x.toFixed(5)),add=t=>{const p=document.createElement('p');p.textContent=t;out.append(p)};if(identity)add('sin² θ + cos² θ = '+fmt(Math.sin(T)**2+Math.cos(T)**2)+' (untransformed)');else{add('y = '+a+' '+['sin','cos','tan','','cot','sec','csc'][m]+'(k(x − h)) + '+c+'; k = '+k+', h = '+h+'°; value = '+(Number.isFinite(f(T))?fmt(f(T)):'undefined'));add('Period: '+(a===0&&!pole?'constant function, no fundamental period':fmt((m===2||m===4?1:2)/Math.abs(k))+'π'+(a===0&&pole?' (repeating domain)':''))+'; amplitude: '+(m<2?Math.abs(a):'not applicable'));add('Domain: '+(pole?'x ≠ h + ('+(cosPole?'π/2 + nπ':'nπ')+')/k, n integer':'all real numbers')+'; range: '+(a===0?'{'+c+'}':m<2?'['+(c-Math.abs(a))+', '+(c+Math.abs(a))+']':m===2||m===4?'all real numbers':'(−∞, '+(c-Math.abs(a))+'] ∪ ['+(c+Math.abs(a))+', ∞)'));if(pole)add(a===0?'Excluded points are holes, not vertical asymptotes.':'Vertical asymptotes occur at excluded domain points.')}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),lim=identity?1.2:Math.max(1,Math.abs(c)+Math.abs(a)*(pole?4:1.2)),L=-2*Math.PI,U=2*Math.PI,X=x=>35+(x-L)/(U-L)*250,Y=y=>115-y/lim*90;svg.setAttribute('viewBox','0 0 320 230');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Trigonometric graph, minus two pi to two pi radians');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [key,v] of Object.entries(attrs))z.setAttribute(key,v);svg.append(z);return z};el('rect',{x:35,y:25,width:250,height:180,fill:'#fff',stroke:'#cbd5e1'});el('line',{x1:35,y1:Y(0),x2:285,y2:Y(0),stroke:'#64748b'});el('line',{x1:X(0),y1:25,x2:X(0),y2:205,stroke:'#64748b'});const branch=x=>Math.floor((u(x)-offset)/Math.PI);if(pole&&!identity){const low=Math.min(u(L),u(U)),high=Math.max(u(L),u(U));for(let n=Math.ceil((low-offset)/Math.PI);n<=Math.floor((high-offset)/Math.PI);n++){const x=H+(offset+n*Math.PI)/k;if(a!==0)el('line',{x1:X(x),x2:X(x),y1:25,y2:205,stroke:'#dc2626','stroke-dasharray':'4 3'});else el('circle',{cx:X(x),cy:Y(c),r:3,fill:'white',stroke:'#15803d'})}}function plot(fn,color,split){let points=[],prev=null;const flush=()=>{if(points.length>1)el('polyline',{points:points.join(' '),fill:'none',stroke:color,'stroke-width':2});points=[]};for(let i=0;i<=1600;i++){const x=L+(U-L)*i/1600,y=fn(x),b=branch(x);if(!Number.isFinite(y)||Math.abs(y)>lim||(split&&prev!==null&&b!==prev))flush();if(Number.isFinite(y)&&Math.abs(y)<=lim)points.push(X(x)+','+Y(y));prev=b}flush()}if(identity){plot(x=>Math.sin(x)**2,'#15803d',false);plot(x=>Math.cos(x)**2,'#2563eb',false);plot(x=>1,'#9333ea',false)}else plot(f,'#15803d',pole);for(let i=-2;i<=2;i++)el('text',{x:X(i*Math.PI),y:222,'text-anchor':'middle','font-size':11,fill:'#475569'}).textContent=i===0?'0':i+'π';out.append(svg);if(identity)add('Green: sin² x; blue: cos² x; purple: sum = 1.');else if(pole&&a!==0)add('Dashed red lines: vertical asymptotes.')}modes.onchange=calculate;for(const i of inputs)i.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11TrigGraphs={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
