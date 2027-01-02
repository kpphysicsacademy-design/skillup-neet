const {test}=require('node:test'),assert=require('node:assert/strict');
const notebook=require('../assets/mistake-notebook.js');
const academic=require('../assets/study-academic.js');
const mentor=require('../assets/praxio-mentor.js');
const mistake=(subject,concept,question,selected,correct,options=null)=>({subject,concept,question,selected,correct,options});
const m1=mistake('Physics','Bohr Energy Levels','Synthetic question A','A','B',['A','B','C','D']);
const m2=mistake('Chemistry','Stoichiometry','Synthetic numeric question',null,2);
const m3=mistake('Physics','Bohr Energy Levels','Synthetic question C','D','C',['A','B','C','D']);
const attempt=(uid,topic,ms)=>({user_id:uid,subject:'TestCentre',completed:true,exam:'NEET',topic,correct_answers:3,incorrect_answers:ms.filter(m=>m.selected!=null).length,skipped_answers:ms.filter(m=>m.selected==null).length,mistake_review:ms});
const a=attempt('a','NEET-2027-01-02-a',[m1,m2,m3]);
const b=attempt('b','NEET-2027-01-02-b',[mistake('Physics','Other learner topic','Private synthetic B','A','B')]);
const correction=(uid,index,m)=>({user_id:uid,subject:'TestCentreCorrection',topic:a.topic+'-mistake-'+index,completed:true,question:m.question,correct_answer:m.correct});
test('notebook uses only completed owner-scoped recorded questions, counts skipped separately, and never changes attempts',()=>{
 const rows=[a,b,{...a,topic:'unfinished',completed:false},{...a,topic:'summary',mistake_review:[],incorrect_answers:44},correction('a',0,m1),correction('b',1,m2),{...correction('a',2,m3),correct_answer:'incorrect value'}];
 const before=JSON.stringify(rows),n=notebook.build(rows,'a');
 assert.equal(n.total,3);assert.equal(n.pending,2);assert.equal(n.corrected,1);assert.equal(n.incorrect,1);assert.equal(n.skipped,1);
 assert.equal(n.groups[0].topic,'Bohr Energy Levels');assert.equal(n.groups[0].pending,1);
 assert.equal(n.groups[1].topic,'Stoichiometry');assert.equal(JSON.stringify(rows),before);
 assert.equal(notebook.build(rows,null).total,0);assert.equal(notebook.build(rows,'b').total,1);
 assert.doesNotMatch(JSON.stringify(n),/Private synthetic B/);
});
test('historical response metadata identifies an exact concept for old mistake records, but unknown history remains broad',()=>{
 const r=attempt('a','legacy',[{subject:'Physics',question:'Synthetic',selected:'A',correct:'B'}]);
 r.responses=[{subject:'Physics',question:'Synthetic',selected:'A',correct:'B',outcome:'incorrect',source:'question-banks/photoelectric-effect-question-bank.js',source_sha:'81ef16af531a32e22ae2a79dcc4e1867d9b6b503'}];
 const n=notebook.build([r],'a');assert.equal(n.groups[0].topic,'Photoelectric Effect');assert.equal(n.groups[0].level,'Concept');
 assert.equal(notebook.build([{...r,responses:[]}],'a').groups[0].level,'Subject only');
});
test('answer checking accepts only the saved option or valid numerical answer and correction identity stays compatible',()=>{
 assert.equal(notebook.matchesAnswer(m1,'A'),false);assert.equal(notebook.matchesAnswer(m1,'B'),true);assert.equal(notebook.matchesAnswer(m1,'b'),false);
 assert.equal(notebook.matchesAnswer(m2,'2.0'),true);assert.equal(notebook.matchesAnswer(m2,'2e0'),true);assert.equal(notebook.matchesAnswer(m2,'2x'),false);
 assert.equal(notebook.matchesAnswer(m2,''),false);
 const entry=notebook.build([a],'a').entries[0],record=notebook.correctionRecord(entry);
 assert.deepEqual(record,{subject:'TestCentreCorrection',topic:a.topic+'-mistake-0',completed:true,question:m1.question,correct_answer:m1.correct});
 const next=notebook.build([a,{...record,user_id:'a'}],'a');assert.equal(next.pending,2);assert.equal(next.corrected,1);
});
test('smart plan and floating guide prioritize unresolved notebook entries without changing test accuracy',()=>{
 const rows=[a,b,correction('a',0,m1)],stats=academic.analyse(rows,'a');
 const tasks=academic.planFor(stats,[],'2027-01-02');
 assert.equal(tasks[0].action,'mistakes');assert.equal(tasks[0].requiresCorrection,true);
 const u=new URL(tasks[0].target,'https://skillupedu.in/');
 assert.equal(u.searchParams.get('view'),'mistakes');assert.equal(u.searchParams.get('status'),'pending');assert.equal(u.searchParams.get('subject'),'Physics');assert.equal(u.searchParams.get('topic'),'Bohr Energy Levels');
 assert.equal(tasks.filter(t=>t.action==='mistakes').length,1);assert.equal(stats.accuracy,60);
 const g=mentor.guidance(academic,rows,[],'2027-01-02','a');assert.equal(g.notebook.pending,2);assert.equal(g.task.action,'mistakes');
 const all=[...rows,correction('a',1,m2),correction('a',2,m3)];assert.equal(academic.analyse(all,'a').notebook.pending,0);
 assert.equal(academic.analyse(all,'a').accuracy,60);assert.equal(mentor.guidance(academic,all,[],'2027-01-02',null).notebook.total,0);
});
