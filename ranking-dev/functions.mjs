import {onRequest} from 'firebase-functions/v2/https';import {initializeApp} from 'firebase-admin/app';import {getAuth} from 'firebase-admin/auth';import {getAppCheck} from 'firebase-admin/app-check';import {getFirestore} from 'firebase-admin/firestore';import {OAuth2Client} from 'google-auth-library';import {competitiveApi,schedulerIdentity} from './api.mjs';
import {dispatch} from './dispatcher.mjs';
initializeApp();
const bearer=req=>{const h=req.get('Authorization')||'';return h.startsWith('Bearer ')?h.slice(7):''};
function api(){const audience=process.env.RANKING_SCHEDULER_AUDIENCE,email=process.env.RANKING_SCHEDULER_EMAIL;return competitiveApi(getFirestore(),getAuth(),getAppCheck(),{authorizeScheduler:audience&&email?schedulerIdentity(new OAuth2Client(),{audience,email}):async()=>false})}
function endpoint(kind){return async(req,res)=>{res.set('Cache-Control','no-store');if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});try{const {action,data}=req.body||{};const service=api();const result=kind==='student'?await service.student(bearer(req),req.get('X-Firebase-AppCheck'),action,data):await (data?.examId?service.scheduler(bearer(req),action,data):dispatch(getFirestore(),service,bearer(req),action));return res.json({result})}catch{return res.status(403).json({error:'Request rejected'})}}}
export const rankingStudent=onRequest({cors:['https://skillupedu.in'],maxInstances:10},endpoint('student'));
export const rankingScheduler=onRequest({invoker:'private',maxInstances:2},endpoint('scheduler'));
