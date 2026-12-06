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
 const label=document.createElement('label');label.textContent='Review saved test date';label.style.cssText='display:block;margin-top:8px;font-size:13px;font-weight:650';
 const picker=document.createElement('select');picker.setAttribute('aria-label','Review saved test date');picker.style.cssText='display:block;width:100%;min-height:44px;margin-top:4px;border:1px solid #cbd5e1;border-radius:8px;background:white;color:#171717';
 const dates=[...new Set(selected.map(testDay).filter(d=>d&&d<=today))].sort().reverse();
 const placeholder=document.createElement('option');placeholder.value='';placeholder.textContent=dates.length?'Choose a saved date':'No saved dates';picker.append(placeholder);
 for(const d of dates){const option=document.createElement('option');option.value=d;option.textContent=d;picker.append(option)}
 picker.disabled=!dates.length;label.append(picker);root.append(label);
 const results=document.createElement('div');root.append(results);
 picker.addEventListener('change',()=>{results.replaceChildren();if(api.auth.currentUser?.uid!==owner||!picker.value)return;for(const r of selected.filter(r=>testDay(r)===picker.value)){const p=document.createElement('p');const c=Number(r.correct_answers)||0,w=Number(r.incorrect_answers)||0,k=Number(r.skipped_answers)||0;p.textContent='Marks: '+(Number.isFinite(r.score)?r.score:4*c-w)+' / '+(4*(Number(r.total_questions)||c+w+k))+' · '+c+' correct · '+w+' incorrect · '+k+' skipped';results.append(p)}});

}
if(!api?.auth){status.textContent='Activity unavailable';return}
document.querySelectorAll('input[name=exam]').forEach(e=>e.addEventListener('change',render));
api.auth.onAuthStateChanged(async user=>{const ticket=++generation;owner=null;rows=[];root.replaceChildren();status.textContent=user?'Loading your saved activity…':'Sign in to view your activity';if(!user)return;try{const result=await api.getProgress('TestCentre');if(ticket!==generation||api.auth.currentUser?.uid!==user.uid)return;rows=result.filter(r=>r.completed===true);owner=user.uid;status.textContent='Your saved activity';render()}catch(e){if(ticket===generation)status.textContent='Unable to load saved activity. Refresh to retry.'}});
})();