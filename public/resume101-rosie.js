/* Optional résumé coach. The shared Guest Rosie service owns consent and verification. */
(() => {
  'use strict';
  const get=id=>document.getElementById(id);
  const ask=get('askResumeRosie'),build=get('buildPrompt'),output=get('promptOutput'),chat=get('resumeRosieChat'),thread=get('resumeRosieThread'),reply=get('resumeRosieReply'),send=get('resumeRosieSend'),clear=get('resumeRosieClear'),status=get('resumeRosieStatus');
  let busy=false,version=0,initialPrompt='',history=[];
  const update=()=>{
    ask.disabled=busy||!!initialPrompt||!output.textContent.trim()||output.hidden||!window.GuestRosie?.enabled;
    send.disabled=busy||!reply.value.trim()||!window.GuestRosie?.enabled;
    clear.disabled=busy;
  };
  function clearChat(){
    version++;initialPrompt='';history=[];thread.replaceChildren();reply.value='';chat.hidden=true;
    window.GuestRosie?.clearSession('resume');status.textContent='';update();
  }
  function append(label,text){
    const entry=document.createElement('div'),head=document.createElement('strong'),body=document.createElement('div');
    entry.className='rosie-entry';head.textContent=label;body.className='guest-ai-output';body.textContent=text;entry.append(head,body);thread.append(entry);
  }
  async function first(){
    if(busy||ask.disabled)return;
    const myVersion=version, prompt=output.textContent.trim();
    busy=true;update();status.textContent='Review your request before sending it to Rosie.';
    try{
      const result=await window.GuestRosie.request({workshop:'resume',mode:'coach',prompt,conversation:true});
      if(myVersion!==version){window.GuestRosie.clearSession('resume');return;}
      if(!result){status.textContent='Nothing was sent. You can continue with your prompt offline.';return;}
      initialPrompt=result.prompt;
      chat.hidden=false;append('Your approved request',result.prompt);append('Rosie',result.answer+(result.incomplete?'\n\nResponse may be incomplete.':''));
      history=[['Rosie',result.answer]];status.textContent='Review Rosie’s suggestions. Use only facts you can verify.';
    }catch(e){if(myVersion===version)status.textContent=e.message||'Rosie is temporarily unavailable. Copy your prompt to continue.';}
    finally{busy=false;update();}
  }
  async function follow(){
    if(busy||send.disabled||!initialPrompt)return;
    const myVersion=version,text=reply.value.trim();
    // Only the reviewed initial text and limited recent context are included; no visitor information.
    const context=history.slice(-3).map(([who,msg])=>who+': '+msg.slice(0,650)).join('\n');
    const prompt='Latest visitor message:\n'+text+'\n\nApproved résumé request (limited excerpt):\n'+initialPrompt.slice(0,1700)+'\n\nRecent conversation context:\n'+context+'\n\nContinue using only verified, anonymized facts. Ask one useful question when needed.';
    busy=true;update();status.textContent='Rosie is reviewing your reply…';
    try{
      const result=await window.GuestRosie.request({workshop:'resume',mode:'coach',prompt,conversation:true});
      if(myVersion!==version){window.GuestRosie.clearSession('resume');return;}
      if(!result){status.textContent='Reply cancelled or Rosie unavailable.';return;}
      // A renewed consent dialog can be edited; display the exact approved request if changed.
      const approved=result.prompt===prompt?text:result.prompt;
      append('You',approved);append('Rosie',result.answer+(result.incomplete?'\n\nResponse may be incomplete.':''));
      history.push(['Visitor',approved],['Rosie',result.answer]);history=history.slice(-6);
      reply.value='';status.textContent='Review every claim before using it in your résumé.';
    }catch(e){if(myVersion===version)status.textContent=e.message||'Rosie is temporarily unavailable.';}
    finally{busy=false;update();}
  }
  // Changing the prompt starts a fresh conversation. No AI request fires on input or build.
  ['aiRole','aiRequirements','aiFacts','aiTask'].forEach(id=>get(id).addEventListener('input',clearChat));
  ['useMyFacts','useExample'].forEach(id=>get(id).addEventListener('click',clearChat));
  build.addEventListener('click',clearChat);
  ask.addEventListener('click',first);reply.addEventListener('input',update);send.addEventListener('click',follow);clear.addEventListener('click',clearChat);
  if(window.GuestRosie){window.GuestRosie.refresh().then(enabled=>{if(!enabled)status.textContent='Rosie is unavailable right now. You can still build and copy your prompt.';update();});}
  else status.textContent='Rosie is unavailable right now. You can still build and copy your prompt.';
  update();
})();
