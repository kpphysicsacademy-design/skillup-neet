const {test}=require('node:test');
const assert=require('node:assert/strict');
const {generateKeyPairSync,sign,verify}=require('node:crypto');
const {gateway,PROJECT,APP}=require('./gateway.cjs');
const {privateKey,publicKey}=generateKeyPairSync('rsa',{modulusLength:2048});
const enc=x=>Buffer.from(JSON.stringify(x)).toString('base64url');
const issue=claims=>{const data=enc({alg:'RS256',typ:'JWT'})+'.'+enc(claims);return data+'.'+sign('RSA-SHA256',Buffer.from(data),privateKey).toString('base64url')};
const check=async token=>{const [h,p,s,...rest]=token.split('.');if(rest.length||!s||!verify('RSA-SHA256',Buffer.from(h+'.'+p),publicKey,Buffer.from(s,'base64url')))throw Error('signature');const c=JSON.parse(Buffer.from(p,'base64url'));if(c.exp<=Date.now()/1000)throw Error('expired');return c};
test('synthetic RSA signatures and expiry through gateway',async()=>{
const exp=Math.floor(Date.now()/1000)+300;
const id=issue({aud:PROJECT,iss:'https://securetoken.google.com/'+PROJECT,uid:'synthetic',exp});
const app=issue({appId:APP,exp});
const expired=issue({appId:APP,exp:1});
const tampered=app.split('.').map((v,i)=>i===1?enc({appId:APP,exp:exp+1}):v).join('.');
for(const [a,b,status] of [[id,app,200],[id,expired,401],[id,tampered,401],[id,issue({appId:'other',exp}),401],[issue({aud:'other',uid:'synthetic',exp}),app,401]]){
const res={setHeader(){},end(){}};
await gateway({verifyIdToken:check},{verifyToken:check})({method:'POST',url:'/verify',headers:{authorization:'Bearer '+a,'x-firebase-appcheck':b}},res);
assert.equal(res.statusCode,status);
}
});
