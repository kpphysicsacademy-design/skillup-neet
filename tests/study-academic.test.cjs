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