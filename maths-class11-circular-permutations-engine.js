/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-circular-permutations","title":"Circular Permutations","chapter":"Permutations and Combinations","cards":[["Rotational equivalence","For n distinct objects around an unmarked circle, fix one object as a reference. The remaining objects have (n−1)! arrangements. Numbered seats instead give n!."],["Reflection equivalence","Clockwise and anticlockwise orders are distinct for ordinary round-table seating. For a reversible necklace of n≥3 distinct beads, reflections are equivalent, giving (n−1)!/2."],["Circular restrictions","For n≥3 distinct people, treating A and B as one block gives 2(n−2)! adjacent arrangements. Subtract from (n−1)! to count nonadjacent arrangements."]]}];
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
function build(id){if(id!=="class11-circular-permutations")throw Error('Unknown topic');return [{"q":"How many ways can 4 distinct people sit around an unmarked round table?","o":["6","7","8","9"],"a":0,"why":"Fix one person to eliminate rotational duplicates."},{"q":"How many reversible necklaces can be made from 4 distinct beads?","o":["4","3","5","6"],"a":1,"why":"Divide circular arrangements by two because reflection is equivalent."},{"q":"How many linear arrangements represent each rotational class of 4 distinct objects?","o":["5","6","4","7"],"a":2,"why":"There are n possible starting positions."},{"q":"How many ways can 4 people occupy 4 numbered seats around a table?","o":["25","26","27","24"],"a":3,"why":"Numbered seats distinguish rotations."},{"q":"How many circular arrangements of 4 distinct people have A and B adjacent?","o":["4","5","6","7"],"a":0,"why":"Treat A and B as one block with two internal orders."},{"q":"How many circular arrangements of 4 distinct people have A and B nonadjacent?","o":["3","2","4","5"],"a":1,"why":"Subtract adjacent arrangements from the circular total."},{"q":"How many ways can 5 distinct people sit around an unmarked round table?","o":["25","26","24","27"],"a":2,"why":"Fix one person to eliminate rotational duplicates."},{"q":"How many reversible necklaces can be made from 5 distinct beads?","o":["13","14","15","12"],"a":3,"why":"Divide circular arrangements by two because reflection is equivalent."},{"q":"How many linear arrangements represent each rotational class of 5 distinct objects?","o":["5","6","7","8"],"a":0,"why":"There are n possible starting positions."},{"q":"How many ways can 5 people occupy 5 numbered seats around a table?","o":["121","120","122","123"],"a":1,"why":"Numbered seats distinguish rotations."},{"q":"How many circular arrangements of 5 distinct people have A and B adjacent?","o":["13","14","12","15"],"a":2,"why":"Treat A and B as one block with two internal orders."},{"q":"How many circular arrangements of 5 distinct people have A and B nonadjacent?","o":["13","14","15","12"],"a":3,"why":"Subtract adjacent arrangements from the circular total."},{"q":"How many ways can 6 distinct people sit around an unmarked round table?","o":["120","121","122","123"],"a":0,"why":"Fix one person to eliminate rotational duplicates."},{"q":"How many reversible necklaces can be made from 6 distinct beads?","o":["61","60","62","63"],"a":1,"why":"Divide circular arrangements by two because reflection is equivalent."},{"q":"How many linear arrangements represent each rotational class of 6 distinct objects?","o":["7","8","6","9"],"a":2,"why":"There are n possible starting positions."},{"q":"How many ways can 6 people occupy 6 numbered seats around a table?","o":["721","722","723","720"],"a":3,"why":"Numbered seats distinguish rotations."},{"q":"How many circular arrangements of 6 distinct people have A and B adjacent?","o":["48","49","50","51"],"a":0,"why":"Treat A and B as one block with two internal orders."},{"q":"How many circular arrangements of 6 distinct people have A and B nonadjacent?","o":["73","72","74","75"],"a":1,"why":"Subtract adjacent arrangements from the circular total."},{"q":"How many ways can 7 distinct people sit around an unmarked round table?","o":["721","722","720","723"],"a":2,"why":"Fix one person to eliminate rotational duplicates."},{"q":"How many reversible necklaces can be made from 7 distinct beads?","o":["361","362","363","360"],"a":3,"why":"Divide circular arrangements by two because reflection is equivalent."},{"q":"How many linear arrangements represent each rotational class of 7 distinct objects?","o":["7","8","9","10"],"a":0,"why":"There are n possible starting positions."},{"q":"How many ways can 7 people occupy 7 numbered seats around a table?","o":["5041","5040","5042","5043"],"a":1,"why":"Numbered seats distinguish rotations."},{"q":"How many circular arrangements of 7 distinct people have A and B adjacent?","o":["241","242","240","243"],"a":2,"why":"Treat A and B as one block with two internal orders."},{"q":"How many circular arrangements of 7 distinct people have A and B nonadjacent?","o":["481","482","483","480"],"a":3,"why":"Subtract adjacent arrangements from the circular total."},{"q":"How many ways can 8 distinct people sit around an unmarked round table?","o":["5040","5041","5042","5043"],"a":0,"why":"Fix one person to eliminate rotational duplicates."},{"q":"How many reversible necklaces can be made from 8 distinct beads?","o":["2521","2520","2522","2523"],"a":1,"why":"Divide circular arrangements by two because reflection is equivalent."},{"q":"How many linear arrangements represent each rotational class of 8 distinct objects?","o":["9","10","8","11"],"a":2,"why":"There are n possible starting positions."},{"q":"How many ways can 8 people occupy 8 numbered seats around a table?","o":["40321","40322","40323","40320"],"a":3,"why":"Numbered seats distinguish rotations."},{"q":"How many circular arrangements of 8 distinct people have A and B adjacent?","o":["1440","1441","1442","1443"],"a":0,"why":"Treat A and B as one block with two internal orders."},{"q":"How many circular arrangements of 8 distinct people have A and B nonadjacent?","o":["3601","3600","3602","3603"],"a":1,"why":"Subtract adjacent arrangements from the circular total."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Round-table seating','Reversible necklace','Numbered circular seats','A and B adjacent'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});const label=document.createElement('label'),input=document.createElement('input');label.textContent='Number of distinct objects';input.type='number';input.min=3;input.max=8;input.step=1;input.value=5;label.append(input);root.append(label);const fact=n=>{let v=1;for(let i=2;i<=n;i++)v*=i;return v};function calculate(){out.replaceChildren();const n=Number(input.value),m=Number(modes.value);if(!Number.isInteger(n)||n<3||n>8){out.textContent='Enter 3 to 8 distinct objects.';return}const counts=[fact(n-1),fact(n-1)/2,fact(n),2*fact(n-2)],formulas=[(n-1)+'!',(n-1)+'! / 2',n+'!','2 × '+(n-2)+'!'],why=['Fix A to remove rotational duplicates. Reflections remain distinct.','Fix A and identify reversed orders.','All seats are numbered, so rotations are distinct.','Treat A and B as a block, with two internal orders.'];for(const s of ['Linear arrangements: '+n+'! = '+fact(n),why[m],'Count: '+formulas[m]+' = '+counts[m]]){const p=document.createElement('p');p.textContent=s;out.append(p)}const symbols=Array.from({length:n},(_,i)=>String.fromCharCode(65+i)),examples=[];function walk(path,remaining){if(examples.length>=60)return;if(!remaining.length){if(m===1&&path[1]>path[n-1])return;if(m===3&&path[1]!=='B'&&path[n-1]!=='B')return;examples.push(path);return}for(let i=0;i<remaining.length;i++){walk([...path,remaining[i]],remaining.filter((_,j)=>i!==j));if(examples.length>=60)break}}walk(m===2?[]:['A'],m===2?symbols:symbols.slice(1));let index=0,rotation=0,reversed=false;const graph=document.createElement('div'),detail=document.createElement('p');detail.setAttribute('aria-live','polite');out.append(graph,detail);function draw(){graph.replaceChildren();let arr=examples[index].slice();if(reversed)arr=[arr[0],...arr.slice(1).reverse()];arr=arr.slice(rotation).concat(arr.slice(0,rotation));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 300 280');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Circular arrangement '+arr.join(', '));const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z};el('circle',{cx:150,cy:140,r:75,fill:'none',stroke:'#94a3b8','stroke-width':2});arr.forEach((s,i)=>{const t=2*Math.PI*i/n-Math.PI/2,x=150+105*Math.cos(t),y=140+105*Math.sin(t);el('circle',{cx:x,cy:y,r:18,fill:s==='A'?'#dbeafe':'#dcfce7',stroke:'#64748b'});el('text',{x,y:y+5,'text-anchor':'middle','font-size':15,fill:'#1e293b'}).textContent=s;if(m===2)el('text',{x:150+75*Math.cos(t),y:144+75*Math.sin(t),'text-anchor':'middle','font-size':10,fill:'currentColor'}).textContent=i+1});graph.append(svg);detail.textContent='Arrangement '+(index+1)+' of '+examples.length+' shown: '+arr.join(' → ')+(m===2?' | Rotation changes seat assignments.': ' | Rotation preserves the circular class.')+(reversed?(m===1?' Reflection is equivalent.':' Reflection reverses the order and is distinct.'):'');}const controls=document.createElement('div');controls.style.display='flex';controls.style.flexWrap='wrap';controls.style.gap='8px';for(const [name,action] of [['Previous',()=>{index=(index+examples.length-1)%examples.length;rotation=0;reversed=false}],['Next',()=>{index=(index+1)%examples.length;rotation=0;reversed=false}],['Rotate',()=>{rotation=(rotation+1)%n}],['Reflect',()=>{reversed=!reversed}]]){const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=()=>{action();draw()};controls.append(b)}out.append(controls);draw();}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Circular={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
