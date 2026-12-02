/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-implicit-differentiation","title":"Implicit Differentiation","chapter":"Continuity and Differentiability","cards":[["Implicit differentiation","Differentiate both sides with respect to x, treating y as a function of x. For F(x,y)=0, Fₓ+Fᵧy′=0, so y′=−Fₓ/Fᵧ when Fᵧ≠0."],["Chain and product rules","d(y²)/dx=2yy′; d(xy)/dx=y+xy′. Collect all terms containing y′ and solve."],["Tangent classification","At a regular point, Fₓ=0 and Fᵧ≠0 gives a horizontal tangent; Fᵧ=0 and Fₓ≠0 gives a vertical tangent. If both vanish, further analysis is required."]]}];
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
function build(id){if(id!=="class12-implicit-differentiation")throw Error('Unknown topic');return [{"q":"Differentiate x²+y²=2.","o":["−x/y","x/y","−y/x","2x"],"a":0,"why":"2x+2yy′=0."},{"q":"Differentiate 2x²+y²=1.","o":["2x/y","−2x/y","−x/y","−y/x"],"a":1,"why":"Collect 2yy′."},{"q":"Differentiate xy=2.","o":["y/x","−x/y","−y/x","0"],"a":2,"why":"Product rule gives y+xy′=0."},{"q":"For y²=x³+2, find y′.","o":["3x²","2y/(3x²)","−3x²/(2y)","3x²/(2y)"],"a":3,"why":"Differentiate both sides."},{"q":"At (0,2) on x²+y²=4, classify the tangent.","o":["Horizontal","Vertical","Singular","No tangent"],"a":0,"why":"Fₓ=0 and Fᵧ≠0."},{"q":"At (2,0) on x²+y²=4, classify the tangent.","o":["Horizontal","Vertical","Singular","Slope 1"],"a":1,"why":"Fᵧ=0 and Fₓ≠0."},{"q":"Differentiate x²+y²=3.","o":["x/y","−y/x","−x/y","2x"],"a":2,"why":"2x+2yy′=0."},{"q":"Differentiate 3x²+y²=1.","o":["3x/y","−x/y","−y/x","−3x/y"],"a":3,"why":"Collect 2yy′."},{"q":"Differentiate xy=3.","o":["−y/x","y/x","−x/y","0"],"a":0,"why":"Product rule gives y+xy′=0."},{"q":"For y²=x³+3, find y′.","o":["3x²","3x²/(2y)","2y/(3x²)","−3x²/(2y)"],"a":1,"why":"Differentiate both sides."},{"q":"At (0,3) on x²+y²=9, classify the tangent.","o":["Vertical","Singular","Horizontal","No tangent"],"a":2,"why":"Fₓ=0 and Fᵧ≠0."},{"q":"At (3,0) on x²+y²=9, classify the tangent.","o":["Horizontal","Singular","Slope 1","Vertical"],"a":3,"why":"Fᵧ=0 and Fₓ≠0."},{"q":"Differentiate x²+y²=4.","o":["−x/y","x/y","−y/x","2x"],"a":0,"why":"2x+2yy′=0."},{"q":"Differentiate 4x²+y²=1.","o":["4x/y","−4x/y","−x/y","−y/x"],"a":1,"why":"Collect 2yy′."},{"q":"Differentiate xy=4.","o":["y/x","−x/y","−y/x","0"],"a":2,"why":"Product rule gives y+xy′=0."},{"q":"For y²=x³+4, find y′.","o":["3x²","2y/(3x²)","−3x²/(2y)","3x²/(2y)"],"a":3,"why":"Differentiate both sides."},{"q":"At (0,4) on x²+y²=16, classify the tangent.","o":["Horizontal","Vertical","Singular","No tangent"],"a":0,"why":"Fₓ=0 and Fᵧ≠0."},{"q":"At (4,0) on x²+y²=16, classify the tangent.","o":["Horizontal","Vertical","Singular","Slope 1"],"a":1,"why":"Fᵧ=0 and Fₓ≠0."},{"q":"Differentiate x²+y²=5.","o":["x/y","−y/x","−x/y","2x"],"a":2,"why":"2x+2yy′=0."},{"q":"Differentiate 5x²+y²=1.","o":["5x/y","−x/y","−y/x","−5x/y"],"a":3,"why":"Collect 2yy′."},{"q":"Differentiate xy=5.","o":["−y/x","y/x","−x/y","0"],"a":0,"why":"Product rule gives y+xy′=0."},{"q":"For y²=x³+5, find y′.","o":["3x²","3x²/(2y)","2y/(3x²)","−3x²/(2y)"],"a":1,"why":"Differentiate both sides."},{"q":"At (0,5) on x²+y²=25, classify the tangent.","o":["Vertical","Singular","Horizontal","No tangent"],"a":2,"why":"Fₓ=0 and Fᵧ≠0."},{"q":"At (5,0) on x²+y²=25, classify the tangent.","o":["Horizontal","Singular","Slope 1","Vertical"],"a":3,"why":"Fᵧ=0 and Fₓ≠0."},{"q":"Differentiate x²+y²=6.","o":["−x/y","x/y","−y/x","2x"],"a":0,"why":"2x+2yy′=0."},{"q":"Differentiate 6x²+y²=1.","o":["6x/y","−6x/y","−x/y","−y/x"],"a":1,"why":"Collect 2yy′."},{"q":"Differentiate xy=6.","o":["y/x","−x/y","−y/x","0"],"a":2,"why":"Product rule gives y+xy′=0."},{"q":"For y²=x³+6, find y′.","o":["3x²","2y/(3x²)","−3x²/(2y)","3x²/(2y)"],"a":3,"why":"Differentiate both sides."},{"q":"At (0,6) on x²+y²=36, classify the tangent.","o":["Horizontal","Vertical","Singular","No tangent"],"a":0,"why":"Fₓ=0 and Fᵧ≠0."},{"q":"At (6,0) on x²+y²=36, classify the tangent.","o":["Horizontal","Vertical","Singular","Slope 1"],"a":1,"why":"Fᵧ=0 and Fₓ≠0."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Circle','Ellipse','Hyperbola','Product xy','Cubic relation','Singular cusp'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const fields=[];for(const [name,v] of [['x numerator',3],['y numerator',4],['Common denominator',1],['Coefficient a',2],['Coefficient b',3]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step=1;i.value=v;l.append(i);root.append(l);fields.push(i)}const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t}return a},fmt=(a,b)=>{if(b<0n){a=-a;b=-b}const g=gcd(a,b);return b/g===1n?String(a/g):a/g+'/'+b/g};function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(!fields.every(f=>/^-?\\d+$/.test(f.value)&&Math.abs(Number(f.value))<=20)||Number(fields[2].value)<=0||Number(fields[3].value)<=0||Number(fields[4].value)<=0){line('Use integers −20 to 20; denominator and coefficients must be positive.');return}const [X,Y,D,A,B]=fields.map(f=>BigInt(f.value)),k=Number(mode.value),a=k===0?1n:A,b=k===0?1n:k===2?-B:B;let C,fx,fy,den,expr; if(k<=2){C=a*X*X+b*Y*Y;den=D*D;fx=2n*a*X;fy=2n*b*Y;expr=a+'x² + ('+b+')y²'}else if(k===3){C=X*Y;den=D*D;fx=Y;fy=X;expr='xy'}else{C=Y*Y*D-X*X*X;den=D**3n;fx=-3n*X*X;fy=2n*Y*D;expr='y² − x³';if(k===5&&C!==0n){line('Cusp mode requires y²=x³; choose (0,0) or another point on that curve.');return}}const x=Number(X)/Number(D),y=Number(Y)/Number(D),c=Number(C)/Number(den),aa=Number(a),bb=Number(b);line('Curve through selected point: '+expr+' = '+fmt(C,den));line('Point: ('+fmt(X,D)+', '+fmt(Y,D)+')');const scale=k>=4?D*D:D;line('Fₓ = '+fmt(fx,scale)+'; Fᵧ = '+fmt(fy,scale));line('Differentiate both sides: Fₓ + Fᵧ × y′ = 0');if(fy!==0n){line('y′ = −Fₓ/Fᵧ = '+fmt(-fx,fy));line('Exact BigInt verification FₓFᵧ + Fᵧ(−Fₓ) = '+(fx*fy+fy*(-fx)));line(fx===0n?'Horizontal tangent':'Regular finite tangent')}else line(fx===0n?'Singular point: gradient vanishes; further analysis required.':'Vertical tangent');const F=(u,v)=>k<=2?aa*u*u+bb*v*v-c:k===3?u*v-c:v*v-u*u*u-c;const step=1e-5;if(fy!==0n){const nx=(F(x+step,y)-F(x-step,y))/(2*step),ny=(F(x,y+step)-F(x,y-step))/(2*step);if(ny!==0)line('Numerical partial derivative comparison: '+(-nx/ny).toPrecision(8)+'; absolute difference '+Math.abs(-nx/ny-Number(-fx)/Number(fy)).toExponential(3))}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 320');svg.style.width='100%';svg.setAttribute('role','img');svg.setAttribute('aria-label','Implicit curve and tangent');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [key,val] of Object.entries(attrs))z.setAttribute(key,val);svg.append(z);return z},span=Math.max(5,Math.abs(x)+2,Math.abs(y)+2),px=u=>160+145*u/span,py=v=>160-145*v/span;el('line',{x1:15,y1:160,x2:305,y2:160,stroke:'#64748b'});el('line',{x1:160,y1:15,x2:160,y2:305,stroke:'#64748b'});for(const sign of [-1,1]){let pts=[];const flush=()=>{if(pts.length>1)el('polyline',{points:pts.join(' '),fill:'none',stroke:'#2563eb','stroke-width':2});pts=[]};for(let i=0;i<=500;i++){const u=-span+2*span*i/500;let v=k<=2?sign*Math.sqrt((c-aa*u*u)/bb):k===3?c/u:sign*Math.sqrt(c+u*u*u);if(k===3&&sign===1)continue;if(!Number.isFinite(v)||Math.abs(v)>span){flush();continue}pts.push(px(u)+','+py(v))}flush()}if(k===3&&C===0n){el('line',{x1:15,y1:160,x2:305,y2:160,stroke:'#2563eb','stroke-width':2});el('line',{x1:160,y1:15,x2:160,y2:305,stroke:'#2563eb','stroke-width':2})}if(fx!==0n||fy!==0n){const u=Number(fy),v=-Number(fx),m=Math.hypot(u,v),len=span/3;el('line',{x1:px(x-len*u/m),y1:py(y-len*v/m),x2:px(x+len*u/m),y2:py(y+len*v/m),stroke:'#16a34a','stroke-width':2.5})}el('circle',{cx:px(x),cy:py(y),r:5,fill:'#dc2626'});out.append(svg);line('Blue: curve; green: regular tangent; red: selected point. Graph and numerical comparison are approximate.')}mode.onchange=()=>{if(Number(mode.value)===5){fields[0].value=0;fields[1].value=0}draw()};root.onchange=draw;$('simCalculate').onclick=draw;draw()}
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
w.SkillUpClass12ImplicitDifferentiation={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
