const {test}=require("node:test");
const assert=require("node:assert/strict");
const {day,plus,analyse,advance,planFor}=require("../assets/study-academic.js");
test("only recorded test answers generate academic metrics and priorities",()=>{
 const rows=[{subject:"TestCentre",correct_answers:4,incorrect_answers:2,skipped_answers:1,responses:[{subject:"Physics",chapter:"Motion",outcome:"wrong"},{subject:"Physics",chapter:"Motion",outcome:"correct"},{subject:"Physics",chapter:"Motion",outcome:"skipped"},{subject:"Biology",concept:"Cells",outcome:"incorrect"}]},{subject:"TestCentreCorrection",correct_answers:99},{subject:"Other",correct_answers:88}];
 const s=analyse(rows);assert.equal(s.attempts,1);assert.equal(s.accuracy,67);assert.equal(s.priorities[0].topic,"Motion");assert.equal(s.priorities[0].level,"Chapter");assert.equal(s.priorities[1].level,"Concept");assert.equal(s.priorities[0].skipped,1);
});
test("missing records never fabricate performance and generic plan remains usable",()=>{
 const s=analyse([null,{subject:"TestCentre",correct_answers:"10"}]);assert.equal(s.accuracy,null);assert.equal(s.priorities.length,0);assert.equal(s.attempts,0);assert.equal(planFor(s,[],"2027-01-02").length,3);
});
test("review dates follow 1, 2, 4, 8 day spacing and cannot be completed early",()=>{
 const start="2027-01-02";let r={step:0,due:plus(start,1)};assert.equal(advance(r,start),r);r=advance(r,"2027-01-03");assert.equal(r.due,"2027-01-05");r=advance(r,"2027-01-06");assert.equal(r.due,"2027-01-10");r=advance(r,"2027-01-10");assert.equal(r.due,"2027-01-18");r=advance(r,"2027-01-18");assert.equal(r.step,4);assert.equal(r.due,null);assert.equal(advance(r,"2027-01-20"),r);
});
test("IST day and due tasks",()=>{assert.equal(day(Date.parse("2027-01-01T19:00:00Z")),"2027-01-02");assert.equal(planFor(analyse([]),[{step:0,due:"2027-01-02"}],"2027-01-02")[0].action,"review")});

test("legacy subject-only data is labeled; no chapter is invented",()=>{
 const s=analyse([{subject:"TestCentre",correct_answers:1,incorrect_answers:1,responses:[{subject:"Physics",outcome:"correct"},{subject:"Physics",outcome:"wrong"}]},{subject:"TestCentre",correct_answers:1,incorrect_answers:2,subject_breakdown:{Chemistry:{correct:1,wrong:2,skip:0}}}]);assert.equal(s.priorities[0].level,"Subject only");assert.equal(s.priorities[0].topic,"Chemistry");assert.equal(s.priorities[1].topic,"Physics");
});
test("verified historical question-bank provenance recovers concepts without modifying records",()=>{
 const legacy={subject:"TestCentre",correct_answers:0,incorrect_answers:1,responses:[{subject:"Physics",source:"question-banks/photoelectric-effect-question-bank.js",source_sha:"81ef16af531a32e22ae2a79dcc4e1867d9b6b503",outcome:"incorrect"}]};
 const before=JSON.stringify(legacy);const result=analyse([legacy]);assert.equal(result.priorities[0].topic,"Photoelectric Effect");assert.equal(result.priorities[0].level,"Concept");assert.equal(JSON.stringify(legacy),before);assert.equal(planFor(result,[],"2027-01-02")[0].target,"physics-photoelectric-effect.html?view=learn");
});
test("specific concepts drive plan over larger subject-only groups",()=>{
 const stats=analyse([{subject:"TestCentre",incorrect_answers:20,subject_breakdown:{Chemistry:{wrong:20}}},{subject:"TestCentre",incorrect_answers:1,responses:[{subject:"Physics",concept:"Dimensional Analysis",concept_id:"physics:physics-dimensional-analysis",outcome:"incorrect"}]}]);
 const task=planFor(stats,[],"2027-01-02")[0];assert.equal(task.title,"Revise Dimensional Analysis");assert.equal(task.target,"physics-dimensional-analysis-learn.html");
});
test("unknown source stays subject-only while verified broad bank stays chapter",()=>{
 const stats=analyse([{subject:"TestCentre",incorrect_answers:2,responses:[{subject:"Physics",source:"question-banks/photoelectric-effect-question-bank.js",source_sha:"changed",outcome:"incorrect"},{subject:"Physics",source:"question-banks/kinematics-question-bank.js",source_sha:"e7751f04f39b74595c8b15df0bbb003f027d5181",outcome:"incorrect"}]}]);
 assert.ok(stats.priorities.some(x=>x.level==="Subject only"&&x.topic==="Physics"));assert.ok(stats.priorities.some(x=>x.level==="Chapter"&&x.topic==="Kinematics"));assert.ok(!stats.priorities.some(x=>x.level==="Concept"));
});

test("every current curriculum bank and starter numerical concept resolves to its exact reviewed route",()=>{
 const {bankFields,numericalFields,routeDetails,lessonFor}=require("../assets/daily-topic-metadata.js");
 const fs=require("node:fs"),path=require("node:path"),root=path.join(__dirname,"..");
 const curriculum=require("../data/daily-practice-curriculum-v1.json"),starter=require("../data/daily-test-starter.json");
 function check(subject,meta){
  const title=meta.concept||meta.chapter_title;
  const detail=routeDetails(subject,meta.concept_id,title,meta.concept?"Concept":"Chapter");
  assert.ok(detail.exact,subject+" "+title);
  const url=new URL(detail.target,"https://skillupedu.in/");
  assert.equal(url.origin,"https://skillupedu.in");assert.ok(fs.existsSync(path.join(root,url.pathname.slice(1))),detail.target);
  if(url.pathname==="/study-topic.html"){const lesson=lessonFor(url.searchParams.get("topic"));assert.equal(lesson.title,title);assert.ok(lesson.bullets.length>=3&&lesson.example);if(lesson.practice){const practice=new URL(lesson.practice,"https://skillupedu.in/");assert.equal(practice.origin,url.origin);assert.ok(fs.existsSync(path.join(root,practice.pathname.slice(1))));}}
 }
 for(const [subject,rows] of Object.entries(curriculum.bank))for(const q of rows)check(subject,bankFields(subject,q));
 for(const [subject,rows] of Object.entries(starter.numerical))for(const [q] of rows)check(subject,numericalFields(subject,q));
});
test("unknown, mismatched or subject-only evidence never opens an unrelated topic",()=>{
 const {routeDetails,lessonFor}=require("../assets/daily-topic-metadata.js");
 assert.deepEqual(routeDetails("Physics","physics:bohr-energy-levels","Photoelectric Effect","Concept"),{target:"physics-home-fast.html",exact:false});
 assert.deepEqual(routeDetails("Chemistry","physics:bohr-energy-levels","Bohr Energy Levels","Concept"),{target:"chemistry-home.html",exact:false});
 assert.equal(routeDetails("Physics","physics:bohr-energy-levels","Bohr Energy Levels","Subject only").exact,false);
 assert.equal(routeDetails("Physics","","Kinematics","Chapter").exact,true);
 assert.equal(routeDetails("Physics","","Bohr Energy Levels").target,"physics-bohr-model.html?view=learn");
 assert.equal(lessonFor("__proto__"),null);assert.equal(routeDetails("__proto__","__proto__").target,"learn.html");
});
test("combined Physics topic pages enter Learn only when explicitly requested",()=>{
 const fs=require("node:fs"),path=require("node:path");
 for(const name of ["physics-bohr-model.html","physics-photoelectric-effect.html","physics-ohms-law.html"]){
  const html=fs.readFileSync(path.join(__dirname,"..",name),"utf8");
  assert.ok(html.includes("show(new URLSearchParams(location.search).get('view')==='learn'?'Learn':'Practice');draw()"),name);
 }
});
