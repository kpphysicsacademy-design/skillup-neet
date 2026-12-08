const {initializeApp}=require('firebase-admin/app');
const {getAuth}=require('firebase-admin/auth');
const {getAppCheck}=require('firebase-admin/app-check');
const {createServer}=require('node:http');
const {gateway,PROJECT}=require('./gateway.cjs');
if(process.env.FIREBASE_AUTH_EMULATOR_HOST||process.env.FIREBASE_APPCHECK_DEBUG_TOKEN)throw Error('Emulator/debug mode forbidden');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
function localHandler(verify){return (req,res)=>{
res.setHeader('Cache-Control','no-store');
res.setHeader('Referrer-Policy','no-referrer');
res.setHeader('X-Content-Type-Options','nosniff');
if(req.headers.host!=='localhost:8787'||(req.headers.origin&&req.headers.origin!=='http://localhost:8787')){res.writeHead(403);return res.end();}
if(req.method==='GET'&&req.url==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(readFileSync(join(__dirname,'local-verify.html')));}
if(req.method==='POST'&&req.headers.origin!=='http://localhost:8787'){res.writeHead(403);return res.end();}
return verify(req,res);
};}
if(require.main===module){
const app=initializeApp({projectId:PROJECT});
createServer(localHandler(gateway(getAuth(app),getAppCheck(app)))).listen(8787,'127.0.0.1');
}
module.exports={localHandler};
