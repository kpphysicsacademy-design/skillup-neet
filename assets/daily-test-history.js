(()=>{'use strict';
const root=document.getElementById('dailyHistory'),status=document.getElementById('dailyHistoryStatus'),api=window.SkillUpAuth;
if(!root||!status)return;
let generation=0,rows=[],owner=null;
const day=t=>new Date(t+19800000).toISOString().slice(0,10);
const testDay=r=>/^\d{4}-\d{2}-\d{2}$/.test(r.test_date||'')?r.test_date:(String(r.topic||'').match(/\d{4}-\d{2}-\d{2}/)||[])[0];
function render(){
 root.replaceChildren();if(!owner||api.auth.currentUser?.uid!==owner)return;
 const exam=document.querySelector('input[name=exam]:checked')?.value;
 const selected=rows.filter(r=>String(r.exam||String(r.topic||'').split('-')[0]).toUpperCase()===exam);
 const now=Date.now(),today=day(now),active=new Set(selected.filter(r=>Number(r.correct_answers||0)+Number(r.incorrect_answers||0)>0).map(testDay).filter(d=>d&&d<=today));
 let streak=0,anchor=active.has(today)?now:now-86400000;
 while(active.has(day(anchor-streak*86400000)))streak++;
 const heading=document.createElement('p');heading.textContent=streak+' day streak · '+selected.length+' saved attempts';root.append(heading);
 const week=document.createElement('div');week.style.cssText='display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px';
 for(let i=6;i>=0;i--){const key=day(now-i*86400000),cell=document.createElement('span'),done=active.has(key);cell.textContent=key.slice(8)+(done?' ✓':' –');cell.setAttribute('aria-label',key+(done?' completed':' no saved activity'));cell.style.cssText='text-align:center;padding:8px 0;border-radius:8px;font-size:11px;background:'+(done?'#dcfce7':'#fff');week.append(cell)}
 root.append(week);const link=document.createElement('a');link.href='daily-progress.html?view=analysis';link.textContent='Review previous attempts';link.style.cssText='display:inline-flex;align-items:center;min-height:44px;color:#174caa';root.append(link);
}
if(!api?.auth){status.textContent='Activity unavailable';return}
document.querySelectorAll('input[name=exam]').forEach(e=>e.addEventListener('change',render));
api.auth.onAuthStateChanged(async user=>{const ticket=++generation;owner=null;rows=[];root.replaceChildren();status.textContent=user?'Loading your saved activity…':'Sign in to view your activity';if(!user)return;try{const result=await api.getProgress('TestCentre');if(ticket!==generation||api.auth.currentUser?.uid!==user.uid)return;rows=result.filter(r=>r.completed===true);owner=user.uid;status.textContent='Your saved activity';render()}catch(e){if(ticket===generation)status.textContent='Unable to load saved activity. Refresh to retry.'}});
})();