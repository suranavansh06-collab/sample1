import {SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY} from './supabase-config.js';
const form=document.querySelector('#login'),status=document.querySelector('#status'),button=document.querySelector('#submit'),password=document.querySelector('#password');
form.addEventListener('submit',async e=>{
 e.preventDefault();button.disabled=true;status.textContent='Testing authentication…';
 let token='',message='Test could not complete.';
 try{
 const body=JSON.stringify({email:document.querySelector('#email').value.trim(),password:password.value});password.value='';
 const r=await fetch(SUPABASE_URL+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,'Content-Type':'application/json'},body,cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(15000)});
 if(!r.ok){status.textContent='Authentication failed. Check temporary credentials.';return;}
 const data=await r.json();token=data.access_token;
 if(!token||!data.user?.id)throw Error('Invalid response');
 const a=await fetch(SUPABASE_URL+'/rest/v1/rpc/sanford_my_access',{method:'POST',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:'{}',cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(15000)});
 if(!a.ok)throw Error('Role verification HTTP '+a.status);
 const rows=await a.json();
 if(!Array.isArray(rows)||rows.length>1)throw Error('Unexpected role response');
 message=rows.length===0?'Authentication successful. No linked employee; access denied.':'Authentication successful. Employee: '+rows[0].username+' | Role: '+rows[0].role+' | '+(rows[0].enabled===true?'Enabled profile (diagnostic only)':'Disabled — access denied.');
 }catch(e){message='Verification incomplete: '+e.message;}
 finally{
 if(token){try{const logout=await fetch(SUPABASE_URL+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:'Bearer '+token},credentials:'omit',signal:AbortSignal.timeout(15000)});message+=logout.ok?' Test session signed out.':' Server sign-out not confirmed.';}catch{message+=' Server sign-out not confirmed.';}token='';}
 if(status.textContent!=='Authentication failed. Check temporary credentials.')status.textContent=message+' No accounting data accessed.';
 password.value='';button.disabled=false;
 }
});