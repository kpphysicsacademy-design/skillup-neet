const {test}=require('node:test');
const assert=require('node:assert/strict');
const {gateway,PROJECT,APP}=require('./gateway.cjs');
const id={aud:PROJECT,iss:'https://securetoken.google.com/'+PROJECT,uid:'synthetic'};
const valid={authorization:'Bearer synthetic.id.token','x-firebase-appcheck':'synthetic.app.token'};
for(const [name,headers,identity,application,expected] of [
['valid',valid,id,{appId:APP},200],
['missing auth',{'x-firebase-appcheck':'x'},id,{appId:APP},401],
['missing app',{authorization:'Bearer x'},id,{appId:APP},401],
['invalid id',valid,null,{appId:APP},401],
['invalid app',valid,id,null,401],
['wrong project',valid,{...id,aud:'production'},{appId:APP},401],
['wrong issuer',valid,{...id,iss:'wrong'},{appId:APP},401],
['wrong app',valid,id,{appId:'other'},401],
['missing uid',valid,{...id,uid:''},{appId:APP},401]
]){
test(name,async()=>{const res={setHeader(){},end(body){this.body=body}};
await gateway({verifyIdToken:async()=>{if(!identity)throw Error('invalid');return identity}},{verifyToken:async()=>{if(!application)throw Error('invalid');return application}})({method:'POST',url:'/verify',headers},res);
assert.equal(res.statusCode,expected);assert.deepEqual(JSON.parse(res.body),{ok:expected===200});});
}
