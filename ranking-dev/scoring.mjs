import {createHash} from 'node:crypto';
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
const hash=x=>createHash('sha256').update(JSON.stringify(canonical(x))).digest('hex');
export function score(paper,keys,answers){
 if(keys.id!==paper.id||keys.keys.length!==paper.questions.length||new Set(keys.keys.map(k=>k.id)).size!==paper.questions.length)throw Error('Invalid keys');
 const map=new Map(keys.keys.map(k=>[k.id,k.answer]));let correct=0,wrong=0,skipped=0;
 for(const q of paper.questions){const key=map.get(q.id),v=answers[q.id];const valid=x=>Number.isSafeInteger(x)&&(q.type==='numeric'||(q.type==='mcq'&&x>=0&&x<4));if(!valid(key))throw Error('Invalid key');if(v===null||v===undefined){skipped++;continue}if(!valid(v))throw Error('Invalid persisted answer');if(v===key)correct++;else wrong++}
 return {correct,wrong,skipped,marks:4*correct-wrong,maxMarks:4*paper.questions.length,policy:'plus4-minus1-v1'};
}
export function scoring(db,auth,clock=Date.now,{authorizeScheduler=async()=>false}={}){
 const sessionRef=(uid,id)=>db.collection('rankedSessions').doc(Buffer.from(JSON.stringify([uid,id])).toString('base64url'));
 async function finalize(uid,id,timeoutOnly){if(!/^\d{4}-\d{2}-\d{2}:(NEET|JEE)$/.test(id))throw Error('Invalid exam');const s=sessionRef(uid,id),r=db.collection('rankedVerifiedResults').doc(s.id);
 return db.runTransaction(async tx=>{const a=await tx.get(s),existing=await tx.get(r);if(!a.exists)throw Error('Not found');if(existing.exists)return existing.data();const session=a.data(),now=clock();if(session.uid!==uid||session.examId!==id||session.state!=='active')throw Error('Invalid session');if(timeoutOnly&&now<session.deadline)throw Error('Not expired');const p=await tx.get(db.collection('rankedPapers').doc(id)),k=await tx.get(db.collection('rankedExamKeys').doc(id));if(!p.exists||!k.exists)throw Error('Missing paper');const paper=p.data().paper,keys=k.data();const {fingerprint,...raw}=paper;if(hash(raw)!==fingerprint||hash([raw,keys.keys])!==keys.fingerprint)throw Error('Paper integrity');const result={uid,examId:id,paperId:paper.id,paperFingerprint:fingerprint,...score(paper,keys,session.answers),durationMs:Math.max(0,Math.min(now,session.deadline)-session.started),finishedAt:Math.min(now,session.deadline),reason:now>=session.deadline?'timeout':'submitted'};tx.create(r,result);tx.update(s,{state:'finalized'});return result;})}
 return {submit:async(token,id)=>{const claims=await auth.verifyIdToken(token,true);return finalize(claims.uid,id,false)},finalizeExpired:async(credential)=>{if(await authorizeScheduler(credential)!==true)throw Error('Unauthorized scheduler');const now=clock();const rows=await db.collection('rankedSessions').where('state','==','active').get();const results=[];for(const row of rows.docs){const a=row.data();if(a.deadline<=now)results.push(await finalize(a.uid,a.examId,true))}return results}};
}
