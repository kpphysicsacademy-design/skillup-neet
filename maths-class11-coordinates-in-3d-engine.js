/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-coordinates-in-3d","title":"Coordinates in 3D","chapter":"Introduction to Three Dimensional Geometry","cards":[["Cartesian space","Three mutually perpendicular axes x, y and z meet at the origin. The xy, yz and xz planes have equations z=0, x=0 and y=0 respectively."],["Eight octants","Octants I–IV have z>0 and xy signs (++), (−+), (−−), (+−). Octants V–VIII have z<0 with the same xy sign order. Points with any zero coordinate lie on boundaries."],["Projections and distances","Project onto xy by setting z=0, yz by setting x=0 and xz by setting y=0. Perpendicular distances are |z|, |x| and |y| respectively. Projection onto an axis retains only its coordinate."]]}];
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
function build(id){if(id!=="class11-coordinates-in-3d")throw Error('Unknown topic');return [{"q":"Find the distance of (2,−3,4) from the yz-plane.","o":["4","0","2","3"],"a":2,"why":"Distance from yz is |x|."},{"q":"Find the projection of (2,2,−3) onto the xy-plane.","o":["(2,2,−3)","(2,2,0)","(2,0,−3)","(0,2,−3)"],"a":1,"why":"Set z=0."},{"q":"Which octant contains (−2,2,3)?","o":["II","I","III","VI"],"a":0,"why":"Signs (−,+,+) define octant II."},{"q":"Find the distance of (2,−2,3) from the xz-plane.","o":["3","4","0","2"],"a":3,"why":"Distance from xz is |y|."},{"q":"On which axis does (0,0,2) lie?","o":["y-axis","None","z-axis","x-axis"],"a":2,"why":"Only z is nonzero."},{"q":"Find the projection of (2,3,−2) onto the z-axis.","o":["(0,0,2)","(0,0,−2)","(2,0,0)","(0,3,0)"],"a":1,"why":"Set x=y=0."},{"q":"Find the distance of (3,−3,4) from the yz-plane.","o":["0","3","4","5"],"a":1,"why":"Distance from yz is |x|."},{"q":"Find the projection of (3,2,−3) onto the xy-plane.","o":["(3,2,0)","(3,0,−3)","(0,2,−3)","(3,2,−3)"],"a":0,"why":"Set z=0."},{"q":"Which octant contains (−3,2,3)?","o":["I","III","VI","II"],"a":3,"why":"Signs (−,+,+) define octant II."},{"q":"Find the distance of (2,−3,3) from the xz-plane.","o":["5","0","3","4"],"a":2,"why":"Distance from xz is |y|."},{"q":"On which axis does (0,0,3) lie?","o":["None","z-axis","x-axis","y-axis"],"a":1,"why":"Only z is nonzero."},{"q":"Find the projection of (2,3,−3) onto the z-axis.","o":["(0,0,−3)","(2,0,0)","(0,3,0)","(0,0,3)"],"a":0,"why":"Set x=y=0."},{"q":"Find the distance of (4,−3,4) from the yz-plane.","o":["4","5","6","0"],"a":0,"why":"Distance from yz is |x|."},{"q":"Find the projection of (4,2,−3) onto the xy-plane.","o":["(4,0,−3)","(0,2,−3)","(4,2,−3)","(4,2,0)"],"a":3,"why":"Set z=0."},{"q":"Which octant contains (−4,2,3)?","o":["III","VI","II","I"],"a":2,"why":"Signs (−,+,+) define octant II."},{"q":"Find the distance of (2,−4,3) from the xz-plane.","o":["0","4","5","6"],"a":1,"why":"Distance from xz is |y|."},{"q":"On which axis does (0,0,4) lie?","o":["z-axis","x-axis","y-axis","None"],"a":0,"why":"Only z is nonzero."},{"q":"Find the projection of (2,3,−4) onto the z-axis.","o":["(2,0,0)","(0,3,0)","(0,0,4)","(0,0,−4)"],"a":3,"why":"Set x=y=0."},{"q":"Find the distance of (5,−3,4) from the yz-plane.","o":["6","7","0","5"],"a":3,"why":"Distance from yz is |x|."},{"q":"Find the projection of (5,2,−3) onto the xy-plane.","o":["(0,2,−3)","(5,2,−3)","(5,2,0)","(5,0,−3)"],"a":2,"why":"Set z=0."},{"q":"Which octant contains (−5,2,3)?","o":["VI","II","I","III"],"a":1,"why":"Signs (−,+,+) define octant II."},{"q":"Find the distance of (2,−5,3) from the xz-plane.","o":["5","6","7","0"],"a":0,"why":"Distance from xz is |y|."},{"q":"On which axis does (0,0,5) lie?","o":["x-axis","y-axis","None","z-axis"],"a":3,"why":"Only z is nonzero."},{"q":"Find the projection of (2,3,−5) onto the z-axis.","o":["(0,3,0)","(0,0,5)","(0,0,−5)","(2,0,0)"],"a":2,"why":"Set x=y=0."},{"q":"Find the distance of (6,−3,4) from the yz-plane.","o":["8","0","6","7"],"a":2,"why":"Distance from yz is |x|."},{"q":"Find the projection of (6,2,−3) onto the xy-plane.","o":["(6,2,−3)","(6,2,0)","(6,0,−3)","(0,2,−3)"],"a":1,"why":"Set z=0."},{"q":"Which octant contains (−6,2,3)?","o":["II","I","III","VI"],"a":0,"why":"Signs (−,+,+) define octant II."},{"q":"Find the distance of (2,−6,3) from the xz-plane.","o":["7","8","0","6"],"a":3,"why":"Distance from xz is |y|."},{"q":"On which axis does (0,0,6) lie?","o":["y-axis","None","z-axis","x-axis"],"a":2,"why":"Only z is nonzero."},{"q":"Find the projection of (2,3,−6) onto the z-axis.","o":["(0,0,6)","(0,0,−6)","(2,0,0)","(0,3,0)"],"a":1,"why":"Set x=y=0."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['All coordinate planes','XY projection','YZ projection','XZ projection','Axis projections'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max,step] of [['x',3,-10,10,1],['y',4,-10,10,1],['z',5,-10,10,1],['Rotate azimuth',40,-180,180,5],['Rotate elevation',25,-85,85,5]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type=name.startsWith('Rotate')?'range':'number';input.min=min;input.max=max;input.step=step;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')];function calculate(){out.replaceChildren();const [x,y,z,az,elv]=inputs.map(x=>Number(x.value)),m=Number(modes.value);const add=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(inputs.some(x=>!x.value.trim())||![x,y,z,az,elv].every(Number.isFinite)||Math.max(Math.abs(x),Math.abs(y),Math.abs(z))>10){add('Enter coordinates within ±10.');return}const p=[x,y,z],projs=[[x,y,0],[0,y,z],[x,0,z]],names=['XY','YZ','XZ'],dist=[Math.abs(z),Math.abs(x),Math.abs(y)],oct=x>0?(y>0?1:4):(y>0?2:3);add('Point P = ('+p.join(', ')+')');add('Signs: '+p.map(v=>v>0?'+':v<0?'−':'0').join(', '));add(p.every(v=>v!==0)?'Octant '+(oct+(z<0?4:0)):'On coordinate boundary: '+(p.every(v=>v===0)?'origin':p.filter(v=>v===0).length===2?'coordinate axis':'coordinate plane'));for(let i=0;i<3;i++)add(names[i]+' projection = ('+projs[i].join(', ')+'); distance = |'+[z,x,y][i]+'| = '+dist[i]);add('Axis projections: ('+x+',0,0), (0,'+y+',0), (0,0,'+z+')');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 340');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Rotatable Cartesian coordinate graph');const a=az*Math.PI/180,b=elv*Math.PI/180,project=([u,v,w])=>[170+8*(u*Math.cos(a)-v*Math.sin(a)),170-8*(w*Math.cos(b)-(u*Math.sin(a)+v*Math.cos(a))*Math.sin(b))],el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [key,val] of Object.entries(attrs))q.setAttribute(key,val);svg.append(q);return q},line=(p,q,color,dash='none')=>{const [x1,y1]=project(p),[x2,y2]=project(q);el('line',{x1,y1,x2,y2,stroke:color,'stroke-width':2,'stroke-dasharray':dash})};const colors=['#2563eb','#16a34a','#9333ea'];for(let i=0;i<3;i++){if(m!==0&&m!==i+1)continue;const pts=[[-10,-10],[10,-10],[10,10],[-10,10]].map(([u,v])=>project(i===0?[u,v,0]:i===1?[0,u,v]:[u,0,v]));el('polygon',{points:pts.map(p=>p.join(',')).join(' '),fill:colors[i],'fill-opacity':.08,stroke:colors[i],'stroke-opacity':.3})}for(let i=0;i<3;i++){const u=[0,0,0],v=[0,0,0];u[i]=-12;v[i]=12;line(u,v,colors[i]);const q=project(v);el('text',{x:q[0]+5,y:q[1]-5,fill:colors[i],'font-size':13}).textContent='xyz'[i]}const mark=(p,label,color)=>{const q=project(p);el('circle',{cx:q[0],cy:q[1],r:4,fill:color});el('text',{x:q[0]+6,y:q[1]-6,fill:'currentColor','font-size':11}).textContent=label};for(let i=0;i<3;i++){if(m===0||m===i+1){line(p,projs[i],colors[i],'5 3');mark(projs[i],names[i],colors[i])}if(m===4){const q=[0,0,0];q[i]=p[i];line(p,q,colors[i],'5 3');mark(q,'xyz'[i],colors[i])}}mark([0,0,0],'O','#64748b');mark(p,'P','#d97706');out.append(svg);add('Rotate using azimuth and elevation sliders. Projection is orthographic.');}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Coordinates3D={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
