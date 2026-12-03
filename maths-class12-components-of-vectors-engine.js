/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-components-of-vectors","title":"Components of Vectors","chapter":"Vector Algebra","cards":[["Cartesian components","v = xi + yj + zk. Add vectors component by component."],["Magnitude and angle","In 2D, x = r cos θ and y = r sin θ. Recover r with √(x²+y²) and θ with atan2."],["3D decomposition","Components equal magnitude times direction cosines. Their squared cosines sum to one for nonzero vectors."]]}];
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
function build(id){if(id!=="class12-components-of-vectors")throw Error('Unknown topic');return [{"q":"Find the x component of a vector of magnitude 4 at 60° to +x.","o":["2","4","6","-2"],"a":0,"why":"x = r cos 60°."},{"q":"Find the y component of a vector of magnitude 4 at 120° to +x.","o":["2","2√3","−2√3","4√3"],"a":1,"why":"y = r sin 120°."},{"q":"Write 2i − 4j + 6k̂ in Cartesian tuple form.","o":["(2, 4, 6)","(−2, 4, 6)","(2, −4, 6)","(6, −4, 2)"],"a":2,"why":"Read the signed coefficients of the three basis vectors."},{"q":"A vector has magnitude 6 and direction cosines (1/3, 2/3, 2/3). Find its components.","o":["(6, 4, 2)","(2, 2, 2)","(4, 4, 4)","(2, 4, 4)"],"a":3,"why":"Multiply each direction cosine by the magnitude."},{"q":"Reconstruct the resultant of (2, 1, 0) and (2, −1, 2).","o":["(4, 0, 2)","(4, 2, 2)","(2, 0, 4)","(4, 0, −2)"],"a":0,"why":"Add corresponding components."},{"q":"A vector (2, −2, 4) is projected onto the xy-plane. What is the projected vector?","o":["(2, 0, 4)","(2, −2, 0)","(0, −2, 4)","(2, 2, 0)"],"a":1,"why":"Remove the z component, retaining x and y."},{"q":"Find the x component of a vector of magnitude 6 at 60° to +x.","o":["6","9","3","-3"],"a":2,"why":"x = r cos 60°."},{"q":"Find the y component of a vector of magnitude 6 at 120° to +x.","o":["3","−3√3","6√3","3√3"],"a":3,"why":"y = r sin 120°."},{"q":"Write 3i − 6j + 9k̂ in Cartesian tuple form.","o":["(3, −6, 9)","(3, 6, 9)","(−3, 6, 9)","(9, −6, 3)"],"a":0,"why":"Read the signed coefficients of the three basis vectors."},{"q":"A vector has magnitude 9 and direction cosines (1/3, 2/3, 2/3). Find its components.","o":["(9, 6, 3)","(3, 6, 6)","(3, 3, 3)","(6, 6, 6)"],"a":1,"why":"Multiply each direction cosine by the magnitude."},{"q":"Reconstruct the resultant of (3, 1, 0) and (2, −1, 3).","o":["(5, 2, 3)","(3, 0, 5)","(5, 0, 3)","(5, 0, −3)"],"a":2,"why":"Add corresponding components."},{"q":"A vector (3, −3, 6) is projected onto the xy-plane. What is the projected vector?","o":["(3, 0, 6)","(0, −3, 6)","(3, 3, 0)","(3, −3, 0)"],"a":3,"why":"Remove the z component, retaining x and y."},{"q":"Find the x component of a vector of magnitude 8 at 60° to +x.","o":["4","8","12","-4"],"a":0,"why":"x = r cos 60°."},{"q":"Find the y component of a vector of magnitude 8 at 120° to +x.","o":["4","4√3","−4√3","8√3"],"a":1,"why":"y = r sin 120°."},{"q":"Write 4i − 8j + 12k̂ in Cartesian tuple form.","o":["(4, 8, 12)","(−4, 8, 12)","(4, −8, 12)","(12, −8, 4)"],"a":2,"why":"Read the signed coefficients of the three basis vectors."},{"q":"A vector has magnitude 12 and direction cosines (1/3, 2/3, 2/3). Find its components.","o":["(12, 8, 4)","(4, 4, 4)","(8, 8, 8)","(4, 8, 8)"],"a":3,"why":"Multiply each direction cosine by the magnitude."},{"q":"Reconstruct the resultant of (4, 1, 0) and (2, −1, 4).","o":["(6, 0, 4)","(6, 2, 4)","(4, 0, 6)","(6, 0, −4)"],"a":0,"why":"Add corresponding components."},{"q":"A vector (4, −4, 8) is projected onto the xy-plane. What is the projected vector?","o":["(4, 0, 8)","(4, −4, 0)","(0, −4, 8)","(4, 4, 0)"],"a":1,"why":"Remove the z component, retaining x and y."},{"q":"Find the x component of a vector of magnitude 10 at 60° to +x.","o":["10","15","5","-5"],"a":2,"why":"x = r cos 60°."},{"q":"Find the y component of a vector of magnitude 10 at 120° to +x.","o":["5","−5√3","10√3","5√3"],"a":3,"why":"y = r sin 120°."},{"q":"Write 5i − 10j + 15k̂ in Cartesian tuple form.","o":["(5, −10, 15)","(5, 10, 15)","(−5, 10, 15)","(15, −10, 5)"],"a":0,"why":"Read the signed coefficients of the three basis vectors."},{"q":"A vector has magnitude 15 and direction cosines (1/3, 2/3, 2/3). Find its components.","o":["(15, 10, 5)","(5, 10, 10)","(5, 5, 5)","(10, 10, 10)"],"a":1,"why":"Multiply each direction cosine by the magnitude."},{"q":"Reconstruct the resultant of (5, 1, 0) and (2, −1, 5).","o":["(7, 2, 5)","(5, 0, 7)","(7, 0, 5)","(7, 0, −5)"],"a":2,"why":"Add corresponding components."},{"q":"A vector (5, −5, 10) is projected onto the xy-plane. What is the projected vector?","o":["(5, 0, 10)","(0, −5, 10)","(5, 5, 0)","(5, −5, 0)"],"a":3,"why":"Remove the z component, retaining x and y."},{"q":"Find the x component of a vector of magnitude 12 at 60° to +x.","o":["6","12","18","-6"],"a":0,"why":"x = r cos 60°."},{"q":"Find the y component of a vector of magnitude 12 at 120° to +x.","o":["6","6√3","−6√3","12√3"],"a":1,"why":"y = r sin 120°."},{"q":"Write 6i − 12j + 18k̂ in Cartesian tuple form.","o":["(6, 12, 18)","(−6, 12, 18)","(6, −12, 18)","(18, −12, 6)"],"a":2,"why":"Read the signed coefficients of the three basis vectors."},{"q":"A vector has magnitude 18 and direction cosines (1/3, 2/3, 2/3). Find its components.","o":["(18, 12, 6)","(6, 6, 6)","(12, 12, 12)","(6, 12, 12)"],"a":3,"why":"Multiply each direction cosine by the magnitude."},{"q":"Reconstruct the resultant of (6, 1, 0) and (2, −1, 6).","o":["(8, 0, 6)","(8, 2, 6)","(6, 0, 8)","(8, 0, −6)"],"a":0,"why":"Add corresponding components."},{"q":"A vector (6, −6, 12) is projected onto the xy-plane. What is the projected vector?","o":["(6, 0, 12)","(6, −6, 0)","(0, −6, 12)","(6, 6, 0)"],"a":1,"why":"Remove the z component, retaining x and y."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');mode.replaceChildren();['2D Cartesian','3D Cartesian','Magnitude and angle','3D direction ratios','Resultant reconstruction'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=+mode.value,defs=[[['x',3],['y',4]],[['x',3],['y',4],['z',2]],[['Magnitude',10],['Angle (degrees)',60]],[['Magnitude',9],['Ratio x',1],['Ratio y',2],['Ratio z',2]],[['Ax',3],['Ay',4],['Az',2],['Bx',2],['By',-1],['Bz',1]]][m];fields=defs.map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step=1;i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const a=fields.map(i=>Number(i.value)),m=+mode.value;if(fields.some(i=>!i.value.trim())||!a.every(x=>Number.isInteger(x)&&Math.abs(x)<=1000)){line('Enter integers within ±1000.');return}let v=a.slice(),exact=null;if(m===2){if(a[0]<0){line('Magnitude must be nonnegative.');return}const t=a[1]*Math.PI/180;v=[a[0]*Math.cos(t),a[0]*Math.sin(t)];const ang=(a[1]%360+360)%360;const cos={0:'1',30:'√3/2',45:'√2/2',60:'1/2',90:'0',120:'−1/2',135:'−√2/2',150:'−√3/2',180:'−1',210:'−√3/2',225:'−√2/2',240:'−1/2',270:'0',300:'1/2',315:'√2/2',330:'√3/2'};if(cos[ang]!==undefined)exact='('+a[0]+' × '+cos[ang]+', '+a[0]+' × '+cos[(450-ang)%360]+')'}if(m===3){const d=Math.hypot(...a.slice(1));if(a[0]<0||!d){line('Use nonnegative magnitude and nonzero direction ratios.');return}v=a.slice(1).map(x=>a[0]*x/d);exact='('+a.slice(1).map(x=>(a[0]*x)+'/√'+a.slice(1).reduce((s,y)=>s+y*y,0)).join(', ')+')'}if(m===4)v=a.slice(0,3).map((x,i)=>x+a[i+3]);const mag=Math.hypot(...v),fmt=x=>Number(x.toFixed(8));line('Components: ('+v.map(fmt).join(', ')+')');if(exact)line('Exact components: '+exact);if([0,1,4].includes(m))line('Exact magnitude: √'+v.reduce((s,x)=>s+x*x,0));line('Magnitude: '+fmt(mag));if(mag){line('Direction cosines: '+v.map(x=>fmt(x/mag)).join(', '));if(v.length===2)line('Direction angle: '+fmt((Math.atan2(v[1],v[0])*180/Math.PI+360)%360)+'°')}else line('Zero vector: direction undefined.');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 220');svg.setAttribute('role','img');svg.setAttribute('aria-label','Vector component decomposition diagram');const project=([x,y,z=0])=>[x+.45*z,y+.35*z],steps=[[0,0,0],[v[0],0,0],[v[0],v[1],0],[v[0],v[1],v[2]||0]],p=steps.map(project),s=85/Math.max(1,...p.flat().map(Math.abs)),X=x=>160+x*s,Y=y=>110-y*s;function el(tag,attrs){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>z.setAttribute(k,v));svg.append(z)}el('line',{x1:10,y1:110,x2:310,y2:110,stroke:'#94a3b8'});el('line',{x1:160,y1:10,x2:160,y2:210,stroke:'#94a3b8'});for(let i=1;i<p.length;i++)el('line',{x1:X(p[i-1][0]),y1:Y(p[i-1][1]),x2:X(p[i][0]),y2:Y(p[i][1]),stroke:['#dc2626','#16a34a','#9333ea'][i-1],'stroke-width':3,'stroke-dasharray':'5 3'});el('line',{x1:160,y1:110,x2:X(p[3][0]),y2:Y(p[3][1]),stroke:'#2563eb','stroke-width':3});out.append(svg);line('Red: x; green: y; purple: z; blue: resultant. 3D is an oblique projection.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Components={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
