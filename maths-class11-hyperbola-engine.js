/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-hyperbola","title":"Hyperbola","chapter":"Conic Sections","cards":[["Axes and standard equations","For a,b>0, x²/a²−y²/b²=1 opens horizontally; y²/a²−x²/b²=1 opens vertically. Transverse and conjugate axis lengths are 2a and 2b."],["Foci and asymptotes","c=√(a²+b²), e=c/a>1. Directrices lie at ±a/e along the transverse axis. Horizontal asymptotes are y=±bx/a; vertical asymptotes are y=±ax/b. Latus rectum length is 2b²/a."],["Focal property and verification","Every point on the hyperbola satisfies |PF₁−PF₂|=2a. Substitute coordinates into the standard equation to verify membership."]]}];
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
function build(id){if(id!=="class11-hyperbola")throw Error('Unknown topic');return [{"q":"Find the transverse axis length of x²/9−y²/16=1.","o":["6","7","5","8"],"a":0,"why":"Length is 2a."},{"q":"Find the positive focus y-coordinate of y²/9−x²/16=1.","o":["6","5","4","7"],"a":1,"why":"c=√(a²+b²)."},{"q":"Find the eccentricity of x²/9−y²/16=1.","o":["3/5","4/3","5/3","5/4"],"a":2,"why":"e=c/a."},{"q":"Find the conjugate axis length of x²/9−y²/16=1.","o":["9","7","10","8"],"a":3,"why":"Length is 2b."},{"q":"Find the absolute difference of focal distances for a point on x²/9−y²/16=1.","o":["6","7","5","8"],"a":0,"why":"The difference is 2a."},{"q":"Find the latus rectum length of x²/9−y²/16=1.","o":["35/3","32/3","29/3","38/3"],"a":1,"why":"Length is 2b²/a."},{"q":"Find the transverse axis length of x²/36−y²/64=1.","o":["13","11","12","14"],"a":2,"why":"Length is 2a."},{"q":"Find the positive focus y-coordinate of y²/36−x²/64=1.","o":["11","9","12","10"],"a":3,"why":"c=√(a²+b²)."},{"q":"Find the eccentricity of x²/36−y²/64=1.","o":["5/3","3/5","4/3","5/4"],"a":0,"why":"e=c/a."},{"q":"Find the conjugate axis length of x²/36−y²/64=1.","o":["17","16","15","18"],"a":1,"why":"Length is 2b."},{"q":"Find the absolute difference of focal distances for a point on x²/36−y²/64=1.","o":["13","11","12","14"],"a":2,"why":"The difference is 2a."},{"q":"Find the latus rectum length of x²/36−y²/64=1.","o":["67/3","61/3","70/3","64/3"],"a":3,"why":"Length is 2b²/a."},{"q":"Find the transverse axis length of x²/81−y²/144=1.","o":["18","19","17","20"],"a":0,"why":"Length is 2a."},{"q":"Find the positive focus y-coordinate of y²/81−x²/144=1.","o":["16","15","14","17"],"a":1,"why":"c=√(a²+b²)."},{"q":"Find the eccentricity of x²/81−y²/144=1.","o":["3/5","4/3","5/3","5/4"],"a":2,"why":"e=c/a."},{"q":"Find the conjugate axis length of x²/81−y²/144=1.","o":["25","23","26","24"],"a":3,"why":"Length is 2b."},{"q":"Find the absolute difference of focal distances for a point on x²/81−y²/144=1.","o":["18","19","17","20"],"a":0,"why":"The difference is 2a."},{"q":"Find the latus rectum length of x²/81−y²/144=1.","o":["99/3","96/3","93/3","102/3"],"a":1,"why":"Length is 2b²/a."},{"q":"Find the transverse axis length of x²/144−y²/256=1.","o":["25","23","24","26"],"a":2,"why":"Length is 2a."},{"q":"Find the positive focus y-coordinate of y²/144−x²/256=1.","o":["21","19","22","20"],"a":3,"why":"c=√(a²+b²)."},{"q":"Find the eccentricity of x²/144−y²/256=1.","o":["5/3","3/5","4/3","5/4"],"a":0,"why":"e=c/a."},{"q":"Find the conjugate axis length of x²/144−y²/256=1.","o":["33","32","31","34"],"a":1,"why":"Length is 2b."},{"q":"Find the absolute difference of focal distances for a point on x²/144−y²/256=1.","o":["25","23","24","26"],"a":2,"why":"The difference is 2a."},{"q":"Find the latus rectum length of x²/144−y²/256=1.","o":["131/3","125/3","134/3","128/3"],"a":3,"why":"Length is 2b²/a."},{"q":"Find the transverse axis length of x²/225−y²/400=1.","o":["30","31","29","32"],"a":0,"why":"Length is 2a."},{"q":"Find the positive focus y-coordinate of y²/225−x²/400=1.","o":["26","25","24","27"],"a":1,"why":"c=√(a²+b²)."},{"q":"Find the eccentricity of x²/225−y²/400=1.","o":["3/5","4/3","5/3","5/4"],"a":2,"why":"e=c/a."},{"q":"Find the conjugate axis length of x²/225−y²/400=1.","o":["41","39","42","40"],"a":3,"why":"Length is 2b."},{"q":"Find the absolute difference of focal distances for a point on x²/225−y²/400=1.","o":["30","31","29","32"],"a":0,"why":"The difference is 2a."},{"q":"Find the latus rectum length of x²/225−y²/400=1.","o":["163/3","160/3","157/3","166/3"],"a":1,"why":"Length is 2b²/a."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Horizontal transverse axis','Vertical transverse axis'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value] of [['Semi-transverse axis a',3],['Semi-conjugate axis b',4],['Centre h',0],['Centre k',0],['Curve parameter t',0.8],['Branch sign (+1 or −1)',1],['Test point x',3],['Test point y',0]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.step='any';input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fmt=v=>Number(v.toFixed(5)).toString();function calculate(){out.replaceChildren();const [a,b,h,k,t,s,x,y]=inputs.map(x=>Number(x.value)),horizontal=modes.value==='0';const add=s=>{const p=document.createElement('p');p.textContent=s;p.style.overflowWrap='anywhere';out.append(p)};if(inputs.some(x=>!x.value.trim())||![a,b,h,k,t,s,x,y].every(Number.isFinite)||a<0.5||b<0.5||a>30||b>30||Math.abs(t)>2||Math.abs(s)!==1||Math.max(Math.abs(h),Math.abs(k),Math.abs(x),Math.abs(y))>100){add('Use axes from 0.5 to 30, coordinates within ±100, t within ±2 and branch sign ±1.');return}const c=Math.hypot(a,b),ecc=c/a,d=a/ecc,lr=b*b/a,point=(u,v)=>horizontal?[h+u,k+v]:[h+v,k+u],F=point(-c,0),G=point(c,0),P=point(s*a*Math.cosh(t),b*Math.sinh(t)),V=point(a,0),W=point(-a,0),f=p=>'('+p.map(fmt).join(', ')+')';add('Equation: '+(horizontal?'(x − ('+h+'))²/'+(a*a)+' − (y − ('+k+'))²/'+(b*b):'(y − ('+k+'))²/'+(a*a)+' − (x − ('+h+'))²/'+(b*b))+' = 1');add('Centre '+f([h,k])+'; transverse axis '+2*a+'; conjugate axis '+2*b);add('Vertices '+f(V)+' and '+f(W));add('c = √('+a+'² + '+b+'²) = '+fmt(c));add('Foci '+f(F)+' and '+f(G));add('Eccentricity = c/a = '+fmt(ecc));add('Directrices: '+(horizontal?'x':'y')+' = '+fmt((horizontal?h:k)-d)+' and '+fmt((horizontal?h:k)+d));add('Asymptotes: y − ('+k+') = ±'+fmt(horizontal?b/a:a/b)+'(x − ('+h+'))');add('Latus rectum length = 2b²/a = '+fmt(2*lr));const p1=Math.hypot(P[0]-F[0],P[1]-F[1]),p2=Math.hypot(P[0]-G[0],P[1]-G[1]);add('Generated point '+f(P)+': |'+fmt(p1)+' − '+fmt(p2)+'| = '+fmt(Math.abs(p1-p2))+' = 2a');const z=horizontal?((x-h)/a)**2-((y-k)/b)**2:((y-k)/a)**2-((x-h)/b)**2;add('Test point substitution = '+fmt(z)+'; '+(Math.abs(z-1)<1e-8?'on hyperbola':'not on hyperbola'));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 340');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Hyperbola with foci and asymptotes');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [key,val] of Object.entries(attrs))z.setAttribute(key,val);svg.append(z);return z},R=1.15*Math.max(5,Math.abs(h)+c,Math.abs(k)+c,Math.abs(P[0]),Math.abs(P[1]),Math.abs(x),Math.abs(y),Math.abs(h)+lr,Math.abs(k)+lr),X=x=>170+150*x/R,Y=y=>170-150*y/R;const defs=el('defs',{}),clip=document.createElementNS(ns,'clipPath');clip.setAttribute('id','hyperbolaClip');const rect=document.createElementNS(ns,'rect');for(const [key,val] of Object.entries({x:20,y:20,width:300,height:300}))rect.setAttribute(key,val);clip.append(rect);defs.append(clip);const line=(p,q,color,dash='none')=>el('line',{x1:X(p[0]),y1:Y(p[1]),x2:X(q[0]),y2:Y(q[1]),stroke:color,'stroke-width':2,'stroke-dasharray':dash,'clip-path':'url(#hyperbolaClip)'});for(let i=-10;i<=10;i++){el('line',{x1:X(i*R/10),x2:X(i*R/10),y1:20,y2:320,stroke:'#94a3b8','stroke-opacity':i===0?1:.2});el('line',{x1:20,x2:320,y1:Y(i*R/10),y2:Y(i*R/10),stroke:'#94a3b8','stroke-opacity':i===0?1:.2})}for(const sign of [-1,1]){const slope=sign*(horizontal?b/a:a/b);line([-R,k+slope*(-R-h)],[R,k+slope*(R-h)],'#9333ea','5 3');const coord=(horizontal?h:k)+sign*d;line(horizontal?[coord,-R]:[-R,coord],horizontal?[coord,R]:[R,coord],'#64748b','3 3');line(point(sign*c,-lr),point(sign*c,lr),'#d97706');const T=Math.acosh(1+2*R/a);el('polyline',{points:Array.from({length:201},(_,i)=>{const q=-T+2*T*i/200,p=point(sign*a*Math.cosh(q),b*Math.sinh(q));return X(p[0])+','+Y(p[1])}).join(' '),fill:'none',stroke:'#2563eb','stroke-width':3,'clip-path':'url(#hyperbolaClip)'})}line(P,F,'#16a34a');line(P,G,'#16a34a');for(const [p,label,color] of [[F,'F₁','#9333ea'],[G,'F₂','#9333ea'],[V,'V₁','#2563eb'],[W,'V₂','#2563eb'],[[h,k],'C','#2563eb'],[P,'P','#2563eb'],[[x,y],'Test','#d97706']]){el('circle',{cx:X(p[0]),cy:Y(p[1]),r:4,fill:color});el('text',{x:X(p[0])+5,y:Y(p[1])-7,'font-size':11,fill:'currentColor'}).textContent=label}out.append(svg);add('Graph axis range ±'+fmt(R));}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Hyperbola={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
