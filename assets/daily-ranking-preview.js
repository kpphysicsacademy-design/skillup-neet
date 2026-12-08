(function(){
'use strict';
const status=document.getElementById('ranking-auth'), period=document.getElementById('ranking-period');
if(!status||!period)return;
const buttons=[...document.querySelectorAll('[data-ranking-period]')];
for(const button of buttons)button.addEventListener('click',()=>{
 for(const b of buttons)b.setAttribute('aria-pressed',String(b===button));
 period.textContent=button.dataset.rankingPeriod+' rankings · IST · Awaiting verified scoring.';
});
const auth=window.SkillUpAuth?.auth;
if(!auth){status.textContent='Account service unavailable. Preview only.';return;}
auth.onAuthStateChanged(user=>{
 if((user?.uid||null)!==(auth.currentUser?.uid||null))return;
 status.textContent=user?'Signed in with your SkillUpEdu account.':'Sign in with your SkillUpEdu account when rankings become available.';
},()=>{status.textContent='Account service unavailable. Preview only.';});
})();
