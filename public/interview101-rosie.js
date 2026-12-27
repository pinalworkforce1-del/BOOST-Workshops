/* Guest Rosie evaluates reviewed answer text only. Existing consent/Turnstile owns the request. */
(()=>{'use strict';
 const get=id=>document.getElementById(id),ask=get('askInterviewRosie'),prompt=get('feedbackPrompt'),status=get('interviewRosieStatus'),result=get('interviewRosieResult');
 let busy=false,version=0;
 function update(){ask.disabled=busy||prompt.hidden||!prompt.textContent.trim()||!window.GuestRosie?.enabled}
 function reset(){version++;result.hidden=true;result.textContent='';status.textContent='';update()}
 get('buildFeedback').addEventListener('click',reset);document.addEventListener('input',e=>{if(e.target.closest('[data-section="6"],[data-section="7"]'))reset()});
 get('mockTrack').addEventListener('change',reset);get('sampleAnswers').addEventListener('click',reset);get('usePrepRole').addEventListener('click',reset);
 ask.addEventListener('click',async()=>{
  if(ask.disabled||busy)return;const request=prompt.textContent.trim(),generation=version;busy=true;update();status.textContent='Review and approve your feedback request before sending.';
  try{
   const response=await window.GuestRosie.request({workshop:'interviews',mode:'coach',prompt:request,conversation:false});
   if(version!==generation)return;
   if(!response){status.textContent='Nothing was sent. You can copy your request or practice offline.';return}
   result.textContent=response.answer+(response.incomplete?'\n\nResponse may be incomplete.':'');result.hidden=false;status.textContent='Review the suggestions. Use only facts you can verify.';
  }catch(e){if(version===generation)status.textContent=e.message||'Rosie is temporarily unavailable. Copy the reviewed request to continue.'}
  finally{busy=false;update()}
 });
 if(window.GuestRosie)window.GuestRosie.refresh().then(enabled=>{syncRecordingButtons();if(!enabled)status.textContent='Rosie is currently unavailable. You can still prepare and copy your feedback request.';update()});else status.textContent='Rosie is currently unavailable.';
 update();
})();
