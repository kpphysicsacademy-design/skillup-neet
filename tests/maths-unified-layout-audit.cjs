const fs=require('node:fs'),assert=require('node:assert/strict');
const paths=fs.readdirSync('.').filter(x=>/^maths-.*quiz.*\.html$/.test(x));
const report={migrated:[],compatible:[],review:[]};
for(const path of paths){const s=fs.readFileSync(path,'utf8');const bank=s.match(/const questions=(\[[\s\S]*?\]);/);let n=0;try{n=JSON.parse(bank[1]).length}catch{}
const compatible=n>0&&s.includes('class="hero"')&&s.includes('class="quiz"')&&s.includes("Math.round(index/questions.length*100)+'%'");
if(s.includes('class="skillup-white-quiz"')){assert.ok(n,path);assert.ok(s.includes('skillup-white-quiz.css'),path);assert.ok(s.includes('name="skillup-no-standard-menu"'),path);assert.ok(s.includes('id="percent">0 / '+n),path);assert.ok(s.includes("index+' / '+questions.length"),path);report.migrated.push(path);}else report[compatible?'compatible':'review'].push(path);}
assert.ok(paths.length>=225);assert.ok(report.migrated.length>=10);console.log(JSON.stringify(report,null,2));
