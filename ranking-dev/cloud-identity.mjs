import {GoogleAuth} from 'google-auth-library';
import {validateStaging} from './staging-guard.mjs';
export async function verifyCloudIdentity(policy,auth=new GoogleAuth({scopes:['https://www.googleapis.com/auth/cloud-platform.read-only']})){
 if(!policy||typeof policy.expectedId!=='string'||!/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(policy.expectedId))throw Error('Invalid staging target');
 const client=await auth.getClient();
 const {data}=await client.request({url:'https://cloudresourcemanager.googleapis.com/v3/projects/'+encodeURIComponent(policy.expectedId),method:'GET',timeout:10000});
 if(data?.state!=='ACTIVE'||!/^projects\/[1-9][0-9]+$/.test(data?.name??''))throw Error('Project not verified');
 return validateStaging({...policy,actualId:data.projectId,actualNumber:data.name.split('/')[1]});
}
