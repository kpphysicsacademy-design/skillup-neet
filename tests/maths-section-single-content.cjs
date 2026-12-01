'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const sandbox={window:{}};
vm.runInNewContext(fs.readFileSync('maths-section-formula-engine.js','utf8'),sandbox);
const questions=sandbox.window.SkillUpSectionFormula.build('section-formula');
assert.equal(questions.length,30);assert.equal(new Set(questions.map(q=>q.q)).size,30);
for(const q of questions){
 const m=q.q.match(/A\((-?\d+), (-?\d+)\) and B\((-?\d+), (-?\d+)\).*AP:PB=(\d+):(\d+)/);
 assert.ok(m,'Question input invalid');
 const [ax,ay,bx,by,mr,nr]=m.slice(1).map(Number);
 const x=(nr*ax+mr*bx)/(mr+nr),y=(nr*ay+mr*by)/(mr+nr);
 assert.equal(q.o[q.a],'('+x+', '+y+')');
 assert.equal(new Set(q.o).size,4);
 assert.ok(q.a>=0&&q.a<=3&&q.why.length>20);
}
assert.ok(fs.readFileSync('maths-home.html','utf8').includes('"section formula|||class 10 • ncert + iit bridge|||coordinate geometry"'));
console.log('PASS 30 independent Section Formula calculations and homepage route');
