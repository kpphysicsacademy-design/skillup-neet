/* Record a genuine rendered Learn session for the authenticated owner, locally. */
(function(root){'use strict';
 const supported=new Set(['Chemistry','Botany','Zoology','Mathematics']);
 async function record(subject,concept,id=''){
  const api=root.SkillUpAuth,at=Date.now();if(!supported.has(subject)||typeof concept!=='string'||!concept.trim()||!api?.getSession)return false;
  const before=api.auth?.currentUser?.uid||null;let session;try{session=await api.getSession()}catch{return false}const uid=session?.user?.uid;
  if(!uid||api.auth?.currentUser?.uid!==uid||(before&&before!==uid))return false;
  try{const key='skillup-last-learn:'+encodeURIComponent(uid)+':'+subject;
   const old=JSON.parse(root.localStorage.getItem(key)||'null');if(old&&old.at>at)return false;
   root.localStorage.setItem(key,JSON.stringify({concept:concept.trim(),id:String(id||''),at}));return true;
  }catch{return false}
 }
 root.SkillUpLearnHistory={record};
})(window);
