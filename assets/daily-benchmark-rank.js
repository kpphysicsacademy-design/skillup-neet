/* Practice-only simulated benchmark; not a real leaderboard. */
(function(root){
'use strict';
const profiles=Object.freeze({NEET:Object.freeze({mean:120,sd:60}),JEE:Object.freeze({mean:100,sd:60})});
const size=10000,min=-60,max=240,version='benchmark-v1';
function estimate(score,exam){
 if(!Object.prototype.hasOwnProperty.call(profiles,exam)||!Number.isInteger(score)||score<min||score>max)throw new RangeError('Invalid benchmark input');
 const {mean,sd}=profiles[exam];let total=0,above=0,below=0,equal=0;
 for(let s=min;s<=max;s++){const w=Math.exp(-0.5*((s-mean)/sd)**2);total+=w;if(s>score)above+=w;else if(s<score)below+=w;else equal+=w;}
 const rank=Math.min(size,1+Math.floor((size-1)*above/total));
 return Object.freeze({estimated_rank:rank,estimated_percentile:Math.round(10000*(below+equal/2)/total)/100,benchmark_size:size,benchmark_mean:mean,benchmark_sd:sd,benchmark_version:version,ranking_type:'simulated_benchmark'});
}
const api=Object.freeze({estimate,profiles});
if(typeof module==='object'&&module.exports)module.exports=api;else root.SkillUpBenchmarkRank=api;
})(typeof globalThis==='object'?globalThis:this);
