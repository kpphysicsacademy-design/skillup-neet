const fs=require('node:fs'),assert=require('node:assert/strict');
const {initializeTestEnvironment,assertFails,assertSucceeds}=require('@firebase/rules-unit-testing');
const {doc,getDoc,setDoc,collection,query,where,getDocs}=require('firebase/firestore');
(async()=>{
const env=await initializeTestEnvironment({projectId:'demo-skillup-daily',firestore:{rules:fs.readFileSync('firestore.rules','utf8')}});
try{
 const a=env.authenticatedContext('olympiad-a').firestore(),b=env.authenticatedContext('olympiad-b').firestore();
 const id='12345678-1234-4123-8123-123456789abc',day='2026-12-05',topic='Olympiad-Class-6-'+day+'-'+id;
 const path='skillup_progress/olympiad-a_MathsOlympiad_'+topic,ref=doc(a,path);
 const responses=Array.from({length:20},(_,i)=>({question_id:day+':6:v1:'+i,question:'Synthetic question '+i,correct:i,selected:i<14?i:null,outcome:i<14?'correct':'skipped'}));
 const row={user_id:'olympiad-a',subject:'MathsOlympiad',topic,attempt_id:id,test_date:day,grade:6,traceability_version:1,completed:true,score:70,correct_answers:14,incorrect_answers:0,skipped_answers:6,total_questions:20,responses};
 await assertSucceeds(setDoc(ref,row,{merge:true}));
 await assertSucceeds(setDoc(ref,row,{merge:true}));
 assert.equal((await getDoc(ref)).data().responses.length,20);
 const second='Olympiad-Class-6-'+day+'-12345678-1234-4123-8123-123456789abd';
 await assertSucceeds(setDoc(doc(a,'skillup_progress/olympiad-a_MathsOlympiad_'+second),{...row,topic:second,attempt_id:second.split('-').slice(-5).join('-'),score:80},{merge:true}));
 const correction=topic+'-correction-0',cp='skillup_progress/olympiad-a_MathsOlympiadCorrection_'+correction;
 await assertSucceeds(setDoc(doc(a,cp),{user_id:'olympiad-a',subject:'MathsOlympiadCorrection',topic:correction,completed:true,correct_answer:12},{merge:true}));
 const rows=await getDocs(query(collection(a,'skillup_progress'),where('user_id','==','olympiad-a')));
 assert.equal(rows.size,3);
 assert.equal((await getDoc(ref)).data().score,70);
 assert.equal((await getDoc(doc(a,cp))).data().completed,true);
 await assertFails(getDoc(doc(b,path)));
 await assertFails(getDoc(doc(b,cp)));
 await assertFails(setDoc(doc(b,path),{user_id:'olympiad-b',score:999},{merge:true}));
 await assertFails(setDoc(doc(b,cp),{user_id:'olympiad-b',completed:false},{merge:true}));
 assert.equal((await getDocs(query(collection(b,'skillup_progress'),where('user_id','==','olympiad-b')))).size,0);
 console.log('PASS Olympiad emulator owner isolation, attempts, history, correction preservation');
}finally{await env.cleanup()}
})().catch(e=>{console.error(e);process.exitCode=1});