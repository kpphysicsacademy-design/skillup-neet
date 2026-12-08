const PROJECT='skillup-ranking-staging';
const APP='1:415976465560:web:51fea06ef0c8f32ea15ced';
function gateway(auth,appCheck){
return async function(req,res){
res.setHeader('Cache-Control','no-store');
res.setHeader('Content-Type','application/json');
const finish=(status,ok)=>{res.statusCode=status;res.end(JSON.stringify({ok}));};
if(req.method!=='POST'||req.url!=='/verify')return finish(404,false);
const bearer=req.headers.authorization;
const token=req.headers['x-firebase-appcheck'];
if(typeof bearer!=='string'||!/^Bearer [A-Za-z0-9_.-]+$/.test(bearer)||typeof token!=='string'||!token||bearer.length>8192||token.length>8192)return finish(401,false);
try{
const id=await auth.verifyIdToken(bearer.slice(7));
const app=await appCheck.verifyToken(token);
if(id.aud!==PROJECT||id.iss!=='https://securetoken.google.com/'+PROJECT||!id.uid||app.appId!==APP)return finish(401,false);
return finish(200,true);
}catch{return finish(401,false);}
};
}
module.exports={gateway,PROJECT,APP};
