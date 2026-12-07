// Pure preflight only; never deploys or grants permissions.
export function validateStaging({approved,expectedId,expectedNumber,actualId,actualNumber,productionId,productionNumber,iamVerified,securityVerified}={}){
 if(approved!==true||iamVerified!==true||securityVerified!==true)throw Error('Missing approval or verified evidence');
 for(const id of [expectedId,actualId,productionId])if(typeof id!=='string'||!/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(id))throw Error('Invalid project ID');
 for(const n of [expectedNumber,actualNumber,productionNumber])if(typeof n!=='string'||!/^[1-9][0-9]{5,19}$/.test(n))throw Error('Invalid project number');
 if(expectedId!==actualId||expectedNumber!==actualNumber||actualId===productionId||actualNumber===productionNumber)throw Error('Unsafe project identity');
 return {projectId:actualId,projectNumber:actualNumber};
}
