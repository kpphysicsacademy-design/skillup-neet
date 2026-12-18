(()=>{'use strict';
const api=window.SkillUpAuth,subjects=['Physics','Chemistry','Botany','Zoology','Mathematics'],homes=['physics-home.html','chemistry-home.html','botany-home.html','zoology-home.html','maths-home.html'],classes=['physics','chemistry','botany','zoology','maths'];
const root=document.getElementById('home-resume'),weekly=document.getElementById('home-weekly');if(!root||!weekly)return;
const el=(tag,t,p,cls)=>{const n=document.createElement(tag);n.textContent=t;if(cls)n.className=cls;if(p)p.append(n);return n};
const link=(p,t,url,cls)=>{const a=el('a',t,p,cls);a.href=url;return a};
const normalize=s=>String(s||'').toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const concepts=(window.SKILLUP_PHYSICS_400||[]).flatMap(x=>x[2]);
const route=c=>'physics-path-concept-3.html?concept='+encodeURIComponent(c);
const dedicated={'physical quantities':'physics-physical-quantities-learn.html','units of measurement':'physics-units-of-measurement-learn.html'};
function resume(uid){
 root.replaceChildren();
 const records=subjects.map((subject,i)=>{let r;try{if(uid)r=JSON.parse(localStorage.getItem('skillup-last-learn:'+encodeURIComponent(uid)+':'+subject)||'null')}catch{}const idx=i===0&&r&&Number.isFinite(r.at)&&r.at>0&&r.at<=Date.now()?concepts.findIndex(c=>normalize(c)===normalize(r.concept)):-1;return idx>=0?idx:-1});
 if(!uid){el('p','Sign in to resume your learning.',root,'hl-muted');return}
 const grid=el('div','',root,'hl-resume-list');
 subjects.forEach((subject,i)=>{
  const c=el('article','',grid,'hl-subject '+classes[i]),icon=document.querySelector('.subject-rail .'+classes[i]+' .icon');
  if(icon)c.append(icon.cloneNode(true));
  const body=el('div','',c,'hl-subject-copy'),idx=records[i];el('strong',subject,body);
  if(idx>=0){const concept=concepts[idx];link(body,'Last: '+concept,dedicated[normalize(concept)]||route(concept),'hl-last');if(concepts[idx+1])link(body,'Next: '+concepts[idx+1],route(concepts[idx+1]),'hl-next');else el('small','Curriculum complete',body)}
  else{el('small','No saved Learn activity',body);const a=link(c,'Open',homes[i],'hl-start');a.setAttribute('aria-label','Open '+subject)}
 });
}
const first='Aarav Ananya Aditya Saanvi Arjun Diya Rohan Kavya Ishita Sai Vihaan Meera Dev Nisha Kiran Priya Rahul Sneha Neha Varun Aditi Riya Aman Isha Nikhil'.split(' '),last='Sharma Reddy Patel Gupta Nair Singh Kumar Rao Verma Das Joshi Shah Iyer Menon Mehta Sinha Yadav Jain Bhat Roy Bose Mishra Pandey Pillai Kulkarni Chatterjee Ghosh Sahu Naidu Prasad Bansal Kapoor Sethi Malhotra Saxena Tiwari Dubey Choudhary Hegde Shetty'.split(' ');
function period(){const d=new Date(Date.now()+19800000);d.setUTCHours(0,0,0,0);d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7-7);return Array.from({length:7},(_,i)=>new Date(+d+i*86400000).toISOString().slice(0,10))}
function pool(days,exam){let seed=Number(days[0].replace(/-/g,''))+(exam==='JEE'?91:0);const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};return first.flatMap(f=>last.map(l=>{const ability=rand();return {name:f+' '+l,score:days.reduce(a=>a+Math.min(240,Math.round(40+ability*185+rand()*30)),0)}})).sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name))}

function dayLabel(day){return new Date(day+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})}
let generation=0,exam='NEET';
function render(rows,uid,state='ready'){
 weekly.replaceChildren();const days=period();
 const header=el('div','',weekly,'hl-week-header');el('small',dayLabel(days[0])+' – '+dayLabel(days[6])+' '+days[6].slice(0,4),header);
 const select=el('select','',header,'hl-exam');select.setAttribute('aria-label','Weekly challenge exam');for(const e of ['NEET','JEE'])el('option',e,select).value=e;select.value=exam;
 el('small','Simulated leaderboard · 1,000 fictional students',weekly,'hl-muted');
 const body=el('div','',weekly);
 function draw(){
  exam=select.value;body.replaceChildren();const p=pool(days,exam),daily=new Map();
  for(const r of rows.filter(r=>r.completed===true&&r.scoring_version===2&&r.total_questions===60&&r.exam===exam&&days.includes(r.test_date)&&Number.isInteger(r.score)&&r.score>=-60&&r.score<=240&&Number.isSafeInteger(r.quiz_finished_at)&&r.quiz_finished_at>0&&r.quiz_finished_at<=Date.now()).sort((a,b)=>a.quiz_finished_at-b.quiz_finished_at)){if(!daily.has(r.test_date))daily.set(r.test_date,r.score)}
  const score=[...daily.values()].reduce((a,b)=>a+b,0),cutoff=7*(exam==='NEET'?120:100);
  if(uid&&daily.size&&state==='ready'){
    const rank=1+p.filter(x=>x.score>score).length,qualified=score>=cutoff;
    const stats=el('div','',body,'hl-stats');
    for(const [label,value] of [['Your score',score+' / 1680'],['Tests',daily.size+' / 7'],['Benchmark rank',qualified?'#'+rank.toLocaleString('en-IN'):'Not qualified']]){const box=el('div','',stats,'hl-stat');el('small',label,box);el('strong',value,box)}
    el('small',qualified?'Compared with 1,000 fictional students.':'Weekly qualification target: '+cutoff+' marks.',body,'hl-muted');
  }else el('p',state==='loading'?'Loading your weekly results…':state==='error'?'Unable to load your saved results.':uid?'No eligible saved tests last week.':'Sign in to see your weekly results.',body,'hl-muted');
  el('h3','Last week’s top 3',body);
  const leaders=el('div','',body,'hl-leaders');
  p.slice(0,3).forEach((x,i)=>{const row=el('div','',leaders,'hl-leader');el('span',String(i+1),row,'hl-medal rank-'+(i+1));el('span',x.name,row,'hl-name');el('strong',String(x.score),row)});
  const details=el('details','',body,'hl-details');el('summary','View weekly Top 100',details);
  const table=el('table','',details,'hl-table');table.setAttribute('aria-label','Top 100 fictional weekly benchmark students');const tr=el('tr','',el('thead','',table));for(const s of ['Rank','Student','Marks'])el('th',s,tr).scope='col';const tbody=el('tbody','',table);
  p.slice(0,100).forEach((x,i)=>{const row=el('tr','',tbody);el('td',String(i+1),row);el('td',x.name,row);el('td',String(x.score),row)});
  link(body,'Open Daily Track','daily-progress.html?view=progress','hl-track');
 }
 select.onchange=draw;draw();
}
resume(null);render([],null);
api?.auth?.onAuthStateChanged(async user=>{if((user?.uid||null)!==(api.auth.currentUser?.uid||null))return;const ticket=++generation;resume(user?.uid);render([],user?.uid,user?'loading':'ready');if(!user)return;try{const rows=await api.getProgress('TestCentre');if(ticket===generation&&api.auth.currentUser?.uid===user.uid)render(rows,user.uid)}catch{if(ticket===generation&&api.auth.currentUser?.uid===user.uid)render([],user.uid,'error')}});
})();