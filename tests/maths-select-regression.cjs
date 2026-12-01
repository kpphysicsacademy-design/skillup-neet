const fs=require('node:fs');
const assert=require('node:assert/strict');
const source=fs.readFileSync('tests/maths-browser-emulator.cjs','utf8');
const baseline=JSON.parse(source.match(/const baselinePaths=(\[[^\n]+\]);/)[1].replace(/'/g,'"'));
function select(files){
 if(!files.length)return null;
 const paths=files.map(f=>f.replace(/-(learn|simulator)\.html$/,'-quiz.html'));
 return paths.every(p=>baseline.includes(p))?[...new Set(paths)]:null;
}
assert.deepEqual(select([baseline[0]]),[baseline[0]]);
assert.equal(select(['central-auth.js']),null);
assert.equal(select(['unknown.html']),null);
assert.equal(select([]),null);
const result=select(fs.readFileSync(process.argv[2],'utf8').split(/\r?\n/).filter(Boolean));
if(result)console.log('MATHS_TEST_PATHS='+JSON.stringify(result));
