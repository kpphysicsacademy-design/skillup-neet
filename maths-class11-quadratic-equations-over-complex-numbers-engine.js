/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-quadratic-equations-over-complex-numbers","title":"Quadratic Equations over Complex Numbers","chapter":"Complex Numbers and Quadratic Equations","cards":[["Discriminant","For real coefficients and a≠0, Δ=b²−4ac. Positive Δ gives distinct real roots, zero gives a repeated real root, and negative Δ gives nonreal conjugate roots."],["Quadratic formula","x=(−b±√Δ)/(2a). For Δ<0, √Δ=i√(−Δ), giving real part −b/(2a) and imaginary parts ±√(−Δ)/(2a)."],["Conjugate pairs and verification","Nonreal roots of real-coefficient quadratics occur in conjugate pairs. Their sum is −b/a and product is c/a. Plot each root as its real and imaginary coordinates. Verify each root by substituting it into ax²+bx+c and checking that the result is zero. For a repeated root both plotted points coincide."]]}];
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
function build(id){if(id!=="class11-quadratic-equations-over-complex-numbers")throw Error('Unknown topic');return [{"q":"Find the discriminant of x² − 4x + 3 = 0.","o":["4","0","−4","16"],"a":0,"why":"Δ=b²−4ac=4."},{"q":"Find the repeated root of x² − 4x + 4 = 0.","o":["-2","2","3","1"],"a":1,"why":"The discriminant is zero and the repeated root is −b/(2a)."},{"q":"Find the roots of x² + 4 = 0.","o":["±2","±3i","±2i","±1i"],"a":2,"why":"x²=−n² gives x=±ni."},{"q":"Find the discriminant of x² − 6x + 8 = 0.","o":["0","−4","36","4"],"a":3,"why":"Δ=b²−4ac=4."},{"q":"Find the repeated root of x² − 6x + 9 = 0.","o":["3","-3","4","2"],"a":0,"why":"The discriminant is zero and the repeated root is −b/(2a)."},{"q":"Find the roots of x² + 9 = 0.","o":["±3","±3i","±4i","±2i"],"a":1,"why":"x²=−n² gives x=±ni."},{"q":"Find the discriminant of x² − 8x + 15 = 0.","o":["0","−4","4","64"],"a":2,"why":"Δ=b²−4ac=4."},{"q":"Find the repeated root of x² − 8x + 16 = 0.","o":["-4","5","3","4"],"a":3,"why":"The discriminant is zero and the repeated root is −b/(2a)."},{"q":"Find the roots of x² + 16 = 0.","o":["±4i","±4","±5i","±3i"],"a":0,"why":"x²=−n² gives x=±ni."},{"q":"Find the discriminant of x² − 10x + 24 = 0.","o":["0","4","−4","100"],"a":1,"why":"Δ=b²−4ac=4."},{"q":"Find the repeated root of x² − 10x + 25 = 0.","o":["-5","6","5","4"],"a":2,"why":"The discriminant is zero and the repeated root is −b/(2a)."},{"q":"Find the roots of x² + 25 = 0.","o":["±5","±6i","±4i","±5i"],"a":3,"why":"x²=−n² gives x=±ni."},{"q":"Find the discriminant of x² − 12x + 35 = 0.","o":["4","0","−4","144"],"a":0,"why":"Δ=b²−4ac=4."},{"q":"Find the repeated root of x² − 12x + 36 = 0.","o":["-6","6","7","5"],"a":1,"why":"The discriminant is zero and the repeated root is −b/(2a)."},{"q":"Find the roots of x² + 36 = 0.","o":["±6","±7i","±6i","±5i"],"a":2,"why":"x²=−n² gives x=±ni."},{"q":"Find the discriminant of x² − 14x + 48 = 0.","o":["0","−4","196","4"],"a":3,"why":"Δ=b²−4ac=4."},{"q":"Find the repeated root of x² − 14x + 49 = 0.","o":["7","-7","8","6"],"a":0,"why":"The discriminant is zero and the repeated root is −b/(2a)."},{"q":"Find the roots of x² + 49 = 0.","o":["±7","±7i","±8i","±6i"],"a":1,"why":"x²=−n² gives x=±ni."},{"q":"Find the discriminant of x² − 16x + 63 = 0.","o":["0","−4","4","256"],"a":2,"why":"Δ=b²−4ac=4."},{"q":"Find the repeated root of x² − 16x + 64 = 0.","o":["-8","9","7","8"],"a":3,"why":"The discriminant is zero and the repeated root is −b/(2a)."},{"q":"Find the roots of x² + 64 = 0.","o":["±8i","±8","±9i","±7i"],"a":0,"why":"x²=−n² gives x=±ni."},{"q":"Find the discriminant of x² − 18x + 80 = 0.","o":["0","4","−4","324"],"a":1,"why":"Δ=b²−4ac=4."},{"q":"Find the repeated root of x² − 18x + 81 = 0.","o":["-9","10","9","8"],"a":2,"why":"The discriminant is zero and the repeated root is −b/(2a)."},{"q":"Find the roots of x² + 81 = 0.","o":["±9","±10i","±8i","±9i"],"a":3,"why":"x²=−n² gives x=±ni."},{"q":"Find the discriminant of x² − 20x + 99 = 0.","o":["4","0","−4","400"],"a":0,"why":"Δ=b²−4ac=4."},{"q":"Find the repeated root of x² − 20x + 100 = 0.","o":["-10","10","11","9"],"a":1,"why":"The discriminant is zero and the repeated root is −b/(2a)."},{"q":"Find the roots of x² + 100 = 0.","o":["±10","±11i","±10i","±9i"],"a":2,"why":"x²=−n² gives x=±ni."},{"q":"Find the discriminant of x² − 22x + 120 = 0.","o":["0","−4","484","4"],"a":3,"why":"Δ=b²−4ac=4."},{"q":"Find the repeated root of x² − 22x + 121 = 0.","o":["11","-11","12","10"],"a":0,"why":"The discriminant is zero and the repeated root is −b/(2a)."},{"q":"Find the roots of x² + 121 = 0.","o":["±11","±11i","±12i","±10i"],"a":1,"why":"x²=−n² gives x=±ni."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();for(const [name,value] of [['Coefficient a',1],['Coefficient b',2],['Coefficient c',5]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.step='any';input.value=value;label.append(input);root.append(label)}['Custom equation','Positive discriminant','Zero discriminant','Negative discriminant'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});const inputs=[...root.querySelectorAll('input')];function calculate(){out.replaceChildren();const [a,b,c]=inputs.map(x=>Number(x.value));if(inputs.some(x=>!x.value.trim())||![a,b,c].every(x=>Number.isFinite(x)&&Math.abs(x)<=10000)||a===0){out.textContent='Enter finite coefficients between −10000 and 10000 with a nonzero.';return}const D=b*b-4*a*c,u=-b/(2*a),v=Math.sqrt(Math.abs(D))/(2*a),q=D>0?-0.5*(b+(b>=0?1:-1)*Math.sqrt(D)):0,roots=D>0?[[q/a,0],[c/q,0]]:D===0?[[u,0],[u,0]]:[[u,v],[u,-v]],f=n=>Number(n.toPrecision(8)),z=(x,y)=>y===0?String(f(x)):f(x)+(y<0?' − ':' + ')+f(Math.abs(y))+'i';if(!roots.flat().every(Number.isFinite)){out.textContent='Result exceeds numerical range.';return}for(const s of ['1. Discriminant Δ = b² − 4ac = '+f(D),'2. Nature: '+(D>0?'Two distinct real roots':D===0?'Repeated real root':'Complex conjugate roots'),'3. Quadratic formula: x = (−b ± √Δ)/(2a)','4. Substitute: ('+(-b)+' ± '+(D<0?'i√'+f(-D):'√'+f(D))+') / ('+2*a+')','5. Roots: '+z(...roots[0])+' and '+z(...roots[1]),'Sum = −b/a = '+f(-b/a)+'; product = c/a = '+f(c/a)]){const p=document.createElement('p');p.textContent=s;out.append(p)}const add=(name,detail)=>{const p=document.createElement('p');const strong=document.createElement('strong');strong.textContent=name+': ';p.append(strong,document.createTextNode(detail));out.append(p)},mul=([x,y],[u,v])=>[x*u-y*v,x*v+y*u],sum=[roots[0][0]+roots[1][0],roots[0][1]+roots[1][1]],prod=mul(roots[0],roots[1]),tol=1e-9;roots.forEach(([x,y],i)=>{const sq=mul([x,y],[x,y]),re=a*sq[0]+b*x+c,im=a*sq[1]+b*y,err=Math.hypot(re,im),norm=Math.abs(a)*Math.hypot(x,y)**2+Math.abs(b)*Math.hypot(x,y)+Math.abs(c);add('Root '+(i+1)+' substitution','P('+z(x,y)+') = '+z(re,im)+'; residual '+err.toExponential(3)+'; '+(Number.isFinite(err)&&err<=tol*Math.max(1,norm)?'consistent':'numerical mismatch'))});for(const [name,pair,target] of [['Vieta sum',sum,-b/a],['Vieta product',prod,c/a]]){const err=Math.hypot(pair[0]-target,pair[1]);add(name,z(...pair)+'; expected '+f(target)+'; residual '+err.toExponential(3)+'; '+(Number.isFinite(err)&&err<=tol*Math.max(1,Math.abs(target))?'consistent':'numerical mismatch'))}if(D<0)add('Conjugate pair','Equal real parts and opposite imaginary parts: '+(roots[0][0]===roots[1][0]&&roots[0][1]===-roots[1][1]?'verified':'mismatch'));if(D===0)add('Repeated root','Both roots coincide at '+z(...roots[0]));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),scale=Math.max(1,...roots.flat().map(Math.abs))*1.2,X=x=>150+x/scale*100,Y=y=>125-y/scale*100;svg.setAttribute('viewBox','0 0 300 250');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Complex plane showing both quadratic roots');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z};el('line',{x1:15,y1:125,x2:285,y2:125,stroke:'#64748b'});el('line',{x1:150,y1:10,x2:150,y2:240,stroke:'#64748b'});el('text',{x:270,y:118,'font-size':12,fill:'currentColor'}).textContent='Re';el('text',{x:158,y:20,'font-size':12,fill:'currentColor'}).textContent='Im';if(D<0)el('line',{x1:X(roots[0][0]),y1:Y(roots[0][1]),x2:X(roots[1][0]),y2:Y(roots[1][1]),stroke:'#94a3b8','stroke-dasharray':'4 4'});roots.forEach(([x,y],i)=>{el('line',{x1:150,y1:125,x2:X(x),y2:Y(y),stroke:i?'#15803d':'#2563eb','stroke-width':2});el('circle',{cx:X(x),cy:Y(y),r:5,fill:i?'#15803d':'#2563eb'});el('text',{x:X(x)+6,y:Y(y)+(i?15:-7),'font-size':11,fill:i?'#15803d':'#2563eb'}).textContent='x'+(i+1)});out.append(svg);}modes.onchange=()=>{const m=Number(modes.value);if(m)inputs.forEach((x,i)=>x.value=[[1,2,-3],[1,2,1],[1,2,5]][m-1][i]);calculate()};root.oninput=()=>{modes.value='0';calculate()};$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11ComplexQuadratic={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
