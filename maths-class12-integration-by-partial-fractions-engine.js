/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-integration-by-partial-fractions","title":"Integration by Partial Fractions","chapter":"Integrals","cards":[["Proper and improper fractions","If numerator degree is at least denominator degree, divide first. Decompose the proper remainder."],["Linear factors","For distinct factors use A/(x−a)+B/(x−b). For a repeated factor include every power up to its multiplicity. Determine coefficients by clearing denominators."],["Quadratic factors","Use (Ax+B)/(x²+c²) for irreducible quadratic factors. The x term integrates to a logarithm and the constant term to an arctangent. Exclude real poles."]]}];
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
function build(id){if(id!=="class12-integration-by-partial-fractions")throw Error('Unknown topic');return [{"q":"Find A in 1/[x(x+2)]=A/x+B/(x+2).","o":["1/2","−1/2","2","0"],"a":0,"why":"Set x=0 after clearing denominators."},{"q":"Integrate 2/(x−1)².","o":["2/(x−1)+C","−2/(x−1)+C","2 ln|x−1|+C","−2/(x−1)²+C"],"a":1,"why":"Apply the power rule with exponent −2."},{"q":"Integrate 1/(x²+4).","o":["arctan(x/2)+C","2 arctan(x/2)+C","arctan(x/2)/2+C","ln(x²+4)+C"],"a":2,"why":"Use the standard inverse tangent integral."},{"q":"Divide (x²+2x+1) by x. What is the quotient?","o":["x","x−2","2x+1","x+2"],"a":3,"why":"The remainder is 1."},{"q":"Integrate 4x/(x²+1).","o":["2 ln(x²+1)+C","4 ln(x²+1)+C","2 arctan x+C","−2 ln(x²+1)+C"],"a":0,"why":"The denominator derivative is 2x."},{"q":"For denominator (x−2)²(x+1), choose the complete decomposition.","o":["A/(x−2)²+D/(x+1)","A/(x−2)+B/(x−2)²+D/(x+1)","A/(x−2)+D/(x+1)","A/(x−2)³+D/(x+1)"],"a":1,"why":"Include both powers of the repeated linear factor."},{"q":"Find A in 1/[x(x+3)]=A/x+B/(x+3).","o":["−1/3","3","1/3","0"],"a":2,"why":"Set x=0 after clearing denominators."},{"q":"Integrate 3/(x−1)².","o":["3/(x−1)+C","3 ln|x−1|+C","−3/(x−1)²+C","−3/(x−1)+C"],"a":3,"why":"Apply the power rule with exponent −2."},{"q":"Integrate 1/(x²+9).","o":["arctan(x/3)/3+C","arctan(x/3)+C","3 arctan(x/3)+C","ln(x²+9)+C"],"a":0,"why":"Use the standard inverse tangent integral."},{"q":"Divide (x²+3x+1) by x. What is the quotient?","o":["x","x+3","x−3","3x+1"],"a":1,"why":"The remainder is 1."},{"q":"Integrate 6x/(x²+1).","o":["6 ln(x²+1)+C","3 arctan x+C","3 ln(x²+1)+C","−3 ln(x²+1)+C"],"a":2,"why":"The denominator derivative is 2x."},{"q":"For denominator (x−3)²(x+1), choose the complete decomposition.","o":["A/(x−3)²+D/(x+1)","A/(x−3)+D/(x+1)","A/(x−3)³+D/(x+1)","A/(x−3)+B/(x−3)²+D/(x+1)"],"a":3,"why":"Include both powers of the repeated linear factor."},{"q":"Find A in 1/[x(x+4)]=A/x+B/(x+4).","o":["1/4","−1/4","4","0"],"a":0,"why":"Set x=0 after clearing denominators."},{"q":"Integrate 4/(x−1)².","o":["4/(x−1)+C","−4/(x−1)+C","4 ln|x−1|+C","−4/(x−1)²+C"],"a":1,"why":"Apply the power rule with exponent −2."},{"q":"Integrate 1/(x²+16).","o":["arctan(x/4)+C","4 arctan(x/4)+C","arctan(x/4)/4+C","ln(x²+16)+C"],"a":2,"why":"Use the standard inverse tangent integral."},{"q":"Divide (x²+4x+1) by x. What is the quotient?","o":["x","x−4","4x+1","x+4"],"a":3,"why":"The remainder is 1."},{"q":"Integrate 8x/(x²+1).","o":["4 ln(x²+1)+C","8 ln(x²+1)+C","4 arctan x+C","−4 ln(x²+1)+C"],"a":0,"why":"The denominator derivative is 2x."},{"q":"For denominator (x−4)²(x+1), choose the complete decomposition.","o":["A/(x−4)²+D/(x+1)","A/(x−4)+B/(x−4)²+D/(x+1)","A/(x−4)+D/(x+1)","A/(x−4)³+D/(x+1)"],"a":1,"why":"Include both powers of the repeated linear factor."},{"q":"Find A in 1/[x(x+5)]=A/x+B/(x+5).","o":["−1/5","5","1/5","0"],"a":2,"why":"Set x=0 after clearing denominators."},{"q":"Integrate 5/(x−1)².","o":["5/(x−1)+C","5 ln|x−1|+C","−5/(x−1)²+C","−5/(x−1)+C"],"a":3,"why":"Apply the power rule with exponent −2."},{"q":"Integrate 1/(x²+25).","o":["arctan(x/5)/5+C","arctan(x/5)+C","5 arctan(x/5)+C","ln(x²+25)+C"],"a":0,"why":"Use the standard inverse tangent integral."},{"q":"Divide (x²+5x+1) by x. What is the quotient?","o":["x","x+5","x−5","5x+1"],"a":1,"why":"The remainder is 1."},{"q":"Integrate 10x/(x²+1).","o":["10 ln(x²+1)+C","5 arctan x+C","5 ln(x²+1)+C","−5 ln(x²+1)+C"],"a":2,"why":"The denominator derivative is 2x."},{"q":"For denominator (x−5)²(x+1), choose the complete decomposition.","o":["A/(x−5)²+D/(x+1)","A/(x−5)+D/(x+1)","A/(x−5)³+D/(x+1)","A/(x−5)+B/(x−5)²+D/(x+1)"],"a":3,"why":"Include both powers of the repeated linear factor."},{"q":"Find A in 1/[x(x+6)]=A/x+B/(x+6).","o":["1/6","−1/6","6","0"],"a":0,"why":"Set x=0 after clearing denominators."},{"q":"Integrate 6/(x−1)².","o":["6/(x−1)+C","−6/(x−1)+C","6 ln|x−1|+C","−6/(x−1)²+C"],"a":1,"why":"Apply the power rule with exponent −2."},{"q":"Integrate 1/(x²+36).","o":["arctan(x/6)+C","6 arctan(x/6)+C","arctan(x/6)/6+C","ln(x²+36)+C"],"a":2,"why":"Use the standard inverse tangent integral."},{"q":"Divide (x²+6x+1) by x. What is the quotient?","o":["x","x−6","6x+1","x+6"],"a":3,"why":"The remainder is 1."},{"q":"Integrate 12x/(x²+1).","o":["6 ln(x²+1)+C","12 ln(x²+1)+C","6 arctan x+C","−6 ln(x²+1)+C"],"a":0,"why":"The denominator derivative is 2x."},{"q":"For denominator (x−6)²(x+1), choose the complete decomposition.","o":["A/(x−6)²+D/(x+1)","A/(x−6)+B/(x−6)²+D/(x+1)","A/(x−6)+D/(x+1)","A/(x−6)³+D/(x+1)"],"a":1,"why":"Include both powers of the repeated linear factor."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Distinct linear factors','Repeated linear factor','Irreducible quadratic','Improper fraction'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=Number(mode.value);fields=[['Numerator coefficient p',2],['Numerator constant q',3],['Factor a / quadratic scale',1],...(m===0?[['Second factor b',-1]]:[]),['Evaluate at x',3],['Integration constant C',0]].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value)),[p,q,a]=v,b=m===0?v[3]:0,x=v[v.length-2],C=v[v.length-1],poles=m===0?[a,b]:m===2?[]:[a];if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=20)||(m===0&&Math.abs(a-b)<.001)||(m===2&&a<=0)||poles.some(z=>Math.abs(x-z)<.00001)){line('Use finite values within ±20, distinct linear roots, positive quadratic scale, and evaluation away from poles.');return}const A=m===0?(p*a+q)/(a-b):p,B=m===0?(p*b+q)/(b-a):p*a+q,R=a*a+p*a+q,fmt=z=>Number(z.toPrecision(9)).toString();const f=t=>m===0?(p*t+q)/((t-a)*(t-b)):m===1?(p*t+q)/(t-a)**2:m===2?(p*t+q)/(t*t+a*a):(t*t+p*t+q)/(t-a),F=t=>C+(m===0?A*Math.log(Math.abs(t-a))+B*Math.log(Math.abs(t-b)):m===1?A*Math.log(Math.abs(t-a))-B/(t-a):m===2?p/2*Math.log(t*t+a*a)+q/a*Math.atan(t/a):t*t/2+(p+a)*t+R*Math.log(Math.abs(t-a)));line('Step 1: '+['Clear denominators and substitute x=a and x=b.','Write numerator as p(x−a)+(pa+q).','Split numerator into derivative and constant terms.','Divide numerator by x−a.'][m]);line('Step 2: '+[fmt(A)+'/(x−a) + '+fmt(B)+'/(x−b)',fmt(A)+'/(x−a) + '+fmt(B)+'/(x−a)²',p+'x/(x²+a²) + '+q+'/(x²+a²)','x + '+fmt(p+a)+' + '+fmt(R)+'/(x−a)'][m]);line('Step 3: F = '+[fmt(A)+' ln|x−a| + '+fmt(B)+' ln|x−b|',fmt(A)+' ln|x−a| − ('+fmt(B)+')/(x−a)',fmt(p/2)+' ln(x²+a²) + '+fmt(q/a)+' arctan(x/a)','x²/2 + '+fmt(p+a)+'x + '+fmt(R)+' ln|x−a|'][m]+' + C');line('F('+x+')='+fmt(F(x))+'; f(x)='+fmt(f(x)));const h=Math.min(1e-5,...poles.map(z=>Math.abs(x-z)/4)),num=(F(x+h)-F(x-h))/(2*h);line('Numerical F′='+fmt(num)+'; absolute difference='+fmt(Math.abs(num-f(x))));let lo=x-2,hi=x+2;for(const z of poles){if(z<x)lo=Math.max(lo,z+(x-z)/10);else hi=Math.min(hi,z+(x-z)/10)}const pts=Array.from({length:401},(_,i)=>lo+(hi-lo)*i/400),ns='http://www.w3.org/2000/svg';for(const [fn,label,color] of [[f,'Integrand','#2563eb'],[F,'Antiderivative','#15803d']]){line(label);const ys=pts.map(fn),mn=Math.min(...ys),mx=Math.max(...ys),pad=Math.max((mx-mn)*.1,1e-12),X=t=>20+280*(t-lo)/(hi-lo),Y=z=>160-140*(z-mn+pad)/(mx-mn+2*pad),svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label',label);const path=document.createElementNS(ns,'polyline');path.setAttribute('points',pts.map(t=>X(t)+','+Y(fn(t))).join(' '));path.setAttribute('fill','none');path.setAttribute('stroke',color);path.setAttribute('stroke-width','2');svg.append(path);out.append(svg)}line('Graphs stay within the connected domain containing x.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Fractions={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
