(() => {
  'use strict';
  const $=id=>document.getElementById(id), api=window.SkillUpAuth;
  const show=(id,value)=>{$(id).hidden=!value}, say=(id,value)=>{$(id).textContent=value};
  const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
  const button=(text,fn,cls='sr-button')=>{const b=el('button',text,cls);b.type='button';b.addEventListener('click',()=>guarded(b,fn));return b};
  const db=api?.db,auth=api?.auth,stamp=()=>firebase.firestore.FieldValue.serverTimestamp();
  const timestamp=ms=>firebase.firestore.Timestamp.fromMillis(ms);
  let user=null, teacher=false, activated=false, epoch=0, roomEpoch=0, current=null, mainSubs=[],roomSubs=[],tick=null, ownPending=null, connection=false, reportId=null;
  const safe=()=>Boolean(user&&auth?.currentUser?.uid===user.uid&&activated&&navigator.onLine);
  const rooms=()=>db.collection('skillup_study_rooms');
  const teacherRef=uid=>db.collection('skillup_study_teachers').doc(uid);
  const isRoom=()=>safe()&&current&&(!current.isTeacher?current.data?.open&&current.data.ends_at.toMillis()>Date.now():true);
  const activeRoom=()=>isRoom()&&current.data.open&&current.data.ends_at.toMillis()>Date.now()&&connection;
  function guarded(btn, fn){if(btn.disabled)return;btn.disabled=true;return Promise.resolve().then(fn).catch(()=>say('roomStatus','The request could not be completed. Check your connection or room access.')).finally(()=>{if(btn.isConnected)btn.disabled=false})}
  function stop(subs){for(const unsub of subs.splice(0))try{unsub()}catch(_){}}
  function clearRoom(message=''){
    roomEpoch++;stop(roomSubs);if(tick)clearInterval(tick);tick=null;current=null;ownPending=null;connection=false;reportId=null;
    if($('reportDialog').open)$('reportDialog').close();
    for(const id of ['messages','pendingList','memberList','reportList'])$(id).replaceChildren();
    $('messageText').value='';say('messageStatus','');say('roomStatus','');show('activePanel',false);show('messageForm',false);
    if(activated){show('teacherPanel',teacher);show('joinPanel',!teacher);if(message)say(teacher?'teacherStatus':'joinStatus',message)}
  }
  function resetAccess(title,detail,login=false){
    activated=false;clearRoom();show('joinPanel',false);show('teacherPanel',false);show('accessPanel',true);show('signIn',login);
    say('accessTitle',title);say('accessStatus',detail);say('modeBadge','Supervised access');
    $('roomCode').value='';$('teacherRooms').replaceChildren();say('joinStatus','');say('teacherStatus','');
  }
  function disableRoom(detail){
    connection=false;show('messageForm',false);$('messages').replaceChildren(el('p',detail));
    for(const id of ['pendingList','memberList','reportList'])$(id).replaceChildren();
    say('roomStatus',detail);
  }
  function validText(value){
    const s=String(value).trim();
    if(!s||s.length>400||/(https?:\/\/|www\.|@|\d[\d .()+-]{7,}\d)/i.test(s))return null;
    return s;
  }
  function onRoom(query,handler){
    const e=epoch,re=roomEpoch;const unsub=query.onSnapshot({includeMetadataChanges:true},snap=>{
      if(epoch!==e||roomEpoch!==re||!safe())return;
      if(snap.metadata.fromCache){disableRoom('Connection not verified. Chat is paused until the server reconnects.');return}
      if(snap.metadata.hasPendingWrites)return;
      handler(snap);
    },()=>{if(epoch===e&&roomEpoch===re){clearRoom('Room access ended or is unavailable.');}});
    roomSubs.push(unsub);
  }
  function drawList(id,children,empty){$(id).replaceChildren(...(children.length?children:[el('p',empty)]))}
  function updateTimer(){
    if(!current)return;const remaining=Math.max(0,current.data.ends_at.toMillis()-Date.now()), secs=Math.ceil(remaining/1000);
    say('roomTimer',String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0'));
    const open=current.data.open&&remaining>0;
    say('roomState',open?'Session open':'Session ended');
    show('closeRoom',current.isTeacher&&current.data.open);
    if(!open&&!current.isTeacher){clearRoom('The supervised session has ended.');return}
    show('messageForm',Boolean(open&&connection));if(!open)say('roomStatus','Session ended. No more messages can be sent.');
    if(open&&connection)say('roomStatus','');
  }
  function drawMessages(snap){
    if(!current)return;
    const owner=current.isTeacher;
    const docs=[...snap.docs].sort((a,b)=>(a.data().published_at?.toMillis()||0)-(b.data().published_at?.toMillis()||0));
    const children=docs.map(d=>{const m=d.data(),card=el('div',undefined,'sr-message-row'+(m.kind==='teacher'?' teacher':'')),head=el('div',undefined,'sr-inline');
      head.append(el('strong',m.alias));
      if(owner)head.append(button('Hide',async()=>{if(isRoom()&&confirm('Hide this message from the classroom?'))await d.ref.delete();},'sr-button danger'));
      else head.append(button('Report',()=>{if(activeRoom()){reportId=d.id;$('reportDialog').showModal()}}));
      card.append(head,el('p',m.text));return card;
    });
    drawList('messages',children,'No approved messages yet.');
    connection=true;updateTimer();
    $('messages').scrollTop=$('messages').scrollHeight;
  }
  function drawPending(snap){
    const entries=snap.docs.filter(d=>d.data().status==='pending').sort((a,b)=>(a.data().created_at?.toMillis()||0)-(b.data().created_at?.toMillis()||0));
    say('queueCount',String(entries.length));
    drawList('pendingList',entries.map(d=>{const m=d.data(),card=el('div',undefined,'sr-list-item'),actions=el('div',undefined,'sr-inline');card.append(el('strong',m.alias),el('p',m.text));actions.append(button('Approve',()=>moderate(d.id,m.message_id,true),'sr-button primary'),button('Reject',()=>moderate(d.id,m.message_id,false),'sr-button danger'));card.append(actions);return card}),'No messages awaiting review.');
  }
  async function moderate(uid,messageId,approve){
    if(!isRoom()||!current.isTeacher)return;
    const ref=current.ref, re=roomEpoch, pending=ref.collection('pending').doc(uid);
    await db.runTransaction(async tx=>{
      const p=await tx.get(pending);if(!p.exists||p.data().status!=='pending'||p.data().message_id!==messageId||roomEpoch!==re)throw Error('Submission changed');
      if(approve){
        if(!activeRoom())throw Error('Room closed');
        const member=await tx.get(ref.collection('members').doc(uid));
        const roster=await tx.get(teacherRef(user.uid).collection('roster').doc(uid));
        if(!member.exists||member.data().status!=='joined'||!roster.exists||roster.data().enabled!==true)throw Error('No active member');
        const d=p.data();if(!validText(d.text))throw Error('Contact information');
        tx.set(ref.collection('messages').doc(messageId),{alias:d.alias,text:d.text,kind:'student',published_at:stamp(),retention_until:current.data.retention_until});
      }
      tx.update(pending,{status:approve?'approved':'rejected'});
    });
  }
  function drawMembers(snap){
    drawList('memberList',snap.docs.map(d=>{const m=d.data(),line=el('div',undefined,'sr-list-item'),actions=el('div',undefined,'sr-inline');line.append(el('strong',m.alias),el('small',' · '+m.status));if(m.status!=='removed'){actions.append(button('Remove access',async()=>{if(isRoom()&&confirm('Remove this learner from this room?'))await d.ref.update({status:'removed'})},'sr-button danger'));line.append(actions)}return line}),'No enrolled participants have joined yet.');
  }
  function drawReports(snap){
    drawList('reportList',snap.docs.map(d=>{const r=d.data(),line=el('div',undefined,'sr-list-item');line.append(el('strong',r.reason),el('p','An enrolled learner reported a message. Review it in the discussion.'),button('Hide reported message',async()=>{if(!isRoom())return;if(confirm('Hide the reported message from the classroom?')){await current.ref.collection('messages').doc(r.message_id).delete();await d.ref.delete()}},'sr-button danger'),button('Dismiss report',async()=>{if(isRoom()&&confirm('Dismiss this report after review?'))await d.ref.delete()}));return line}),'No safety reports.');
  }
  function renderRoom(snap,asTeacher){
    if(!safe()||!snap.exists)return;
    clearRoom();current={ref:snap.ref,data:snap.data(),isTeacher:asTeacher,alias:null};
    show('joinPanel',false);show('teacherPanel',false);show('activePanel',true);show('moderatorPanel',asTeacher);show('copyCode',asTeacher);show('messageForm',false);
    say('roomTitle',current.data.subject+' study room');say('roomSubtitle',current.data.exam+(asTeacher?' · Teacher supervision':' · Enrolled classroom'));
    $('leaveRoom').textContent=asTeacher?'Back to rooms':'Leave room';
    $('messageLabel').textContent=asTeacher?'Post a reviewed academic prompt':'Submit a question for teacher review';
    $('sendMessage').textContent=asTeacher?'Post to room':'Send for review';
    say('pendingStatus',asTeacher?'Keep all posts academic.':'One message can await review at a time.');
    updateTimer();if(!current)return;tick=setInterval(updateTimer,1000);
    onRoom(current.ref,s=>{if(!s.exists){clearRoom('Room unavailable.');return}current.data=s.data();updateTimer()});
    onRoom(current.ref.collection('messages').orderBy('published_at','desc').limit(80),drawMessages);
    if(asTeacher){
      onRoom(current.ref.collection('pending').where('status','==','pending').limit(100),drawPending);
      onRoom(current.ref.collection('members').limit(100),drawMembers);
      onRoom(current.ref.collection('reports').limit(100),drawReports);
    }else{
      onRoom(current.ref.collection('members').doc(user.uid),s=>{if(!s.exists||s.data().status!=='joined'){clearRoom('Your room access ended.');return}current.alias=s.data().alias});
      onRoom(teacherRef(current.data.teacher_id).collection('roster').doc(user.uid),s=>{if(!s.exists||s.data().enabled!==true)clearRoom('Your class enrollment is no longer active.')});
      onRoom(current.ref.collection('pending').doc(user.uid),s=>{ownPending=s.exists?s.data().status:null;say('pendingStatus',ownPending==='pending'?'Awaiting teacher review.':ownPending==='approved'?'Your previous message was approved.':ownPending==='rejected'?'Previous message was not approved.':'One message can await review at a time.');$('sendMessage').disabled=ownPending==='pending'});
    }
  }
  function teacherList(){
    const e=epoch;const q=rooms().where('teacher_id','==',user.uid).limit(30);
    mainSubs.push(q.onSnapshot({includeMetadataChanges:true},s=>{
      if(e!==epoch||!safe())return;if(s.metadata.fromCache){$('teacherRooms').replaceChildren(el('p','Waiting for a verified connection…'));return}if(s.metadata.hasPendingWrites)return;
      const docs=[...s.docs].sort((a,b)=>b.data().created_at.toMillis()-a.data().created_at.toMillis());
      drawList('teacherRooms',docs.map(d=>{const data=d.data(),line=el('div',undefined,'sr-list-item');line.append(el('strong',data.subject+' · '+data.exam),el('p',data.open&&data.ends_at.toMillis()>Date.now()?'Open session':'Ended session'),button('Open room',async()=>{if(safe()){const fresh=await d.ref.get({source:'server'});if(e===epoch&&safe())renderRoom(fresh,true)}}));return line}),'Create your first supervised study room.');
    },()=>{if(e===epoch)say('teacherStatus','Your rooms are unavailable. Confirm teacher authorization.')}));
  }
  async function boot(u){
    const e=++epoch;stop(mainSubs);user=u;teacher=false;resetAccess('Checking access…','Checking the live-room service and your account.');
    if(!u){resetAccess('Sign in to join a classroom','A verified SkillUp account and teacher-assigned class enrollment are required.',true);return}
    try{
      const configRef=db.collection('skillup_study_config').doc('live');
      const config=await configRef.get({source:'server'});
      if(epoch!==e)return;
      if(!config.exists||config.data().enabled!==true){resetAccess('Live rooms are not enabled','Your school administrator must activate supervised rooms. Personal Study Buddy remains available.');return}
      activated=true;
      const role=await teacherRef(u.uid).get({source:'server'});
      if(epoch!==e||!safe())return;
      teacher=role.exists&&role.data().enabled===true;
      show('accessPanel',false);show('teacherPanel',teacher);show('joinPanel',!teacher);say('modeBadge',teacher?'Verified teacher':'Class enrollment required');
      mainSubs.push(configRef.onSnapshot({includeMetadataChanges:true},s=>{if(epoch!==e)return;if(s.metadata.fromCache||!s.exists||s.data().enabled!==true){stop(mainSubs);resetAccess('Live rooms paused','The service is disabled or the server connection cannot be verified. Reload when available.')}},()=>{if(epoch===e){stop(mainSubs);resetAccess('Live rooms unavailable','The supervised service cannot be verified.')}}));
      if(teacher){
        mainSubs.push(teacherRef(u.uid).onSnapshot({includeMetadataChanges:true},s=>{if(epoch===e&&(s.metadata.fromCache||!s.exists||s.data().enabled!==true)){stop(mainSubs);resetAccess('Teacher access paused','Your teacher authorization cannot be verified.')}},()=>{if(epoch===e){stop(mainSubs);resetAccess('Teacher access unavailable','Your teacher authorization cannot be verified.')}}));
        teacherList();
      }
    }catch(_){if(epoch===e)resetAccess('Live rooms awaiting activation','The supervised room service is not configured or could not be verified. Personal Study Buddy is still available.')}
  }
  function form(id,action,status){$(id).addEventListener('submit',async ev=>{ev.preventDefault();const b=ev.submitter||$(id).querySelector('button[type=submit]');if(b.disabled)return;b.disabled=true;try{await action()}catch(_){say(status,'Unable to complete the request. Check your connection and classroom access.')}finally{if(b.isConnected)b.disabled=(id==='messageForm'&&ownPending==='pending')}})}
  form('createForm',async()=>{
    if(!safe()||!teacher)return;const e=epoch,ref=rooms().doc(),end=Date.now()+Number($('duration').value)*60000;
    await ref.set({teacher_id:user.uid,subject:$('subject').value,exam:$('exam').value,open:true,created_at:stamp(),ends_at:timestamp(end),retention_until:timestamp(end+7*86400000)});
    const s=await ref.get({source:'server'});if(epoch===e&&safe())renderRoom(s,true);
  },'teacherStatus');
  form('joinForm',async()=>{
    if(!safe()||teacher)return;const e=epoch,uid=user.uid,code=$('roomCode').value.trim();
    if(!/^[A-Za-z0-9]{20}$/.test(code))return;
    const ref=rooms().doc(code), snap=await ref.get({source:'server'});if(!snap.exists||!snap.data().open)throw Error('Unavailable');
    const d=snap.data(),roster=await teacherRef(d.teacher_id).collection('roster').doc(uid).get({source:'server'});
    if(epoch!==e||!safe()||!roster.exists||roster.data().enabled!==true)throw Error('Not enrolled');
    const m=ref.collection('members').doc(uid);
    await db.runTransaction(async tx=>{const old=await tx.get(m);if(epoch!==e||!safe())throw Error('Account changed');if(old.exists&&old.data().status==='removed')throw Error('Removed');if(!old.exists||old.data().status==='left')tx.set(m,{alias:roster.data().alias,status:'joined',joined_at:stamp(),retention_until:d.retention_until})});
    const fresh=await ref.get({source:'server'});if(epoch===e&&safe()&&user.uid===uid)renderRoom(fresh,false);
  },'joinStatus');
  form('messageForm',async()=>{
    if(!activeRoom())throw Error('Closed');const value=validText($('messageText').value);
    if(!value){say('messageStatus','Use an academic message of 1–400 characters with no contact details or links.');return}
    const re=roomEpoch, ref=current.ref;
    if(current.isTeacher)await ref.collection('messages').doc().set({alias:'Teacher',text:value,kind:'teacher',published_at:stamp(),retention_until:current.data.retention_until});
    else {
      const pending=ref.collection('pending').doc(user.uid),id=ref.collection('messages').doc().id;
      await db.runTransaction(async tx=>{const old=await tx.get(pending);if(re!==roomEpoch||!activeRoom()||!current.alias||old.exists&&old.data().status==='pending')throw Error('Awaiting review');tx.set(pending,{message_id:id,alias:current.alias,text:value,status:'pending',created_at:stamp(),retention_until:current.data.retention_until})});
      ownPending='pending';
    }
    if(re===roomEpoch){$('messageText').value='';say('messageStatus',current.isTeacher?'Posted to classroom.':'Submitted privately for teacher review.')}
  },'messageStatus');
  $('copyCode').addEventListener('click',async()=>{if(!isRoom()||!current.isTeacher)return;try{await navigator.clipboard.writeText(current.ref.id);say('roomStatus','Room code copied. Share only with your assigned class.')}catch(_){say('roomStatus','Room code: '+current.ref.id)}});
  $('closeRoom').addEventListener('click',()=>guarded($('closeRoom'),async()=>{if(isRoom()&&current.isTeacher&&confirm('End this supervised session for everyone?'))await current.ref.update({open:false})}));
  $('leaveRoom').addEventListener('click',()=>guarded($('leaveRoom'),async()=>{if(!current)return;if(current.isTeacher){clearRoom();return}const re=roomEpoch;try{if(isRoom())await current.ref.collection('members').doc(user.uid).update({status:'left'})}finally{if(re===roomEpoch)clearRoom('You left the room.')}}));
  $('cancelReport').addEventListener('click',()=>{$('reportDialog').close();reportId=null});
  form('reportForm',async()=>{if(!activeRoom()||current.isTeacher||!reportId)throw Error('Unavailable');const re=roomEpoch,id=reportId;await current.ref.collection('reports').doc(user.uid+'_'+id).set({reporter:user.uid,message_id:id,reason:$('reason').value,created_at:stamp(),retention_until:current.data.retention_until});if(re===roomEpoch){$('reportDialog').close();reportId=null;say('messageStatus','Report sent privately to your teacher.')}},'messageStatus');
  window.addEventListener('offline',()=>{stop(mainSubs);resetAccess('Connection interrupted','Live chat is paused. Reload when you are back online.')});
  if(!auth||!db){resetAccess('Live rooms awaiting activation','The supervised room service is not configured. Personal Study Buddy is still available.');return}
  auth.onAuthStateChanged(boot,()=>resetAccess('Account verification unavailable','Reload or sign in again.'));
})();
