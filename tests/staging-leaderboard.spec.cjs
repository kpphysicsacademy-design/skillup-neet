const {test,expect}=require('@playwright/test');
const {readFileSync}=require('node:fs');
const {createHash}=require('node:crypto');
const html=readFileSync('staging-hosting/leaderboard.html','utf8');
const origin='https://skillup-ranking-staging.web.app';
const sdk='https://www.gstatic.com/firebasejs/11.10.0/';
const authModule=`
let listener;export function initializeAuth(app){return {app,currentUser:null}}
export const inMemoryPersistence={};
export function onIdTokenChanged(a,cb){listener=cb;cb(null)}
export async function signInWithEmailAndPassword(a,email){a.currentUser={uid:email};await listener(a.currentUser);return {user:a.currentUser}}
export async function signOut(a){a.currentUser=null;await listener(null)}
export async function getIdTokenResult(u){return {claims:{aud:'skillup-ranking-staging',iss:'https://securetoken.google.com/skillup-ranking-staging',sub:u.uid},expirationTime:new Date(Date.now()+(u.uid.startsWith('expired')?-1000:3600000)).toISOString()}}
`;
for(const width of [320,360,390,768,1440])test('authenticated synthetic leaderboard '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.route(origin+'/leaderboard.html',r=>r.fulfill({contentType:'text/html',body:html}));
 await page.route(sdk+'**',r=>r.fulfill({contentType:'application/javascript',headers:{'access-control-allow-origin':'*'},body:r.request().url().endsWith('firebase-auth.js')?authModule:r.request().url().endsWith('firebase-app.js')?'export const initializeApp=c=>({options:c});':'export const initializeAppCheck=()=>({});export class ReCaptchaEnterpriseProvider{};export const getToken=async()=>({token:"fixture"});'}));
 await page.goto(origin+'/leaderboard.html');
 await expect(page.locator('#rows tr')).toHaveCount(0);
 await page.fill('#key','fixture');
 const login=async email=>{await page.fill('#email',email);await page.fill('#password','fixture');await page.click('#sign');};
 const alias=email=>createHash('sha256').update(email).digest()[0]%2?'A':'C';
 const a=Array.from({length:20},(_,i)=>'test'+i+'@example.com').find(x=>alias(x)==='A');
 const c=Array.from({length:20},(_,i)=>'test'+i+'@example.com').find(x=>alias(x)==='C');
 await login(a);
 await expect(page.locator('#rank')).toHaveText('#1');
 await expect(page.locator('#points')).toHaveText('100');
 await expect(page.locator('#rows tr').nth(1).locator('td').first()).toHaveText('1');
 await page.getByRole('button',{name:'Weekly'}).click();
 await expect(page.locator('#points')).toHaveText('680');
 await page.click('#out');
 await expect(page.locator('#rows tr')).toHaveCount(0);
 await login(c);
 await expect(page.locator('#rank')).toHaveText('#2');
 await expect(page.locator('#points')).toHaveText('650');
 await page.getByRole('button',{name:'Monthly'}).focus();
 await page.keyboard.press('Enter');
 await expect(page.locator('#rank')).toHaveText('#3');
 await expect(page.locator('#points')).toHaveText('2,500');
 await expect(page.locator('tr[data-own=true]')).toHaveCount(1);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.click('#out');
 await expect(page.locator('#points')).toHaveText('—');
 await login('expired@example.com');
 await expect(page.locator('#authStatus')).toContainText('Session verification failed');
 await expect(page.locator('#rows tr')).toHaveCount(0);
});
