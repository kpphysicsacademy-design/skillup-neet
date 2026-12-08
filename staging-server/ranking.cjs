const {createHash}=require('node:crypto');
const {PROJECT,APP}=require('./gateway.cjs');
const {getFirestore}=require('firebase-admin/firestore');
const allowedDatabases=new WeakSet();
function emulatorDatabase(app){
 if(process.env.FIRESTORE_EMULATOR_HOST!=='127.0.0.1:8089'||app.options.projectId!=='demo-skillup-ranking')throw Error('Emulator only');
 const db=getFirestore(app);
 if(!allowedDatabases.has(db)){
 db.settings({host:'127.0.0.1:8089',ssl:false});
 allowedDatabases.add(db);
 }
 return db;
}
const hash=s=>createHash('sha256').update(s).digest('hex');
function periods(now){
 if(!(now instanceof Date)||!Number.isFinite(now.getTime()))throw Error('Invalid time');
 const d=new Date(now.getTime()+19800000), day=d.toISOString().slice(0,10);
 d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));
 return ['daily-'+day,'weekly-'+d.toISOString().slice(0,10),'monthly-'+day.slice(0,7)];
}
function score(key,answers){
 if(!Array.isArray(key)||!key.length||key.length>100||!Array.isArray(answers)||answers.length!==key.length||!Array.from(key).every(x=>Number.isInteger(x)&&x>=0&&x<=3)||!Array.from(answers).every(x=>Number.isInteger(x)&&x>=0&&x<=3))throw Error('Invalid answers');
 return key.reduce((s,x,i)=>s+(x===answers[i]?1:0),0);
}
async function submit({db,auth,appCheck,idToken,appToken,assessmentId,answers}, clock=()=>new Date()){
 if(process.env.FIRESTORE_EMULATOR_HOST!=='127.0.0.1:8089'||!allowedDatabases.has(db)||db.projectId!=='demo-skillup-ranking')throw Error('Emulator only');
 const id=await auth.verifyIdToken(idToken), app=await appCheck.verifyToken(appToken);
 if(id.aud!==PROJECT||id.iss!=='https://securetoken.google.com/'+PROJECT||typeof id.uid!=='string'||!id.uid||app.appId!==APP)throw Error('Unauthorized');
 if(typeof assessmentId!=='string'||!/^synthetic-[a-z0-9-]{1,80}$/.test(assessmentId))throw Error('Invalid assessment');
 const uid=hash(id.uid), receipt=db.collection('ranking_submissions').doc(hash(JSON.stringify([id.uid,assessmentId])));
 const now=clock(), keys=periods(now);
 return db.runTransaction(async tx=>{
 const prior=await tx.get(receipt);
 if(prior.exists)return {duplicate:true,points:prior.data().points};
 const a=await tx.get(db.collection('ranking_assessments').doc(assessmentId));
 if(!a.exists||a.data().active!==true)throw Error('Unknown assessment');
 const points=score(a.data().key,answers);
 const refs=keys.map(k=>db.collection('ranking_periods').doc(k).collection('entries').doc(uid));
 const rows=await Promise.all(refs.map(r=>tx.get(r)));
 tx.create(receipt,{uid:id.uid,assessmentId,points,periods:keys,createdAt:now});
 refs.forEach((r,i)=>{const old=rows[i].exists?rows[i].data().points:0;if(!Number.isSafeInteger(old)||old<0||!Number.isSafeInteger(old+points))throw Error('Invalid total');tx.set(r,{points:old+points,alias:'Student-'+uid.slice(0,12)});});
 return {duplicate:false,points};
 });
}
function rank(rows){
 const sorted=rows.map(r=>({...r})).sort((a,b)=>b.points-a.points||(a.alias<b.alias?-1:a.alias>b.alias?1:0));
 let place=0;
 return sorted.map((r,i)=>{if(!i||r.points!==sorted[i-1].points)place=i+1;return {...r,rank:place};});
}
module.exports={periods,score,submit,rank,emulatorDatabase};
