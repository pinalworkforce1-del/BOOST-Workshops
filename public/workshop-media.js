// Workshop/video assignments confirmed by workshop owner, 2026-12-11.
window.BOOST_WORKSHOP_MEDIA = Object.freeze({
  job: {kind: "youtube", id: "d-koN72JJ_k"},
  career: {kind: "youtube", id: "75xtCjWfPu0"},
  apply: {kind: "youtube", id: "hq2rCQ4U360"},
  skills: {kind: "youtube", id: "FDwNk0fGBik"},
  money: {kind: "youtube", id: "qTUrYTrDaSk"},
  discover: {kind: "youtube", id: "XkToROpCEFg"},
  ai: {kind: "youtube", id: "s5JwCiB6dR4"}
});


// Opt-in Pinal workshop welcome, separate from participant accounts.
(function(){
  'use strict';
  const KEY='boost-workshop-welcome-v2';
  const root=document.documentElement;
  const catalog={job:'48-Hour Job Search',career:'Navigating Your Career',apply:'Apply Smarter, Not More',skills:'Skills That Drive Your Career',money:'Money Skills Nobody Taught You',discover:'Discover Your Career',ai:'AI & You'};
  let dismissed=false;
  try{dismissed=sessionStorage.getItem(KEY)==='yes';}catch(_){}
  const style=document.createElement('style');
  style.id='boost-workshop-door-css';
  style.textContent=
    'html[data-boost-workshop-door="open"] body> :not(#boostWorkshopDoor):not(script):not(style){display:none!important}'+
    '#boostWorkshopDoor[hidden]{display:none!important}'+
    '#boostWorkshopDoor{min-height:100vh;color:#eef7fb;background:radial-gradient(ellipse at 8% 0,#205162 0,transparent 46%),#0b1c28;font:15px/1.5 Arial,Helvetica,sans-serif}'+
    '#boostWorkshopDoor *{box-sizing:border-box}'+
    '#boostWorkshopDoor .bwd-shell{max-width:1220px;margin:auto;padding:0 32px}'+
    '#boostWorkshopDoor .bwd-header{height:80px;display:flex;justify-content:space-between;align-items:center;gap:20px;border-bottom:1px solid #355167}'+
    '#boostWorkshopDoor .bwd-brand{font-size:27px;color:#25bcda;font-weight:900;letter-spacing:2px;line-height:1}'+
    '#boostWorkshopDoor .bwd-brand small{display:block;color:#c0d4df;font-size:10px;letter-spacing:2px;margin-top:7px}'+
    '#boostWorkshopDoor .bwd-header a{font-size:13px;text-decoration:none;color:#b6d9e7;font-weight:bold}'+
    '#boostWorkshopDoor .bwd-entry{display:grid;grid-template-columns:1.08fr .92fr;gap:76px;align-items:center;min-height:calc(100vh - 145px);padding:48px 0 58px}'+
    '#boostWorkshopDoor .bwd-eyebrow{color:#82def0;font-size:12px;font-weight:850;letter-spacing:.12em;text-transform:uppercase;margin:0 0 12px}'+
    '#boostWorkshopDoor h1{font-size:clamp(40px,5vw,67px);line-height:1.02;letter-spacing:-2px;max-width:600px;margin:0 0 20px;color:#eef7fb}'+
    '#boostWorkshopDoor h1 em{font-style:normal;color:#65d5e8}'+
    '#boostWorkshopDoor .bwd-lead{color:#bed2de;max-width:500px;font-size:18px;margin:0 0 24px;line-height:1.65}'+
    '#boostWorkshopDoor .bwd-benefits{list-style:none;padding:0;margin:28px 0 0;display:grid;gap:12px;color:#e1eef5}'+
    '#boostWorkshopDoor .bwd-benefits li{display:flex;gap:11px;align-items:center}'+
    '#boostWorkshopDoor .bwd-check{width:24px;height:24px;display:grid;place-items:center;border-radius:50%;background:#28493c;color:#a3e3ab;font-weight:900;flex:none}'+
    '#boostWorkshopDoor .bwd-card{background:#112d3e;border:1px solid #3a596b;box-shadow:0 25px 65px #06131e88;border-radius:20px;padding:32px;max-width:510px;width:100%;justify-self:end}'+
    '#boostWorkshopDoor .bwd-card h2{font-size:26px;line-height:1.2;margin:0 0 10px;letter-spacing:-.5px;color:#eef7fb}'+
    '#boostWorkshopDoor .bwd-intro{color:#b8cbd7;font-size:15px;margin:0 0 22px;line-height:1.6}'+
    '#boostWorkshopDoor .bwd-selected{background:#0a202e;border:1px solid #456476;border-radius:10px;padding:16px;margin:20px 0;color:#cfe5ef}'+
    '#boostWorkshopDoor .bwd-selected small{display:block;color:#94b3c1;font-size:12px;margin-bottom:4px}'+
    '#boostWorkshopDoor .bwd-selected strong{font-size:18px;color:#eef7fb}'+
    '#boostWorkshopDoor .bwd-btn{display:block;width:100%;border:0;border-radius:8px;padding:14px 15px;font:800 15px Arial,Helvetica,sans-serif;background:#25bcda;color:#0c2834;cursor:pointer}'+
    '#boostWorkshopDoor .bwd-btn:hover{background:#81e1ed}'+
    '#boostWorkshopDoor .bwd-btn:focus-visible,#boostWorkshopDoor a:focus-visible{outline:3px solid #f4ad3d;outline-offset:3px}'+
    '#boostWorkshopDoor .bwd-privacy{font-size:13px;line-height:1.6;background:#0c2432;border-left:3px solid #64bbcd;border-radius:6px;padding:13px 14px;margin:20px 0 0;color:#b8d1db}'+
    '#boostWorkshopDoor .bwd-privacy strong{color:#d2eff6}'+
    '#boostWorkshopDoor .bwd-footer{border-top:1px solid #355167;padding:18px 0 25px;color:#99b5c4;font-size:12px}'+
    '.bwd-return{background:transparent;color:#a8dce7;border:1px solid #476777;border-radius:7px;padding:8px 11px;font:700 12px Arial,Helvetica,sans-serif;cursor:pointer;white-space:nowrap}.bwd-return:hover{background:#183b4d}'+
    '@media(max-width:850px){#boostWorkshopDoor .bwd-entry{grid-template-columns:1fr;gap:28px;min-height:auto;padding:32px 0 38px}#boostWorkshopDoor .bwd-card{max-width:none;justify-self:stretch}#boostWorkshopDoor h1{max-width:650px;font-size:45px}#boostWorkshopDoor .bwd-lead{max-width:620px}#boostWorkshopDoor .bwd-benefits{margin:20px 0 8px}}'+
    '@media(max-width:520px){#boostWorkshopDoor .bwd-shell{padding:0 16px}#boostWorkshopDoor .bwd-header{height:65px}#boostWorkshopDoor .bwd-header a{font-size:12px}#boostWorkshopDoor .bwd-card{padding:22px}#boostWorkshopDoor h1{font-size:38px}#boostWorkshopDoor .bwd-lead{font-size:16px}.bwd-return{font-size:10px;padding:7px}.top{flex-wrap:wrap;gap:8px}}';

  style.textContent+=
    '#boostWorkshopDoor .bwd-field{display:grid;gap:5px;margin:0 0 12px}'+
    '#boostWorkshopDoor .bwd-field label{font-size:13px;font-weight:750}'+
    '#boostWorkshopDoor .bwd-field input,#boostWorkshopDoor .bwd-field select{background:#0a202e;color:#f2f8fa;border:1px solid #456476;padding:11px 12px;border-radius:8px;width:100%;font:inherit}'+
    '#boostWorkshopDoor .bwd-field input::placeholder{color:#9bb0bd}'+
    '#boostWorkshopDoor .bwd-field input:disabled{opacity:.5}'+
    '#boostWorkshopDoor .bwd-consent{display:flex;gap:9px;align-items:flex-start;font-size:13px;color:#d5e5ee;margin:14px 0}'+
    '#boostWorkshopDoor .bwd-consent input{width:17px;height:17px;margin:3px 0 0;accent-color:#25bcda;flex:none}'+
    '#boostWorkshopDoor .bwd-btn:disabled{opacity:.45;cursor:default}'+
    '#boostWorkshopDoor .bwd-alternate{background:#234354;border:1px solid #4b6878;color:#e3f0f5;margin-top:10px}'+
    '#boostWorkshopDoor .bwd-alternate:hover{background:#30576a;color:#fff}'+
    '#boostWorkshopDoor .bwd-privacy{margin:10px 0 12px;font-size:12px}'+
    '#boostWorkshopDoor .bwd-msg{color:#ffca7d;font-size:12px;margin:9px 0;min-height:0}'+
    '#boostWorkshopDoor .bwd-checkmount{margin-top:10px;overflow:auto}'+
    '#boostWorkshopDoor .bwd-loading{font-size:12px;color:#b8d1db;margin-bottom:9px}'+
    '.bwd-sharing-indicator{font:700 11px Arial,Helvetica,sans-serif;color:#a4dfb0;background:#143a39;border:1px solid #456e61;border-radius:6px;padding:7px 9px;white-space:normal}';
  document.head.appendChild(style);
  const SKEY='boost-workshop-engagement-session-v1';
  const PRIVACY='pinal-workshops-v1';
  const get=id=>document.getElementById(id);
  const validSession=s=>s&&typeof s.session==='string'&&/^[a-f0-9]{64}$/.test(s.session)&&Date.parse(s.expires_at)>Date.now();
  let shared=null;
  try{const s=JSON.parse(sessionStorage.getItem(SKEY)||'null');if(validSession(s))shared=s;else sessionStorage.removeItem(SKEY);}catch(_){}
  if(!dismissed)root.setAttribute('data-boost-workshop-door','open');
  const originalTitle=document.title;
  let door,returnButton,indicator,selected,form,area,name,email,consent,submit,privateBtn,resumeBtn,resumeBox,checkMount,msg,loading;
  let siteKey=null,widget=null,challenge='',turnstilePromise=null,busy=false,accessStatus=null,openingVersion=0;
  let currentVisit=null,lastInteraction=Date.now(),lastTick=Date.now(),serial=Promise.resolve(),pendingSeconds=0;
  const requested=()=>catalog[location.hash.slice(1)]||'Choose any of the seven workshops';
  const remember=()=>{try{sessionStorage.setItem(KEY,'yes')}catch(_){}};
  function saveSession(s){shared=validSession(s)?s:null;try{if(shared)sessionStorage.setItem(SKEY,JSON.stringify(shared));else sessionStorage.removeItem(SKEY)}catch(_){}}
  function setIndicator(text){if(indicator){indicator.hidden=!text;indicator.textContent=text||''}}
  async function api(path,data){const r=await fetch('/api/workshop-access/'+path,{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(20000)});const x=await r.json();return {status:r.status,...x}}
  function stopTracking(){currentVisit=null;pendingSeconds=0;lastTick=Date.now();}
  function clearSharing(revoke){const prior=shared;stopTracking();saveSession(null);setIndicator('');if(revoke&&prior)api('event',{action:'revoke',session:prior.session}).catch(()=>{})}
  function queuedEvent(token,body){
    const task=serial.catch(()=>{}).then(async()=>{
      try{const r=await api('event',{...body,session:token});if((r.expired||r.status===401)&&shared?.session===token){clearSharing(false);setIndicator('Sharing expired • browsing privately');}return r;}catch{return {status:503}}
    });
    serial=task;return task;
  }
  function trackingAllowed(){return validSession(shared)&&door?.hidden===true;}
  function activeWorkshop(){const slug=document.querySelector('[data-nav][aria-current="true"]')?.dataset?.nav;return catalog[slug]?slug:null;}
  function openVisit(v){if(!v||v.sending||v.ready)return;v.sending=true;queuedEvent(v.token,{action:'open',visit_id:v.id,workshop:v.slug}).then(r=>{v.sending=false;v.ready=r.status===200&&r.ok===true;if(currentVisit===v&&shared?.session===v.token)setIndicator(v.ready?'Sharing enabled • Pinal County':'Sharing temporarily paused');});}
  function syncWorkshop(){
    if(!trackingAllowed())return;
    const slug=activeWorkshop();if(!slug)return;
    if(currentVisit?.slug===slug){openVisit(currentVisit);return;}
    pendingSeconds=0;lastTick=Date.now();
    currentVisit={slug,id:crypto.randomUUID(),token:shared.session,ready:false,sending:false};openVisit(currentVisit);
  }
  function isEngaged(){
    if(document.hidden||!document.hasFocus())return false;
    if(Date.now()-lastInteraction<=120000)return true;
    return Array.from(document.querySelectorAll('.activity:not([hidden]) video')).some(v=>!v.paused&&!v.ended);
  }
  function tick(){
    const now=Date.now(),elapsed=Math.min(10,Math.max(0,(now-lastTick)/1000));lastTick=now;
    if(shared&&!validSession(shared)){clearSharing(false);setIndicator('Sharing expired • browsing privately');return;}
    if(!trackingAllowed())return;
    syncWorkshop();
    const v=currentVisit;if(!v?.ready||!isEngaged()){pendingSeconds=0;return;}
    pendingSeconds+=elapsed;
    if(pendingSeconds>=15&&!v.pulsing){
      const seconds=Math.min(20,Math.floor(pendingSeconds));pendingSeconds=0;v.pulsing=true;
      queuedEvent(v.token,{action:'pulse',visit_id:v.id,seconds}).then(r=>{v.pulsing=false;if(currentVisit===v&&shared?.session===v.token)setIndicator(r.status===200?'Sharing enabled • Pinal County':'Sharing temporarily paused')});
    }
  }
  function unmountChallenge(){challenge='';if(widget!==null){try{window.turnstile?.remove(widget)}catch(_){}widget=null;}if(checkMount)checkMount.replaceChildren();}
  function loadTurnstile(){
    if(window.turnstile?.render)return Promise.resolve(window.turnstile);
    if(turnstilePromise)return turnstilePromise;
    turnstilePromise=new Promise((resolve,reject)=>{
      const tag=document.createElement('script'),callback='boostWorkshopTurnstileReady';let timer;
      const fail=()=>{clearTimeout(timer);delete window[callback];tag.remove();reject(Error('Visitor verification unavailable. Continue privately if needed.'))};
      window[callback]=()=>{if(!window.turnstile?.render){fail();return;}clearTimeout(timer);delete window[callback];resolve(window.turnstile)};
      tag.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload='+callback;tag.async=true;tag.onerror=fail;timer=setTimeout(fail,12000);document.head.append(tag);
    }).catch(e=>{turnstilePromise=null;throw e});return turnstilePromise;
  }
  function updateSubmit(){submit.disabled=busy||!siteKey||area.value!=='pinal'||!consent.checked||!challenge;privateBtn.disabled=busy;}
  function syncArea(){
    const eligible=area.value==='pinal';
    name.disabled=email.disabled=consent.disabled=!eligible;
    name.required=email.required=eligible;consent.required=eligible;
    if(!eligible){name.value=email.value='';consent.checked=false;unmountChallenge();msg.textContent=area.value?'The Pinal pilot does not track visitors from other areas. Continue privately.':'';}
    else msg.textContent='';
    updateSubmit();
  }
  async function mountChallenge(){
    if(!consent.checked||area.value!=='pinal'||!siteKey||door.hidden){unmountChallenge();updateSubmit();return}
    if(widget!==null)return;
    try{const ts=await loadTurnstile();if(!consent.checked||door.hidden||area.value!=='pinal'||widget!==null)return;
      widget=ts.render(checkMount,{sitekey:siteKey,action:'workshop_access',theme:'dark',callback:t=>{if(door.hidden||!consent.checked||area.value!=='pinal')return;challenge=t;msg.textContent='';updateSubmit()},'expired-callback':()=>{challenge='';msg.textContent='Visitor verification expired. Please verify again.';updateSubmit()},'error-callback':()=>{challenge='';msg.textContent='Visitor verification failed. Continue privately if needed.';updateSubmit()}});
    }catch(e){msg.textContent=e.message;updateSubmit()}
  }
  function resetForm(){form.reset();unmountChallenge();msg.textContent='';syncArea();}
  function closeDoor(mode){
    if(mode==='private')clearSharing(true);
    remember();dismissed=true;root.removeAttribute('data-boost-workshop-door');door.hidden=true;document.title=originalTitle;
    resetForm();setIndicator(validSession(shared)?'Sharing enabled • Pinal County':'');
    lastInteraction=Date.now();lastTick=lastInteraction;stopTracking();syncWorkshop();
    window.scrollTo(0,0);const target=document.querySelector('.shell .hero h1');if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true})}
  }
  async function loadStatus(version){
    loading.hidden=false;loading.textContent='Checking optional visitor sharing…';
    try{const r=await fetch('/api/workshop-access/status',{cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(8000)});const x=await r.json();if(version!==openingVersion||door.hidden)return;siteKey=r.ok&&x.enabled&&typeof x.siteKey==='string'?x.siteKey:null;accessStatus=!!siteKey;
      loading.hidden=!!siteKey;loading.textContent=siteKey?'':'Optional sharing is unavailable right now. You can still explore privately.';
    }catch{if(version!==openingVersion||door.hidden)return;siteKey=null;accessStatus=false;loading.hidden=false;loading.textContent='Optional sharing is unavailable right now. You can still explore privately.'}
    if(version!==openingVersion||door.hidden)return;
    if(!validSession(shared)){form.hidden=!siteKey;resetForm();}
  }
  function openDoor(){
    stopTracking();door.hidden=false;root.setAttribute('data-boost-workshop-door','open');selected.textContent=requested();document.title='Welcome to BOOST Workshops';window.scrollTo(0,0);
    if(shared&&!validSession(shared))clearSharing(false);
    const already=validSession(shared);form.hidden=already||!siteKey;resumeBox.hidden=!already;privateBtn.disabled=false;loading.hidden=already;resetForm();
    if(!already)loadStatus(++openingVersion);else openingVersion++;
    get('boostWorkshopWelcomeTitle').focus({preventScroll:true});
  }
  async function share(e){
    e.preventDefault();if(busy||!siteKey||area.value!=='pinal'||!consent.checked||!challenge||!form.reportValidity())return;
    const nameValue=name.value.trim(),emailValue=email.value.trim().toLowerCase();if(!nameValue){msg.textContent='Enter your full name.';return;}
    busy=true;msg.textContent='Opening workshops…';updateSubmit();
    try{
      const r=await api('register',{name:nameValue,email:emailValue,area:'pinal',consent:true,privacy_version:PRIVACY,token:challenge});
      if(r.status!==200||!validSession(r))throw Error(r.error||'Sharing could not be enabled. Continue privately if needed.');
      saveSession({session:r.session,expires_at:r.expires_at});busy=false;updateSubmit();closeDoor('shared');
    }catch(e){msg.textContent=e.message;challenge='';if(widget!==null)try{window.turnstile?.reset(widget)}catch(_){};busy=false;updateSubmit()}
  }
  function init(){
    try{
      door=document.createElement('main');door.id='boostWorkshopDoor';door.hidden=dismissed;
      door.innerHTML='<div class="bwd-shell"><header class="bwd-header"><div class="bwd-brand">BOOST<small>CAREER &amp; EMPLOYMENT WORKSHOPS</small></div><a href="https://pinal.boostpathways.org/">Explore BOOST pathways &rarr;</a></header><div class="bwd-entry"><section><p class="bwd-eyebrow">Your next step starts here</p><h1 id="boostWorkshopWelcomeTitle" tabindex="-1">Welcome to <em>BOOST Workshops.</em></h1><p class="bwd-lead">Explore free, self-paced career development workshops. Build your skills, explore what&rsquo;s possible, and take your next step with confidence.</p><ul class="bwd-benefits"><li><span class="bwd-check" aria-hidden="true">&#10003;</span> Practical activities you can use right away</li><li><span class="bwd-check" aria-hidden="true">&#10003;</span> Learn at your own pace, on your own time</li><li><span class="bwd-check" aria-hidden="true">&#10003;</span> No program enrollment or account required</li></ul></section><section class="bwd-card" aria-labelledby="boostWorkshopDoorTitle"><h2 id="boostWorkshopDoorTitle">Let&rsquo;s get started</h2><p class="bwd-intro">Share a little about yourself, or explore without sharing.</p><div class="bwd-selected"><small>Start with</small><strong id="boostWorkshopRequested"></strong></div><p id="boostWorkshopLoading" class="bwd-loading" role="status"></p><div id="boostWorkshopResumeBox" hidden><p class="bwd-intro">You chose to share workshop engagement this session.</p><button type="button" class="bwd-btn" id="boostWorkshopResume">Continue sharing &rarr;</button></div><form id="boostWorkshopForm" autocomplete="off" hidden><div class="bwd-field"><label for="boostWorkshopArea">Your workforce area</label><select id="boostWorkshopArea" required><option value="">Select your area</option><option value="pinal">Pinal County, Arizona</option><option value="coconino">Coconino County, Arizona</option><option value="neaz">Northeastern Arizona</option><option value="enm">Eastern New Mexico</option><option value="other">Other / not sure</option></select></div><div class="bwd-field"><label for="boostWorkshopName">Full name</label><input id="boostWorkshopName" maxlength="100" autocomplete="name" placeholder="Enter your name" disabled></div><div class="bwd-field"><label for="boostWorkshopEmail">Email address</label><input id="boostWorkshopEmail" maxlength="254" type="email" autocomplete="email" placeholder="Enter your email" disabled></div><div class="bwd-privacy"><strong>How your information is used:</strong> Authorized Pinal workforce staff can see your name, email, workforce area, workshops visited, visit dates and estimated active time. This helps understand workshop use. Visitor records are separate from WIOA enrollment and TalentSync and are deleted 180 days after your last visit. No automatic outreach. Email is self-reported. You can stop future tracking by returning to this screen and continuing privately.</div><label class="bwd-consent"><input type="checkbox" id="boostWorkshopConsent" disabled><span>I understand and choose to share this information.</span></label><div class="bwd-checkmount" id="boostWorkshopCheck"></div><div class="bwd-msg" id="boostWorkshopMsg" role="status" aria-live="polite"></div><button class="bwd-btn" id="boostWorkshopSubmit" type="submit" disabled>Explore Workshops &rarr;</button></form><button class="bwd-btn bwd-alternate" id="boostWorkshopContinue" type="button">Continue without sharing</button><p class="bwd-privacy">Private access creates no named visitor or engagement record. Videos and Guest Rosie retain their own privacy notices.</p></section></div><footer class="bwd-footer">BOOST Workshops &middot; Free, self-paced learning. No enrollment required.</footer></div>';
      document.body.prepend(door);
      selected=get('boostWorkshopRequested');form=get('boostWorkshopForm');area=get('boostWorkshopArea');name=get('boostWorkshopName');email=get('boostWorkshopEmail');consent=get('boostWorkshopConsent');submit=get('boostWorkshopSubmit');privateBtn=get('boostWorkshopContinue');resumeBtn=get('boostWorkshopResume');resumeBox=get('boostWorkshopResumeBox');checkMount=get('boostWorkshopCheck');msg=get('boostWorkshopMsg');loading=get('boostWorkshopLoading');
      privateBtn.onclick=()=>closeDoor('private');resumeBtn.onclick=()=>closeDoor('shared');form.addEventListener('submit',share);area.addEventListener('change',syncArea);consent.addEventListener('change',()=>{mountChallenge();updateSubmit()});
      const header=document.querySelector('.shell .top');
      if(header){indicator=document.createElement('span');indicator.className='bwd-sharing-indicator';indicator.hidden=true;indicator.setAttribute('role','status');header.append(indicator);returnButton=document.createElement('button');returnButton.className='bwd-return';returnButton.type='button';returnButton.textContent='Workshop welcome';returnButton.addEventListener('click',openDoor);header.append(returnButton);}
      if(!dismissed)openDoor();else if(validSession(shared)){setIndicator('Sharing enabled • Pinal County');syncWorkshop();}
      window.addEventListener('hashchange',()=>{if(!door.hidden)selected.textContent=requested();else queueMicrotask(syncWorkshop)});
      document.addEventListener('click',e=>{if(e.target.closest?.('[data-nav]'))queueMicrotask(syncWorkshop)});
      for(const event of ['pointerdown','keydown','touchstart','scroll'])document.addEventListener(event,()=>{if(door.hidden)lastInteraction=Date.now()},{passive:true,capture:true});
      document.addEventListener('visibilitychange',()=>{lastTick=Date.now();pendingSeconds=0});
      window.addEventListener('blur',()=>{lastTick=Date.now();pendingSeconds=0});window.addEventListener('focus',()=>{lastTick=Date.now()});
      setInterval(tick,10000);
    }catch(_){stopTracking();root.removeAttribute('data-boost-workshop-door');if(door)door.hidden=true;}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
