/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-algebra-of-limits","title":"Algebra of Limits","chapter":"Limits and Derivatives","cards":[["Algebraic laws","If finite limits of f and g are L and M, sum and difference are L±M, product LM and quotient L/M when M≠0. Polynomials permit direct substitution."],["Indeterminate forms","0/0 is not a limit value. Factor and cancel common factors for x≠a, or multiply by the conjugate for radicals. Then evaluate the simplified expression."],["Standard trigonometric limits","In radians, sin x/x→1, tan x/x→1 and (1−cos x)/x²→1/2 as x→0. Use substitutions and algebraic laws."]]}];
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
function build(id){if(id!=="class11-algebra-of-limits")throw Error('Unknown topic');return [{"q":"Find lim x→1 (x²+2x−1).","o":["3","2","4","5"],"a":1,"why":"Substitute into the polynomial."},{"q":"Find lim x→1 (x²−1)/(x−1).","o":["3","4","2","5"],"a":2,"why":"Factor and cancel x−a for x≠a."},{"q":"Find lim x→0 (√(1+x)−1)/x.","o":["1.5","2.5","3.5","1/2"],"a":3,"why":"Multiply by the conjugate to obtain 1/(√(a²+x)+a)."},{"q":"Find lim x→0 sin(1x)/x, in radians.","o":["1","2","3","4"],"a":0,"why":"Use sin u/u→1."},{"q":"Find lim x→1 (x+1)/(x+2).","o":["1.66666667","2/3","2.66666667","3.66666667"],"a":1,"why":"The denominator is nonzero; substitute."},{"q":"If lim f=1 and lim g=3, find lim (fg−g).","o":["1","2","0","3"],"a":2,"why":"Apply product and difference laws."},{"q":"Find lim x→2 (x²+2x−1).","o":["8","9","7","10"],"a":2,"why":"Substitute into the polynomial."},{"q":"Find lim x→2 (x²−4)/(x−2).","o":["5","6","7","4"],"a":3,"why":"Factor and cancel x−a for x≠a."},{"q":"Find lim x→0 (√(4+x)−2)/x.","o":["1/4","1.25","2.25","3.25"],"a":0,"why":"Multiply by the conjugate to obtain 1/(√(a²+x)+a)."},{"q":"Find lim x→0 sin(2x)/x, in radians.","o":["3","2","4","5"],"a":1,"why":"Use sin u/u→1."},{"q":"Find lim x→2 (x+2)/(x+4).","o":["1.66666667","2.66666667","2/3","3.66666667"],"a":2,"why":"The denominator is nonzero; substitute."},{"q":"If lim f=2 and lim g=4, find lim (fg−g).","o":["5","6","7","4"],"a":3,"why":"Apply product and difference laws."},{"q":"Find lim x→3 (x²+2x−1).","o":["15","16","17","14"],"a":3,"why":"Substitute into the polynomial."},{"q":"Find lim x→3 (x²−9)/(x−3).","o":["6","7","8","9"],"a":0,"why":"Factor and cancel x−a for x≠a."},{"q":"Find lim x→0 (√(9+x)−3)/x.","o":["1.16666667","1/6","2.16666667","3.16666667"],"a":1,"why":"Multiply by the conjugate to obtain 1/(√(a²+x)+a)."},{"q":"Find lim x→0 sin(3x)/x, in radians.","o":["4","5","3","6"],"a":2,"why":"Use sin u/u→1."},{"q":"Find lim x→3 (x+3)/(x+6).","o":["1.66666667","2.66666667","3.66666667","2/3"],"a":3,"why":"The denominator is nonzero; substitute."},{"q":"If lim f=3 and lim g=5, find lim (fg−g).","o":["10","11","12","13"],"a":0,"why":"Apply product and difference laws."},{"q":"Find lim x→4 (x²+2x−1).","o":["23","24","25","26"],"a":0,"why":"Substitute into the polynomial."},{"q":"Find lim x→4 (x²−16)/(x−4).","o":["9","8","10","11"],"a":1,"why":"Factor and cancel x−a for x≠a."},{"q":"Find lim x→0 (√(16+x)−4)/x.","o":["1.125","2.125","1/8","3.125"],"a":2,"why":"Multiply by the conjugate to obtain 1/(√(a²+x)+a)."},{"q":"Find lim x→0 sin(4x)/x, in radians.","o":["5","6","7","4"],"a":3,"why":"Use sin u/u→1."},{"q":"Find lim x→4 (x+4)/(x+8).","o":["2/3","1.66666667","2.66666667","3.66666667"],"a":0,"why":"The denominator is nonzero; substitute."},{"q":"If lim f=4 and lim g=6, find lim (fg−g).","o":["19","18","20","21"],"a":1,"why":"Apply product and difference laws."},{"q":"Find lim x→5 (x²+2x−1).","o":["35","34","36","37"],"a":1,"why":"Substitute into the polynomial."},{"q":"Find lim x→5 (x²−25)/(x−5).","o":["11","12","10","13"],"a":2,"why":"Factor and cancel x−a for x≠a."},{"q":"Find lim x→0 (√(25+x)−5)/x.","o":["1.1","2.1","3.1","1/10"],"a":3,"why":"Multiply by the conjugate to obtain 1/(√(a²+x)+a)."},{"q":"Find lim x→0 sin(5x)/x, in radians.","o":["5","6","7","8"],"a":0,"why":"Use sin u/u→1."},{"q":"Find lim x→5 (x+5)/(x+10).","o":["1.66666667","2/3","2.66666667","3.66666667"],"a":1,"why":"The denominator is nonzero; substitute."},{"q":"If lim f=5 and lim g=7, find lim (fg−g).","o":["29","30","28","31"],"a":2,"why":"Apply product and difference laws."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Sum law','Difference law','Product law','Quotient law','Polynomial substitution','Factorization (0/0)','Rationalization (0/0)','Sine limit','Tangent limit','Cosine limit'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max] of [['Approach point a (algebraic modes)',2,-5,5],['Positive parameter k',2,1,5],['Approximation exponent',3,1,5]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=min;input.max=max;input.step=1;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fmt=v=>Number(v.toPrecision(8)).toString();function calculate(){out.replaceChildren();const [a,k,p]=inputs.map(x=>Number(x.value)),m=Number(modes.value),add=s=>{const q=document.createElement('p');q.textContent=s;q.style.overflowWrap='anywhere';out.append(q)};if(inputs.some(x=>!x.value.trim())||![a,k,p].every(Number.isInteger)||Math.abs(a)>5||k<1||k>5||p<1||p>5){add('Use integer inputs within indicated ranges.');return}const t=m>=6?0:a,F=x=>x+k,G=x=>x*x+1,funcs=[x=>F(x)+G(x),x=>F(x)-G(x),x=>F(x)*G(x),x=>F(x)/G(x),x=>x*x+2*x-1,x=>x+a,x=>1/(Math.sqrt(k*k+x)+k),x=>Math.sin(k*x)/x,x=>Math.tan(k*x)/x,x=>2*(Math.sin(k*x/2)/x)**2],f=funcs[m],L=[F(a)+G(a),F(a)-G(a),F(a)*G(a),F(a)/G(a),a*a+2*a-1,2*a,1/(2*k),k,k,k*k/2][m];add(['(x+k)+(x²+1)','(x+k)−(x²+1)','(x+k)(x²+1)','(x+k)/(x²+1)','x²+2x−1','(x²−a²)/(x−a)','(√(k²+x)−k)/x','sin(kx)/x','tan(kx)/x','(1−cos(kx))/x²'][m]+'; a = '+t+'; k = '+k);add(m<4?'Individual limits: '+F(a)+' and '+G(a)+'; apply the selected law.':m===4?'Substitute x = '+a:m===5?'Factor (x−a)(x+a), cancel x−a, then substitute.':m===6?'Multiply by the conjugate; cancel x, leaving 1/(√(k²+x)+k).':m===9?'Use 1−cos u = 2 sin²(u/2) and sin v/v → 1.':'Let u=kx; use the standard radians limit.');if(m>=5)add('Original expression gives 0/0 at the approach point; nearby equivalent expressions determine the limit.');const table=document.createElement('table');table.style.width='100%';const row=values=>{const tr=document.createElement('tr');values.forEach(v=>{const td=document.createElement('td');td.textContent=v;td.style.padding='4px';tr.append(td)});table.append(tr)};row(['x left','f(x left)','x right','f(x right)']);for(let i=1;i<=p;i++){const d=10**(-i);row([fmt(t-d),fmt(f(t-d)),fmt(t+d),fmt(f(t+d))])}out.append(table);add('Limit = '+fmt(L));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 300');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Function graph approaching the calculated limit');const el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [key,v] of Object.entries(attrs))q.setAttribute(key,v);svg.append(q);return q},span=m>=7?.25/k:m===6?.5:2,range=Math.max(2,Math.abs(L)*.3,Math.abs(f(t-span)-L),Math.abs(f(t+span)-L))*1.2,X=x=>170+145*(x-t)/span,Y=y=>150-120*(y-L)/range;for(let i=-4;i<=4;i++){el('line',{x1:X(t+i*span/4),x2:X(t+i*span/4),y1:20,y2:280,stroke:'#94a3b8','stroke-opacity':.25});el('line',{x1:20,x2:320,y1:Y(L+i*range/4),y2:Y(L+i*range/4),stroke:'#94a3b8','stroke-opacity':.25})}el('line',{x1:20,x2:320,y1:Y(L),y2:Y(L),stroke:'#64748b','stroke-dasharray':'5 3'});for(const s of [-1,1]){el('polyline',{points:Array.from({length:160},(_,i)=>{const x=t+s*span*(.00001+.99999*i/159);return X(x)+','+Y(f(x))}).join(' '),fill:'none',stroke:s<0?'#2563eb':'#16a34a','stroke-width':2});const x=t+s*Math.min(span,10**(-p));el('circle',{cx:X(x),cy:Y(f(x)),r:4,fill:s<0?'#2563eb':'#16a34a'})}el('circle',{cx:X(t),cy:Y(L),r:5,fill:m>=5?'white':'#d97706',stroke:'#d97706','stroke-width':2});el('text',{x:175,y:294,fill:'currentColor','font-size':12}).textContent='x → '+t;out.append(svg);add('Graph is zoomed around the approach point; trigonometric inputs are radians.');}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11AlgebraLimits={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
