const test=require('node:test'),assert=require('node:assert/strict');
const {initializeApp,deleteApp}=require('firebase-admin/app');
const {PROJECT,APP}=require('./gateway.cjs');
const {submit,rank,score,periods,emulatorDatabase}=require('./ranking.cjs');
test('sparse inputs and competition ties',()=>{
 assert.throws(()=>score([0],Array(1)));
 assert.throws(()=>score(Array(1),[0]));
 assert.deepEqual(rank([{alias:'B',points:2},{alias:'A',points:2},{alias:'C',points:1}]).map(x=>[x.alias,x.rank]),[['A',1],['B',1],['C',3]]);
});
test('emulator transactions and rules', {skip:process.env.RANKING_EMULATOR_TEST!=='1'},async(t)=>{
 assert.equal(process.env.FIRESTORE_EMULATOR_HOST,'127.0.0.1:8089');
 const project='demo-skillup-ranking', app=initializeApp({projectId:project},'ranking-test'),db=emulatorDatabase(app);
 const authBase='http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=fake';
 async function account(){
 const r=await fetch(authBase,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({returnSecureToken:true})});
 assert.equal(r.status,200);return r.json();
 }
 try{
 await assert.rejects(submit({db:{projectId:project}}),/Emulator only/);
 const a=await account(),b=await account();
 const assessmentId='synthetic-'+Date.now();
 await db.collection('ranking_assessments').doc(assessmentId).set({active:true,key:[0,1,2]});
 const auth={verifyIdToken:async token=>{const user=[a,b].find(x=>x.idToken===token);if(!user)throw Error('Invalid token');return {uid:user.localId,aud:PROJECT,iss:'https://securetoken.google.com/'+PROJECT};}};
 const appCheck={verifyToken:async token=>{if(token!=='synthetic-app')throw Error('Invalid app');return {appId:APP};}};
 const send=(user,answers=[0,1,2])=>submit({db,auth,appCheck,idToken:user.idToken,appToken:'synthetic-app',assessmentId,answers});
 const before=periods(new Date());
 const results=await Promise.all(Array.from({length:4},()=>send(a)));
 assert.equal(results.filter(x=>!x.duplicate).length,1);
 await send(b,[0,0,0]);
 assert.deepEqual(periods(new Date()),before,'Test crossed period boundary; rerun');
 for(const k of before){
 const rows=await db.collection('ranking_periods').doc(k).collection('entries').get();
 assert.deepEqual(rank(rows.docs.map(d=>d.data())).map(x=>x.points),[3,1]);
 }
 const receipts=await db.collection('ranking_submissions').get();
 assert.equal(receipts.size,2);
 const entry=(await db.collection('ranking_periods').doc(before[0]).collection('entries').get()).docs[0];
 const own=receipts.docs.find(d=>d.data().uid===a.localId);
 const base='http://127.0.0.1:8089/v1/projects/'+project+'/databases/(default)/documents/';
 const req=(path,token,method='GET',body)=>fetch(base+path,{method,headers:{...(token?{Authorization:'Bearer '+token}:{}),'content-type':'application/json'},body:body?JSON.stringify(body):undefined});
 assert.equal((await req(entry.ref.path,a.idToken)).status,200);
 assert.equal((await req(entry.ref.path,b.idToken)).status,200);
 assert.equal((await req(entry.ref.path)).status,403);
 assert.equal((await req(entry.ref.path,a.idToken,'PATCH',{fields:{points:{integerValue:'999'}}})).status,403);
 assert.equal((await req(entry.ref.path,b.idToken,'DELETE')).status,403);
 assert.equal((await req(own.ref.path,a.idToken)).status,200);
 assert.equal((await req(own.ref.path,b.idToken)).status,403);
 assert.equal((await req(own.ref.path)).status,403);
 assert.equal((await req(own.ref.path,a.idToken,'PATCH',{fields:{points:{integerValue:'999'}}})).status,403);
 assert.equal((await req('ranking_assessments/'+assessmentId,a.idToken)).status,403);
 await assert.rejects(send({idToken:'bad'}));
 // Freeze only the zero-argument Date constructor during sequential emulator submissions.
 const RealDate=Date;
 const dates=['2026-05-31T18:29:59Z','2026-05-31T18:30:00Z'];
 const ids=['synthetic-rollover-before','synthetic-rollover-after'];
 for(const id of ids)await db.collection('ranking_assessments').doc(id).set({active:true,key:[0]});
 const sendAt=async(iso,id)=>{
 const fixed=new RealDate(iso).getTime();
 global.Date=class extends RealDate {constructor(...args){super(...(args.length?args:[fixed]));}};
 try{return await submit({db,auth,appCheck,idToken:a.idToken,appToken:'synthetic-app',assessmentId:id,answers:[0]});}
 finally{global.Date=RealDate;}
 };
 assert.equal((await sendAt(dates[0],ids[0])).duplicate,false);
 assert.equal((await sendAt(dates[1],ids[1])).duplicate,false);
 assert.equal((await sendAt(dates[1],ids[0])).duplicate,true);
 for(const iso of dates){
 for(const k of periods(new RealDate(iso))){
 const rows=await db.collection('ranking_periods').doc(k).collection('entries').get();
 assert.equal(rows.size,1);
 assert.equal(rows.docs[0].data().points,1);
 }
 }
 const rollover=(await db.collection('ranking_submissions').get()).docs.filter(d=>ids.includes(d.data().assessmentId));
 assert.equal(rollover.length,2);
 for(const d of rollover)assert.deepEqual(d.data().periods,periods(new RealDate(dates[ids.indexOf(d.data().assessmentId)])));
 }finally{await deleteApp(app);}
});
