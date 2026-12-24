const vm=require('node:vm');const assert=require('node:assert/strict');const code=require('node:fs').readFileSync(require('node:path').join(__dirname,'../public/workshop-media.js'),'utf8');
function test({remember=false,blocked=false,hash='#ai'}={}){
 const els=new Map(),listeners={},storage=new Map();if(remember)storage.set('boost-workshop-welcome-private-v1','yes');
 class Element{constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.hidden=false;this.textContent='';}
 set id(v){this._id=v;els.set(v,this)}get id(){return this._id}set innerHTML(v){this.html=v;for(const m of v.matchAll(/id="([^"]+)"/g)){const node=new Element('node');node.id=m[1]}}append(...x){this.children.push(...x)}appendChild(x){this.append(x)}prepend(x){this.children.unshift(x)}setAttribute(k,v){this.attrs[k]=v}removeAttribute(k){delete this.attrs[k]}focus(){}addEventListener(k,f){this.handlers[k]=f}}
 const root=new Element('html'),head=new Element('head'),body=new Element('body'),top=new Element('header'),hero=new Element('h1');body.append(top,hero);
 const doc={documentElement:root,head,body,title:'Original Workshop Page',readyState:'complete',createElement:n=>new Element(n),getElementById:id=>els.get(id),querySelector:s=>s==='.shell .top'?top:s==='.shell .hero h1'?hero:null};
 const win={scrollTo(){},addEventListener:(k,f)=>listeners[k]=f};
 const ctx=vm.createContext({document:doc,window:win,location:{hash},sessionStorage:{getItem:k=>{if(blocked)throw Error('blocked');return storage.get(k)},setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}}});
 vm.runInContext(code,ctx);
 const door=els.get('boostWorkshopDoor'),continueBtn=els.get('boostWorkshopContinue'),selected=els.get('boostWorkshopRequested'),back=top.children.find(x=>x.className==='bwd-return');
 assert(door&&continueBtn&&back);
 assert.equal(win.BOOST_WORKSHOP_MEDIA.ai.id,'s5JwCiB6dR4');
 assert.equal(door.hidden,remember);
 if(!remember){assert.equal(root.attrs['data-boost-workshop-door'],'open');assert.equal(selected.textContent,hash==='#ai'?'AI & You':hash==='#job'?'48-Hour Job Search':'Choose any of the seven workshops');continueBtn.handlers.click();assert.equal(root.attrs['data-boost-workshop-door'],undefined);assert(door.hidden);}
 assert.equal(doc.title,'Original Workshop Page');assert.equal(ctx.location.hash,hash);
 if(!blocked&&!remember)assert.equal(storage.get('boost-workshop-welcome-private-v1'),'yes');
 back.handlers.click();assert.equal(root.attrs['data-boost-workshop-door'],'open');assert(!door.hidden);
 ctx.location.hash='#job';listeners.hashchange();assert.equal(selected.textContent,'48-Hour Job Search');continueBtn.handlers.click();assert(door.hidden);assert.equal(root.attrs['data-boost-workshop-door'],undefined);
 assert(!('fetch' in ctx));return 'pass';
}
for(const opt of [{},{remember:true},{blocked:true},{hash:'#job'},{hash:'#invalid'}])console.log(test(opt),JSON.stringify(opt));
