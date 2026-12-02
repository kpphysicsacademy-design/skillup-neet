/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-composition-of-functions","title":"Composition of Functions","chapter":"Relations and Functions","cards":[["Order of composition","(f∘g)(x)=f(g(x)); apply g first. In general f∘g differs from g∘f."],["Domain and range","The domain of f∘g consists of inputs in the domain of g whose outputs lie in the domain of f. Its range is the set of resulting outputs."],["Associativity and identity","Composition is associative whenever defined: f∘(g∘h)=(f∘g)∘h. The identity function I(x)=x leaves compatible functions unchanged."]]}];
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
function build(id){if(id!=="class12-composition-of-functions")throw Error('Unknown topic');return [{"q":"If f(x)=2x and g(x)=x+2, find (f∘g)(1).","o":["6","5","7","8"],"a":0,"why":"Apply g first, then multiply by 2."},{"q":"If f(x)=2x and g(x)=x+2, find (g∘f)(1).","o":["3","4","5","6"],"a":1,"why":"Apply f first, then add 2."},{"q":"If f(x)=x² and g(x)=x+2, find (f∘g)(0).","o":["3","5","4","6"],"a":2,"why":"Square g(0)."},{"q":"For f(x)=√x and g(x)=x−2, what is the real domain of f∘g?","o":["(−∞, 2]","All real numbers","(2, ∞)","[2, ∞)"],"a":3,"why":"Require x−2≥0."},{"q":"For f(x)=1/x and g(x)=x−2, which input is excluded from f∘g?","o":["2","1","3","-2"],"a":0,"why":"The denominator must not vanish."},{"q":"If f(x)=x+2 and I(x)=x, what is (I∘f)(2)?","o":["2","4","3","5"],"a":1,"why":"Identity leaves the output unchanged."},{"q":"If f(x)=2x and g(x)=x+3, find (f∘g)(1).","o":["7","9","8","10"],"a":2,"why":"Apply g first, then multiply by 2."},{"q":"If f(x)=2x and g(x)=x+3, find (g∘f)(1).","o":["4","6","7","5"],"a":3,"why":"Apply f first, then add 3."},{"q":"If f(x)=x² and g(x)=x+3, find (f∘g)(0).","o":["9","8","10","11"],"a":0,"why":"Square g(0)."},{"q":"For f(x)=√x and g(x)=x−3, what is the real domain of f∘g?","o":["(−∞, 3]","[3, ∞)","All real numbers","(3, ∞)"],"a":1,"why":"Require x−3≥0."},{"q":"For f(x)=1/x and g(x)=x−3, which input is excluded from f∘g?","o":["2","4","3","-3"],"a":2,"why":"The denominator must not vanish."},{"q":"If f(x)=x+3 and I(x)=x, what is (I∘f)(2)?","o":["3","4","6","5"],"a":3,"why":"Identity leaves the output unchanged."},{"q":"If f(x)=2x and g(x)=x+4, find (f∘g)(1).","o":["10","9","11","12"],"a":0,"why":"Apply g first, then multiply by 2."},{"q":"If f(x)=2x and g(x)=x+4, find (g∘f)(1).","o":["5","6","7","8"],"a":1,"why":"Apply f first, then add 4."},{"q":"If f(x)=x² and g(x)=x+4, find (f∘g)(0).","o":["15","17","16","18"],"a":2,"why":"Square g(0)."},{"q":"For f(x)=√x and g(x)=x−4, what is the real domain of f∘g?","o":["(−∞, 4]","All real numbers","(4, ∞)","[4, ∞)"],"a":3,"why":"Require x−4≥0."},{"q":"For f(x)=1/x and g(x)=x−4, which input is excluded from f∘g?","o":["4","3","5","-4"],"a":0,"why":"The denominator must not vanish."},{"q":"If f(x)=x+4 and I(x)=x, what is (I∘f)(2)?","o":["4","6","5","7"],"a":1,"why":"Identity leaves the output unchanged."},{"q":"If f(x)=2x and g(x)=x+5, find (f∘g)(1).","o":["11","13","12","14"],"a":2,"why":"Apply g first, then multiply by 2."},{"q":"If f(x)=2x and g(x)=x+5, find (g∘f)(1).","o":["6","8","9","7"],"a":3,"why":"Apply f first, then add 5."},{"q":"If f(x)=x² and g(x)=x+5, find (f∘g)(0).","o":["25","24","26","27"],"a":0,"why":"Square g(0)."},{"q":"For f(x)=√x and g(x)=x−5, what is the real domain of f∘g?","o":["(−∞, 5]","[5, ∞)","All real numbers","(5, ∞)"],"a":1,"why":"Require x−5≥0."},{"q":"For f(x)=1/x and g(x)=x−5, which input is excluded from f∘g?","o":["4","6","5","-5"],"a":2,"why":"The denominator must not vanish."},{"q":"If f(x)=x+5 and I(x)=x, what is (I∘f)(2)?","o":["5","6","8","7"],"a":3,"why":"Identity leaves the output unchanged."},{"q":"If f(x)=2x and g(x)=x+6, find (f∘g)(1).","o":["14","13","15","16"],"a":0,"why":"Apply g first, then multiply by 2."},{"q":"If f(x)=2x and g(x)=x+6, find (g∘f)(1).","o":["7","8","9","10"],"a":1,"why":"Apply f first, then add 6."},{"q":"If f(x)=x² and g(x)=x+6, find (f∘g)(0).","o":["35","37","36","38"],"a":2,"why":"Square g(0)."},{"q":"For f(x)=√x and g(x)=x−6, what is the real domain of f∘g?","o":["(−∞, 6]","All real numbers","(6, ∞)","[6, ∞)"],"a":3,"why":"Require x−6≥0."},{"q":"For f(x)=1/x and g(x)=x−6, which input is excluded from f∘g?","o":["6","5","7","-6"],"a":0,"why":"The denominator must not vanish."},{"q":"If f(x)=x+6 and I(x)=x, what is (I∘f)(2)?","o":["6","8","7","9"],"a":1,"why":"Identity leaves the output unchanged."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Affine functions','Square and shift','Reciprocal and shift','Square root and shift','Finite mappings'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;modes.append(o)});for(const [name,value] of [['a',2],['b',1],['c',3],['d',-1],['Input x',2]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.min=-10;i.max=10;i.step=1;i.value=value;l.append(i);root.append(l)}const inputs=[...root.querySelectorAll('input')];let F=[1,2,0],G=[0,0,2];function draw(){out.replaceChildren();const v=inputs.map(i=>Number(i.value)),[a,b,c,d,x]=v,m=Number(modes.value),line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(inputs.some(i=>!i.value.trim())||!v.every(z=>Number.isInteger(z)&&Math.abs(z)<=10)){line('Enter integers from −10 to 10.');return}if(m===4){for(const [name,arr] of [['f',F],['g',G]])arr.forEach((z,i)=>{const l=document.createElement('label'),sel=document.createElement('select');l.textContent=name+'('+(i+1)+') = ';for(let j=0;j<3;j++){const o=document.createElement('option');o.value=j;o.textContent=j+1;sel.append(o)}sel.value=z;sel.onchange=()=>{arr[i]=Number(sel.value);draw()};l.append(sel);out.append(l)});const fg=G.map(z=>F[z]),gf=F.map(z=>G[z]);line('f∘g: '+fg.map(z=>z+1).join(', '));line('g∘f: '+gf.map(z=>z+1).join(', '));line('Range of f∘g: '+[...new Set(fg)].map(z=>z+1).join(', '));line('Commutative for these mappings: '+fg.every((z,i)=>z===gf[i]));line('Associativity with h=f: '+F.every((z,i)=>F[G[z]]===fg[z]));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 200');svg.setAttribute('width','100%');const el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))q.setAttribute(k,v);svg.append(q);return q};for(let i=0;i<3;i++){el('line',{x1:45,y1:40+i*60,x2:160,y2:40+G[i]*60,stroke:'#2563eb'});el('line',{x1:160,y1:40+i*60,x2:275,y2:40+F[i]*60,stroke:'#16a34a'});for(const xx of [45,160,275]){el('circle',{cx:xx,cy:40+i*60,r:12,fill:'#dbeafe'});el('text',{x:xx,y:44+i*60,'text-anchor':'middle',fill:'#111827'}).textContent=i+1}}out.append(svg);return}const f=z=>m===0?a*z+b:m===1?z*z:m===2?1/z:Math.sqrt(z),g=z=>m===0?c*z+d:z+d,fg=z=>f(g(z)),gf=z=>g(f(z)),fmt=z=>Number.isFinite(z)?String(Math.round(z*1e8)/1e8):'undefined';line('f(x) = '+(m===0?a+'x + '+b:m===1?'x²':m===2?'1/x':'√x'));line('g(x) = '+(m===0?c+'x + '+d:'x + '+d));line('f(g('+x+')) = '+fmt(fg(x)));line('g(f('+x+')) = '+fmt(gf(x)));line('Domain of f∘g: '+(m===2?'x ≠ '+(-d):m===3?'x ≥ '+(-d):'all real numbers'));line('Domain of g∘f: '+(m===2?'x ≠ 0':m===3?'x ≥ 0':'all real numbers'));line('Range of f∘g: '+(m===0?(a*c===0?'{'+(a*d+b)+'}':'all real numbers'):m===2?'all nonzero real numbers':'[0, ∞)'));if(m===0){const exact=BigInt(a)*BigInt(c)*BigInt(x)+BigInt(a)*BigInt(d)+BigInt(b);line('Expanded composition: '+(a*c)+'x + '+(a*d+b));line('Exact integer verification: '+(exact===BigInt(fg(x))?'consistent':'mismatch'))}else if(m===1)line('Exact expansion verification: '+(fg(x)===x*x+2*d*x+d*d?'consistent':'mismatch'));else if(m===2)line('Reciprocal verification: '+(x+d===0?'undefined':Math.abs(fg(x)*(x+d)-1)<1e-12?'consistent':'mismatch'));else line('Square-root verification: '+(x+d<0?'undefined':Math.abs(fg(x)**2-(x+d))<1e-12?'consistent':'mismatch'));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 240');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Composition graphs');const el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))q.setAttribute(k,v);svg.append(q);return q};el('line',{x1:10,y1:120,x2:310,y2:120,stroke:'#94a3b8'});el('line',{x1:160,y1:10,x2:160,y2:230,stroke:'#94a3b8'});for(const [fn,color] of [[fg,'#2563eb'],[gf,'#16a34a']]){let path='',prev=null;for(let i=0;i<=200;i++){const z=-10+i/10,y=fn(z);if(!Number.isFinite(y)||Math.abs(y)>10){prev=null;continue}path+=(prev===null||Math.abs(y-prev)>5?'M':'L')+(160+15*z)+' '+(120-11*y)+' ';prev=y}el('path',{d:path,fill:'none',stroke:color,'stroke-width':2})}out.append(svg);line('Blue: f∘g; green: g∘f. Graph window −10 to 10.')}modes.onchange=draw;root.oninput=draw;$('simCalculate').onclick=draw;draw()}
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
w.SkillUpClass12CompositionFunctions={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
