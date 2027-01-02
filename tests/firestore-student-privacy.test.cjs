// Firebase Emulator only. Never touch production or another student's real records.
const {test}=require('node:test');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {initializeTestEnvironment,assertFails,assertSucceeds}=require('@firebase/rules-unit-testing');
const {doc,collection,getDoc,getDocs,query,where,setDoc,updateDoc,deleteDoc}=require('firebase/firestore');
const projectId='demo-praxio-privacy';
const profile=uid=>({id:uid,user_id:uid,name:'Synthetic '+uid,email:uid+'@example.invalid',class_level:'Class 11',college:'Synthetic test school',target:'NEET',updated_at:'2027-01-02T00:00:00Z'});
test('student A, student B and guest: real Firestore rules allow only owner profile/progress and deny disabled rooms',async()=>{
 assert.ok(process.env.FIRESTORE_EMULATOR_HOST,'Refusing to run without the local emulator');
 const env=await initializeTestEnvironment({projectId,firestore:{rules:fs.readFileSync(path.resolve(__dirname,'../firestore.rules'),'utf8')}});
 try{
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async c=>{
   const db=c.firestore();
   await setDoc(doc(db,'skillup_study_config','live'),{enabled:false});
   await setDoc(doc(db,'skillup_study_teachers','verified-teacher'),{enabled:true});
   await setDoc(doc(db,'skillup_study_rooms','test-room'),{teacher_id:'verified-teacher',open:true});
  });
  const A='audit-student-a',B='audit-student-b';
  const a=env.authenticatedContext(A,{email:A+'@example.invalid'}).firestore();
  const b=env.authenticatedContext(B,{email:B+'@example.invalid'}).firestore();
  const guest=env.unauthenticatedContext().firestore();
  for(const [db,uid,other] of [[a,A,B],[b,B,A]]){
   await assertSucceeds(setDoc(doc(db,'skillup_profiles',uid),profile(uid)));
   await assertSucceeds(setDoc(doc(db,'skillup_progress',uid+'_test'),{user_id:uid,subject:'TestCentre',topic:'Synthetic test',correct_answers:3,incorrect_answers:1}));
   await assertFails(setDoc(doc(db,'skillup_profiles',other),profile(other)));
   await assertFails(setDoc(doc(db,'skillup_progress',uid+'_forged'),{user_id:other}));
  }
  for(const [db,uid,other] of [[a,A,B],[b,B,A]]){
   const own=doc(db,'skillup_profiles',uid),theirs=doc(db,'skillup_profiles',other);
   assert.equal((await assertSucceeds(getDoc(own))).data().user_id,uid);
   await assertSucceeds(updateDoc(own,{name:'Updated synthetic'}));
   await assertFails(getDoc(theirs));await assertFails(updateDoc(theirs,{name:'Changed'}));await assertFails(deleteDoc(theirs));
   await assertFails(getDocs(collection(db,'skillup_profiles')));
   const personal=doc(db,'skillup_progress',uid+'_test'),foreign=doc(db,'skillup_progress',other+'_test');
   await assertSucceeds(getDoc(personal));await assertSucceeds(updateDoc(personal,{correct_answers:4}));
   await assertFails(getDoc(foreign));await assertFails(updateDoc(foreign,{correct_answers:0}));await assertFails(deleteDoc(foreign));
   await assertFails(updateDoc(personal,{user_id:other}));
   const results=await assertSucceeds(getDocs(query(collection(db,'skillup_progress'),where('user_id','==',uid))));assert.equal(results.size,1);assert.equal(results.docs[0].data().user_id,uid);
   await assertFails(getDocs(query(collection(db,'skillup_progress'),where('user_id','==',other))));
   await assertFails(getDocs(collection(db,'skillup_progress')));
   await assertFails(getDoc(doc(db,'skillup_study_rooms','test-room')));
   await assertFails(getDoc(doc(db,'skillup_study_teachers','verified-teacher')));
   await assertFails(setDoc(doc(db,'skillup_study_config','live'),{enabled:true}));
  }
  for(const [col,id] of [['skillup_profiles',A],['skillup_progress',A+'_test'],['skillup_study_rooms','test-room'],['skillup_study_config','live']]){
   const ref=doc(guest,col,id);await assertFails(getDoc(ref));await assertFails(setDoc(ref,{user_id:A}));await assertFails(deleteDoc(ref));
  }
  await assertFails(getDocs(collection(guest,'skillup_progress')));
 }finally{await env.cleanup()}
});
