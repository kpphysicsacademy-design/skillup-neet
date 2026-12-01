/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-algebra-of-complex-numbers","title":"Algebra of Complex Numbers","chapter":"Complex Numbers and Quadratic Equations","cards":[["Addition and subtraction","(a+bi) ± (c+di) = (a±c)+(b±d)i."],["Multiplication","(a+bi)(c+di) = (ac−bd)+(ad+bc)i, using i²=−1."],["Division","(a+bi)/(c+di) = [(ac+bd)+(bc−ad)i]/(c²+d²), provided c and d are not both zero."]]}];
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
function build(id){if(id!=="class11-algebra-of-complex-numbers")throw Error('Unknown topic');return [{"q":"Calculate (2 + 3i) + (1 + 2i), rounding coefficients to three decimals if needed.","o":["3 + 5i","4 + 5i","3 + 6i","2 + 5i"],"a":0,"why":"Add corresponding real and imaginary parts."},{"q":"Calculate (2 + 3i) − (1 + 2i), rounding coefficients to three decimals if needed.","o":["1 + 1i","2 + 1i","1 + 2i","0 + 1i"],"a":0,"why":"Subtract corresponding parts."},{"q":"Calculate (2 + 3i) × (1 + 2i), rounding coefficients to three decimals if needed.","o":["-4 + 7i","-3 + 7i","-4 + 8i","-5 + 7i"],"a":0,"why":"Expand the product and use i² = −1."},{"q":"Calculate (2 + 3i) ÷ (1 + 2i), rounding coefficients to three decimals if needed.","o":["1.6 − 0.2i","2.6 − 0.2i","1.6 + 0.8i","0.6 − 0.2i"],"a":0,"why":"Multiply numerator and denominator by the conjugate of the divisor."},{"q":"Calculate (3 + 3i) + (1 + 2i), rounding coefficients to three decimals if needed.","o":["5 + 5i","4 + 5i","4 + 6i","3 + 5i"],"a":1,"why":"Add corresponding real and imaginary parts."},{"q":"Calculate (3 + 3i) − (1 + 2i), rounding coefficients to three decimals if needed.","o":["3 + 1i","2 + 1i","2 + 2i","1 + 1i"],"a":1,"why":"Subtract corresponding parts."},{"q":"Calculate (3 + 3i) × (1 + 2i), rounding coefficients to three decimals if needed.","o":["-2 + 9i","-3 + 9i","-3 + 10i","-4 + 9i"],"a":1,"why":"Expand the product and use i² = −1."},{"q":"Calculate (3 + 3i) ÷ (1 + 2i), rounding coefficients to three decimals if needed.","o":["2.8 − 0.6i","1.8 − 0.6i","1.8 + 0.4i","0.8 − 0.6i"],"a":1,"why":"Multiply numerator and denominator by the conjugate of the divisor."},{"q":"Calculate (4 + 3i) + (1 + 2i), rounding coefficients to three decimals if needed.","o":["6 + 5i","5 + 6i","5 + 5i","4 + 5i"],"a":2,"why":"Add corresponding real and imaginary parts."},{"q":"Calculate (4 + 3i) − (1 + 2i), rounding coefficients to three decimals if needed.","o":["4 + 1i","3 + 2i","3 + 1i","2 + 1i"],"a":2,"why":"Subtract corresponding parts."},{"q":"Calculate (4 + 3i) × (1 + 2i), rounding coefficients to three decimals if needed.","o":["-1 + 11i","-2 + 12i","-2 + 11i","-3 + 11i"],"a":2,"why":"Expand the product and use i² = −1."},{"q":"Calculate (4 + 3i) ÷ (1 + 2i), rounding coefficients to three decimals if needed.","o":["3 − 1i","2 + 0i","2 − 1i","1 − 1i"],"a":2,"why":"Multiply numerator and denominator by the conjugate of the divisor."},{"q":"Calculate (5 + 3i) + (1 + 2i), rounding coefficients to three decimals if needed.","o":["7 + 5i","6 + 6i","5 + 5i","6 + 5i"],"a":3,"why":"Add corresponding real and imaginary parts."},{"q":"Calculate (5 + 3i) − (1 + 2i), rounding coefficients to three decimals if needed.","o":["5 + 1i","4 + 2i","3 + 1i","4 + 1i"],"a":3,"why":"Subtract corresponding parts."},{"q":"Calculate (5 + 3i) × (1 + 2i), rounding coefficients to three decimals if needed.","o":["0 + 13i","-1 + 14i","-2 + 13i","-1 + 13i"],"a":3,"why":"Expand the product and use i² = −1."},{"q":"Calculate (5 + 3i) ÷ (1 + 2i), rounding coefficients to three decimals if needed.","o":["3.2 − 1.4i","2.2 − 0.4i","1.2 − 1.4i","2.2 − 1.4i"],"a":3,"why":"Multiply numerator and denominator by the conjugate of the divisor."},{"q":"Calculate (6 + 3i) + (1 + 2i), rounding coefficients to three decimals if needed.","o":["7 + 5i","8 + 5i","7 + 6i","6 + 5i"],"a":0,"why":"Add corresponding real and imaginary parts."},{"q":"Calculate (6 + 3i) − (1 + 2i), rounding coefficients to three decimals if needed.","o":["5 + 1i","6 + 1i","5 + 2i","4 + 1i"],"a":0,"why":"Subtract corresponding parts."},{"q":"Calculate (6 + 3i) × (1 + 2i), rounding coefficients to three decimals if needed.","o":["0 + 15i","1 + 15i","0 + 16i","-1 + 15i"],"a":0,"why":"Expand the product and use i² = −1."},{"q":"Calculate (6 + 3i) ÷ (1 + 2i), rounding coefficients to three decimals if needed.","o":["2.4 − 1.8i","3.4 − 1.8i","2.4 − 0.8i","1.4 − 1.8i"],"a":0,"why":"Multiply numerator and denominator by the conjugate of the divisor."},{"q":"Calculate (7 + 3i) + (1 + 2i), rounding coefficients to three decimals if needed.","o":["9 + 5i","8 + 5i","8 + 6i","7 + 5i"],"a":1,"why":"Add corresponding real and imaginary parts."},{"q":"Calculate (7 + 3i) − (1 + 2i), rounding coefficients to three decimals if needed.","o":["7 + 1i","6 + 1i","6 + 2i","5 + 1i"],"a":1,"why":"Subtract corresponding parts."},{"q":"Calculate (7 + 3i) × (1 + 2i), rounding coefficients to three decimals if needed.","o":["2 + 17i","1 + 17i","1 + 18i","0 + 17i"],"a":1,"why":"Expand the product and use i² = −1."},{"q":"Calculate (7 + 3i) ÷ (1 + 2i), rounding coefficients to three decimals if needed.","o":["3.6 − 2.2i","2.6 − 2.2i","2.6 − 1.2i","1.6 − 2.2i"],"a":1,"why":"Multiply numerator and denominator by the conjugate of the divisor."},{"q":"Calculate (8 + 3i) + (1 + 2i), rounding coefficients to three decimals if needed.","o":["10 + 5i","9 + 6i","9 + 5i","8 + 5i"],"a":2,"why":"Add corresponding real and imaginary parts."},{"q":"Calculate (8 + 3i) − (1 + 2i), rounding coefficients to three decimals if needed.","o":["8 + 1i","7 + 2i","7 + 1i","6 + 1i"],"a":2,"why":"Subtract corresponding parts."},{"q":"Calculate (8 + 3i) × (1 + 2i), rounding coefficients to three decimals if needed.","o":["3 + 19i","2 + 20i","2 + 19i","1 + 19i"],"a":2,"why":"Expand the product and use i² = −1."},{"q":"Calculate (8 + 3i) ÷ (1 + 2i), rounding coefficients to three decimals if needed.","o":["3.8 − 2.6i","2.8 − 1.6i","2.8 − 2.6i","1.8 − 2.6i"],"a":2,"why":"Multiply numerator and denominator by the conjugate of the divisor."},{"q":"Calculate (9 + 3i) + (1 + 2i), rounding coefficients to three decimals if needed.","o":["11 + 5i","10 + 6i","9 + 5i","10 + 5i"],"a":3,"why":"Add corresponding real and imaginary parts."},{"q":"Calculate (9 + 3i) − (1 + 2i), rounding coefficients to three decimals if needed.","o":["9 + 1i","8 + 2i","7 + 1i","8 + 1i"],"a":3,"why":"Subtract corresponding parts."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();for(const [name,value] of [['Real part a',3],['Imaginary part b',2],['Real part c',1],['Imaginary part d',-1]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.step='any';input.value=value;label.append(input);root.append(label)}['Addition','Subtraction','Multiplication','Division'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){out.replaceChildren();const inputs=[...root.querySelectorAll('input')],[a,b,c,d]=inputs.map(x=>Number(x.value)),m=Number(modes.value);if(inputs.some(x=>!x.value.trim())||![a,b,c,d].every(x=>Number.isFinite(x)&&Math.abs(x)<=10000)){out.textContent='Enter four finite coefficients between −10000 and 10000.';return}const den=c*c+d*d;if(m===3&&den===0){out.textContent='Division by zero is undefined.';return}const [x,y]=[[a+c,b+d],[a-c,b-d],[a*c-b*d,a*d+b*c],[(a*c+b*d)/den,(b*c-a*d)/den]][m];if(!Number.isFinite(x)||!Number.isFinite(y)){out.textContent='Result exceeds numerical range.';return}const f=n=>Number(n.toPrecision(8)),z=(x,y)=>f(x)+(y<0?' − ':' + ')+f(Math.abs(y))+'i',steps=[['Real: '+a+' + ('+c+') = '+f(x),'Imaginary: '+b+' + ('+d+') = '+f(y)],['Real: '+a+' − ('+c+') = '+f(x),'Imaginary: '+b+' − ('+d+') = '+f(y)],['Real: ac − bd = '+f(a*c)+' − ('+f(b*d)+') = '+f(x),'Imaginary: ad + bc = '+f(a*d)+' + ('+f(b*c)+') = '+f(y)],['Multiply by conjugate '+z(c,-d),'Denominator c²+d² = '+f(den),'Real numerator ac+bd = '+f(a*c+b*d)+'; imaginary numerator bc−ad = '+f(b*c-a*d),'Divide each numerator by '+f(den)]][m];for(const s of [...steps,'Result: '+z(x,y)]){const p=document.createElement('p');p.textContent=s;out.append(p)}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),scale=Math.max(1,...[a,b,c,d,x,y].map(Math.abs))*1.2,X=x=>150+x/scale*110,Y=y=>125-y/scale*110;svg.setAttribute('viewBox','0 0 300 250');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Complex plane showing operands and result');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z};el('line',{x1:15,y1:125,x2:285,y2:125,stroke:'#64748b'});el('line',{x1:150,y1:10,x2:150,y2:240,stroke:'#64748b'});el('text',{x:280,y:118,'font-size':12,fill:'currentColor'}).textContent='Re';el('text',{x:158,y:20,'font-size':12,fill:'currentColor'}).textContent='Im';for(const [u,v,col,name] of [[a,b,'#2563eb','z₁'],[c,d,'#d97706','z₂'],[x,y,'#15803d','Result']]){el('line',{x1:150,y1:125,x2:X(u),y2:Y(v),stroke:col,'stroke-width':2});el('circle',{cx:X(u),cy:Y(v),r:4,fill:col});el('text',{x:X(u)+5,y:Y(v)-5,'font-size':11,fill:col}).textContent=name}out.append(svg);const legend=document.createElement('p');legend.textContent='Blue: z₁; orange: z₂; green: result. Coordinates are real and imaginary coefficients.';out.append(legend);}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11ComplexAlgebra={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
