import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validateStaging} from './staging-guard.mjs';
const valid={approved:true,expectedId:'synthetic-stage',actualId:'synthetic-stage',expectedNumber:'123456789',actualNumber:'123456789',productionId:'synthetic-prod',productionNumber:'987654321',iamVerified:true,securityVerified:true};
test('approved isolated identity',()=>assert.deepEqual(validateStaging(valid),{projectId:'synthetic-stage',projectNumber:'123456789'}));
test('fail closed on missing or invalid evidence',()=>{for(const k of Object.keys(valid))assert.throws(()=>validateStaging({...valid,[k]:undefined}));for(const k of ['approved','iamVerified','securityVerified'])assert.throws(()=>validateStaging({...valid,[k]:'true'}));assert.throws(()=>validateStaging());});
test('reject mismatches and production identity',()=>{for(const patch of [{actualId:'another-stage'},{actualNumber:'111111111'},{productionId:valid.actualId},{productionNumber:valid.actualNumber},{expectedNumber:123456789},{actualId:'INVALID'}])assert.throws(()=>validateStaging({...valid,...patch}));});
