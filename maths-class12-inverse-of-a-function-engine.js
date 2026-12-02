/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-inverse-of-a-function","title":"Inverse of a Function","chapter":"Relations and Functions","cards":[["Invertibility","A function has a two-sided inverse exactly when it is bijective. Reverse each ordered pair; domain and range interchange."],["Algebraic inverse","Write y=f(x), solve for x, and interchange variables. For f(x)=ax+b with a≠0, f⁻¹(x)=(x−b)/a."],["Restricted domains and verification","Restrict x² to x≥0 or x≤0 to obtain a one-one function onto [0,∞). The inverse graph reflects across y=x. Verify both compositions on their respective domains."]]}];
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
function build(id){if(id!=="class12-inverse-of-a-function")throw Error('Unknown topic');return [{"q":"For f(x)=2x+1, find f⁻¹(x).","o":["(x−1)/2","(x+1)/2","2x−1","x/2+1"],"a":0,"why":"Solve y=2x+1 for x."},{"q":"If f(x)=x+2, find f⁻¹(10).","o":["9","8","12","7"],"a":1,"why":"Subtract 2."},{"q":"For f(x)=x² on [0,∞), find f⁻¹(4).","o":["-2","4","2","3"],"a":2,"why":"The nonnegative square root is required."},{"q":"For f(x)=x² on (−∞,0], find f⁻¹(4).","o":["2","-4","-3","-2"],"a":3,"why":"The nonpositive square root is required."},{"q":"If a bijection f satisfies f(2)= 5, what is f⁻¹(5)?","o":["2","3","5","6"],"a":0,"why":"Reverse the ordered pair."},{"q":"If f(x)=x−2, evaluate (f⁻¹∘f)(2).","o":["0","2","4","-2"],"a":1,"why":"Inverse composition is the identity."},{"q":"For f(x)=3x+1, find f⁻¹(x).","o":["(x+1)/3","3x−1","(x−1)/3","x/3+1"],"a":2,"why":"Solve y=3x+1 for x."},{"q":"If f(x)=x+3, find f⁻¹(10).","o":["8","13","6","7"],"a":3,"why":"Subtract 3."},{"q":"For f(x)=x² on [0,∞), find f⁻¹(9).","o":["3","-3","9","4"],"a":0,"why":"The nonnegative square root is required."},{"q":"For f(x)=x² on (−∞,0], find f⁻¹(9).","o":["3","-3","-9","-4"],"a":1,"why":"The nonpositive square root is required."},{"q":"If a bijection f satisfies f(3)= 6, what is f⁻¹(6)?","o":["4","6","3","7"],"a":2,"why":"Reverse the ordered pair."},{"q":"If f(x)=x−3, evaluate (f⁻¹∘f)(3).","o":["0","6","-3","3"],"a":3,"why":"Inverse composition is the identity."},{"q":"For f(x)=4x+1, find f⁻¹(x).","o":["(x−1)/4","(x+1)/4","4x−1","x/4+1"],"a":0,"why":"Solve y=4x+1 for x."},{"q":"If f(x)=x+4, find f⁻¹(10).","o":["7","6","14","5"],"a":1,"why":"Subtract 4."},{"q":"For f(x)=x² on [0,∞), find f⁻¹(16).","o":["-4","16","4","5"],"a":2,"why":"The nonnegative square root is required."},{"q":"For f(x)=x² on (−∞,0], find f⁻¹(16).","o":["4","-16","-5","-4"],"a":3,"why":"The nonpositive square root is required."},{"q":"If a bijection f satisfies f(4)= 7, what is f⁻¹(7)?","o":["4","5","7","8"],"a":0,"why":"Reverse the ordered pair."},{"q":"If f(x)=x−4, evaluate (f⁻¹∘f)(4).","o":["0","4","8","-4"],"a":1,"why":"Inverse composition is the identity."},{"q":"For f(x)=5x+1, find f⁻¹(x).","o":["(x+1)/5","5x−1","(x−1)/5","x/5+1"],"a":2,"why":"Solve y=5x+1 for x."},{"q":"If f(x)=x+5, find f⁻¹(10).","o":["6","15","4","5"],"a":3,"why":"Subtract 5."},{"q":"For f(x)=x² on [0,∞), find f⁻¹(25).","o":["5","-5","25","6"],"a":0,"why":"The nonnegative square root is required."},{"q":"For f(x)=x² on (−∞,0], find f⁻¹(25).","o":["5","-5","-25","-6"],"a":1,"why":"The nonpositive square root is required."},{"q":"If a bijection f satisfies f(5)= 8, what is f⁻¹(8)?","o":["6","8","5","9"],"a":2,"why":"Reverse the ordered pair."},{"q":"If f(x)=x−5, evaluate (f⁻¹∘f)(5).","o":["0","10","-5","5"],"a":3,"why":"Inverse composition is the identity."},{"q":"For f(x)=6x+1, find f⁻¹(x).","o":["(x−1)/6","(x+1)/6","6x−1","x/6+1"],"a":0,"why":"Solve y=6x+1 for x."},{"q":"If f(x)=x+6, find f⁻¹(10).","o":["5","4","16","3"],"a":1,"why":"Subtract 6."},{"q":"For f(x)=x² on [0,∞), find f⁻¹(36).","o":["-6","36","6","7"],"a":2,"why":"The nonnegative square root is required."},{"q":"For f(x)=x² on (−∞,0], find f⁻¹(36).","o":["6","-36","-7","-6"],"a":3,"why":"The nonpositive square root is required."},{"q":"If a bijection f satisfies f(6)= 9, what is f⁻¹(9)?","o":["6","7","9","10"],"a":0,"why":"Reverse the ordered pair."},{"q":"If f(x)=x−6, evaluate (f⁻¹∘f)(6).","o":["0","6","12","-6"],"a":1,"why":"Inverse composition is the identity."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Affine','Square: nonnegative domain','Square: nonpositive domain','Square: unrestricted','Reciprocal','Finite mapping'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;modes.append(o)});for(const [name,value] of [['Slope a',2],['Intercept b',1],['Input x',2]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.min=-10;i.max=10;i.step=1;i.value=value;l.append(i);root.append(l)}const inputs=[...root.querySelectorAll('input')];let map=[1,2,0];function draw(){out.replaceChildren();const v=inputs.map(i=>Number(i.value)),[a,b,x]=v,m=Number(modes.value),line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(inputs.some(i=>!i.value.trim())||!v.every(z=>Number.isInteger(z)&&Math.abs(z)<=10)){line('Enter integers from −10 to 10.');return}if(m===5){map.forEach((z,i)=>{const l=document.createElement('label'),sel=document.createElement('select');l.textContent='f('+(i+1)+') = ';for(let j=0;j<3;j++){const o=document.createElement('option');o.value=j;o.textContent=j+1;sel.append(o)}sel.value=z;sel.onchange=()=>{map[i]=Number(sel.value);draw()};l.append(sel);out.append(l)});const ok=new Set(map).size===3;line('Bijective: '+ok);if(ok){const inv=Array.from({length:3},(_,i)=>map.indexOf(i));line('Inverse mapping: '+inv.map((z,i)=>(i+1)+'→'+(z+1)).join(', '));line('Both compositions equal identity: '+map.every((z,i)=>inv[z]===i&&map[inv[i]]===i))}else line('No two-sided inverse: repeated output and missing codomain element.');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 200');svg.setAttribute('width','100%');const el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))q.setAttribute(k,v);svg.append(q);return q};map.forEach((z,i)=>{el('line',{x1:55,y1:40+i*60,x2:265,y2:40+z*60,stroke:'#2563eb','stroke-width':2});if(ok)el('line',{x1:265,y1:46+z*60,x2:55,y2:46+i*60,stroke:'#16a34a','stroke-dasharray':'4 3'})});for(let i=0;i<3;i++)for(const xx of [40,280]){el('circle',{cx:xx,cy:40+i*60,r:14,fill:'#dbeafe'});el('text',{x:xx,y:44+i*60,'text-anchor':'middle',fill:'#111827'}).textContent=i+1}out.append(svg);return}const valid=m===0?a!==0:m!==3,dom=z=>m===1?z>=0:m===2?z<=0:m===4?z!==0:true,ran=z=>m===1||m===2||m===3?z>=0:m===4?z!==0:m===0&&a===0?z===b:true,f=z=>!dom(z)?NaN:m===0?a*z+b:m===4?1/z:z*z,inv=z=>!valid||!ran(z)?NaN:m===0?(z-b)/a:m===4?1/z:m===2?-Math.sqrt(z):Math.sqrt(z),fmt=z=>Number.isFinite(z)?String(Math.round(z*1e8)/1e8):'undefined';line('f(x) = '+(m===0?a+'x + '+b:m===4?'1/x':'x²'));line('Domain: '+(m===1?'[0,∞)':m===2?'(−∞,0]':m===4?'ℝ excluding 0':'ℝ'));line('Range: '+(m===0&&a===0?'{'+b+'}':m===1||m===2||m===3?'[0,∞)':m===4?'ℝ excluding 0':'ℝ'));line('Invertible onto its range: '+valid);line('Inverse: '+(!valid?'none':m===0?'(x − '+b+') / '+a:m===4?'1/x':m===2?'−√x':'√x'));line('f('+x+') = '+fmt(f(x))+'; inverse('+x+') = '+fmt(inv(x)));if(valid){const p=inv(f(x)),q=f(inv(x));line('Inverse after f: '+fmt(p)+'; f after inverse: '+fmt(q));line('Numerical identity verification: '+(Number.isFinite(p)?Math.abs(p-x)<1e-10?'pass':'fail':'outside domain')+' / '+(Number.isFinite(q)?Math.abs(q-x)<1e-10?'pass':'fail':'outside inverse domain'));if(m===0)line('Exact integer cross-multiplication: '+(BigInt(a)*BigInt(x)===BigInt(f(x))-BigInt(b)))}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 320');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Function and inverse reflected across y equals x');const el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))q.setAttribute(k,v);svg.append(q);return q};el('line',{x1:10,y1:160,x2:310,y2:160,stroke:'#94a3b8'});el('line',{x1:160,y1:10,x2:160,y2:310,stroke:'#94a3b8'});el('line',{x1:10,y1:310,x2:310,y2:10,stroke:'#64748b','stroke-dasharray':'5 4'});for(const [fn,color] of [[f,'#2563eb'],[inv,'#16a34a']]){let path='',prev=null;for(let i=0;i<=400;i++){const z=-10+i/20,y=fn(z);if(!Number.isFinite(y)||Math.abs(y)>10){prev=null;continue}path+=(prev===null||Math.abs(y-prev)>5?'M':'L')+(160+15*z)+' '+(160-15*y)+' ';prev=y}el('path',{d:path,fill:'none',stroke:color,'stroke-width':2})}out.append(svg);line('Blue: f; green: inverse; dashed: y=x.')}modes.onchange=draw;root.oninput=draw;$('simCalculate').onclick=draw;draw()}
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
w.SkillUpClass12InverseFunction={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
