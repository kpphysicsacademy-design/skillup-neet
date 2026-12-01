/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-variance-and-standard-deviation","title":"Variance and Standard Deviation","chapter":"Statistics","cards":[["Variance and standard deviation","Population variance = Σf(x−mean)²/N. Standard deviation is its square root. Grouped data use class midpoints."],["Shortcut and step deviation","Variance = Σfx²/N−mean². With u=(x−A)/h, variance = h²[Σfu²/N−(Σfu/N)²], where h is a nonzero scale."],["Coefficient of variation","CV=100 SD/mean for positive means on a meaningful ratio scale. Lower CV indicates lower relative dispersion."]]}];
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
function build(id){if(id!=="class11-variance-and-standard-deviation")throw Error('Unknown topic');return [{"q":"Find population variance of 1, 3.","o":["2","1","3","4"],"a":1,"why":"Mean is 2k; both squared deviations are k²."},{"q":"Find population standard deviation of 1, 3.","o":["2","3","1","4"],"a":2,"why":"Take square root of variance."},{"q":"Find variance if standard deviation is 3.","o":["10","11","12","9"],"a":3,"why":"Variance is squared standard deviation."},{"q":"Find CV (%) when mean is 10 and SD is 1.","o":["10","11","12","13"],"a":0,"why":"CV=100 SD/mean."},{"q":"Values 1, 3 have frequencies 2, 2. Find population variance.","o":["2","1","3","4"],"a":1,"why":"Divide weighted squared deviations by total frequency."},{"q":"If variance is 1, what is variance after multiplying every value by 3?","o":["10","11","9","12"],"a":2,"why":"Variance scales by the square of the multiplier."},{"q":"Find population variance of 2, 6.","o":["5","6","4","7"],"a":2,"why":"Mean is 2k; both squared deviations are k²."},{"q":"Find population standard deviation of 2, 6.","o":["3","4","5","2"],"a":3,"why":"Take square root of variance."},{"q":"Find variance if standard deviation is 4.","o":["16","17","18","19"],"a":0,"why":"Variance is squared standard deviation."},{"q":"Find CV (%) when mean is 20 and SD is 2.","o":["11","10","12","13"],"a":1,"why":"CV=100 SD/mean."},{"q":"Values 2, 6 have frequencies 2, 2. Find population variance.","o":["5","6","4","7"],"a":2,"why":"Divide weighted squared deviations by total frequency."},{"q":"If variance is 4, what is variance after multiplying every value by 3?","o":["37","38","39","36"],"a":3,"why":"Variance scales by the square of the multiplier."},{"q":"Find population variance of 3, 9.","o":["10","11","12","9"],"a":3,"why":"Mean is 2k; both squared deviations are k²."},{"q":"Find population standard deviation of 3, 9.","o":["3","4","5","6"],"a":0,"why":"Take square root of variance."},{"q":"Find variance if standard deviation is 5.","o":["26","25","27","28"],"a":1,"why":"Variance is squared standard deviation."},{"q":"Find CV (%) when mean is 30 and SD is 3.","o":["11","12","10","13"],"a":2,"why":"CV=100 SD/mean."},{"q":"Values 3, 9 have frequencies 2, 2. Find population variance.","o":["10","11","12","9"],"a":3,"why":"Divide weighted squared deviations by total frequency."},{"q":"If variance is 9, what is variance after multiplying every value by 3?","o":["81","82","83","84"],"a":0,"why":"Variance scales by the square of the multiplier."},{"q":"Find population variance of 4, 12.","o":["16","17","18","19"],"a":0,"why":"Mean is 2k; both squared deviations are k²."},{"q":"Find population standard deviation of 4, 12.","o":["5","4","6","7"],"a":1,"why":"Take square root of variance."},{"q":"Find variance if standard deviation is 6.","o":["37","38","36","39"],"a":2,"why":"Variance is squared standard deviation."},{"q":"Find CV (%) when mean is 40 and SD is 4.","o":["11","12","13","10"],"a":3,"why":"CV=100 SD/mean."},{"q":"Values 4, 12 have frequencies 2, 2. Find population variance.","o":["16","17","18","19"],"a":0,"why":"Divide weighted squared deviations by total frequency."},{"q":"If variance is 16, what is variance after multiplying every value by 3?","o":["145","144","146","147"],"a":1,"why":"Variance scales by the square of the multiplier."},{"q":"Find population variance of 5, 15.","o":["26","25","27","28"],"a":1,"why":"Mean is 2k; both squared deviations are k²."},{"q":"Find population standard deviation of 5, 15.","o":["6","7","5","8"],"a":2,"why":"Take square root of variance."},{"q":"Find variance if standard deviation is 7.","o":["50","51","52","49"],"a":3,"why":"Variance is squared standard deviation."},{"q":"Find CV (%) when mean is 50 and SD is 5.","o":["10","11","12","13"],"a":0,"why":"CV=100 SD/mean."},{"q":"Values 5, 15 have frequencies 2, 2. Find population variance.","o":["26","25","27","28"],"a":1,"why":"Divide weighted squared deviations by total frequency."},{"q":"If variance is 25, what is variance after multiplying every value by 3?","o":["226","227","225","228"],"a":2,"why":"Variance scales by the square of the multiplier."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Individual observations','Discrete frequency distribution','Grouped frequency distribution'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});const defaults=[['4,6,8,10,12','6,7,8,9,10'],['4,2;6,3;8,4;10,2','6,2;8,5;10,2'],['0,10,2;10,20,4;20,30,3','0,10,1;10,20,7;20,30,1']];const fields=['Dataset A','Dataset B (comparison)'].map(name=>{const label=document.createElement('label'),input=document.createElement('textarea');label.textContent=name;input.rows=3;input.style.width='100%';label.append(input);root.append(label);return input});const method=document.createElement('select');['Direct method','Shortcut method','Step-deviation method'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;method.append(o)});method.setAttribute('aria-label','Calculation method');root.append(method);const fmt=v=>Number(v.toPrecision(8)).toString();function reset(){fields.forEach((f,i)=>f.value=defaults[Number(modes.value)][i]);calculate()}function calculate(){out.replaceChildren();const m=Number(modes.value),j=Number(method.value),add=s=>{const p=document.createElement('p');p.textContent=s;p.style.overflowWrap='anywhere';out.append(p)};add(['Comma-separated observations.','Value,frequency pairs separated by semicolons.','Lower,upper,frequency triples separated by semicolons; contiguous classes.'][m]);function stats(input){const parse=s=>s.split(',').map(v=>v.trim()===''?NaN:Number(v));let rows=m===0?parse(input).map(x=>({x,f:1,ok:true})):input.split(';').map(s=>{const a=parse(s);return m===1?{x:a[0],f:a[1],ok:a.length===2}:{l:a[0],u:a[1],x:(a[0]+a[1])/2,f:a[2],ok:a.length===3&&a[1]>a[0]&&a[1]-a[0]>=1e-6&&Math.abs(a[0])<=1e6&&Math.abs(a[1])<=1e6}});if(!rows.length||rows.length>50||rows.some(o=>!o.ok||!Number.isFinite(o.x)||Math.abs(o.x)>1e6||!Number.isInteger(o.f)||o.f<1||o.f>10000))throw Error('Invalid dataset: use 1–50 rows and positive integer frequencies up to 10000.');rows.sort((a,b)=>a.x-b.x);if(m===2&&rows.some((o,i)=>i&&Math.abs(o.l-rows[i-1].u)>1e-8))throw Error('Classes must be contiguous.');const N=rows.reduce((s,o)=>s+o.f,0),sum=fn=>rows.reduce((s,o)=>s+o.f*fn(o.x),0),mean=sum(x=>x)/N,A=rows[Math.floor(rows.length/2)].x,H=m===2?rows[0].u-rows[0].l:1,U=x=>(x-A)/H,V=sum(x=>(x-mean)**2)/N,sd=Math.sqrt(V),cv=mean>0?100*sd/mean:null;return {rows,N,sum,mean,A,H,U,V,sd,cv}}let results;try{results=fields.map(f=>stats(f.value))}catch(err){add(err.message);return}for(const [i,s] of results.entries()){const {rows,N,sum,mean,A,H,U,V,sd,cv}=s;add('Dataset '+(i?'B':'A')+': N='+N+'; mean='+fmt(mean));const table=document.createElement('table');table.style.width='100%';const row=values=>{const tr=document.createElement('tr');values.forEach(v=>{const td=document.createElement('td');td.textContent=v;td.style.padding='3px';td.style.overflowWrap='anywhere';tr.append(td)});table.append(tr)};row(['x','f','fx',j===0?'x−mean':j===1?'x²':'u',j===0?'f(x−mean)²':j===1?'fx²':'fu',...(j===2?['fu²']:[])]);for(const o of rows){const x=o.x,f=o.f;row([fmt(x),f,fmt(f*x),fmt(j===0?x-mean:j===1?x*x:U(x)),fmt(j===0?f*(x-mean)**2:j===1?f*x*x:f*U(x)),...(j===2?[fmt(f*U(x)**2)]:[])])}out.append(table);add(j===0?'Variance = '+fmt(sum(x=>(x-mean)**2))+' / '+N:j===1?'Variance = '+fmt(sum(x=>x*x))+' / '+N+' − ('+fmt(mean)+')²':'A='+fmt(A)+'; h='+fmt(H)+'; variance = h²[Σfu²/N−(Σfu/N)²] = '+fmt(H)+'² × ['+fmt(sum(x=>U(x)**2))+'/'+N+' − ('+fmt(sum(U))+'/'+N+')²]');add('Population variance = '+fmt(V)+'; SD = √variance = '+fmt(sd)+'; CV = '+(cv===null?'undefined for nonpositive mean':fmt(cv)+'%'));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 235');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Distribution with mean and standard deviation');const el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [key,v] of Object.entries(attrs))q.setAttribute(key,v);svg.append(q);return q};const plot=m===2?rows:[...new Set(rows.map(o=>o.x))].map(x=>({x,f:rows.filter(o=>o.x===x).reduce((a,o)=>a+o.f,0)}));const lo=Math.min(m===2?rows[0].l:rows[0].x,mean-sd)-1,hi=Math.max(m===2?rows.at(-1).u:rows.at(-1).x,mean+sd)+1,X=x=>30+285*(x-lo)/(hi-lo),height=o=>m===2?o.f/(o.u-o.l):o.f,max=Math.max(...plot.map(height)),Y=v=>200-160*v/max;el('rect',{x:X(mean-sd),y:20,width:X(mean+sd)-X(mean-sd),height:180,fill:'#86efac','fill-opacity':.25});for(const o of plot){const w=m===2?X(o.u)-X(o.l):Math.min(20,280/plot.length);el('rect',{x:m===2?X(o.l):X(o.x)-w/2,y:Y(height(o)),width:w,height:200-Y(height(o)),fill:'#93c5fd',stroke:'#2563eb'});if(plot.length<=12)el('text',{x:X(o.x),y:216,'text-anchor':'middle','font-size':9,fill:'currentColor'}).textContent=fmt(o.x)}el('line',{x1:X(mean),x2:X(mean),y1:20,y2:200,stroke:'#d97706','stroke-width':2});out.append(svg);add('Orange: mean; shaded band: mean ± SD; '+(m===2?'histogram frequency density.':'bar frequency.'));}const [a,b]=results;add(a.cv===null||b.cv===null?'CV comparison requires positive means.':Math.abs(a.cv-b.cv)<1e-9?'Equal relative dispersion.':(a.cv<b.cv?'Dataset A':'Dataset B')+' has lower CV and greater relative consistency (comparable ratio scales only).');if(m===2)add('Grouped results are midpoint estimates.');}modes.onchange=reset;root.oninput=calculate;method.onchange=calculate;$('simCalculate').onclick=calculate;reset();}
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
w.SkillUpClass11VarianceSD={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
