import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth,signInWithEmailAndPassword,signOut,setPersistence,inMemoryPersistence} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {initializeAppCheck,ReCaptchaEnterpriseProvider,getToken} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app-check.js';
const config={apiKey:"AIzaSyBoXmjHz-4sQ5gXwJiR4cFD4bVvXmt3CIo",authDomain:"skillup-ranking-staging.firebaseapp.com",projectId:"skillup-ranking-staging",storageBucket:"skillup-ranking-staging.firebasestorage.app",messagingSenderId:"415976465560",appId:"1:415976465560:web:51fea06ef0c8f32ea15ced"};
const $=id=>document.getElementById(id),status=s=>$('status').textContent=s;
if(location.origin!=='https://skillup-ranking-staging.web.app')throw new Error('Staging origin required');
const app=initializeApp(config,'ranking-staging'),auth=getAuth(app);
const check=initializeAppCheck(app,{provider:new ReCaptchaEnterpriseProvider('6Lc4xkEuAAA AABVQ-PxZEpwkJtDgjYAbivSNr-Ah'.replace(' ','')),isTokenAutoRefreshEnabled:true});
await setPersistence(auth,inMemoryPersistence);
let busy=false;
async function run(fn){if(busy)return;busy=true;document.querySelectorAll('button').forEach(b=>b.disabled=true);try{await fn()}catch(e){status('Verification failed: '+(e.code||'unknown error'))}finally{busy=false;document.querySelectorAll('button').forEach(b=>b.disabled=false)}}
async function verify(){const result=await getToken(check,true);if(!result.token)throw Error('Missing token');return 'App Check token issued (server verification pending).'}
$('check').onclick=()=>run(async()=>status(await verify()));
$('login').onsubmit=e=>{e.preventDefault();run(async()=>{const password=$('password').value;$('password').value='';const {user}=await signInWithEmailAndPassword(auth,$('email').value,password);const token=await user.getIdTokenResult(true);if(token.claims.aud!==config.projectId)throw Error('Wrong project');status('Staging authentication successful. '+await verify())})};
$('logout').onclick=()=>run(async()=>{await signOut(auth);status('Signed out.')});
status('Ready for staging verification.');