const {initializeApp}=require('firebase-admin/app');
const {getAuth}=require('firebase-admin/auth');
const {getAppCheck}=require('firebase-admin/app-check');
const {createServer}=require('node:http');
const {gateway,PROJECT}=require('./gateway.cjs');
if(process.env.FIREBASE_AUTH_EMULATOR_HOST||process.env.FIREBASE_APPCHECK_DEBUG_TOKEN)throw Error('Emulator/debug mode forbidden');
const app=initializeApp({projectId:PROJECT});
createServer(gateway(getAuth(app),getAppCheck(app))).listen(8787,'127.0.0.1');
