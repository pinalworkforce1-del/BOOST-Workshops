/* Guest Rosie: explicit first-turn consent, short-lived workshop conversation sessions; no automatic messages. */
(() => {
"use strict";
const state={enabled:false,siteKey:null,busy:false,transcriptionEnabled:false};
let scriptPromise=null;
const sessions=new Map();
function hasSession(workshop){const s=sessions.get(workshop);if(s&&s.expires>Date.now())return true;sessions.delete(workshop);return false;}
function clearSession(workshop){sessions.delete(workshop);updateLabels();}
function rememberSession(workshop,data){if(typeof data.session==="string"&&Number.isFinite(data.sessionExpires))sessions.set(workshop,{token:data.session,expires:data.sessionExpires});else sessions.delete(workshop);}
async function followup(workshop,prompt){
  const s=sessions.get(workshop);
  const response=await fetch("/api/public-rosie",{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"Content-Type":"application/json"},body:JSON.stringify({workshop,mode:"coach",prompt,session:s.token,consent:true}),signal:AbortSignal.timeout(50000)});
  const data=await response.json().catch(()=>({}));
  if(response.status===401&&data.code==="session_expired"){sessions.delete(workshop);return null;}
  if(!response.ok||typeof data.answer!=="string"||!data.answer.trim())throw Error(typeof data.error==="string"?data.error:"Rosie is temporarily unavailable.");
  rememberSession(workshop,data);return {answer:data.answer,prompt,incomplete:data.incomplete===true};
}
function status(){
  return fetch("/api/public-rosie/status",{cache:"no-store",credentials:"same-origin",signal:AbortSignal.timeout(5000)})
    .then(r=>r.ok?r.json():null).then(data=>{
      state.enabled=data?.enabled===true&&typeof data.siteKey==="string"&&data.siteKey.length>0;
      state.siteKey=state.enabled?data.siteKey:null;state.transcriptionEnabled=state.enabled&&data.transcriptionEnabled===true;updateLabels();return state.enabled;
    }).catch(()=>{state.enabled=false;state.siteKey=null;state.transcriptionEnabled=false;updateLabels();return false;});
}
function updateLabels(){
  document.querySelectorAll(".rosie-mode").forEach(el=>el.textContent=state.enabled?"Guest AI available":"Offline practice");
  document.querySelectorAll("[data-rosie]").forEach(el=>{const id=el.dataset.rosie,hasChat=!!document.getElementById("rosie-thread-"+id)?.childElementCount;el.textContent=state.enabled?(hasChat?"Send reply":"Ask Rosie"):"Prepare Rosie request";const panel=document.getElementById("rosie-"+id),notice=panel?.querySelector(".guest-ai-notice");if(notice)notice.dataset.consent=hasSession(id)?"active":"inactive";});
  document.querySelectorAll("#ai-interview-evaluate,#ai-bullet-evaluate").forEach(el=>el.textContent=state.enabled?"Get Rosie feedback":"Prepare Rosie evaluation");
  document.querySelectorAll(".guest-ai-notice").forEach(el=>el.textContent=state.enabled?
    (el.dataset.consent==="active"?"AI consent active for this conversation. Each reply is sent to OpenAI with limited recent context.":"Optional AI: review and approve your conversation before sending to OpenAI.")+" Do not enter private information. AI can make mistakes. No participant record access.":
    "Guest AI is currently unavailable. Practice and prepare a prompt without sending your work to an AI service.");
}
function turnstile(){
  if(scriptPromise)return scriptPromise;
  if(window.turnstile?.render)return Promise.resolve(window.turnstile);
  scriptPromise=new Promise((resolve,reject)=>{
    const tag=document.createElement("script");
    const callbackName="guestRosieTurnstileLoaded";
    const fail=message=>{
      clearTimeout(timeout);
      delete window[callbackName];
      tag.remove();
      reject(Error(message));
    };
    const timeout=setTimeout(()=>fail("Visitor verification could not load."),12000);
    window[callbackName]=()=>{
      if(typeof window.turnstile?.render!=="function"){
        fail("Visitor verification unavailable.");
        return;
      }
      clearTimeout(timeout);
      delete window[callbackName];
      resolve(window.turnstile);
    };
    tag.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload="+callbackName;
    tag.async=true;
    tag.onerror=()=>fail("Visitor verification unavailable.");
    document.head.append(tag);
  }).catch(e=>{scriptPromise=null;throw e});
  return scriptPromise;
}
const style=document.createElement("style");
style.textContent=".guest-consent{box-sizing:border-box;width:min(620px,94vw);max-height:90vh;overflow:auto;border:1px solid #395c70;border-radius:14px;background:#102838;color:#f2f7fa;padding:22px}.guest-consent::backdrop{background:#04101bcc}.guest-consent h2{margin:0 0 10px}.guest-consent p{color:#b6cbd7}.guest-consent textarea{display:block;width:100%;min-height:150px;max-height:35vh;margin:8px 0 15px;background:#091e2b;color:#f2f7fa;border:1px solid #395c70;border-radius:8px;padding:10px;font:inherit;resize:vertical}.guest-consent label{display:flex;gap:10px;align-items:flex-start}.guest-consent label input{margin-top:5px}.guest-consent .guest-check{margin:12px 0;min-height:70px;overflow:auto}.guest-consent .guest-status{min-height:22px;color:#ffca7d}.guest-consent .actions{display:flex;flex-wrap:wrap;gap:10px}.guest-consent button:disabled{opacity:.5;cursor:not-allowed}.guest-ai-output{white-space:pre-wrap;overflow-wrap:anywhere;background:#0b202e;border:1px solid #395c70;border-radius:10px;padding:14px;color:#f2f7fa;font:inherit}.guest-ai-notice{font-size:12px;color:#b6cbd7}";
document.head.append(style);
async function request({workshop,mode="coach",prompt,conversation=false}){
  if(state.busy)throw Error("Finish or close the current Rosie request first.");
  if(!state.enabled)return null;
  state.busy=true;
  try{
    const chat=conversation===true&&mode==="coach";
    if(chat&&hasSession(workshop)){const result=await followup(workshop,prompt);if(result)return result;}
    return await new Promise((resolve,reject)=>{
      const dialog=document.createElement("dialog");
      dialog.className="guest-consent";
      dialog.setAttribute("aria-labelledby","guest-consent-title");
      dialog.innerHTML='<h2 id="guest-consent-title">Review your request to Rosie</h2><p>Only the text below will be sent for this first request. Remove names, contact details, private records and confidential information. Your workshop inputs are not saved to a participant database. The AI provider may retain data under its API policies.</p><label for="guest-prompt">Request to send (you can redact details)</label><textarea id="guest-prompt" maxlength="6500"></textarea><label><input id="guest-consent-check" type="checkbox"> I reviewed this text and agree to send it for AI coaching.</label><div class="guest-check" id="guest-turnstile"></div><p class="guest-status" role="status" aria-live="polite"></p><div class="actions"><button class="btn" id="guest-cancel" type="button">Cancel</button><button class="btn primary" id="guest-send" type="button" disabled>Send to Rosie</button></div>';
      if(chat){
        dialog.querySelector("h2").textContent="Start or renew your conversation with Rosie";
        dialog.querySelector("p").textContent="Review the first message below. By agreeing, you allow messages you explicitly send in this conversation, plus limited recent conversation context, to be sent to OpenAI for AI coaching without another consent dialog. Remove personal and confidential information. Consent expires after 30 minutes of inactivity or two hours total. Start a new conversation or refresh to clear it. No participant record access. The AI provider may retain data under its API policies.";
        dialog.querySelector('label:has(#guest-consent-check)').lastChild.textContent=" I agree to AI coaching for this conversation, including sending my follow-up messages and limited recent context.";
      }
      document.body.append(dialog);
      const box=dialog.querySelector("#guest-prompt"),check=dialog.querySelector("#guest-consent-check"),send=dialog.querySelector("#guest-send"),cancel=dialog.querySelector("#guest-cancel"),msg=dialog.querySelector(".guest-status"),mount=dialog.querySelector("#guest-turnstile");
      const limit=workshop==="interviews"?20000:6500;box.maxLength=limit;box.value=String(prompt||"").slice(0,limit);
      if(String(prompt||"").length>limit)msg.textContent="The request exceeded the length limit and was shortened. Review it before sending.";
      let token="",widget=null,done=false,sending=false,api=null,controller=null;
      function sync(){send.disabled=sending||!token||!check.checked||!box.value.trim();}
      function finish(error,value){
        if(done)return;done=true;
        if(widget!==null)try{api?.remove(widget)}catch{}
        if(controller)controller.abort();
        dialog.close();dialog.remove();
        if(error)reject(error);else resolve(value);
      }
      dialog.addEventListener("cancel",e=>{e.preventDefault();finish(null,null)});
      cancel.onclick=()=>finish(null,null);
      check.onchange=sync;box.oninput=()=>{check.checked=false;sync()};
      send.onclick=async()=>{
        if(send.disabled)return;
        sending=true;sync();box.disabled=true;check.disabled=true;msg.textContent="Rosie is reviewing your request…";
        controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),50000);
        try{
          const response=await fetch("/api/public-rosie",{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"Content-Type":"application/json"},body:JSON.stringify({workshop,mode,prompt:box.value.trim(),token,consent:true,conversation:chat}),signal:controller.signal});
          const data=await response.json().catch(()=>({}));
          if(!response.ok||typeof data.answer!=="string"||!data.answer.trim())throw Error(typeof data.error==="string"?data.error:"Rosie is temporarily unavailable.");
          if(chat)rememberSession(workshop,data);
          finish(null,{answer:data.answer,prompt:box.value.trim(),incomplete:data.incomplete===true});
        }catch(e){if(!done){sending=false;box.disabled=false;check.disabled=false;check.checked=false;token="";msg.textContent=e.name==="AbortError"?"Request timed out. Try again or cancel.":e.message;try{api?.reset(widget)}catch{}sync()}}
        finally{clearTimeout(timeout);}
      };
      try{dialog.showModal()}catch(e){finish(e);return}
      turnstile().then(ts=>{
        if(done)return;api=ts;
        widget=ts.render(mount,{sitekey:state.siteKey,action:"guest_rosie",theme:"dark",callback:t=>{if(done)return;token=t;sync()},"expired-callback":()=>{token="";sync();msg.textContent="Visitor check expired. Please verify again."},"error-callback":()=>{token="";sync();msg.textContent="Visitor check failed. Cancel and try again."}});
      }).catch(e=>{if(!done)msg.textContent=e.message+" You can cancel and continue offline."});
    });
  }finally{state.busy=false;updateLabels()}
}
async function transcribe(audio){
 if(state.busy)throw Error("Finish or close the current Rosie request first.");
 if(!state.transcriptionEnabled)return null;
 if(!(audio instanceof Blob)||!audio.size||audio.size>3*1024*1024)throw Error("Select a recording under 3 MB, or type your answer.");
 state.busy=true;
 try{return await new Promise((resolve,reject)=>{
  const dialog=document.createElement("dialog");dialog.className="guest-consent";dialog.setAttribute("aria-labelledby","guest-audio-title");
  dialog.innerHTML='<h2 id="guest-audio-title">Transcribe your response</h2><p>Rosie can convert this recording to text. Listen first and avoid sharing names, contact information, patient details, or confidential information. Your audio will be sent to OpenAI for transcription; BOOST does not save audio or transcripts to participant records. The AI provider may retain data under its API policies. You can cancel and type instead.</p><audio controls preload="metadata" style="width:100%"></audio><label><input type="checkbox"> I agree to send this recording for AI transcription and understand the transcript will replace the current answer text.</label><div class="guest-check"></div><p class="guest-status" role="status" aria-live="polite"></p><div class="actions"><button class="btn" type="button" data-cancel>Cancel</button><button class="btn primary" type="button" data-send disabled>Transcribe recording</button></div>';
  document.body.append(dialog);
  const playback=dialog.querySelector("audio"),url=URL.createObjectURL(audio);playback.src=url;
  const check=dialog.querySelector("input"),send=dialog.querySelector("[data-send]"),cancel=dialog.querySelector("[data-cancel]"),msg=dialog.querySelector(".guest-status"),mount=dialog.querySelector(".guest-check");
  let token="",widget=null,api=null,done=false,sending=false,controller=null;
  function sync(){send.disabled=done||sending||!check.checked||!token}
  function finish(error,value){
   if(done)return;done=true;controller?.abort();playback.pause();URL.revokeObjectURL(url);
   if(widget!==null)try{api?.remove(widget)}catch{}
   dialog.close();dialog.remove();if(error)reject(error);else resolve(value)
  }
  check.onchange=sync;cancel.onclick=()=>finish(null,null);
  dialog.addEventListener("cancel",e=>{e.preventDefault();finish(null,null)});
  send.onclick=async()=>{
   if(send.disabled)return;sending=true;sync();playback.pause();check.disabled=true;msg.textContent="Transcribing your response…";
   controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),60000);
   try{
    const r=await fetch("/api/public-rosie/transcribe",{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"Content-Type":audio.type||"audio/webm","X-Rosie-Token":token,"X-Rosie-Consent":"true"},body:audio,signal:controller.signal});
    const data=await r.json().catch(()=>({}));
    if(!r.ok||typeof data.transcript!=="string"||!data.transcript.trim())throw Error(data.error||"Transcription unavailable.");
    finish(null,data);
   }catch(e){if(!done){sending=false;check.disabled=false;check.checked=false;token="";msg.textContent=e.name==="AbortError"?"Request timed out. Try again or cancel.":e.message;try{api?.reset(widget)}catch{}sync()}}
   finally{clearTimeout(timeout)}
  };
  try{dialog.showModal()}catch(e){finish(e);return}
  turnstile().then(ts=>{if(done)return;api=ts;widget=ts.render(mount,{sitekey:state.siteKey,action:"guest_rosie_audio",theme:"dark",callback:t=>{if(!done){token=t;sync()}},"expired-callback":()=>{token="";sync();msg.textContent="Visitor check expired. Please verify again."},"error-callback":()=>{token="";sync();msg.textContent="Visitor check failed. Cancel and try again."}})}).catch(e=>{if(!done)msg.textContent=e.message+" You can cancel and type instead."});
 })}finally{state.busy=false;updateLabels()}
}
window.GuestRosie={get enabled(){return state.enabled},get transcriptionEnabled(){return state.transcriptionEnabled},transcribe,request,refresh:status,updateLabels,hasSession,clearSession};
status();
})();