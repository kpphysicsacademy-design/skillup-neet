const assert=require('node:assert/strict');
const {estimate}=require('../assets/daily-benchmark-rank.js');
let count=0;
for(const exam of ['NEET','JEE']){
 let previous=10000,pct=0;
 for(let score=-60;score<=240;score++){
 const r=estimate(score,exam);
 assert.ok(Number.isInteger(r.estimated_rank)&&r.estimated_rank>=1&&r.estimated_rank<=10000);
 assert.ok(r.estimated_rank<=previous);
 assert.ok(r.estimated_percentile>=pct&&r.estimated_percentile<=100);
 assert.deepEqual(r,estimate(score,exam));
 assert.equal(r.ranking_type,'simulated_benchmark');
 assert.equal(r.benchmark_size,10000);
 previous=r.estimated_rank;pct=r.estimated_percentile;count++;
 }
 assert.equal(estimate(240,exam).estimated_rank,1);
}
for(const score of [-61,241,1.5,NaN,Infinity,'120',null])assert.throws(()=>estimate(score,'NEET'));
assert.throws(()=>estimate(120,'UNKNOWN'));
assert.notEqual(estimate(120,'NEET').estimated_rank,estimate(120,'JEE').estimated_rank);
console.log('PASS '+count+' benchmark score cases and invalid input checks');
