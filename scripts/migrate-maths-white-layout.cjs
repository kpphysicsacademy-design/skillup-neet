// Dry run by default. --apply requires explicit batch filenames.
const fs=require('node:fs'),assert=require('node:assert/strict');
const args=process.argv.slice(2),apply=args.includes('--apply');
const files=args.filter(x=>x!=='--apply');
if(apply)assert.ok(files.length&&files.length<=12,'Explicit batch of 1–12 files required');
const paths=files.length?files:fs.readdirSync('.').filter(x=>/^maths-.*quiz.*\.html$/.test(x));
const report=[];
for(const path of paths){
 assert.match(path,/^maths-[a-z0-9-]+quiz[a-z0-9-]*\.html$/);
 const before=fs.readFileSync(path,'utf8');
 if(before.includes('skillup-white-quiz.css')){report.push({path,status:'already migrated'});continue}
 const bank=before.match(/const questions=(\[[\s\S]*?\]);/);
 let n=0;try{n=JSON.parse(bank[1]).length}catch{}
 const pairs=[['<body>','<body class="skillup-white-quiz">'],['</head>','<link rel="stylesheet" href="skillup-white-quiz.css?v=20261129-v1">\n'+(before.includes('name="skillup-no-standard-menu"')?'':'<meta name="skillup-no-standard-menu" content="true">\n')+'</head>'],['<span id="percent">0%</span>','<span id="percent">0 / '+n+'</span>'],["$('percent').textContent=Math.round(index/questions.length*100)+'%';","$('percent').textContent=index+' / '+questions.length;"],["$('percent').textContent='100%';","$('percent').textContent=questions.length+' / '+questions.length;"]];
 if(!n||!before.includes('class="hero"')||!before.includes('class="quiz"')||!pairs.every(([a])=>before.split(a).length===2)){report.push({path,status:'manual review'});continue}
 let after=before;for(const [a,b] of pairs)after=after.replace(a,b);
 assert.equal(after.match(/const questions=(\[[\s\S]*?\]);/)[1],bank[1]);
 let restored=after;for(const [a,b] of [...pairs].reverse())restored=restored.replace(b,a);
 assert.equal(restored,before,'Only approved substitutions permitted');
 if(apply)fs.writeFileSync(path,after);
 report.push({path,status:apply?'migrated':'candidate',questions:n});
}
console.log(JSON.stringify(report,null,2));
