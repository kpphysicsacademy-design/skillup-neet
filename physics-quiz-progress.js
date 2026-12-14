/* UID-scoped quiz snapshots. No production rule changes. */
(function(root){
 function mount({auth,db,concept,storage,valid,apply,snapshot,onReady,onSwitch}){
  let owner=null,epoch=0,ready=false,queue=Promise.resolve(),initialized=false;
  document.documentElement.dataset.physicsQuizReady='false';
  const options=document.getElementById('options');if(options)options.inert=true;
  const key=uid=>'skillup-physics-'+concept+'-quiz-v2:'+encodeURIComponent(uid);
  const ref=uid=>db?.collection('skillup_progress').doc(uid+'_physics_'+concept.replace(/-/g,'_')+'_practice');
  function save(){
   if(!ready||!owner||auth.currentUser?.uid!==owner)return;
   const uid=owner,token=epoch,state={...snapshot(),updatedAt:Date.now()};
   if(!valid(state))return;
   try{storage.setItem(key(uid),JSON.stringify(state));}catch{}
   queue=queue.catch(()=>{}).then(async()=>{
    if(token!==epoch||auth.currentUser?.uid!==uid||!db)return;
    await ref(uid).set({user_id:uid,subject:'physics',topic:concept.replace(/-/g,'_')+'_practice',quiz_state:state,updated_at:new Date(state.updatedAt).toISOString()},{merge:true});
   }).catch(e=>console.warn('Quiz cloud sync pending',e));
   return queue;
  }
  auth.onAuthStateChanged(async user=>{
   const uid=user?.uid||null;
   if(initialized&&owner!==uid){ready=false;epoch++;owner=null;onSwitch();return;}
   if(initialized)return;
   initialized=true;owner=uid;const token=++epoch;
   if(!uid)return;
   let local=null,remote=null;
   try{local=JSON.parse(storage.getItem(key(uid))||'null');}catch{}
   try{const snap=await ref(uid)?.get();if(snap?.exists)remote=snap.data().quiz_state;}catch{}
   if(token!==epoch||auth.currentUser?.uid!==uid)return;
   const state=valid(remote)&&(!valid(local)||remote.updatedAt>local.updatedAt)?remote:local;
   if(valid(state))apply(state);
   ready=true;if(options)options.inert=false;document.documentElement.dataset.physicsQuizReady='true';onReady();
   if(valid(state)&&state===local&&(!valid(remote)||local.updatedAt>remote.updatedAt))save();
  });
  return {save,isReady:()=>ready};
 }
 root.PhysicsQuizProgress={mount};
})(window);
