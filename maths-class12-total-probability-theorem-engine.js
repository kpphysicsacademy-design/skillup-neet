/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-total-probability-theorem","title":"Total Probability Theorem","chapter":"Probability","cards":[["Partition of sample space","Partition events are mutually exclusive and exhaustive. Their probabilities sum to one."],["Weighted sum","P(E)=Σ P(Bᵢ)P(E|Bᵢ). Multiply along each branch and add the disjoint joint probabilities."],["Applications","Weight defect rates by production shares, red-ball rates by bag selection probabilities, and screening rates by population shares."]]}];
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
function build(id){if(id!=="class12-total-probability-theorem")throw Error('Unknown topic');return [{"q":"Two partition weights are 2/10 and 8/10. Both conditional rates are 1/5. Total probability?","o":["1/5","1/10","2/5","1"],"a":0,"why":"The weights sum to one."},{"q":"Machine A produces 2/10 of output with defect rate 1/10. Machine B has zero defects. Total defect probability?","o":["3/100","2/100","12/100","1"],"a":1,"why":"Only A contributes."},{"q":"Two equally likely bags have red probabilities 2/10 and 1/10. Total red probability with denominator 20?","o":["2/20","4/20","3/20","12/20"],"a":2,"why":"Average the two rates."},{"q":"Three equally likely groups have event probabilities 2/10, 1/10, 2/10. Total with denominator 30?","o":["3/30","4/30","6/30","5/30"],"a":3,"why":"Sum the three weighted terms."},{"q":"A partition event has probability 2/10. Its complement has probability?","o":["8/10","9/10","7/10","0"],"a":0,"why":"Complement weights sum to one."},{"q":"In a hypothetical screening population, 2/10 belong to group A. Positive rate in A is 1/2, in its complement zero. Total positive probability?","o":["3/20","2/20","4/20","1"],"a":1,"why":"Weight the positive rate by the group share."},{"q":"Two partition weights are 3/10 and 7/10. Both conditional rates are 1/5. Total probability?","o":["1/10","2/5","1/5","1"],"a":2,"why":"The weights sum to one."},{"q":"Machine A produces 3/10 of output with defect rate 1/10. Machine B has zero defects. Total defect probability?","o":["4/100","13/100","1","3/100"],"a":3,"why":"Only A contributes."},{"q":"Two equally likely bags have red probabilities 3/10 and 1/10. Total red probability with denominator 20?","o":["4/20","3/20","5/20","13/20"],"a":0,"why":"Average the two rates."},{"q":"Three equally likely groups have event probabilities 3/10, 1/10, 2/10. Total with denominator 30?","o":["4/30","6/30","5/30","7/30"],"a":1,"why":"Sum the three weighted terms."},{"q":"A partition event has probability 3/10. Its complement has probability?","o":["8/10","6/10","7/10","0"],"a":2,"why":"Complement weights sum to one."},{"q":"In a hypothetical screening population, 3/10 belong to group A. Positive rate in A is 1/2, in its complement zero. Total positive probability?","o":["4/20","5/20","1","3/20"],"a":3,"why":"Weight the positive rate by the group share."},{"q":"Two partition weights are 4/10 and 6/10. Both conditional rates are 1/5. Total probability?","o":["1/5","1/10","2/5","1"],"a":0,"why":"The weights sum to one."},{"q":"Machine A produces 4/10 of output with defect rate 1/10. Machine B has zero defects. Total defect probability?","o":["5/100","4/100","14/100","1"],"a":1,"why":"Only A contributes."},{"q":"Two equally likely bags have red probabilities 4/10 and 1/10. Total red probability with denominator 20?","o":["4/20","6/20","5/20","14/20"],"a":2,"why":"Average the two rates."},{"q":"Three equally likely groups have event probabilities 4/10, 1/10, 2/10. Total with denominator 30?","o":["5/30","6/30","8/30","7/30"],"a":3,"why":"Sum the three weighted terms."},{"q":"A partition event has probability 4/10. Its complement has probability?","o":["6/10","7/10","5/10","0"],"a":0,"why":"Complement weights sum to one."},{"q":"In a hypothetical screening population, 4/10 belong to group A. Positive rate in A is 1/2, in its complement zero. Total positive probability?","o":["5/20","4/20","6/20","1"],"a":1,"why":"Weight the positive rate by the group share."},{"q":"Two partition weights are 5/10 and 5/10. Both conditional rates are 1/5. Total probability?","o":["1/10","2/5","1/5","1"],"a":2,"why":"The weights sum to one."},{"q":"Machine A produces 5/10 of output with defect rate 1/10. Machine B has zero defects. Total defect probability?","o":["6/100","15/100","1","5/100"],"a":3,"why":"Only A contributes."},{"q":"Two equally likely bags have red probabilities 5/10 and 1/10. Total red probability with denominator 20?","o":["6/20","5/20","7/20","15/20"],"a":0,"why":"Average the two rates."},{"q":"Three equally likely groups have event probabilities 5/10, 1/10, 2/10. Total with denominator 30?","o":["6/30","8/30","7/30","9/30"],"a":1,"why":"Sum the three weighted terms."},{"q":"A partition event has probability 5/10. Its complement has probability?","o":["6/10","4/10","5/10","0"],"a":2,"why":"Complement weights sum to one."},{"q":"In a hypothetical screening population, 5/10 belong to group A. Positive rate in A is 1/2, in its complement zero. Total positive probability?","o":["6/20","7/20","1","5/20"],"a":3,"why":"Weight the positive rate by the group share."},{"q":"Two partition weights are 6/10 and 4/10. Both conditional rates are 1/5. Total probability?","o":["1/5","1/10","2/5","1"],"a":0,"why":"The weights sum to one."},{"q":"Machine A produces 6/10 of output with defect rate 1/10. Machine B has zero defects. Total defect probability?","o":["7/100","6/100","16/100","1"],"a":1,"why":"Only A contributes."},{"q":"Two equally likely bags have red probabilities 6/10 and 1/10. Total red probability with denominator 20?","o":["6/20","8/20","7/20","16/20"],"a":2,"why":"Average the two rates."},{"q":"Three equally likely groups have event probabilities 6/10, 1/10, 2/10. Total with denominator 30?","o":["7/30","8/30","10/30","9/30"],"a":3,"why":"Sum the three weighted terms."},{"q":"A partition event has probability 6/10. Its complement has probability?","o":["4/10","5/10","3/10","0"],"a":0,"why":"Complement weights sum to one."},{"q":"In a hypothetical screening population, 6/10 belong to group A. Positive rate in A is 1/2, in its complement zero. Total positive probability?","o":["7/20","6/20","8/20","1"],"a":1,"why":"Weight the positive rate by the group share."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Two partitions','Three partitions','Manufacturing defects','Multiple bags','Hypothetical medical screening'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=+mode.value,defs=[[[3,1,5],[7,2,5]],[[2,1,4],[3,2,5],[5,3,8]],[[60,2,100],[40,5,100]],[[1,3,8],[1,4,9],[1,2,7]],[[1,95,100],[99,5,100]]][m];fields=defs.flatMap(([w,a,b],i)=>[['Group '+(i+1)+' selection weight',w],['Event numerator '+(i+1),a],['Event denominator '+(i+1),b]]).map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='1';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isSafeInteger(z)&&z>=0&&z<=10000)){line('Use integer weights from 0 to 10000.');return}const groups=[];for(let i=0;i<v.length;i+=3)groups.push(v.slice(i,i+3));if(groups.some(([w,a,b])=>!b||a>b)){line('Each conditional rate needs 0 ≤ numerator ≤ positive denominator.');return}const T=groups.reduce((s,g)=>s+BigInt(g[0]),0n);if(!T){line('Selection weights must have positive sum.');return}const gcd=(a,b)=>b?gcd(b,a%b):a,reduce=(a,b)=>{const g=gcd(a,b);return [a/g,b/g]},frac=(a,b)=>reduce(a,b).join('/');let N=0n,D=1n,check=0;line('Step 1: mutually exclusive group labels form an exhaustive partition; normalize weights by '+T+'.');groups.forEach(([w,a,b],i)=>{const n=BigInt(w)*BigInt(a),d=T*BigInt(b);[N,D]=reduce(N*d+n*D,D*d);check+=w/Number(T)*a/b;line('Step '+(i+2)+': group '+(i+1)+': '+frac(BigInt(w),T)+' × '+frac(BigInt(a),BigInt(b))+' = '+frac(n,d)+(w===0?' (zero-weight group; conditional rate is only a model input)':''))});line('Add disjoint contributions: P(E) = '+frac(N,D));line('Complement = '+frac(D-N,D));line('Decimal = '+(Number(N)/Number(D)).toPrecision(10)+'; weighted sum check = '+check.toPrecision(10));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 240');svg.setAttribute('role','img');svg.setAttribute('aria-label','Partition probability tree');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt!==undefined)z.textContent=txt;svg.append(z)}groups.forEach(([w,a,b],i)=>{const y=40+i*80;el('line',{x1:15,y1:120,x2:125,y2:y,stroke:'#64748b'});el('text',{x:55,y:(120+y)/2-4,fill:'currentColor','font-size':11},frac(BigInt(w),T));el('text',{x:125,y:y-4,fill:'currentColor','font-size':11},'G'+(i+1));[[a,y-20,'E','#16a34a'],[b-a,y+20,'Not E','#64748b']].forEach(([k,z,label,color])=>{el('line',{x1:140,y1:y,x2:260,y2:z,stroke:color,'stroke-width':2});el('text',{x:180,y:(y+z)/2-4,fill:'currentColor','font-size':10},frac(BigInt(k),BigInt(b)));el('text',{x:265,y:z+3,fill:'currentColor','font-size':10},label)})});out.append(svg);if(+mode.value===4)line('Illustrative mathematical screening model, not clinical advice.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12TotalProbability={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
