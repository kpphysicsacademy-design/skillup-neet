/* Practice-only cutoff benchmark; not actual participant rankings. */
(function(root){
'use strict';
const size=10000,min=-60,max=240,version='benchmark-cutoff-v2';
const ranks=[1,100,500,1000,2000,3000,5000,7000,9000,10000];
const profiles=Object.freeze({NEET:Object.freeze({cutoff:120,marks:Object.freeze([240,230,210,190,170,150,120,90,60,-60])}),JEE:Object.freeze({cutoff:100,marks:Object.freeze([240,220,195,175,150,130,100,70,40,-60])})});
function estimate(score,exam){
 if(!Object.prototype.hasOwnProperty.call(profiles,exam)||!Number.isInteger(score)||score<min||score>max)throw new RangeError('Invalid benchmark input');
 const {cutoff,marks}=profiles[exam];let rank=1;
 for(let i=1;i<marks.length;i++){if(score>=marks[i]){rank=Math.round(ranks[i-1]+(ranks[i]-ranks[i-1])*(marks[i-1]-score)/(marks[i-1]-marks[i]));break;}}
 const target=marks.filter(m=>m>score).at(-1)??null;
 return Object.freeze({estimated_rank:rank,estimated_percentile:Math.round(10000*(size-rank)/(size-1))/100,benchmark_size:size,benchmark_cutoff:cutoff,cutoff_margin:score-cutoff,cutoff_met:score>=cutoff,next_target_marks:target,benchmark_version:version,ranking_type:'simulated_benchmark'});
}
const api=Object.freeze({estimate,profiles});
if(typeof module==='object'&&module.exports)module.exports=api;else root.SkillUpBenchmarkRank=api;
})(typeof globalThis==='object'?globalThis:this);
