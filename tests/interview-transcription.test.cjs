const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('worker/guest-rosie.js','utf8').replace('import { DurableObject } from "cloudflare:workers";','class DurableObject {}').replace('export class RosieQuota','class RosieQuota').replace('export default {','globalThis.worker={');
const host='https://workshops.boostpathways.org',calls=[];let challengeOK=true,quota=true,upstreamOK=true;
const env={ROSIE_ENABLED:'true',OPENAI_API_KEY:'mock',OPENAI_MODEL:'mock-text',TURNSTILE_SITE_KEY:'mock-site',TURNSTILE_SECRET_KEY:'mock-secret',ROSIE_QUOTA:{idFromName:x=>x,get:id=>({fetch:async()=>{calls.push(id);return new Response(JSON.stringify({allowed:quota}),{status:quota?200:429})}})}};
const ctx={Request,Response,Headers,URL,URLSearchParams,TextEncoder,TextDecoder,Blob,FormData,AbortSignal,crypto:globalThis.crypto,Uint8Array,Date,atob,btoa,fetch:async(url,opt)=>{
 if(url.includes('siteverify')){calls.push('verify');return Response.json({success:challengeOK,hostname:'workshops.boostpathways.org',action:'guest_rosie_audio'})}
 if(url.endsWith('/audio/transcriptions')){calls.push('openai');assert.equal(opt.body.get('model'),'gpt-transcribe');assert.equal(opt.body.get('file').name,'practice.webm');assert.equal(opt.headers.Authorization,'Bearer mock');return Response.json({text:'I organized inventory and checked the count.'},{status:upstreamOK?200:503})}
 throw Error('unexpected fetch');
}};
vm.createContext(ctx);vm.runInContext(source,ctx);
const request=(headers={},body=new Blob(['test'],{type:'audio/webm'}))=>new Request(host+'/api/public-rosie/transcribe',{method:'POST',headers:{Origin:host,'CF-Connecting-IP':'192.0.2.5','Content-Type':'audio/webm','X-Rosie-Token':'mock-token','X-Rosie-Consent':'true',...headers},body});
(async()=>{
 let r=await ctx.worker.fetch(request(),env);assert.equal(r.status,200);assert.equal((await r.json()).transcript,'I organized inventory and checked the count.');assert.deepEqual(calls,['verify','interview-transcription-v1','openai']);
 calls.length=0;r=await ctx.worker.fetch(request({'X-Rosie-Consent':'false'}),env);assert.equal(r.status,403);assert.equal(calls.length,0);
 r=await ctx.worker.fetch(request({Origin:'https://elsewhere.example'}),env);assert.equal(r.status,403);assert.equal(calls.length,0);
 r=await ctx.worker.fetch(request({'Content-Type':'text/html'}),env);assert.equal(r.status,415);assert.equal(calls.length,0);
 r=await ctx.worker.fetch(request({'Content-Length':String(4*1024*1024)}),env);assert.equal(r.status,413);assert.equal(calls.length,0);
 challengeOK=false;r=await ctx.worker.fetch(request(),env);assert.equal(r.status,403);assert.deepEqual(calls,['verify']);challengeOK=true;
 calls.length=0;quota=false;r=await ctx.worker.fetch(request(),env);assert.equal(r.status,429);assert.deepEqual(calls,['verify','interview-transcription-v1']);quota=true;
 calls.length=0;upstreamOK=false;r=await ctx.worker.fetch(request(),env);assert.equal(r.status,503);assert.deepEqual(calls,['verify','interview-transcription-v1','openai']);
 console.log('PASS audio endpoint: consent, origin, MIME, size, challenge, isolated quota, multipart model and success/error response');
})().catch(e=>{console.error(e);process.exitCode=1});
