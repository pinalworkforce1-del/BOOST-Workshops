const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const source=process.argv[2]||path.join(__dirname,'../public/workshop-media.js');const code=fs.readFileSync(source,'utf8');
const flush=()=>new Promise(r=>setImmediate(r));
(async()=>{
 const els=new Map(),listeners={},wlisteners={},storage=new Map(),requests=[];let tick,widgetOptions,clock=Date.now();
 class E{constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.hidden=false;this.textContent='';this.value='';this.checked=false;this.disabled=false;this.dataset={};this.style={};}
 set id(v){this._id=v;els.set(v,this)}get id(){return this._id}set innerHTML(v){for(const m of v.matchAll(/<([\w-]+)[^>]*\bid="([^"]+)"[^>]*>/g)){const n=new E(m[1]);n.id=m[2];n.hidden=/\bhidden\b/.test(m[0]);}this.html=v}
 append(...x){this.children.push(...x)}appendChild(x){this.append(x)}prepend(x){this.children.unshift(x)}replaceChildren(...x){this.children=x}setAttribute(k,v){this.attrs[k]=v}removeAttribute(k){delete this.attrs[k]}focus(){}addEventListener(k,f){this.handlers[k]=f}reportValidity(){return true}
 reset(){for(const id of ['boostWorkshopArea','boostWorkshopName','boostWorkshopEmail','boostWorkshopConsent']){const e=els.get(id);e.value='';e.checked=false}}}
 const nav=new E('button');nav.dataset.nav='ai';const root=new E('html'),head=new E('head'),body=new E('body'),header=new E('header'),hero=new E('h1');
 const doc={documentElement:root,head,body,title:'Original Workshop Page',readyState:'complete',createElement:t=>new E(t),getElementById:id=>els.get(id),querySelector:s=>s==='.shell .top'?header:s==='.shell .hero h1'?hero:s.includes('[data-nav]')?nav:null,querySelectorAll:()=>[],addEventListener:(k,f)=>listeners[k]=f,hidden:false,hasFocus:()=>true};
 const win={scrollTo(){},addEventListener:(k,f)=>wlisteners[k]=f,turnstile:{render:(el,opts)=>{widgetOptions=opts;return 'widget'},remove(){},reset(){}}};
 const FakeDate=class extends Date{static now(){return clock;}};
 const token='c'.repeat(64);
 const ctx=vm.createContext({document:doc,window:win,location:{hash:'#ai'},crypto:require('node:crypto').webcrypto,Date:FakeDate,JSON,AbortSignal,queueMicrotask,setInterval:f=>{tick=f},setTimeout,clearTimeout,sessionStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},fetch:async(u,o)=>{const b=o.body?JSON.parse(o.body):null;requests.push({u,b});const x=u.endsWith('status')?{enabled:true,siteKey:'site-key'}:u.endsWith('register')?{session:token,expires_at:new Date(clock+3600000).toISOString()}:{ok:true};return {ok:true,status:200,json:async()=>x}}});
 vm.runInContext(code,ctx);await flush();const el=id=>els.get('boostWorkshop'+id),door=els.get('boostWorkshopDoor');assert(!door.hidden);assert.equal(el('Requested').textContent,'AI & You');assert.equal(el('Form').hidden,false);
 el('Area').value='coconino';el('Area').handlers.change();assert(el('Name').disabled);el('Continue').onclick();await flush();assert(door.hidden);assert(!requests.some(x=>x.u.endsWith('/event')||x.u.endsWith('/register')));
 const back=header.children.find(x=>x.className==='bwd-return');back.handlers.click();await flush();el('Area').value='pinal';el('Area').handlers.change();el('Name').value='Fictional Visitor';el('Email').value='synthetic@example.test';el('Consent').checked=true;el('Consent').handlers.change();await flush();widgetOptions.callback('mock-turnstile');assert.equal(el('Submit').disabled,false);await el('Form').handlers.submit({preventDefault(){}});await flush();await flush();
 assert(door.hidden);assert.equal(requests.filter(x=>x.u.endsWith('/register')).length,1);assert(requests.some(x=>x.b?.action==='open'&&x.b.workshop==='ai'));assert(!JSON.stringify([...storage]).includes('synthetic@example.test'));
 clock+=10000;tick();clock+=10000;tick();await flush();assert(requests.some(x=>x.b?.action==='pulse'&&x.b.seconds===20));
 nav.dataset.nav='job';listeners.click({target:{closest:()=>nav}});await flush();await flush();assert(requests.some(x=>x.b?.action==='open'&&x.b.workshop==='job'));
 back.handlers.click();assert(el('ResumeBox').hidden===false);el('Continue').onclick();await flush();assert(requests.some(x=>x.b?.action==='revoke'));assert(!storage.has('boost-workshop-engagement-session-v1'));const n=requests.length;clock+=20000;tick();await flush();assert.equal(requests.length,n);assert.equal(root.attrs['data-boost-workshop-door'],undefined);
 console.log('PASS: actual door, private/other-area bypass, verified opt-in, no contact in local session, workshop switching, estimated pulse, revoke and private continuation');
})().catch(e=>{console.error(e);process.exit(1)});
