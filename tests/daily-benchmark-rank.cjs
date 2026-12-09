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

for(const [exam,cutoff,marks] of [['NEET',120,[240,230,210,190,170,150,120,90,60,-60]],['JEE',100,[240,220,195,175,150,130,100,70,40,-60]]]){
 const ranks=[1,100,500,1000,2000,3000,5000,7000,9000,10000];marks.forEach((m,i)=>assert.equal(estimate(m,exam).estimated_rank,ranks[i]));assert.equal(estimate(cutoff,exam).cutoff_met,true);assert.equal(estimate(cutoff-1,exam).cutoff_met,false);assert.equal(estimate(cutoff-1,exam).cutoff_margin,-1);assert.equal(estimate(cutoff-1,exam).next_target_marks,cutoff);assert.equal(estimate(240,exam).next_target_marks,null);
}
