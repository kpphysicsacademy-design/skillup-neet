const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createServer,request}=require('node:http');
const {localHandler}=require('./server.cjs');
test('loopback HTTP host and origin boundaries',async()=>{
let calls=0;
const server=createServer(localHandler((req,res)=>{calls++;res.writeHead(200);res.end('verified');}));
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
try{
assert.equal(server.address().address,'127.0.0.1');
const send=(method,path,host,origin)=>new Promise((resolve,reject)=>{
const headers={Host:host};if(origin!==undefined)headers.Origin=origin;
const req=request({hostname:'127.0.0.1',port:server.address().port,method,path,headers},res=>{let body='';res.on('data',x=>body+=x);res.on('end',()=>resolve({status:res.statusCode,headers:res.headers,body}));});req.on('error',reject);req.end();
});
const page=await send('GET','/','localhost:8787');
assert.equal(page.status,200);assert.equal(page.headers['cache-control'],'no-store');assert.match(page.body,/Local staging verification/);
for(const [method,path,host,origin] of [
['GET','/','evil.example',undefined],['GET','/','127.0.0.1:8787',undefined],
['GET','/','localhost:8787','https://evil.example'],
['POST','/verify','localhost:8787',undefined],
['POST','/verify','localhost:8787','null'],
['POST','/verify','localhost:8787','http://localhost:8788'],
['POST','/verify','evil.example','http://localhost:8787']]){
assert.equal((await send(method,path,host,origin)).status,403);
}
assert.equal(calls,0);
assert.equal((await send('POST','/verify','localhost:8787','http://localhost:8787')).status,200);
assert.equal(calls,1);
}finally{await new Promise(resolve=>server.close(resolve));}
});
