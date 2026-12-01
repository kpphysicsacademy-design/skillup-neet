/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-intuitive-limits","title":"Intuitive Limits","chapter":"Limits and Derivatives","cards":[["Approaching a point","A limit describes nearby function values as x approaches a, not necessarily f(a). Use values on both sides."],["One-sided limits","A finite two-sided limit exists when the left-hand and right-hand limits exist and agree. A jump has unequal one-sided limits."],["Holes and infinite limits","A removable discontinuity can have a finite limit despite a missing or different function value. Unbounded values may approach +∞ or −∞; these are not finite limits."]]}];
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
function build(id){if(id!=="class11-intuitive-limits")throw Error('Unknown topic');return [{"q":"Find lim x→1 (2x+1).","o":["2","4","1","3"],"a":3,"why":"Linear functions are continuous."},{"q":"Find lim x→1 (x²−1)/(x−1).","o":["0","3","2","1"],"a":2,"why":"Cancel x−a for x≠a, leaving x+a."},{"q":"For x<1, f(x)=2; for x≥1, f(x)=3. Find the left-hand limit.","o":["5","2","3","0"],"a":1,"why":"Approach from smaller x."},{"q":"For x<1, f(x)=2; for x≥1, f(x)=3. Does the two-sided limit exist?","o":["No","Yes, equals 2","Yes, equals 3","Yes, equals 5"],"a":0,"why":"One-sided limits differ."},{"q":"If f(x)=x+1 except f(1)=99, find lim x→1 f(x).","o":["99","1","3","2"],"a":3,"why":"The limit depends on nearby values, not the value at the point."},{"q":"Find the right-hand limit of 1/(x−1) as x→1.","o":["0","1","+∞","−∞"],"a":2,"why":"The positive denominator tends to zero."},{"q":"Find lim x→2 (2x+1).","o":["6","2","5","4"],"a":2,"why":"Linear functions are continuous."},{"q":"Find lim x→2 (x²−4)/(x−2).","o":["5","4","2","0"],"a":1,"why":"Cancel x−a for x≠a, leaving x+a."},{"q":"For x<2, f(x)=2; for x≥2, f(x)=3. Find the left-hand limit.","o":["2","3","0","5"],"a":0,"why":"Approach from smaller x."},{"q":"For x<2, f(x)=2; for x≥2, f(x)=3. Does the two-sided limit exist?","o":["Yes, equals 2","Yes, equals 3","Yes, equals 5","No"],"a":3,"why":"One-sided limits differ."},{"q":"If f(x)=x+1 except f(2)=99, find lim x→2 f(x).","o":["2","4","3","99"],"a":2,"why":"The limit depends on nearby values, not the value at the point."},{"q":"Find the right-hand limit of 1/(x−2) as x→2.","o":["1","+∞","−∞","0"],"a":1,"why":"The positive denominator tends to zero."},{"q":"Find lim x→3 (2x+1).","o":["3","7","6","8"],"a":1,"why":"Linear functions are continuous."},{"q":"Find lim x→3 (x²−9)/(x−3).","o":["6","3","0","7"],"a":0,"why":"Cancel x−a for x≠a, leaving x+a."},{"q":"For x<3, f(x)=2; for x≥3, f(x)=3. Find the left-hand limit.","o":["3","0","5","2"],"a":3,"why":"Approach from smaller x."},{"q":"For x<3, f(x)=2; for x≥3, f(x)=3. Does the two-sided limit exist?","o":["Yes, equals 3","Yes, equals 5","No","Yes, equals 2"],"a":2,"why":"One-sided limits differ."},{"q":"If f(x)=x+1 except f(3)=99, find lim x→3 f(x).","o":["5","4","99","3"],"a":1,"why":"The limit depends on nearby values, not the value at the point."},{"q":"Find the right-hand limit of 1/(x−3) as x→3.","o":["+∞","−∞","0","1"],"a":0,"why":"The positive denominator tends to zero."},{"q":"Find lim x→4 (2x+1).","o":["9","8","10","4"],"a":0,"why":"Linear functions are continuous."},{"q":"Find lim x→4 (x²−16)/(x−4).","o":["4","0","9","8"],"a":3,"why":"Cancel x−a for x≠a, leaving x+a."},{"q":"For x<4, f(x)=2; for x≥4, f(x)=3. Find the left-hand limit.","o":["0","5","2","3"],"a":2,"why":"Approach from smaller x."},{"q":"For x<4, f(x)=2; for x≥4, f(x)=3. Does the two-sided limit exist?","o":["Yes, equals 5","No","Yes, equals 2","Yes, equals 3"],"a":1,"why":"One-sided limits differ."},{"q":"If f(x)=x+1 except f(4)=99, find lim x→4 f(x).","o":["5","99","4","6"],"a":0,"why":"The limit depends on nearby values, not the value at the point."},{"q":"Find the right-hand limit of 1/(x−4) as x→4.","o":["−∞","0","1","+∞"],"a":3,"why":"The positive denominator tends to zero."},{"q":"Find lim x→5 (2x+1).","o":["10","12","5","11"],"a":3,"why":"Linear functions are continuous."},{"q":"Find lim x→5 (x²−25)/(x−5).","o":["0","11","10","5"],"a":2,"why":"Cancel x−a for x≠a, leaving x+a."},{"q":"For x<5, f(x)=2; for x≥5, f(x)=3. Find the left-hand limit.","o":["5","2","3","0"],"a":1,"why":"Approach from smaller x."},{"q":"For x<5, f(x)=2; for x≥5, f(x)=3. Does the two-sided limit exist?","o":["No","Yes, equals 2","Yes, equals 3","Yes, equals 5"],"a":0,"why":"One-sided limits differ."},{"q":"If f(x)=x+1 except f(5)=99, find lim x→5 f(x).","o":["99","5","7","6"],"a":3,"why":"The limit depends on nearby values, not the value at the point."},{"q":"Find the right-hand limit of 1/(x−5) as x→5.","o":["0","1","+∞","−∞"],"a":2,"why":"The positive denominator tends to zero."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Continuous linear function','Removable hole','Redefined point','Jump discontinuity','Opposite infinite limits','Positive infinite limit'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max,step] of [['Approach point a',2,-5,5,1],['Approximation exponent p (distance 10⁻ᵖ)',2,1,5,1],['Redefined point value',-2,-10,10,1]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=min;input.max=max;input.step=step;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fmt=v=>Number(v.toPrecision(8)).toString();function calculate(){out.replaceChildren();const [a,p,c]=inputs.map(x=>Number(x.value)),m=Number(modes.value),add=s=>{const q=document.createElement('p');q.textContent=s;out.append(q)};if(inputs.some(x=>!x.value.trim())||!Number.isInteger(p)||p<1||p>5||!Number.isFinite(a)||Math.abs(a)>5||!Number.isFinite(c)||Math.abs(c)>10){add('Enter values within the indicated ranges.');return}const f=x=>m===0?2*x+1:m===1||m===2?x+a:m===3?(x<a?1:3):m===4?1/(x-a):1/(x-a)**2,L=[2*a+1,2*a,2*a,1,-Infinity,Infinity][m],R=[2*a+1,2*a,2*a,3,Infinity,Infinity][m],val=m===0?L:m===2?c:m===3?3:null;add(['f(x)=2x+1','f(x)=(x²−a²)/(x−a), x≠a','f(x)=x+a except at a','f(x)=1 for x<a; 3 otherwise','f(x)=1/(x−a)','f(x)=1/(x−a)²'][m]);add('Approach a = '+a+' from both sides.');const table=document.createElement('table');table.style.width='100%';const row=values=>{const tr=document.createElement('tr');values.forEach(v=>{const td=document.createElement('td');td.textContent=v;td.style.padding='4px';tr.append(td)});table.append(tr)};row(['x left','f(x left)','x right','f(x right)']);for(let i=1;i<=p;i++){const d=10**(-i);row([fmt(a-d),fmt(f(a-d)),fmt(a+d),fmt(f(a+d))])}out.append(table);add('Left-hand limit = '+L+'; right-hand limit = '+R);add(L===R?(Number.isFinite(L)?'Finite limit = '+L:'Both sides tend to +∞; no finite limit'):'Two-sided limit does not exist');add('f(a) = '+(val===null?'undefined':val));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 300');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Function graph with one-sided approaches');const el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [key,v] of Object.entries(attrs))q.setAttribute(key,v);svg.append(q);return q},X=x=>170+45*(x-a),Y=y=>150-10*y;const defs=el('defs',{}),clip=document.createElementNS(ns,'clipPath');clip.setAttribute('id','limitClip');const rect=document.createElementNS(ns,'rect');for(const [k,v] of Object.entries({x:20,y:20,width:300,height:260}))rect.setAttribute(k,v);clip.append(rect);defs.append(clip);for(let i=-3;i<=3;i++)el('line',{x1:X(a+i),x2:X(a+i),y1:20,y2:280,stroke:'#94a3b8','stroke-opacity':.25});for(let i=-12;i<=12;i+=2)el('line',{x1:20,x2:320,y1:Y(i),y2:Y(i),stroke:'#94a3b8','stroke-opacity':i===0?1:.25});el('line',{x1:X(a),x2:X(a),y1:20,y2:280,stroke:'#64748b','stroke-dasharray':'5 3'});for(const s of [-1,1]){el('polyline',{points:Array.from({length:200},(_,i)=>{const x=a+s*(.001+3*i/199);return X(x)+','+Y(f(x))}).join(' '),fill:'none',stroke:s<0?'#2563eb':'#16a34a','stroke-width':2,'clip-path':'url(#limitClip)'});const x=a+s*10**(-p);el('circle',{cx:X(x),cy:Y(f(x)),r:4,fill:s<0?'#2563eb':'#16a34a','clip-path':'url(#limitClip)'})}if(m!==0&&Number.isFinite(L))el('circle',{cx:X(a),cy:Y(L),r:5,fill:'white',stroke:'#2563eb','stroke-width':2});if(val!==null)el('circle',{cx:X(a),cy:Y(val),r:4,fill:'#d97706'});el('text',{x:X(a)+5,y:294,fill:'currentColor','font-size':12}).textContent='a = '+a;out.append(svg);add('Blue: left approach; green: right approach; orange: function value. Graph clips unbounded values.');}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11IntuitiveLimits={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
