import {SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,SYNC_INTERVAL_SECONDS} from './supabase-config.js';
const status=document.getElementById('status');
document.getElementById('interval').textContent=String(SYNC_INTERVAL_SECONDS)+' seconds (target only)';
document.getElementById('test').addEventListener('click',async()=>{
 const button=document.getElementById('test');button.disabled=true;status.textContent='Checking connection…';
 try {
 const response=await fetch(SUPABASE_URL+'/auth/v1/settings',{headers:{apikey:SUPABASE_PUBLISHABLE_KEY},cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(15000)});
 if(!response.ok) throw new Error('HTTP '+response.status);
 const settings=await response.json();
 status.textContent='Connection successful. Public signup: '+(settings.disable_signup===true?'disabled':settings.disable_signup===false?'enabled — review required':'not reported')+'. Email provider: '+(settings.external?.email===true?'enabled':settings.external?.email===false?'disabled':'not reported')+'. No accounting data accessed.';
 }catch(e){status.textContent='Connection check failed: '+e.message+'. Check project URL, key and network.';}finally{button.disabled=false;}
});