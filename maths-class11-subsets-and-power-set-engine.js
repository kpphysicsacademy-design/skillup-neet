/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-subsets-and-power-set","title":"Subsets and Power Set","chapter":"Sets","cards":[["Subset","A ⊆ B means every element of A belongs to B. The empty set is a subset of every set."],["Proper subset","A ⊂ B means A ⊆ B and A ≠ B. A finite n-element set has 2ⁿ − 1 proper subsets."],["Power set","P(A) contains every subset, including ∅ and A. For finite A with n elements, |P(A)| = 2ⁿ."]]}];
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
function build(id){if(id!=="class11-subsets-and-power-set")throw Error('Unknown topic');return [{"q":"A set A is a subset of B if:","o":["Every element of A belongs to B","Every element of B belongs to A","A and B are disjoint","A has more elements than B"],"a":0,"why":"A⊆B means every element of A is also an element of B."},{"q":"The symbol for “A is a subset of B” is:","o":["A∈B","A⊆B","A>B","A∩B=∅"],"a":1,"why":"The symbol ⊆ denotes subset inclusion."},{"q":"Every set is a subset of:","o":["Only the empty set","Only the universal set","Itself","No set"],"a":2,"why":"For every set A, A⊆A."},{"q":"The empty set is a subset of:","o":["No set","Only itself","Only finite sets","Every set"],"a":3,"why":"∅⊆A for every set A."},{"q":"If A⊆B and B⊆A, then:","o":["A=B","A∩B=∅","A⊂B","B is empty"],"a":0,"why":"Mutual inclusion implies equality."},{"q":"If A={a,b,c}, which is a subset of A?","o":["{a,d}","{a,c}","{b,e}","{d}"],"a":1,"why":"Every element of {a,c} belongs to A."},{"q":"If A has 2 elements and A⊆B, then B must have:","o":["Exactly 2 elements","Exactly 1 element","At least 2 elements","Fewer than 2 elements"],"a":2,"why":"B must contain all elements of A, so |B|≥2."},{"q":"If A⊆B and |A|=|B| for finite sets, then:","o":["A⊂B","A∩B=∅","A has more elements","A=B"],"a":3,"why":"Finite sets with mutual cardinality under inclusion must be equal."},{"q":"If A={1,2,3}, which is NOT a subset of A?","o":["{1,4}","∅","{1}","{1,3}"],"a":0,"why":"4 is not an element of A."},{"q":"If A⊆B and B⊆C, then:","o":["C⊆A","A⊆C","A∩C=∅","A=C always"],"a":1,"why":"Subset inclusion is transitive."},{"q":"A is a proper subset of B when:","o":["A=B","B⊆A only","A⊆B and A≠B","A∩B=∅"],"a":2,"why":"A proper subset contains only elements of B and is not equal to B."},{"q":"A set is never a proper subset of:","o":["A larger set","A superset","A universal set","Itself"],"a":3,"why":"A set is a subset of itself but not a proper subset of itself."},{"q":"If A={a,b,c}, which is a proper subset?","o":["{a,b}","{a,b,c}","{a,b,d}","{d}"],"a":0,"why":"{a,b} contains only elements of A and is smaller than A."},{"q":"How many proper subsets does a set with 3 elements have?","o":["3","7","6","8"],"a":1,"why":"There are 2³=8 subsets; excluding the set itself leaves 7 proper subsets."},{"q":"Is the empty set a proper subset of every non-empty set?","o":["No","Only of infinite sets","Yes","Only of singleton sets"],"a":2,"why":"∅ is a proper subset of every non-empty set."},{"q":"Is ∅ a proper subset of itself?","o":["Yes","Only when finite","Only when universal","No"],"a":3,"why":"∅⊆∅, but equality means it is not a proper subset."},{"q":"If A⊂B and |A|=4, the minimum possible |B| is: (⊂ denotes proper inclusion.)","o":["5","3","4","8"],"a":0,"why":"B must have at least one additional element, so its minimum size is 5."},{"q":"If A⊂B for finite sets, then: (⊂ denotes proper inclusion.)","o":["|A|>|B|","|A|<|B|","|A|=|B|","No comparison is possible"],"a":1,"why":"A proper subset of a finite set has strictly smaller cardinality."},{"q":"If A⊂B and B⊂C, then: (⊂ denotes proper inclusion.)","o":["C⊂A","A=C","A⊂C","A∩C=∅"],"a":2,"why":"Proper subset inclusion is transitive."},{"q":"A set with n elements has how many proper subsets?","o":["2ⁿ","n−1","n²","2ⁿ−1"],"a":3,"why":"There are 2ⁿ total subsets, and one is the set itself."},{"q":"The power set of a set A is:","o":["The set of all subsets of A","The set of all elements of A","Only the proper subsets of A","The set of all supersets of A"],"a":0,"why":"P(A) contains every subset of A, including ∅ and A itself."},{"q":"The power set of A is commonly denoted by:","o":["A′","P(A)","A∪B","A−B"],"a":1,"why":"P(A) is the standard notation for the power set."},{"q":"If A has n elements, the number of elements in P(A) is:","o":["n","2n","2ⁿ","n²"],"a":2,"why":"Every element can be either included or excluded, giving 2ⁿ subsets."},{"q":"P({a}) is:","o":["{a}","{∅}","{a,∅,{a}}","{∅,{a}}"],"a":3,"why":"A singleton has two subsets: ∅ and the singleton itself."},{"q":"The power set of the empty set is:","o":["{∅}","∅","{{∅}}","{0}"],"a":0,"why":"The empty set has exactly one subset: itself, so P(∅)={∅}."},{"q":"If |P(A)|=64, then |A|=","o":["4","6","5","8"],"a":1,"why":"2ⁿ=64=2⁶, so n=6."},{"q":"Which two sets are always elements of P(A)?","o":["Only A","Only ∅","A and ∅","A and U"],"a":2,"why":"Both A and ∅ are subsets of A."},{"q":"If A={a,b,c}, which is NOT an element of P(A)?","o":["∅","{a,b}","{c}","{a,d}"],"a":3,"why":"d is not an element of A, so {a,d} is not a subset of A."},{"q":"If A has 6 elements, the number of subsets containing a particular fixed element is:","o":["32","16","36","64"],"a":0,"why":"Fixing one element as included leaves 5 choices, giving 2⁵=32."},{"q":"If A={1,2,3}, then P(A) has how many 2-element subsets?","o":["2","3","4","6"],"a":1,"why":"There are C(3,2)=3 two-element subsets."}];}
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
 function mode(name){state.mode=name;for(const key of ['quiz','learn','simulator']){$(key+'Panel').hidden=key!==name;$('tab'+key).setAttribute('aria-pressed',String(key===name))}if(name==='learn')makeLearn();if(name==='simulator')makeSimulator()}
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
 function makeSimulator(){const root=$('simFields');root.replaceChildren();$('simOutput').textContent='';const l=document.createElement('label');l.textContent='Distinct elements (comma separated; blank = empty set)';const i=document.createElement('input');i.type='text';i.value='a,b';l.append(i);root.append(l);const m=$('simMode');m.replaceChildren();['All subsets','Proper subsets'].forEach((name,j)=>{const o=document.createElement('option');o.value=j;o.textContent=name;m.append(o)});$('simCalculate').onclick=()=>{const out=$('simOutput'),raw=i.value.trim(),parts=raw?raw.split(',').map(x=>x.trim()):[],els=[...new Set(parts)];if(parts.some(x=>!x||x.length>12||/[{}]/.test(x))||els.length>5){out.textContent='Enter at most five distinct elements with no empty entries.';return}const count=2**els.length,limit=m.value==='1'?count-1:count,sets=Array.from({length:limit},(_,mask)=>'{'+els.filter((_,j)=>mask&(1<<j)).join(', ')+'}');out.textContent='Count = '+limit+'; '+sets.join(', ')};}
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
w.SkillUpClass11PowerSet={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
