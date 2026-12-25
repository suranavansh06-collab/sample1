import {SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY} from './supabase-config.js';
const form=document.querySelector('#login'),status=document.querySelector('#status'),button=document.querySelector('#submit'),password=document.querySelector('#password');
form.addEventListener('submit',async e=>{
 e.preventDefault();button.disabled=true;status.textContent='Testing authentication…';
 try{
 const body=JSON.stringify({email:document.querySelector('#email').value.trim(),password:password.value});password.value='';
 const r=await fetch(SUPABASE_URL+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,'Content-Type':'application/json'},body,cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(15000)});
 if(!r.ok){status.textContent='Authentication failed. Check temporary credentials and try again.';return;}
 const data=await r.json();
 if(!data.access_token||!data.user?.id)throw Error('Invalid response');
 const logout=await fetch(SUPABASE_URL+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:'Bearer '+data.access_token},credentials:'omit',signal:AbortSignal.timeout(15000)});
 status.textContent=logout.ok?'Authentication successful. Test session signed out. Employee linkage and permissions not tested; no accounting data accessed.':'Authentication successful, but server sign-out could not be confirmed. No token retained by this page.';
 }catch{status.textContent='Test could not complete. Check your internet connection. No token retained by this page.';}finally{password.value='';button.disabled=false;}
});