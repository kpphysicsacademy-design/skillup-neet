/* SkillUp central authentication helper. Uses Firebase Authentication when configured. */
(function(){
  const cfg=window.SKILLUP_FIREBASE_CONFIG||{};
  const configured=Boolean(cfg.apiKey&&cfg.authDomain&&cfg.projectId&&window.firebase);
  let app=null,auth=null,db=null;
  if(configured){
    app=window.firebase.apps.length?window.firebase.app():window.firebase.initializeApp(cfg);
    auth=window.firebase.auth();
    db=window.firebase.firestore();
  }

  // Firebase restores a persisted session asynchronously. Do not treat
  // auth.currentUser === null as signed out until the first auth-state
  // notification has arrived.
  let authStateReady=null;
  let sessionEpoch=0;
  let observedUid;
  function clearSessionMarker(){
    try{sessionStorage.removeItem('skillup.central.session');}catch(_){}
  }
  if(auth){
    authStateReady=new Promise((resolve,reject)=>{
      auth.onAuthStateChanged(user=>{
        const uid=user?.uid||null;
        if(observedUid!==uid){sessionEpoch++;observedUid=uid;clearSessionMarker();}
        resolve(user||null);
      },reject);
    });
  }

  async function getSession(){
    if(!auth) return null;
    await authStateReady;
    const user=auth.currentUser;
    return user?{user}:null;
  }

  async function requireAuth(next){
    const session=await getSession();
    if(!session){
      // Protected pages should send signed-out users to Login, not Registration.
      location.href='central-login.html?next='+encodeURIComponent(next||location.href);
      return null;
    }
    return session;
  }

  async function signOut(){
    if(auth) await auth.signOut();
    clearSessionMarker();
  }

  async function getProfile(userId){
    if(!db||!userId) return null;
    if(auth?.currentUser?.uid!==userId) throw new Error('Profile owner mismatch');
    const epoch=sessionEpoch;
    const snap=await db.collection('skillup_profiles').doc(userId).get();
    if(sessionEpoch!==epoch||auth?.currentUser?.uid!==userId) throw new Error('Account changed during profile read');
    return snap.exists?snap.data():null;
  }

  async function saveProfile(profile){
    const user=auth?.currentUser;
    if(!db||!user) throw new Error('Authentication required');
    const epoch=sessionEpoch;
    const row=Object.assign({},profile,{id:user.uid,user_id:user.uid,updated_at:new Date().toISOString()});
    await db.collection('skillup_profiles').doc(user.uid).set(row,{merge:true});
    // A completed write may belong to the previous session. Do not report
    // success to the new session; this check does not undo a committed write.
    if(sessionEpoch!==epoch||auth.currentUser?.uid!==user.uid) throw new Error('Account changed during profile write');
    return row;
  }

  async function saveProgress(progress,guard){
    const user=auth?.currentUser;
    if(!db||!user) throw new Error('Authentication required');
    const subject=String(progress.subject||'').replace(/[^a-zA-Z0-9_-]/g,'_');
    const topic=String(progress.topic||'').replace(/[^a-zA-Z0-9_-]/g,'_');
    const id=user.uid+'_'+subject+'_'+topic;
    const row=Object.assign({},progress,{user_id:user.uid,updated_at:new Date().toISOString()});
    const ref=db.collection('skillup_progress').doc(id);
    const epoch=sessionEpoch;
    if(guard){
      const valid=()=>auth.currentUser?.uid===user.uid&&guard.owner===user.uid&&epoch===sessionEpoch;
      if(!valid()||!Number.isSafeInteger(guard.finishedAt))throw new Error('Invalid progress session');
      // Unique daily attempts use a deterministic document ID and a single owner-scoped write.
      // Existing rules deny reads of missing TestCentre documents; do not change production rules.
      if((progress.subject==='TestCentre'||progress.subject==='MathsOlympiad') && progress.traceability_version===1 && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(progress.attempt_id||'') && (progress.subject==='TestCentre'?/^(NEET|JEE)$/.test(progress.exam||''):/^Olympiad-Class-(?:[6-9]|1[0-2])$/.test(progress.exam||'')) && /^\d{4}-\d{2}-\d{2}$/.test(progress.test_date||'') && progress.topic===progress.exam+'-'+progress.test_date+'-'+progress.attempt_id){
        if(!valid())throw new Error('Account changed during attempt write');
        await ref.set(Object.assign({},row,{quiz_finished_at:guard.finishedAt}),{merge:true});
        if(!valid())throw new Error('Account changed during attempt write');
        return row;
      }
      // Existing rules deny a transaction read of a missing Zoology document.
      // Seed only the owner field; merging cannot overwrite existing quiz results.
      if(progress.subject==='Zoology'){
        if(!valid())throw new Error('Account changed before progress initialization');
        await ref.set({user_id:user.uid},{merge:true});
        if(!valid())throw new Error('Account changed during progress initialization');
      }
      await db.runTransaction(async tx=>{
        const snap=await tx.get(ref);
        if(!valid())throw new Error('Account changed during progress write');
        const prior=snap.exists?snap.data():{};
        if(Number(prior.quiz_finished_at||0)>=guard.finishedAt)return;
        tx.set(ref,Object.assign({},row,{quiz_finished_at:guard.finishedAt}),{merge:true});
      });
    }else await ref.set(row,{merge:true});
    // Whether the write used a transaction or a direct set, its response
    // must still belong to the captured session before the UI uses it.
    if(sessionEpoch!==epoch||auth.currentUser?.uid!==user.uid) throw new Error('Account changed during progress write');
    return row;
  }

  async function getProgress(subject){
    const user=auth?.currentUser;
    if(!db||!user) return [];
    const epoch=sessionEpoch;
    const snap=await db.collection('skillup_progress')
      .where('user_id','==',user.uid)
      .get();
    if(sessionEpoch!==epoch||auth.currentUser?.uid!==user.uid) throw new Error('Account changed during progress read');
    return snap.docs.map(d=>d.data()).filter(function(row){
      return row.user_id===user.uid&&(subject===undefined||String(row.subject||'').toLowerCase()===String(subject||'').toLowerCase());
    });
  }

  window.SkillUpAuth={configured,app,auth,db,getSession,requireAuth,signOut,getProfile,saveProfile,saveProgress,getProgress};
})();
