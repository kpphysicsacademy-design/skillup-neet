const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
const html=fs.readFileSync('staging-hosting/index.html','utf8');
const config=JSON.parse(fs.readFileSync('firebase.staging.json','utf8'));
assert.deepEqual(Object.keys(config),['hosting']);
assert.equal(config.hosting.site,'skillup-ranking-staging');
const browser=await chromium.launch();
try {
for(const [host,debug,allowed] of [['skillup-ranking-staging.web.app',false,true],['skillupedu.in',false,false],['skillup-ranking-staging.web.app',true,false]]){
const page=await browser.newPage();
if(debug) await page.addInitScript(()=>{globalThis.FIREBASE_APPCHECK_DEBUG_TOKEN=true});
await page.route('**/*',async route=>{
const url=route.request().url();
if(url.endsWith('/firebase-app.js')) return route.fulfill({contentType:'text/javascript',body:'export const initializeApp=(c)=>{if(c.projectId!=="skillup-ranking-staging")throw Error("project");return c}'});
if(url.endsWith('/firebase-auth.js')) return route.fulfill({contentType:'text/javascript',body:'export const inMemoryPersistence={};export const initializeAuth=()=>({});export const signInWithEmailAndPassword=async()=>({user:{}});export const getIdTokenResult=async()=>({claims:{aud:"skillup-ranking-staging",iss:"https://securetoken.google.com/skillup-ranking-staging"}});export const signOut=async()=>{}'});
if(url.endsWith('/firebase-app-check.js')) return route.fulfill({contentType:'text/javascript',body:'export class ReCaptchaEnterpriseProvider{};export const initializeAppCheck=()=>({});export const getToken=async()=>({token:"mock-only"})'});
if(url==='https://'+host+'/') return route.fulfill({contentType:'text/html',body:html});
return route.abort();
});
await page.goto('https://'+host+'/');
await page.waitForFunction(()=>!document.querySelector('#ready').textContent.includes('Checking'));
assert.equal(await page.locator('#check').isEnabled(),allowed);
assert.equal(await page.locator('#sign').isEnabled(),false);
if(allowed){
await page.locator('#key').fill('mock-site-key');
await page.locator('#check').click();
await page.waitForFunction(()=>!document.querySelector('#sign').disabled);
await page.locator('#email').fill('test@example.invalid');
await page.locator('#password').fill('mock-password');
await page.locator('#sign').click();
await page.waitForFunction(()=>!document.querySelector('#out').disabled);
assert.equal(await page.locator('#password').inputValue(),'');
await page.locator('#out').click();
await page.waitForFunction(()=>document.querySelector('#authStatus').textContent==='Signed out.');
}
await page.close();
}
}finally{await browser.close()}
console.log('Mocked browser regression passed; genuine attestation not tested.');
})().catch(e=>{console.error(e);process.exit(1)});
