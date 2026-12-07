import {onRequest} from 'firebase-functions/v2/https';import {initializeApp} from 'firebase-admin/app';import {getAuth} from 'firebase-admin/auth';import {getAppCheck} from 'firebase-admin/app-check';import {getFirestore} from 'firebase-admin/firestore';import {OAuth2Client} from 'google-auth-library';import {competitiveApi,schedulerIdentity} from './api.mjs';
import {endpoint} from './http-handler.mjs';
initializeApp();
function api(){const audience=process.env.RANKING_SCHEDULER_AUDIENCE,email=process.env.RANKING_SCHEDULER_EMAIL;return competitiveApi(getFirestore(),getAuth(),getAppCheck(),{authorizeScheduler:audience&&email?schedulerIdentity(new OAuth2Client(),{audience,email}):async()=>false})}

export const rankingStudent=onRequest({cors:['https://skillupedu.in'],maxInstances:10},endpoint('student',api,getFirestore));
export const rankingScheduler=onRequest({invoker:'private',maxInstances:2},endpoint('scheduler',api,getFirestore));
