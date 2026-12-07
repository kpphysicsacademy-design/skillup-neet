import {sessions} from './session.mjs';
export function authenticatedSessions(db,auth,clock=Date.now){
 const api=sessions(db,clock);
 async function identity(token){if(typeof token!=='string'||!token)throw Error('Unauthenticated');const claims=await auth.verifyIdToken(token,true);return {uid:claims.uid}}
 return {start:async(token,id)=>api.start(await identity(token),id),resume:async(token,id)=>api.resume(await identity(token),id),save:async(token,id,q,value)=>api.save(await identity(token),id,q,value)};
}
