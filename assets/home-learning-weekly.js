(()=>{'use strict';
const api=window.SkillUpAuth,subjects=['Physics','Chemistry','Botany','Zoology','Mathematics'],homes=['physics-home.html','chemistry-home.html','botany-home.html','zoology-home.html','maths-home.html'],classes=['physics','chemistry','botany','zoology','maths'];
const root=document.getElementById('home-resume'),weekly=document.getElementById('home-weekly');if(!root||!weekly)return;
if(!document.getElementById('weekly-quality-v1')){const style=document.createElement('style');style.id='weekly-quality-v1';style.textContent="/* Weekly Challenge: compact personal results and clearly labeled benchmark. */\n#home-weekly .hl-week-header{margin:0 0 5px;gap:10px}\n#home-weekly .hl-week-header small{font-size:13px;font-weight:600;color:#404955}\n#home-weekly .hl-exam{min-height:40px;padding:5px 10px;font-size:13px;border-radius:9px}\n#home-weekly .hl-stats{gap:6px;margin:10px 0 6px}\n#home-weekly .hl-stat{padding:8px 4px;background:#f5f7f8;border:1px solid #edf0f2;border-radius:10px}\n#home-weekly .hl-stat strong{font-size:clamp(12px,3.4vw,16px);line-height:1.3}\n#home-weekly .hl-stat small{font-size:11px;line-height:1.25}\n#home-weekly .hl-target{display:grid;gap:5px;margin:8px 0 12px}\n#home-weekly .hl-target progress{width:100%;height:8px;accent-color:#278254}\n#home-weekly .hl-target small{font-size:11px}\n#home-weekly .hl-leaders{padding:0 10px;border-color:#e4e8eb}\n#home-weekly .hl-leader{min-height:50px;gap:9px}\n#home-weekly .hl-name small{font-size:11px;margin-top:2px}\n#home-weekly .hl-leader strong{font-size:15px;font-weight:750}\n#home-weekly .hl-medal{width:28px;height:28px}\n#home-weekly .hl-details summary{min-height:44px;padding:12px 8px;font-size:13px}\n#home-weekly .hl-table th:first-child{width:37px}\n#home-weekly .hl-table th:last-child{width:47px}\n#home-weekly .hl-table th:nth-child(3),#home-weekly .hl-table td:nth-child(3){text-align:center}\n#home-weekly .hl-table th,#home-weekly .hl-table td{padding:8px 3px}\n#home-weekly .hl-track{min-height:44px;text-decoration:none;font-size:13px}\n";document.head.append(style)}

// Keep the dashboard presentation in sync even when an older HTML shell is cached.
if(!document.getElementById('skillup-home-dashboard-v3')){
 const stylesheet=document.createElement('style');stylesheet.id='skillup-home-dashboard-v3';stylesheet.textContent="/* Compact, mobile-first home dashboard. */\n.grid.subject-rail{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));overflow:visible!important;padding:0;gap:6px;margin:0 0 12px}\n.subject-rail .subject{min-width:0!important;min-height:72px;padding:7px 2px;gap:5px;border-radius:12px}\n.subject-rail .subject .icon{width:34px;height:34px;border-radius:10px}.subject-rail .subject .icon svg{width:22px;height:22px}\n.subject-rail .subject .name{font-size:clamp(9px,2.7vw,13px);overflow-wrap:anywhere}\n.section-heading{margin:4px 0 10px}.subject-rail .subject:last-child .name{font-size:clamp(8px,2.25vw,12px)}\n.home-learning{margin:12px 0;padding:14px;border:1px solid #e2e8f0;border-radius:16px;background:#fff;color:#111}\n.home-learning h2{font-size:18px;line-height:1.25;margin:0 0 10px}.home-learning h3{font-size:14px;margin:14px 0 6px}\n.home-learning small,.hl-muted{font-size:12px;line-height:1.4;color:#59616c}.home-learning p{margin:6px 0}\n.hl-resume-list{display:grid;grid-template-columns:1fr;gap:0}\n.home-learning .hl-subject{display:flex!important;flex-direction:row!important;align-items:center;gap:9px;min-width:0;padding:4px 0;border-bottom:1px solid #edf0f2}.home-learning .hl-subject:last-child{border:0}\n.home-learning .hl-subject .icon{display:grid!important;place-items:center;flex:0 0 34px!important;width:34px!important;max-width:34px!important;height:34px!important;border-radius:10px;align-self:center}.hl-subject .icon svg{width:20px;height:20px}\n.hl-subject-copy{flex:1;min-width:0;display:grid;gap:2px}.hl-subject-copy strong{font-size:14px}.hl-subject-copy small{font-size:11px}\n.hl-start,.hl-next,.hl-track{display:flex;align-items:center;justify-content:center;min-height:44px;border:1px solid #dce1e6;border-radius:9px;padding:0 12px;font-size:12px;font-weight:700}.home-learning a.hl-start{display:inline-flex;flex:none;text-decoration:none}.hl-next{background:#171717;color:white;justify-content:flex-start;overflow-wrap:anywhere}.hl-last{font-size:12px;color:#454b54;text-decoration:underline;overflow-wrap:anywhere}\n.hl-week-header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px}.hl-exam{font:inherit;font-size:13px;font-weight:700;color:#111;background:white;border:1px solid #dce1e6;border-radius:9px;min-height:44px;padding:0 8px;max-width:45%}\n.hl-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin:10px 0 6px}.hl-stat{min-width:0;background:#f6f8fa;border-radius:10px;padding:8px 5px;text-align:center}.hl-stat small{display:block;font-size:10px}.hl-stat strong{font-size:14px;display:block;margin-top:4px;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}\n.hl-leaders{border:1px solid #e5e8eb;border-radius:12px;padding:0 9px}.hl-leader{display:flex;align-items:center;gap:8px;min-height:42px;border-bottom:1px solid #edf0f2;font-size:13px}.hl-leader:last-child{border:0}.hl-name{flex:1;min-width:0;overflow-wrap:anywhere}.hl-leader strong{font-variant-numeric:tabular-nums;font-size:13px}.hl-medal{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;font-size:12px;font-weight:800;flex:none}.rank-1{background:#fff1c6;color:#845500}.rank-2{background:#edf1f5;color:#435366}.rank-3{background:#fce9d9;color:#945125}\n.hl-details{margin-top:9px}.hl-details summary{cursor:pointer;min-height:44px;padding:12px 8px;border-radius:9px;background:#171717;color:white;font-size:13px;font-weight:700;text-align:center;list-style-position:inside}.hl-table{width:100%;border-collapse:collapse;font-size:12px;table-layout:fixed;margin-top:8px}.hl-table th,.hl-table td{padding:8px 4px;border-bottom:1px solid #edf0f2;text-align:left;overflow-wrap:anywhere}.hl-table th:first-child{width:42px}.hl-table th:last-child{width:52px}.hl-table td:last-child,.hl-table th:last-child{text-align:right;font-variant-numeric:tabular-nums}.hl-track{margin-top:8px}.home-learning :is(a,summary,select):focus-visible{outline:2px solid #315efb;outline-offset:2px}\n@media(min-width:768px){.hl-resume-list{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:22px}.home-learning .hl-subject:last-child{border-bottom:1px solid #edf0f2}.subject-rail .subject{min-height:82px}.home-learning{padding:16px}.hl-stat strong{font-size:18px}}\n\n/* Small-screen labels remain readable without scrolling. */\n@media(max-width:359px){.grid.subject-rail{grid-template-columns:repeat(3,minmax(0,1fr));}.subject-rail .subject .name,.subject-rail .subject:last-child .name{font-size:12px}.subject-rail .subject{min-height:62px}}\n";document.head.append(stylesheet);
}

const el=(tag,t,p,cls)=>{const n=document.createElement(tag);n.textContent=t;if(cls)n.className=cls;if(p)p.append(n);return n};
const link=(p,t,url,cls)=>{const a=el('a',t,p,cls);a.href=url;return a};
const normalize=s=>String(s||'').toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const catalogs={...(window.SkillUpLearnCurriculum||{}),Physics:(window.SKILLUP_PHYSICS_400||[]).flatMap(x=>x[2]).map(c=>[c])};
const enc=encodeURIComponent;
const dedicated={'physical quantities':'physics-physical-quantities-learn.html','units of measurement':'physics-units-of-measurement-learn.html'};
function route(subject,[title,id]){
 if(subject==='Physics')return dedicated[normalize(title)]||'physics-path-concept-3.html?concept='+enc(title);
 if(subject==='Chemistry')return 'chemistry-quicklearn.html?concept='+enc(title)+'&micro='+enc(id);
 if(subject==='Botany')return ['cell theory','prokaryotic cell','eukaryotic cell'].includes(normalize(title))?'botany-cell-cheat-sheet.html?concept='+enc(title):'botany-quick-learn.html?concept='+enc(title);
 if(subject==='Zoology')return 'zoology-quicklearn.html?concept='+enc(title)+'&conceptId='+enc(id);
 return 'maths-home.html';
}
function saved(uid,subject,catalog){
 if(!uid)return -1;let r;try{r=JSON.parse(localStorage.getItem('skillup-last-learn:'+enc(uid)+':'+subject)||'null')}catch{return -1}
 if(!r||!Number.isFinite(r.at)||r.at<=0||r.at>Date.now())return -1;
 if(r.id){const exact=catalog.findIndex(c=>c[1]===r.id&&normalize(c[0])===normalize(r.concept));if(exact>=0)return exact;if(subject==='Chemistry'||subject==='Zoology')return -1}
 const matches=catalog.map((c,i)=>normalize(c[0])===normalize(r.concept)?i:-1).filter(i=>i>=0);return matches.length===1?matches[0]:-1;
}
function resume(uid){
 root.replaceChildren();
 const grid=el('div','',root,'hl-resume-list');
 subjects.forEach((subject,i)=>{
  const c=el('article','',grid,'hl-subject '+classes[i]),icon=document.querySelector('.subject-rail .'+classes[i]+' .icon');
  if(icon)c.append(icon.cloneNode(true));
  const body=el('div','',c,'hl-subject-copy'),catalog=catalogs[subject]||[],idx=saved(uid,subject,catalog);el('strong',subject,body);
  if(idx>=0){const concept=catalog[idx];link(body,'Last session: '+concept[0],route(subject,concept),'hl-last')}
  else el('small',uid?'Last session: not recorded':'Sign in to save your sessions',body);
  const next=catalog[idx+1];
  if(next)link(body,'Next: '+next[0],route(subject,next),'hl-next');
  else if(idx>=0)el('small','End of curriculum',body);
  else link(body,subject==='Mathematics'?'Choose your class':'Choose a concept',homes[i],'hl-next');
 });
}
const first='Aarav Ananya Aditya Saanvi Arjun Diya Rohan Kavya Ishita Sai Vihaan Meera Dev Nisha Kiran Priya Rahul Sneha Neha Varun Aditi Riya Aman Isha Nikhil'.split(' '),last='Sharma Reddy Patel Gupta Nair Singh Kumar Rao Verma Das Joshi Shah Iyer Menon Mehta Sinha Yadav Jain Bhat Roy Bose Mishra Pandey Pillai Kulkarni Chatterjee Ghosh Sahu Naidu Prasad Bansal Kapoor Sethi Malhotra Saxena Tiwari Dubey Choudhary Hegde Shetty'.split(' ');
function period(){const d=new Date(Date.now()+19800000);d.setUTCHours(0,0,0,0);d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7-7);return Array.from({length:7},(_,i)=>new Date(+d+i*86400000).toISOString().slice(0,10))}
// Synthetic benchmark, not a model fitted to actual students. Stable names/ability;
// weekly scores derive from individual attendance, question attempts and outcomes.
function seededRandom(key){let seed=2166136261;for(const ch of key){seed=Math.imul(seed^ch.charCodeAt(0),16777619)>>>0}return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
function pool(days,exam){
 const difficulty=days.map(day=>(seededRandom('paper:'+exam+':'+day)()-.5)*.08);
 return first.flatMap(f=>last.map(l=>{
  const name=f+' '+l,profile=seededRandom('profile:v3:'+exam+':'+name),rand=seededRandom('week:v3:'+exam+':'+days[0]+':'+name);
  const elite=profile()<.08,ability=elite ? .84+profile()*.105:.29+((profile()+profile()+profile())/3)*.53;
  const attendance=clamp(.47+ability*.48+(profile()-.5)*.28,.35,.99);
  const attempts=clamp(.64+ability*.35+(profile()-.5)*.12,.5,.99);
  const results=days.map((day,i)=>{
   if(rand()>attendance)return null;
   const accuracy=clamp(ability+(exam==='JEE'?-.045:0)+difficulty[i]+(rand()-.5)*.12,.2,.97);
   const attemptRate=clamp(attempts+(rand()-.5)*.12,.4,.995);
   let correct=0,incorrect=0;
   for(let q=0;q<60;q++){if(rand()>attemptRate)continue;if(rand()<accuracy)correct++;else incorrect++}
   return {correct,incorrect,skipped:60-correct-incorrect,score:4*correct-incorrect};
  });
  return {name,results,tests:results.filter(Boolean).length,score:results.reduce((sum,r)=>sum+(r?.score||0),0)};
 })).sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name)).map((entry,i,all)=>({...entry,rank: i===0||entry.score!==all[i-1].score?i+1:0})).map((entry,i,all)=>{if(entry.rank)return entry;let j=i-1;while(j>=0&&!all[j].rank)j--;return {...entry,rank:all[j].rank}});
}

function dayLabel(day){return new Date(day+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})}
let generation=0,exam='NEET';
function render(rows,uid,state='ready'){
 weekly.replaceChildren();const days=period();
 const header=el('div','',weekly,'hl-week-header');el('small',dayLabel(days[0])+' – '+dayLabel(days[6])+' '+days[6].slice(0,4),header);
 const select=el('select','',header,'hl-exam');select.setAttribute('aria-label','Weekly challenge exam');for(const e of ['NEET','JEE'])el('option',e,select).value=e;select.value=exam;
 el('small','Practice benchmark · 1,000 simulated students · Max 1,680 marks',weekly,'hl-muted');
 const body=el('div','',weekly);
 function draw(){
  exam=select.value;body.replaceChildren();const p=pool(days,exam),daily=new Map();
  for(const r of rows.filter(r=>r.completed===true&&r.scoring_version===2&&r.total_questions===60&&r.exam===exam&&days.includes(r.test_date)&&Number.isInteger(r.score)&&r.score>=-60&&r.score<=240&&Number.isSafeInteger(r.quiz_finished_at)&&r.quiz_finished_at>0&&r.quiz_finished_at<=Date.now()).sort((a,b)=>a.quiz_finished_at-b.quiz_finished_at)){if(!daily.has(r.test_date))daily.set(r.test_date,r.score)}
  const score=[...daily.values()].reduce((a,b)=>a+b,0),cutoff=7*(exam==='NEET'?120:100);
  if(uid&&daily.size&&state==='ready'){
    const rank=1+p.filter(x=>x.score>score).length,qualified=score>=cutoff;
    const stats=el('div','',body,'hl-stats');
    for(const [label,value] of [['Your score',score+' / 1680'],['Tests',daily.size+' / 7'],['Benchmark rank',qualified?'#'+rank.toLocaleString('en-IN'):'Not qualified']]){const box=el('div','',stats,'hl-stat');el('small',label,box);el('strong',value,box)}
    const target=el('div','',body,'hl-target');el('small',qualified?'Qualification target reached':('Qualification target: '+cutoff+' marks · '+Math.max(0,cutoff-score)+' to go'),target);const bar=el('progress','',target);bar.max=cutoff;bar.value=Math.max(0,Math.min(score,cutoff));bar.setAttribute('aria-label','Progress towards weekly qualification');
  }else el('p',state==='loading'?'Loading your weekly results…':state==='error'?'Unable to load your saved results.':uid?'No eligible saved tests last week.':'Sign in to see your weekly results.',body,'hl-muted');
  el('h3','Last week’s benchmark top 3',body);
  const leaders=el('div','',body,'hl-leaders');
  p.slice(0,3).forEach((x,i)=>{const row=el('div','',leaders,'hl-leader');el('span',String(x.rank),row,'hl-medal rank-'+(i+1));const person=el('span','',row,'hl-name');el('span',x.name,person);const tests=el('small',x.tests+'/7 tests',person);tests.style.display='block';el('strong',String(x.score),row)});
  const details=el('details','',body,'hl-details');el('summary','View benchmark Top 100',details);el('small','Illustrative results, not real student scores. Missed tests contribute 0 marks; each test is scored +4 correct, −1 incorrect, 0 skipped.',details,'hl-muted');
  const table=el('table','',details,'hl-table');table.setAttribute('aria-label','Top 100 fictional weekly benchmark students');const tr=el('tr','',el('thead','',table));for(const s of ['Rank','Student','Tests','Marks']){const th=el('th',s,tr);th.scope='col';if(s==='Tests')th.style.width='44px'}const tbody=el('tbody','',table);
  p.slice(0,100).forEach((x,i)=>{const row=el('tr','',tbody);el('td',String(x.rank),row);el('td',x.name,row);el('td',x.tests+'/7',row);el('td',String(x.score),row)});
  link(body,'Open '+exam+' Daily Track','daily-progress.html?view=progress&exam='+encodeURIComponent(exam),'hl-track');
 }
 select.onchange=draw;draw();
}
resume(null);render([],null);
window.addEventListener('pageshow',()=>resume(api?.auth?.currentUser?.uid||null));
api?.auth?.onAuthStateChanged(async user=>{if((user?.uid||null)!==(api.auth.currentUser?.uid||null))return;const ticket=++generation;resume(user?.uid);render([],user?.uid,user?'loading':'ready');if(!user)return;try{const rows=await api.getProgress('TestCentre');if(ticket===generation&&api.auth.currentUser?.uid===user.uid)render(rows,user.uid)}catch{if(ticket===generation&&api.auth.currentUser?.uid===user.uid)render([],user.uid,'error')}});
})();