const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx={window:{}};vm.runInNewContext(fs.readFileSync('maths-path-data.js','utf8'),ctx);
const keys=ctx.window.SKILLUP_MATH_PATH.flatMap(([level,chapters])=>Object.entries(chapters).flatMap(([chapter,concepts])=>concepts.map(concept=>[concept,level,chapter].join('|||').toLowerCase())));
const routes=new Map([...fs.readFileSync('maths-home.html','utf8').matchAll(/^\s*"([^"]+\|\|\|[^"]+)":\s*"([^"]+)"/gm)].map(m=>[m[1],m[2]]));
const class10=keys.filter(k=>k.includes('|||class 10 •'));
assert.equal(new Set(class10).size,class10.length);
for(const key of class10.filter(k=>routes.has(k))){const target=routes.get(key).split('?')[0];assert.ok(fs.existsSync(target),key+' missing '+target);}
const gaps=class10.filter(k=>!routes.has(k));assert.ok(gaps.length<=20,'Class 10 route coverage regressed');
console.log(JSON.stringify({class10:class10.length,mapped:class10.length-gaps.length,gaps},null,2));
