const test=require('node:test'),assert=require('node:assert/strict');
const {periods,score,submit}=require('./ranking.cjs');
test('IST day and Monday week rollover',()=>{
 assert.deepEqual(periods(new Date('2026-12-06T18:29:59Z')),['daily-2026-12-06','weekly-2026-11-30','monthly-2026-12']);
 assert.deepEqual(periods(new Date('2026-12-06T18:30:00Z')),['daily-2026-12-07','weekly-2026-12-07','monthly-2026-12']);
 assert.deepEqual(periods(new Date('2026-12-31T18:30:00Z')),['daily-2027-01-01','weekly-2026-12-28','monthly-2027-01']);
});
test('trusted scoring and malformed inputs',()=>{
 assert.equal(score([0,1,2,3],[0,2,2,0]),2);
 for(const a of [[],[0,1],['0'],[4],[-1],[null]])assert.throws(()=>score([0],a));
 assert.throws(()=>score([],[]));
});
test('reject non-emulator database before verification',async()=>{
 await assert.rejects(submit({db:{projectId:'skillup-ranking-staging'}}),/Emulator only/);
});
