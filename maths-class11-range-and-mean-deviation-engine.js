/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-range-and-mean-deviation","title":"Range and Mean Deviation","chapter":"Statistics","cards":[["Range and central values","Range = maximum − minimum. Mean = sum of observations / count. Median is the middle ordered observation, or average of the two middle observations."],["Mean deviation","Mean deviation about c = Σf|x−c|/Σf, where c is the mean or median. For individual observations each frequency is one."],["Grouped frequency data","Use class midpoints for estimated mean and mean deviation. Estimate median using L + [(N/2−CF)/f]h, where L is lower class boundary, CF preceding cumulative frequency and h class width. Grouped range uses outer occupied class boundaries and is an estimate."]]}];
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
function build(id){if(id!=="class11-range-and-mean-deviation")throw Error('Unknown topic');return [{"q":"Find the range of 1, 3, 5.","o":["5","4","6","7"],"a":1,"why":"Subtract minimum from maximum."},{"q":"Find the arithmetic mean of 1, 2, 6.","o":["4","5","3","6"],"a":2,"why":"Sum divided by count."},{"q":"Find the median of 1, 7, 3.","o":["4","5","6","3"],"a":3,"why":"Sort and select the middle value."},{"q":"Find mean deviation about the mean for 1, 4, 7.","o":["2","3","4","5"],"a":0,"why":"Mean is 4k; absolute deviations are 3k, 0, 3k."},{"q":"Values 1 and 4 have frequencies 2 and 1. Find the weighted mean.","o":["3","2","4","5"],"a":1,"why":"Divide weighted sum by total frequency."},{"q":"Find the class midpoint of 2–6.","o":["5","6","4","7"],"a":2,"why":"Average the class boundaries."},{"q":"Find the range of 2, 6, 10.","o":["9","10","8","11"],"a":2,"why":"Subtract minimum from maximum."},{"q":"Find the arithmetic mean of 2, 4, 12.","o":["7","8","9","6"],"a":3,"why":"Sum divided by count."},{"q":"Find the median of 2, 14, 6.","o":["6","7","8","9"],"a":0,"why":"Sort and select the middle value."},{"q":"Find mean deviation about the mean for 2, 8, 14.","o":["5","4","6","7"],"a":1,"why":"Mean is 4k; absolute deviations are 3k, 0, 3k."},{"q":"Values 2 and 8 have frequencies 2 and 1. Find the weighted mean.","o":["5","6","4","7"],"a":2,"why":"Divide weighted sum by total frequency."},{"q":"Find the class midpoint of 4–12.","o":["9","10","11","8"],"a":3,"why":"Average the class boundaries."},{"q":"Find the range of 3, 9, 15.","o":["13","14","15","12"],"a":3,"why":"Subtract minimum from maximum."},{"q":"Find the arithmetic mean of 3, 6, 18.","o":["9","10","11","12"],"a":0,"why":"Sum divided by count."},{"q":"Find the median of 3, 21, 9.","o":["10","9","11","12"],"a":1,"why":"Sort and select the middle value."},{"q":"Find mean deviation about the mean for 3, 12, 21.","o":["7","8","6","9"],"a":2,"why":"Mean is 4k; absolute deviations are 3k, 0, 3k."},{"q":"Values 3 and 12 have frequencies 2 and 1. Find the weighted mean.","o":["7","8","9","6"],"a":3,"why":"Divide weighted sum by total frequency."},{"q":"Find the class midpoint of 6–18.","o":["12","13","14","15"],"a":0,"why":"Average the class boundaries."},{"q":"Find the range of 4, 12, 20.","o":["16","17","18","19"],"a":0,"why":"Subtract minimum from maximum."},{"q":"Find the arithmetic mean of 4, 8, 24.","o":["13","12","14","15"],"a":1,"why":"Sum divided by count."},{"q":"Find the median of 4, 28, 12.","o":["13","14","12","15"],"a":2,"why":"Sort and select the middle value."},{"q":"Find mean deviation about the mean for 4, 16, 28.","o":["9","10","11","8"],"a":3,"why":"Mean is 4k; absolute deviations are 3k, 0, 3k."},{"q":"Values 4 and 16 have frequencies 2 and 1. Find the weighted mean.","o":["8","9","10","11"],"a":0,"why":"Divide weighted sum by total frequency."},{"q":"Find the class midpoint of 8–24.","o":["17","16","18","19"],"a":1,"why":"Average the class boundaries."},{"q":"Find the range of 5, 15, 25.","o":["21","20","22","23"],"a":1,"why":"Subtract minimum from maximum."},{"q":"Find the arithmetic mean of 5, 10, 30.","o":["16","17","15","18"],"a":2,"why":"Sum divided by count."},{"q":"Find the median of 5, 35, 15.","o":["16","17","18","15"],"a":3,"why":"Sort and select the middle value."},{"q":"Find mean deviation about the mean for 5, 20, 35.","o":["10","11","12","13"],"a":0,"why":"Mean is 4k; absolute deviations are 3k, 0, 3k."},{"q":"Values 5 and 20 have frequencies 2 and 1. Find the weighted mean.","o":["11","10","12","13"],"a":1,"why":"Divide weighted sum by total frequency."},{"q":"Find the class midpoint of 10–30.","o":["21","22","20","23"],"a":2,"why":"Average the class boundaries."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Individual observations','Discrete frequency distribution','Grouped frequency distribution'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});const label=document.createElement('label'),input=document.createElement('textarea');input.rows=4;input.style.width='100%';label.append(input);root.append(label);const center=document.createElement('select');['Mean','Median'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent='Deviation about '+name;center.append(o)});root.append(center);const fmt=v=>Number(v.toPrecision(8)).toString(),defaults=['4, 6, 8, 10, 12','4,2; 6,3; 8,4; 10,2','0,10,2; 10,20,4; 20,30,3; 30,40,1'];function reset(){input.value=defaults[Number(modes.value)];input.setAttribute('aria-label',['Comma separated observations','Value, frequency; separated rows','Lower boundary, upper boundary, frequency; separated rows'][Number(modes.value)]);calculate()}function calculate(){out.replaceChildren();const m=Number(modes.value),add=s=>{const q=document.createElement('p');q.textContent=s;q.style.overflowWrap='anywhere';out.append(q)};add(['Enter comma-separated observations.','Enter value,frequency pairs separated by semicolons.','Enter lower,upper,frequency triples separated by semicolons; contiguous classes.'][m]);const parse=s=>s.split(',').map(v=>v.trim()===''?NaN:Number(v));let rows=m===0?parse(input.value).map(x=>({x,f:1})):input.value.split(';').map(s=>{const a=parse(s);return m===1?{x:a[0],f:a[1],valid:a.length===2}:{l:a[0],u:a[1],x:(a[0]+a[1])/2,f:a[2],valid:a.length===3}});if(!rows.length||rows.length>50||rows.some(o=>o.valid===false||!Number.isFinite(o.x)||Math.abs(o.x)>1e6||!Number.isInteger(o.f)||o.f<1||o.f>10000||(m===2&&(!Number.isFinite(o.l)||!Number.isFinite(o.u)||o.u<=o.l)))){add('Use 1–50 valid rows and positive integer frequencies up to 10000.');return}rows.sort((a,b)=>a.x-b.x);if(m===2&&rows.some((o,i)=>i&&Math.abs(o.l-rows[i-1].u)>1e-8)){add('Grouped classes must be contiguous and nonoverlapping.');return}const N=rows.reduce((s,o)=>s+o.f,0),sum=rows.reduce((s,o)=>s+o.x*o.f,0),mean=sum/N;let cf=0;for(const o of rows){o.before=cf;cf+=o.f;o.cf=cf}const at=n=>rows.find(o=>o.cf>=n).x;let median;if(m===2){const o=rows.find(o=>o.cf>=N/2);median=o.l+(N/2-o.before)/o.f*(o.u-o.l)}else median=(at(Math.floor((N+1)/2))+at(Math.ceil((N+1)/2)))/2;const c=center.value==='1'?median:mean,dev=rows.reduce((s,o)=>s+o.f*Math.abs(o.x-c),0),range=m===2?rows.at(-1).u-rows[0].l:rows.at(-1).x-rows[0].x;add('N = '+N+'; Σfx = '+fmt(sum));add('Mean = Σfx/N = '+fmt(mean));add('Median = '+fmt(median)+(m===2?' (interpolated estimate)':''));add('Range = '+fmt(range)+(m===2?' (outer class boundaries)':''));const table=document.createElement('table');table.style.width='100%';const row=values=>{const tr=document.createElement('tr');values.forEach(v=>{const td=document.createElement('td');td.textContent=v;td.style.padding='3px';td.style.overflowWrap='anywhere';tr.append(td)});table.append(tr)};row([m===2?'Class / midpoint':'x','f','fx','CF','|x−c|','f|x−c|']);for(const o of rows)row([m===2?o.l+'–'+o.u+' / '+fmt(o.x):fmt(o.x),o.f,fmt(o.x*o.f),o.cf,fmt(Math.abs(o.x-c)),fmt(o.f*Math.abs(o.x-c))]);out.append(table);add('Mean deviation = '+fmt(dev)+' / '+N+' = '+fmt(dev/N)+(m===2?' (midpoint estimate)':''));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 240');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Distribution graph');const el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [key,v] of Object.entries(attrs))q.setAttribute(key,v);svg.append(q);return q};let plot=m===2?rows:[...new Set(rows.map(o=>o.x))].map(x=>({x,f:rows.filter(o=>o.x===x).reduce((s,o)=>s+o.f,0)}));const lo=m===2?plot[0].l:Math.min(...plot.map(o=>o.x))-1,hi=m===2?plot.at(-1).u:Math.max(...plot.map(o=>o.x))+1,X=x=>30+285*(x-lo)/(hi-lo),height=o=>m===2?o.f/(o.u-o.l):o.f,max=Math.max(...plot.map(height)),Y=v=>205-170*v/max;el('line',{x1:30,x2:315,y1:205,y2:205,stroke:'#64748b'});for(const o of plot){const w=m===2?X(o.u)-X(o.l):Math.min(20,280/plot.length),left=m===2?X(o.l):X(o.x)-w/2;el('rect',{x:left,y:Y(height(o)),width:Math.max(.1,w),height:205-Y(height(o)),fill:'#93c5fd',stroke:'#2563eb'});if(plot.length<=12)el('text',{x:X(o.x),y:220,'text-anchor':'middle','font-size':9,fill:'currentColor'}).textContent=fmt(o.x)}el('line',{x1:X(c),x2:X(c),y1:20,y2:205,stroke:'#d97706','stroke-width':2,'stroke-dasharray':'4 3'});out.append(svg);add(m===2?'Histogram height = frequency density; orange line = selected center.':'Bar height = frequency; orange line = selected center.');}modes.onchange=reset;root.oninput=calculate;center.onchange=calculate;$('simCalculate').onclick=calculate;reset();}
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
w.SkillUpClass11RangeDeviation={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
