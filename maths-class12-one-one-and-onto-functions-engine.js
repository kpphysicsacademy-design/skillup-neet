/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-one-one-and-onto-functions","title":"One-One and Onto Functions","chapter":"Relations and Functions","cards":[["Domain, codomain and range","A function assigns exactly one output to each domain element. The range is the set of actual outputs, a subset of the codomain."],["Injective, surjective and bijective","Injective means distinct inputs have distinct outputs. Surjective means every codomain element is reached. Bijective means both. Many-one means not injective; into means not onto."],["Counting finite functions","For domain size m and codomain size n, there are n^m functions. Injective count is n!/(n−m)! if m≤n, otherwise zero. Onto count uses inclusion-exclusion: sum from j=0 to n of (−1)^j C(n,j)(n−j)^m. Bijections exist when m=n and number m!."]]}];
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
function build(id){if(id!=="class12-one-one-and-onto-functions")throw Error('Unknown topic');return [{"q":"How many functions exist from a 2-element set to a 2-element set?","o":["4","3","5","6"],"a":0,"why":"Each input independently has two possible outputs."},{"q":"How many injective functions map a 2-element set into a 2-element set?","o":["4","2","3","4"],"a":1,"why":"Choose distinct outputs in order: n(n−1)."},{"q":"How many bijections exist between two sets of 2 elements?","o":["3","4","2","5"],"a":2,"why":"A bijection permutes the n outputs, giving n!."},{"q":"How many onto functions map a 2-element set to a 2-element set?","o":["4","3","5","2"],"a":3,"why":"Exclude the two constant functions."},{"q":"A function maps 3 inputs to 2 outputs. Which property is impossible?","o":["Injectivity","Surjectivity","Being many-one","Being a function"],"a":0,"why":"The pigeonhole principle prevents distinct outputs for every input."},{"q":"A function maps 2 inputs to 3 outputs. Which property is impossible?","o":["Injectivity","Surjectivity","Being into","Being a function"],"a":1,"why":"There are fewer inputs than codomain elements."},{"q":"How many functions exist from a 3-element set to a 2-element set?","o":["7","9","8","10"],"a":2,"why":"Each input independently has two possible outputs."},{"q":"How many injective functions map a 2-element set into a 3-element set?","o":["9","7","8","6"],"a":3,"why":"Choose distinct outputs in order: n(n−1)."},{"q":"How many bijections exist between two sets of 3 elements?","o":["6","7","8","9"],"a":0,"why":"A bijection permutes the n outputs, giving n!."},{"q":"How many onto functions map a 3-element set to a 2-element set?","o":["8","6","7","9"],"a":1,"why":"Exclude the two constant functions."},{"q":"A function maps 4 inputs to 3 outputs. Which property is impossible?","o":["Surjectivity","Being many-one","Injectivity","Being a function"],"a":2,"why":"The pigeonhole principle prevents distinct outputs for every input."},{"q":"A function maps 3 inputs to 4 outputs. Which property is impossible?","o":["Injectivity","Being into","Being a function","Surjectivity"],"a":3,"why":"There are fewer inputs than codomain elements."},{"q":"How many functions exist from a 4-element set to a 2-element set?","o":["16","15","17","18"],"a":0,"why":"Each input independently has two possible outputs."},{"q":"How many injective functions map a 2-element set into a 4-element set?","o":["16","12","13","14"],"a":1,"why":"Choose distinct outputs in order: n(n−1)."},{"q":"How many bijections exist between two sets of 4 elements?","o":["25","26","24","27"],"a":2,"why":"A bijection permutes the n outputs, giving n!."},{"q":"How many onto functions map a 4-element set to a 2-element set?","o":["16","15","17","14"],"a":3,"why":"Exclude the two constant functions."},{"q":"A function maps 5 inputs to 4 outputs. Which property is impossible?","o":["Injectivity","Surjectivity","Being many-one","Being a function"],"a":0,"why":"The pigeonhole principle prevents distinct outputs for every input."},{"q":"A function maps 4 inputs to 5 outputs. Which property is impossible?","o":["Injectivity","Surjectivity","Being into","Being a function"],"a":1,"why":"There are fewer inputs than codomain elements."},{"q":"How many functions exist from a 5-element set to a 2-element set?","o":["31","33","32","34"],"a":2,"why":"Each input independently has two possible outputs."},{"q":"How many injective functions map a 2-element set into a 5-element set?","o":["25","21","22","20"],"a":3,"why":"Choose distinct outputs in order: n(n−1)."},{"q":"How many bijections exist between two sets of 5 elements?","o":["120","121","122","123"],"a":0,"why":"A bijection permutes the n outputs, giving n!."},{"q":"How many onto functions map a 5-element set to a 2-element set?","o":["32","30","31","33"],"a":1,"why":"Exclude the two constant functions."},{"q":"A function maps 6 inputs to 5 outputs. Which property is impossible?","o":["Surjectivity","Being many-one","Injectivity","Being a function"],"a":2,"why":"The pigeonhole principle prevents distinct outputs for every input."},{"q":"A function maps 5 inputs to 6 outputs. Which property is impossible?","o":["Injectivity","Being into","Being a function","Surjectivity"],"a":3,"why":"There are fewer inputs than codomain elements."},{"q":"How many functions exist from a 6-element set to a 2-element set?","o":["64","63","65","66"],"a":0,"why":"Each input independently has two possible outputs."},{"q":"How many injective functions map a 2-element set into a 6-element set?","o":["36","30","31","32"],"a":1,"why":"Choose distinct outputs in order: n(n−1)."},{"q":"How many bijections exist between two sets of 6 elements?","o":["721","722","720","723"],"a":2,"why":"A bijection permutes the n outputs, giving n!."},{"q":"How many onto functions map a 6-element set to a 2-element set?","o":["64","63","65","62"],"a":3,"why":"Exclude the two constant functions."},{"q":"A function maps 7 inputs to 6 outputs. Which property is impossible?","o":["Injectivity","Surjectivity","Being many-one","Being a function"],"a":0,"why":"The pigeonhole principle prevents distinct outputs for every input."},{"q":"A function maps 6 inputs to 7 outputs. Which property is impossible?","o":["Injectivity","Surjectivity","Being into","Being a function"],"a":1,"why":"There are fewer inputs than codomain elements."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Custom mapping','Injective example','Onto example','Constant function','Finite function counting'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;modes.append(o)});for(const [name,value] of [['Domain size',3],['Codomain size',3]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.min=1;i.max=6;i.value=value;l.append(i);root.append(l)}const inputs=[...root.querySelectorAll('input')];let map=[],m=3,n=3;function reset(){const a=Number(inputs[0].value),b=Number(inputs[1].value);if(![a,b].every(x=>Number.isInteger(x)&&x>=1&&x<=6)){out.textContent='Enter sizes from 1 to 6.';return}m=a;n=b;map=Array.from({length:m},(_,i)=>Number(modes.value)===3?0:i%n);draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},counts=Array(n).fill(0);map.forEach(v=>counts[v]++);const injective=counts.every(v=>v<=1),onto=counts.every(v=>v>0);line('Domain: {1,…,'+m+'}; Codomain: {1,…,'+n+'}');line('Range: {'+counts.map((v,i)=>v?i+1:null).filter(v=>v!==null).join(', ')+'}');line('Injective: '+injective+'; Surjective: '+onto+'; Bijective: '+(injective&&onto));line('Many-one: '+!injective+'; Into: '+!onto);if(!injective)line('Repeated output: '+(counts.findIndex(v=>v>1)+1));if(!onto)line('Unreached outputs: '+counts.map((v,i)=>v===0?i+1:null).filter(v=>v!==null).join(', '));if(Number(modes.value)===1&&m>n)line('Injective example impossible for these sizes.');if(Number(modes.value)===2&&m<n)line('Onto example impossible for these sizes.');const controls=document.createElement('div');controls.style.display='grid';controls.style.gap='6px';map.forEach((v,i)=>{const l=document.createElement('label'),sel=document.createElement('select');l.textContent='f('+(i+1)+') = ';for(let j=0;j<n;j++){const o=document.createElement('option');o.value=j;o.textContent=j+1;sel.append(o)}sel.value=v;sel.onchange=()=>{map[i]=Number(sel.value);modes.value='0';draw()};l.append(sel);controls.append(l)});out.append(controls);const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 260');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Function mapping diagram');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z},y=(i,k)=>k===1?130:30+i*200/(k-1);map.forEach((v,i)=>el('line',{x1:58,y1:y(i,m),x2:262,y2:y(v,n),stroke:'#2563eb','stroke-width':2}));for(const [x,k] of [[42,m],[278,n]])for(let i=0;i<k;i++){el('circle',{cx:x,cy:y(i,k),r:15,fill:'#dbeafe',stroke:'#64748b'});el('text',{x,y:y(i,k)+4,'text-anchor':'middle',fill:'#111827'}).textContent=i+1}out.append(svg);const fact=k=>{let v=1n;for(let i=2;i<=k;i++)v*=BigInt(i);return v},choose=(a,b)=>fact(a)/(fact(b)*fact(a-b)),total=BigInt(n)**BigInt(m),inj=m<=n?fact(n)/fact(n-m):0n;let sur=0n;for(let j=0;j<=n;j++)sur+=(j%2?-1n:1n)*choose(n,j)*BigInt(n-j)**BigInt(m);const bij=m===n?fact(n):0n;let ct=0n,ci=0n,cs=0n,cb=0n;const used=Array(n).fill(0);function visit(i){if(i===m){ct++;const a=used.every(v=>v<=1),b=used.every(v=>v>0);if(a)ci++;if(b)cs++;if(a&&b)cb++;return}for(let j=0;j<n;j++){used[j]++;visit(i+1);used[j]--}}visit(0);line('All functions: '+total+'; injective: '+inj+'; onto: '+sur+'; bijective: '+bij);line('Exact exhaustive enumeration: '+ct+' mappings; '+(ct===total&&ci===inj&&cs===sur&&cb===bij?'all counts agree':'mismatch'));}modes.onchange=reset;root.oninput=reset;$('simCalculate').onclick=draw;reset()}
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
w.SkillUpClass12OneOneOntoFunctions={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
