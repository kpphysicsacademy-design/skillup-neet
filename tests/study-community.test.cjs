const {test}=require('node:test'),assert=require('node:assert/strict');
const {readAccess}=require('../assets/study-community.js');
const fs=require('node:fs'),path=require('node:path'),root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
function fixture(records={},delay){
  const calls=[];
  return {calls,db:{doc(p){return {async get(options){assert.deepEqual(options,{source:'server'});calls.push(p);if(delay)await delay(p);if(records[p] instanceof Error)throw records[p];return {exists:Object.hasOwn(records,p),data:()=>records[p]}}}}}};
}
test('student community status is based only on own membership and role documents; disabled rooms do not read teacher records',async()=>{
  const uid='studentA',f=fixture({'skillup_communities/skillup-main/members/studentA':{user_id:uid,role:'member'},'skillup_study_config/live':{enabled:false},'skillup_community_moderators/studentB':{enabled:true,role:'admin'}});
  const info=await readAccess(f.db,uid);
  assert.deepEqual(info,{membership:'Member',mentor:'Not approved',teacher:'Service disabled',rooms:'Not available · disabled',role:null});
  assert.deepEqual(f.calls,['skillup_communities/skillup-main/members/studentA','skillup_community_moderators/studentA','skillup_study_config/live']);
});
test('mentor and teacher status require server-side approved records, and unavailable reads fail closed',async()=>{
  const f=fixture({'skillup_community_moderators/m':{enabled:true,role:'mentor'},'skillup_study_config/live':{enabled:true},'skillup_study_teachers/m':{enabled:true}});
  const a=await readAccess(f.db,'m');
  assert.equal(a.role,'mentor');assert.equal(a.teacher,'Verified teacher');assert.ok(f.calls.includes('skillup_study_teachers/m'));
  const g=fixture({'skillup_community_moderators/m':Error('denied'),'skillup_study_config/live':Error('offline'),'skillup_communities/skillup-main/members/m':{user_id:'different'}});
  const b=await readAccess(g.db,'m');assert.equal(b.role,null);assert.equal(b.mentor,'Unavailable');assert.equal(b.teacher,'Unavailable');assert.equal(b.membership,'Unavailable');assert.equal(g.calls.length,3);
});
test('guest, malformed uid, and stale account reads fail closed',async()=>{
  const f=fixture();assert.equal(await readAccess(f.db,''),null);assert.equal(await readAccess(f.db,'a/b'),null);assert.equal(f.calls.length,0);
  let alive=true,done;const gate=new Promise(r=>done=r);
  const g=fixture({'skillup_study_config/live':{enabled:true}},()=>gate);
  const p=readAccess(g.db,'a',()=>alive);alive=false;done();assert.equal(await p,null);assert.equal(g.calls.length,3);
});
test('hub uses explicit progress subroutes, safe community landing, and central footer with Test Centre retained',()=>{
  const html=read('daily-progress.html'),footer=read('assets/skillup-footer-nav.js');
  assert.match(html,/data-progress-view="study-buddy"/);
  for(const view of ['progress','analysis','mistakes','community'])assert.match(html,new RegExp('data-progress-view="'+view+'"'));
  assert.match(html,/id="study-community"/);assert.match(html,/id="hub-moderator-link"[^>]*hidden/);assert.match(html,/id="hub-mentor-link"[^>]*hidden/);
  assert.doesNotMatch(html,/href="(?:\/)?community\.html"/); // legacy feed is not newly promoted
  assert.match(footer,/\['buddy', 'Study Buddy', '\/daily-progress\.html\?view=study-buddy'\],\s*\['tests', 'Tests', '\/take-a-test\.html'\]/);
  assert.match(read('progress.html'),/location\.replace\('\/daily-progress\.html\?view=study-buddy'\)/);
  assert.match(read('index.html'),/class="home-menu-item" href="daily-progress\.html\?view=community"/);
});
