import {createHash} from 'node:crypto';
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
const hash=x=>createHash('sha256').update(JSON.stringify(canonical(x))).digest('hex');
const configs={NEET:{minutes:120,subjects:['Physics','Chemistry','Botany','Zoology'],mcq:15,numeric:0},JEE:{minutes:90,subjects:['Physics','Chemistry','Mathematics'],mcq:16,numeric:4}};
export function istDate(ms){if(!Number.isFinite(ms))throw Error('Invalid time');return new Date(ms+19800000).toISOString().slice(0,10)}
export function generate({date,exam,version,bank}){
 if(!Object.hasOwn(configs,exam)||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isSafeInteger(version)||version<1)throw Error('Invalid identity');
 const opens=Date.parse(date+'T00:00:00+05:30');if(!Number.isFinite(opens)||istDate(opens)!==date)throw Error('Invalid date');
 const c=configs[exam],id=date+':'+exam+':v'+version,questions=[],keys=[],seen=new Set();
 if(!Array.isArray(bank))throw Error('Invalid bank');
 for(const q of bank){if(typeof q.id!=='string'||!q.id||seen.has(q.id)||typeof q.text!=='string'||!q.text.trim()||!['mcq','numeric'].includes(q.type))throw Error('Invalid question');seen.add(q.id);
 if(q.type==='mcq'&&(!Array.isArray(q.options)||q.options.length!==4||q.options.some(o=>typeof o!=='string'||!o.trim())||new Set(q.options).size!==4||!Number.isInteger(q.answer)||q.answer<0||q.answer>3))throw Error('Invalid MCQ');
 if(q.type==='numeric'&&!Number.isSafeInteger(q.answer))throw Error('Invalid numeric');}
 for(const subject of c.subjects)for(const [type,count] of [['mcq',c.mcq],['numeric',c.numeric]]){
 const pool=bank.filter(q=>q.subject===subject&&q.type===type).map(q=>({q,sort:hash([id,q.id])})).sort((a,b)=>a.sort<b.sort?-1:a.sort>b.sort?1:0);
 if(pool.length<count)throw Error('Insufficient bank');
 for(const {q} of pool.slice(0,count)){const qid=id+':'+q.id;questions.push({id:qid,subject,type,text:q.text,...(type==='mcq'?{options:[...q.options]}:{})});keys.push({id:qid,answer:q.answer});}}
 const paper={id,date,exam,version,opens,closes:opens+86400000,latestStart:opens+86400000-c.minutes*60000,durationMinutes:c.minutes,questions};
 return {paper:{...paper,fingerprint:hash(paper)},privateKeys:{id,keys,fingerprint:hash([paper,keys])}};
}
export function canStart(paper,now){return Number.isFinite(now)&&now>=paper.opens&&now<=paper.latestStart}
export async function publishOnce(store,record){return store.transaction(async tx=>{const existing=await tx.get(record.paper.date+':'+record.paper.exam);if(existing){if(existing.paper.fingerprint!==record.paper.fingerprint||existing.privateKeys.fingerprint!==record.privateKeys.fingerprint)throw Error('Immutable paper conflict');return existing;}await tx.create(record.paper.date+':'+record.paper.exam,record);return record;})}
