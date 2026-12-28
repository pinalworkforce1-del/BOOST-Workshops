(() => {
'use strict';
const PARENT=new URLSearchParams(location.search).get('area')==='northern'?'https://northern.boostpathways.org':'https://pinal.boostpathways.org',workshop=location.pathname.includes('resume-101')?'resume':location.pathname.includes('interviews-101')?'interviews':location.pathname.includes('soft-skills-101')?'soft-skills':null;
if(!workshop||!window.opener||new URLSearchParams(location.search).get('assigned')!=='1')return;
const total=workshop==='resume'?7:workshop==='interviews'?8:7,max=(1<<total)-1;
let connected=false,mask=0,completed=false,finishPending=false,banner,status,finish,interaction=Date.now(),readyTimer=null;
function send(body){try{if(window.opener&&!window.opener.closed)window.opener.postMessage({workshop,...body},PARENT)}catch{}}
function view(){let i=Array.from(document.querySelectorAll('[data-section]')).findIndex(s=>!s.hidden);if(i>=0)mask|=1<<i}
function update(){if(!banner)return;const count=mask.toString(2).replace(/0/g,'').length;finish.disabled=!connected||finishPending||completed||mask!==max;finish.textContent=completed?'Workshop completed':'Mark workshop complete';status.textContent=completed?'Completed · saved to BOOST':connected?count+' of '+total+' sections explored · progress saves to BOOST':'BOOST connection unavailable. Reopen from your BOOST dashboard.'}
function transmit(complete=false,pulse=false){if(!connected)return;view();send({type:'boost-assigned-progress',mask,complete,pulse})}
function mount(){if(banner)return;banner=document.createElement('aside');banner.style.cssText='position:sticky;top:0;z-index:40;background:#123746;color:#f1f9ff;padding:12px 16px;border-bottom:1px solid #5fb5c6;display:flex;gap:12px;flex-wrap:wrap;align-items:center';const name=document.createElement('strong');name.textContent='Assigned workshop';status=document.createElement('span');status.setAttribute('role','status');finish=document.createElement('button');finish.className='btn primary';finish.type='button';finish.onclick=()=>{if(finish.disabled)return;finishPending=true;update();transmit(true)};const back=document.createElement('button');back.className='btn';back.type='button';back.textContent='Return to BOOST';back.onclick=()=>{try{window.opener.focus()}catch{};window.close()};banner.append(name,status,finish,back);document.body.prepend(banner);update()}
window.addEventListener('message',e=>{
 if(e.origin!==PARENT||e.source!==window.opener||!e.data)return;
 const d=e.data;if(d.type==='boost-assigned-disconnected'){connected=false;finishPending=false;update();return}
 if(d.workshop!==workshop)return;
 if(d.type==='boost-assigned-init'){if(connected)return;connected=true;clearInterval(readyTimer);mask|=Number(d.mask)||0;completed=!!d.completed;mount();window.dispatchEvent(new CustomEvent('boost-assigned-restore',{detail:{mask}}));view();update();transmit();return}
 if(d.type==='boost-assigned-saved'){mask|=Number(d.mask)||0;completed=!!d.completed;finishPending=false;update();return}
 if(d.type==='boost-assigned-error'){finishPending=false;update();status.textContent=d.message||'Save not confirmed. Try again.'}
});
function start(){send({type:'boost-assigned-ready'});readyTimer=setInterval(()=>{if(!connected)send({type:'boost-assigned-ready'})},750);setTimeout(()=>{clearInterval(readyTimer);if(!connected)mount()},12000);
 for(const p of document.querySelectorAll('[data-section]'))new MutationObserver(()=>{if(!connected)return;const before=mask;view();if(before!==mask){update();transmit()}}).observe(p,{attributes:true,attributeFilter:['hidden']});
 for(const e of ['pointerdown','keydown','scroll','touchstart'])window.addEventListener(e,()=>{interaction=Date.now()},{passive:true});
 setInterval(()=>{if(!connected)return;if(!window.opener||window.opener.closed){connected=false;update();return}if(document.visibilityState==='visible'&&(Date.now()-interaction<60000||Array.from(document.querySelectorAll('video')).some(v=>!v.paused&&!v.ended)))transmit(false,true)},15000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
