/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-rate-of-change-of-quantities","title":"Rate of Change of Quantities","chapter":"Applications of Derivatives","cards":[["Instantaneous rate","The derivative dy/dt measures instantaneous change in y per unit time. For position s(t), velocity is s′(t) and acceleration is s″(t)."],["Related rates","Differentiate the geometric relationship with respect to time before substituting values: dA/dt=2πr dr/dt, dV/dt=4πr² dr/dt for a sphere."],["Applications","For a cube, dV/dt=3l² dl/dt. For a rectangle, dA/dt=L dW/dt+W dL/dt. Keep signs and units consistent."]]}];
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
function build(id){if(id!=="class12-rate-of-change-of-quantities")throw Error('Unknown topic');return [{"q":"Position s=2t² metres. Find velocity at t=3 s.","o":["12","6","18","4"],"a":0,"why":"v=ds/dt=4t; substitute t=3."},{"q":"Position s=2t³ metres. Find acceleration at t=2 s.","o":["12","24","8","16"],"a":1,"why":"a=d²s/dt²=6×2×t."},{"q":"Circle radius 2 cm increases at 2 cm/s. Find area rate in cm²/s.","o":["4π","4π/2","8π","16π"],"a":2,"why":"dA/dt=2πr dr/dt."},{"q":"Sphere radius 2 cm increases at 1 cm/s. Find volume rate in cm³/s.","o":["8π","8π/3","32π","16π"],"a":3,"why":"dV/dt=4πr² dr/dt."},{"q":"Cube edge 2 cm grows at 2 cm/s. Find volume rate in cm³/s.","o":["24","12","12","48"],"a":0,"why":"dV/dt=3l² dl/dt."},{"q":"Rectangle length 5 cm and width 2 cm grow at 2 and 1 cm/s respectively. Find area rate in cm²/s.","o":["7","9","12","6"],"a":1,"why":"dA/dt=W dL/dt+L dW/dt."},{"q":"Position s=3t² metres. Find velocity at t=3 s.","o":["9","27","18","6"],"a":2,"why":"v=ds/dt=6t; substitute t=3."},{"q":"Position s=3t³ metres. Find acceleration at t=2 s.","o":["18","12","24","36"],"a":3,"why":"a=d²s/dt²=6×3×t."},{"q":"Circle radius 3 cm increases at 2 cm/s. Find area rate in cm²/s.","o":["12π","6π","9π/2","24π"],"a":0,"why":"dA/dt=2πr dr/dt."},{"q":"Sphere radius 3 cm increases at 1 cm/s. Find volume rate in cm³/s.","o":["18π","36π","12π/3","72π"],"a":1,"why":"dV/dt=4πr² dr/dt."},{"q":"Cube edge 3 cm grows at 2 cm/s. Find volume rate in cm³/s.","o":["27","18","54","108"],"a":2,"why":"dV/dt=3l² dl/dt."},{"q":"Rectangle length 6 cm and width 3 cm grow at 2 and 1 cm/s respectively. Find area rate in cm²/s.","o":["9","15","9","12"],"a":3,"why":"dA/dt=W dL/dt+L dW/dt."},{"q":"Position s=4t² metres. Find velocity at t=3 s.","o":["24","12","36","8"],"a":0,"why":"v=ds/dt=8t; substitute t=3."},{"q":"Position s=4t³ metres. Find acceleration at t=2 s.","o":["24","48","16","32"],"a":1,"why":"a=d²s/dt²=6×4×t."},{"q":"Circle radius 4 cm increases at 2 cm/s. Find area rate in cm²/s.","o":["8π","16π/2","16π","32π"],"a":2,"why":"dA/dt=2πr dr/dt."},{"q":"Sphere radius 4 cm increases at 1 cm/s. Find volume rate in cm³/s.","o":["32π","16π/3","128π","64π"],"a":3,"why":"dV/dt=4πr² dr/dt."},{"q":"Cube edge 4 cm grows at 2 cm/s. Find volume rate in cm³/s.","o":["96","48","24","192"],"a":0,"why":"dV/dt=3l² dl/dt."},{"q":"Rectangle length 7 cm and width 4 cm grow at 2 and 1 cm/s respectively. Find area rate in cm²/s.","o":["11","15","18","12"],"a":1,"why":"dA/dt=W dL/dt+L dW/dt."},{"q":"Position s=5t² metres. Find velocity at t=3 s.","o":["15","45","30","10"],"a":2,"why":"v=ds/dt=10t; substitute t=3."},{"q":"Position s=5t³ metres. Find acceleration at t=2 s.","o":["30","20","40","60"],"a":3,"why":"a=d²s/dt²=6×5×t."},{"q":"Circle radius 5 cm increases at 2 cm/s. Find area rate in cm²/s.","o":["20π","10π","25π/2","40π"],"a":0,"why":"dA/dt=2πr dr/dt."},{"q":"Sphere radius 5 cm increases at 1 cm/s. Find volume rate in cm³/s.","o":["50π","100π","20π/3","200π"],"a":1,"why":"dV/dt=4πr² dr/dt."},{"q":"Cube edge 5 cm grows at 2 cm/s. Find volume rate in cm³/s.","o":["75","30","150","300"],"a":2,"why":"dV/dt=3l² dl/dt."},{"q":"Rectangle length 8 cm and width 5 cm grow at 2 and 1 cm/s respectively. Find area rate in cm²/s.","o":["13","21","15","18"],"a":3,"why":"dA/dt=W dL/dt+L dW/dt."},{"q":"Position s=6t² metres. Find velocity at t=3 s.","o":["36","18","54","12"],"a":0,"why":"v=ds/dt=12t; substitute t=3."},{"q":"Position s=6t³ metres. Find acceleration at t=2 s.","o":["36","72","24","48"],"a":1,"why":"a=d²s/dt²=6×6×t."},{"q":"Circle radius 6 cm increases at 2 cm/s. Find area rate in cm²/s.","o":["12π","36π/2","24π","48π"],"a":2,"why":"dA/dt=2πr dr/dt."},{"q":"Sphere radius 6 cm increases at 1 cm/s. Find volume rate in cm³/s.","o":["72π","24π/3","288π","144π"],"a":3,"why":"dV/dt=4πr² dr/dt."},{"q":"Cube edge 6 cm grows at 2 cm/s. Find volume rate in cm³/s.","o":["216","108","36","432"],"a":0,"why":"dV/dt=3l² dl/dt."},{"q":"Rectangle length 9 cm and width 6 cm grow at 2 and 1 cm/s respectively. Find area rate in cm²/s.","o":["15","21","24","18"],"a":1,"why":"dA/dt=W dL/dt+L dW/dt."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Motion: s=ut+½at²','Circle area','Sphere volume','Cube volume','Rectangle area'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});const definitions=[[['Initial velocity (m/s)',2],['Acceleration (m/s²)',3],['Time (s)',2]],[['Radius (cm)',3],['Radius rate (cm/s)',2]],[['Radius (cm)',3],['Radius rate (cm/s)',2]],[['Edge (cm)',3],['Edge rate (cm/s)',2]],[['Length (cm)',4],['Width (cm)',3],['Length rate (cm/s)',2],['Width rate (cm/s)',1]]];let fields=[];function setup(){root.replaceChildren();fields=definitions[Number(mode.value)].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const k=Number(mode.value),[a,b,c,d]=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim()||!Number.isFinite(Number(i.value))||Math.abs(Number(i.value))>10000)||(k===0?c<0:a<=0||k===4&&b<=0)){line('Enter finite values within ±10000, positive dimensions and nonnegative elapsed time.');return}const f=t=>k===0?a*t+b*t*t/2:k===1?Math.PI*(a+b*t)**2:k===2?4*Math.PI*(a+b*t)**3/3:k===3?(a+b*t)**3:(a+c*t)*(b+d*t),rate=t=>k===0?a+b*t:k===1?2*Math.PI*(a+b*t)*b:k===2?4*Math.PI*(a+b*t)**2*b:k===3?3*(a+b*t)**2*b:c*(b+d*t)+d*(a+c*t),t=k===0?c:0,unit=k===0?'m/s':k===1||k===4?'cm²/s':'cm³/s';line(['s(t)=ut+½at²; v=u+at; acceleration=a','A=πr²; dA/dt=2πr dr/dt','V=4πr³/3; dV/dt=4πr² dr/dt','V=l³; dV/dt=3l² dl/dt','A=LW; dA/dt=W dL/dt+L dW/dt'][k]);line(['v='+a+' + ('+b+')×'+c,'2π×'+a+'×'+b,'4π×'+a+'²×'+b,'3×'+a+'²×'+b,b+'×'+c+' + '+a+'×'+d][k]);line('Instantaneous rate = '+rate(t).toPrecision(8)+' '+unit);if(k===0)line('Acceleration = '+b+' m/s²');let end=k===0?Math.max(1,c*1.25):5;if(k>0){const pairs=k===4?[[a,c],[b,d]]:[[a,b]];for(const [size,speed] of pairs)if(speed<0)end=Math.min(end,size/(-speed)*.99)}const ns='http://www.w3.org/2000/svg';for(const [fn,label] of [[f,'Quantity versus time'],[rate,'Rate versus time ('+unit+')']]){line(label);const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label',label);const pts=Array.from({length:101},(_,i)=>[end*i/100,fn(end*i/100)]),ys=pts.map(p=>p[1]),lo=Math.min(...ys),hi=Math.max(...ys),pad=Math.max((hi-lo)*.1,1e-8),X=x=>20+280*x/end,Y=y=>160-140*(y-lo+pad)/(hi-lo+2*pad);const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));svg.append(z)};el('polyline',{points:pts.map(([x,y])=>X(x)+','+Y(y)).join(' '),fill:'none',stroke:'#2563eb','stroke-width':2});el('circle',{cx:X(t),cy:Y(fn(t)),r:4,fill:'#dc2626'});out.append(svg);line('Time range: 0 to '+end.toPrecision(4)+' s; red point marks selected time.')}}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Rates={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
