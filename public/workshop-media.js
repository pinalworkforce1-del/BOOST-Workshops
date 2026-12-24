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


// Workshop welcome door: public access only while the visitor-data policy is pending.
// No personal data, analytics, or participant records are created by this component.
// The session marker remembers only that this tab has dismissed the welcome screen.
(function(){
  'use strict';
  const KEY='boost-workshop-welcome-private-v1';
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
  document.head.appendChild(style);
  if(!dismissed)root.setAttribute('data-boost-workshop-door','open');
  const originalTitle=document.title;
  let door,returnButton,continueButton,selected;
  const markPrivate=()=>{try{sessionStorage.setItem(KEY,'yes');}catch(_){}};
  const requested=()=>catalog[location.hash.slice(1)]||'Choose any of the seven workshops';
  function closeDoor(){
    markPrivate();dismissed=true;
    root.removeAttribute('data-boost-workshop-door');door.hidden=true;
    document.title=originalTitle;
    window.scrollTo(0,0);
    const target=document.querySelector('.shell .hero h1');
    if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}
  }
  function openDoor(){
    door.hidden=false;root.setAttribute('data-boost-workshop-door','open');
    selected.textContent=requested();document.title='Welcome to BOOST Workshops';
    window.scrollTo(0,0);
    document.getElementById('boostWorkshopWelcomeTitle').focus({preventScroll:true});
  }
  function init(){
    try{
      door=document.createElement('main');door.id='boostWorkshopDoor';door.hidden=dismissed;
      door.innerHTML='<div class="bwd-shell"><header class="bwd-header"><div class="bwd-brand">BOOST<small>CAREER &amp; EMPLOYMENT WORKSHOPS</small></div><a href="https://pinal.boostpathways.org/">Explore BOOST pathways &rarr;</a></header><div class="bwd-entry"><section><p class="bwd-eyebrow">Your next step starts here</p><h1 id="boostWorkshopWelcomeTitle" tabindex="-1">Welcome to <em>BOOST Workshops.</em></h1><p class="bwd-lead">Explore free, self-paced career development workshops. Build your skills, explore what&rsquo;s possible, and take your next step with confidence.</p><ul class="bwd-benefits"><li><span class="bwd-check" aria-hidden="true">&#10003;</span> Practical activities you can use right away</li><li><span class="bwd-check" aria-hidden="true">&#10003;</span> Learn at your own pace, on your own time</li><li><span class="bwd-check" aria-hidden="true">&#10003;</span> No program enrollment or account required</li></ul></section><section class="bwd-card" aria-labelledby="boostWorkshopDoorTitle"><h2 id="boostWorkshopDoorTitle">Let&rsquo;s get started</h2><p class="bwd-intro">Explore all seven workshops for free, without sharing your name or email.</p><div class="bwd-selected"><small>Start with</small><strong id="boostWorkshopRequested"></strong></div><button class="bwd-btn" id="boostWorkshopContinue" type="button">Explore Workshops &rarr;</button><div class="bwd-privacy"><strong>Continue without sharing.</strong><br>This access door does not collect your name, email or workshop engagement. Optional visitor sharing is not yet enabled. Videos and Guest Rosie retain their existing privacy notices.</div></section></div><footer class="bwd-footer">BOOST Workshops &middot; Free, self-paced learning. No enrollment required.</footer></div>';
      document.body.prepend(door);
      continueButton=document.getElementById('boostWorkshopContinue');selected=document.getElementById('boostWorkshopRequested');
      continueButton.addEventListener('click',closeDoor);
      const header=document.querySelector('.shell .top');
      if(header){returnButton=document.createElement('button');returnButton.className='bwd-return';returnButton.type='button';returnButton.textContent='Workshop welcome';returnButton.addEventListener('click',openDoor);header.append(returnButton);}
      if(!dismissed)openDoor();
      window.addEventListener('hashchange',()=>{if(!door.hidden)selected.textContent=requested();});
    }catch(_){root.removeAttribute('data-boost-workshop-door');if(door)door.hidden=true;}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
