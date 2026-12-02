/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-mean-value-theorem","title":"Mean Value Theorem","chapter":"Continuity and Differentiability","cards":[["Conditions","Continuity on [a,b] and differentiability on (a,b), with a<b, guarantee the Mean Value Theorem."],["Rolle’s theorem","If additionally f(a)=f(b), there is an interior c with f′(c)=0."],["Lagrange’s Mean Value Theorem","There is an interior c with f′(c)=(f(b)−f(a))/(b−a). The tangent is parallel to the secant."]]}];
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
function build(id){if(id!=="class12-mean-value-theorem")throw Error('Unknown topic');return [{"q":"For f(x)=x² on [1,5], find the secant slope.","o":["6","7","5","12"],"a":0,"why":"Factor b²−a²=(b−a)(b+a)."},{"q":"For f(x)=x² on [1,5], find the MVT point c.","o":["1","3","5","6"],"a":1,"why":"Solve 2c=a+b."},{"q":"For f(x)=(x−1)² on [0,2], find the Rolle point.","o":["0","2","1","3"],"a":2,"why":"The endpoints have equal values and f′(c)=2(c−1)=0."},{"q":"For f(x)=2x+1 on [0,2], which c satisfies MVT?","o":["Only c=1","Only c=0","No c","Every c in (0,2)"],"a":3,"why":"The derivative equals the secant slope everywhere."},{"q":"For f(x)=x² on [2,6], find the secant slope.","o":["8","9","7","16"],"a":0,"why":"Factor b²−a²=(b−a)(b+a)."},{"q":"For f(x)=x² on [2,6], find the MVT point c.","o":["2","4","6","8"],"a":1,"why":"Solve 2c=a+b."},{"q":"For f(x)=(x−2)² on [1,3], find the Rolle point.","o":["1","3","2","4"],"a":2,"why":"The endpoints have equal values and f′(c)=2(c−2)=0."},{"q":"For f(x)=3x+1 on [0,2], which c satisfies MVT?","o":["Only c=1","Only c=0","No c","Every c in (0,2)"],"a":3,"why":"The derivative equals the secant slope everywhere."},{"q":"For f(x)=x² on [3,7], find the secant slope.","o":["10","11","9","20"],"a":0,"why":"Factor b²−a²=(b−a)(b+a)."},{"q":"For f(x)=x² on [3,7], find the MVT point c.","o":["3","5","7","10"],"a":1,"why":"Solve 2c=a+b."},{"q":"For f(x)=(x−3)² on [2,4], find the Rolle point.","o":["2","4","3","5"],"a":2,"why":"The endpoints have equal values and f′(c)=2(c−3)=0."},{"q":"For f(x)=4x+1 on [0,2], which c satisfies MVT?","o":["Only c=1","Only c=0","No c","Every c in (0,2)"],"a":3,"why":"The derivative equals the secant slope everywhere."},{"q":"For f(x)=x² on [4,8], find the secant slope.","o":["12","13","11","24"],"a":0,"why":"Factor b²−a²=(b−a)(b+a)."},{"q":"For f(x)=x² on [4,8], find the MVT point c.","o":["4","6","8","12"],"a":1,"why":"Solve 2c=a+b."},{"q":"For f(x)=(x−4)² on [3,5], find the Rolle point.","o":["3","5","4","6"],"a":2,"why":"The endpoints have equal values and f′(c)=2(c−4)=0."},{"q":"For f(x)=5x+1 on [0,2], which c satisfies MVT?","o":["Only c=1","Only c=0","No c","Every c in (0,2)"],"a":3,"why":"The derivative equals the secant slope everywhere."},{"q":"For f(x)=x² on [5,9], find the secant slope.","o":["14","15","13","28"],"a":0,"why":"Factor b²−a²=(b−a)(b+a)."},{"q":"For f(x)=x² on [5,9], find the MVT point c.","o":["5","7","9","14"],"a":1,"why":"Solve 2c=a+b."},{"q":"For f(x)=(x−5)² on [4,6], find the Rolle point.","o":["4","6","5","7"],"a":2,"why":"The endpoints have equal values and f′(c)=2(c−5)=0."},{"q":"For f(x)=6x+1 on [0,2], which c satisfies MVT?","o":["Only c=1","Only c=0","No c","Every c in (0,2)"],"a":3,"why":"The derivative equals the secant slope everywhere."},{"q":"Which condition is required on [a,b] for MVT?","o":["Continuity","Strict increase","Constant derivative","Equal endpoint values"],"a":0,"why":"Continuity is required on the closed interval."},{"q":"Where must f be differentiable for MVT?","o":["Only at a","(a,b)","Only at b","Outside [a,b]"],"a":1,"why":"Differentiability is required in the interior."},{"q":"What extra condition does Rolle’s theorem require?","o":["f′(a)=f′(b)","f(a)=0","f(a)=f(b)","f(b)=1"],"a":2,"why":"Equal endpoint values make the secant horizontal."},{"q":"Why does |x| on [−1,1] fail the differentiability hypothesis?","o":["Discontinuous at 1","Undefined at −1","Unequal endpoint values","Corner at x=0"],"a":3,"why":"The one-sided derivatives at zero differ."},{"q":"For f(x)=x³ on [−1,1], which positive c satisfies MVT?","o":["1/√3","1/3","1","0"],"a":0,"why":"The secant slope is 1; solve 3c²=1."},{"q":"For f(x)=1/x on [−1,1], which hypothesis fails?","o":["Equal endpoints only","Continuity on [−1,1]","Positive derivative","Finite endpoint values"],"a":1,"why":"The function is undefined at zero."},{"q":"For f(x)=sin x on [0,π], find a Rolle point.","o":["0","π","π/2","π/4"],"a":2,"why":"cos c=0 at π/2."},{"q":"For f(x)=ln x on [1,e], find c.","o":["1/e","e","1","e−1"],"a":3,"why":"1/c=1/(e−1)."},{"q":"What geometric relation does MVT guarantee?","o":["Parallel tangent and secant","Perpendicular tangent and secant","Horizontal secant always","Equal endpoint derivatives"],"a":0,"why":"Their slopes are equal."},{"q":"Does MVT guarantee a unique c?","o":["Yes, always","No","Only for every polynomial","Only for every continuous function"],"a":1,"why":"There may be multiple interior points with the required derivative."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Quadratic x²','Cubic x³','Rolle parabola','Absolute value (corner)'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});const fields=[['Left endpoint',-1],['Right endpoint',3],['Coefficient',1],['Center',1]].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='0.1';i.value=v;l.append(i);root.append(l);return i});function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const [a,b,k,h]=fields.map(i=>Number(i.value)),m=Number(mode.value);if(fields.some(i=>!i.value.trim())||![a,b,k,h].every(v=>Number.isFinite(v)&&Math.abs(v)<=100)||a>=b||k===0){line('Enter finite values from −100 to 100, a < b and nonzero coefficient.');return}const f=x=>k*(m===0?x*x:m===1?x*x*x:m===2?(x-h)**2:Math.abs(x-h)),d=x=>k*(m===0?2*x:m===1?3*x*x:m===2?2*(x-h):Math.sign(x-h));const s=(f(b)-f(a))/(b-a),valid=m!==3||h<=a||h>=b;let cs=m===0?[(a+b)/2]:m===1?[Math.sqrt(s/(3*k)),-Math.sqrt(s/(3*k))]:m===2?[(a+b)/2]:[(a+b)/2];cs=[...new Set(cs)].filter(x=>x>a&&x<b&&Math.abs(d(x)-s)<1e-7*Math.max(1,Math.abs(s)));if(!valid)cs=[];line('Continuity: yes. Interior differentiability: '+(valid?'yes':'no — corner inside interval'));line('Secant slope = ('+f(b).toPrecision(7)+' − '+f(a).toPrecision(7)+') / ('+b+' − '+a+') = '+s.toPrecision(7));line('Rolle conditions: '+(valid&&Math.abs(f(b)-f(a))<1e-9?'satisfied':'not satisfied'));line(valid?'Solve f′(c) = '+s.toPrecision(7):'MVT guarantee does not apply.');cs.forEach(c=>line('c = '+c.toPrecision(7)+'; tangent slope = '+d(c).toPrecision(7)));if(m===3&&valid)line('Every interior point satisfies MVT.');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 240');svg.setAttribute('role','img');svg.setAttribute('aria-label','Function, secant and parallel tangents');const pts=Array.from({length:201},(_,i)=>a+(b-a)*i/200),ys=pts.map(f),lo=Math.min(...ys),hi=Math.max(...ys),pad=Math.max((hi-lo)*.15,1e-8),X=x=>20+280*(x-a)/(b-a),Y=y=>220-200*(y-lo+pad)/(hi-lo+2*pad);function el(tag,attrs){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));svg.append(z)}el('polyline',{points:pts.map(x=>X(x)+','+Y(f(x))).join(' '),fill:'none',stroke:'#2563eb','stroke-width':2});el('line',{x1:X(a),y1:Y(f(a)),x2:X(b),y2:Y(f(b)),stroke:'#64748b','stroke-width':2});cs.forEach(c=>{const l=Math.max(a,c-(b-a)/5),r=Math.min(b,c+(b-a)/5);el('line',{x1:X(l),y1:Y(f(c)+s*(l-c)),x2:X(r),y2:Y(f(c)+s*(r-c)),stroke:'#16a34a','stroke-width':2});el('circle',{cx:X(c),cy:Y(f(c)),r:4,fill:'#16a34a'})});out.append(svg);line('Blue: function; gray: secant; green: tangent.')}mode.onchange=draw;root.onchange=draw;$('simCalculate').onclick=draw;draw()}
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
w.SkillUpClass12MeanValue={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
