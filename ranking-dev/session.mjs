import {canStart} from './paper.mjs';
export function sessions(db,clock=Date.now){
 const uidOf=auth=>{if(!auth?.uid||typeof auth.uid!=='string'||auth.uid.includes('/'))throw Error('Unauthenticated');return auth.uid};
 const ref=(uid,id)=>db.collection('rankedSessions').doc(Buffer.from(JSON.stringify([uid,id])).toString('base64url'));
 return {
 async start(auth,examId){const uid=uidOf(auth);return db.runTransaction(async tx=>{const p=await tx.get(db.collection('rankedPapers').doc(examId));if(!p.exists)throw Error('Unknown paper');const paper=p.data().paper;const r=ref(uid,examId),s=await tx.get(r);if(s.exists)return s.data();const now=clock();if(!canStart(paper,now))throw Error('Closed');const session={uid,examId,started:now,deadline:now+paper.durationMinutes*60000,answers:{},state:'active'};tx.create(r,session);return session})},
 async resume(auth,id){const uid=uidOf(auth),s=await ref(uid,id).get();if(!s.exists)throw Error('Not found');return {...s.data(),expired:clock()>=s.data().deadline}},
 async save(auth,id,questionId,value){const uid=uidOf(auth);return db.runTransaction(async tx=>{const r=ref(uid,id),s=await tx.get(r),p=await tx.get(db.collection('rankedPapers').doc(id));if(!s.exists||!p.exists)throw Error('Not found');const a=s.data(),q=p.data().paper.questions.find(q=>q.id===questionId);if(a.state!=='active'||clock()>=a.deadline)throw Error('Expired');if(!q||!(value===null||(q.type==='mcq'?Number.isInteger(value)&&value>=0&&value<4:Number.isSafeInteger(value))))throw Error('Invalid answer');const answers={...a.answers,[questionId]:value};tx.update(r,{answers});return {saved:true}})}
 };
}
export function paperStore(db){return {transaction:fn=>db.runTransaction(tx=>fn({get:async id=>{const s=await tx.get(db.collection('rankedPapers').doc(id)),k=await tx.get(db.collection('rankedExamKeys').doc(id));if(s.exists!==k.exists)throw Error('Incomplete paper');return s.exists?{paper:s.data().paper,privateKeys:k.data()}:undefined},create:(id,value)=>{tx.create(db.collection('rankedPapers').doc(id),{paper:value.paper});tx.create(db.collection('rankedExamKeys').doc(id),value.privateKeys)}}))}}
