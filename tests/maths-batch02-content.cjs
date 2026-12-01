'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const root=process.cwd();
const source=fs.readFileSync(root+'/maths-batch02-engine.js','utf8');
const sandbox={window:{}};
vm.runInNewContext(source,sandbox,{filename:'maths-batch02-engine.js',timeout:3000});
const {build,topicIds}=sandbox.window.SkillUpBatch02;
const expected=['distance-formula','section-formula','basic-proportionality-theorem','trigonometric-ratios','standard-angle-values'];
assert.deepEqual([...topicIds],expected);
const home=fs.readFileSync('maths-home.html','utf8');
const routeKeys=[
 'distance formula|||class 10 • ncert + iit bridge|||coordinate geometry',
 'section formula|||class 10 • ncert + iit bridge|||coordinate geometry',
 'basic proportionality theorem|||class 10 • ncert + iit bridge|||triangles',
 'trigonometric ratios|||class 10 • ncert + iit bridge|||introduction to trigonometry',
 'standard angle values|||class 10 • ncert + iit bridge|||introduction to trigonometry'
];
const angleTable={sin:['0','1/2','√2/2','√3/2','1'],cos:['1','√3/2','√2/2','1/2','0'],tan:['0','√3/3','1','√3','Undefined'],csc:['Undefined','2','√2','2√3/3','1'],sec:['1','2√3/3','√2','2','Undefined'],cot:['Undefined','√3','1','√3/3','0']};
const g=(a,b)=>b?g(b,a%b):Math.abs(a);
const f=(a,b)=>{const n=g(a,b);return b/n===1?String(a/n):(a/n)+'/'+(b/n)};
let total=0;
topicIds.forEach((id,index)=>{
 const qs=build(id),html=fs.readFileSync('maths-'+id+'-class10-quiz.html','utf8');
 assert.equal(qs.length,30,id+' question count');
 assert.equal(new Set(qs.map(q=>q.q)).size,30,id+' questions must be distinct');
 assert.ok(home.includes('"'+routeKeys[index]+'": "maths-'+id+'-class10-quiz.html'),id+' route missing');
 assert.ok(html.includes('data-topic="'+id+'"'),id+' topic identifier missing');
 assert.ok(html.includes('maths-batch02-engine.js'),id+' engine not wired');
 assert.ok(html.includes('maths-quiz-progress-ui.js'),id+' progress adapter not wired');
 for(const q of qs){
  assert.equal(q.o.length,4);assert.equal(new Set(q.o).size,4);assert.ok(q.why?.length>20);
  assert.ok(Number.isInteger(q.a)&&q.a>=0&&q.a<4);
  const answer=q.o[q.a];let m;
  if(id==='distance-formula'){
   m=q.q.match(/A\((-?\d+),(-?\d+)\) and B\((-?\d+),(-?\d+)\)/);assert.ok(m,q.q);
   const d=Math.hypot(+m[3]-+m[1],+m[4]-+m[2]);assert.equal(Number(answer),d);
  }else if(id==='section-formula'){
   m=q.q.match(/A\((-?\d+), (-?\d+)\) and B\((-?\d+), (-?\d+)\).*AP:PB=(\d+):(\d+)/);assert.ok(m,q.q);
   const [ax,ay,bx,by,mr,nr]=m.slice(1).map(Number);
   assert.equal(answer,'('+(nr*ax+mr*bx)/(mr+nr)+', '+(nr*ay+mr*by)/(mr+nr)+')');
  }else if(id==='basic-proportionality-theorem'){
   m=q.q.match(/AD=(\d+), DB=(\d+) and AE=(\d+)/);assert.ok(m,q.q);
   assert.equal(Number(answer),(Number(m[2])*Number(m[3]))/Number(m[1]));
  }else if(id==='trigonometric-ratios'){
   m=q.q.match(/opposite=(\d+), adjacent=(\d+), hypotenuse=(\d+).*Find (sin|cos|tan)/);assert.ok(m,q.q);
   const [opp,adj,hyp]=m.slice(1,4).map(Number);
   assert.equal(opp*opp+adj*adj,hyp*hyp,'Pythagorean triple');
   assert.equal(answer,m[4]==='sin'?f(opp,hyp):m[4]==='cos'?f(adj,hyp):f(opp,adj));
  }else{
   m=q.q.match(/(sin|cos|tan|csc|sec|cot) (0|30|45|60|90)°/);assert.ok(m,q.q);
   assert.equal(answer,angleTable[m[1]][[0,30,45,60,90].indexOf(Number(m[2]))]);
  }
  total++;
 }
});
const path=fs.readFileSync('maths-path-data.js','utf8');
const ctx={window:{}};vm.runInNewContext(path,ctx,{timeout:3000});
const keys=ctx.window.SKILLUP_MATH_PATH.flatMap(([level,chapters])=>Object.entries(chapters).flatMap(([chapter,concepts])=>concepts.map(c=>(c+'|||'+level+'|||'+chapter).toLowerCase())));
assert.equal(keys.length,424);
const routes=new Map([...home.matchAll(/^\s*"([^"]+\|\|\|[^"]+)":\s*"([^"]+)"/gm)].map(m=>[m[1],m[2]]));
const class10=keys.filter(x=>x.includes('|||class 10 •'));
const remaining=class10.filter(x=>!routes.has(x));
assert.ok(remaining.length<=13,'Class 10 route gaps regressed');
console.log('PASS: '+total+' mathematically rechecked question keys, 5 routes, 5 progress identities; remaining Class 10 gaps: '+remaining.length);
