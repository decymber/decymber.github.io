import { useRef, useState } from 'react';
import '../styles/Join.css';
const endpoint='https://lab.decymber.com/api/contact';
export default function Join(){
 const [sending,setSending]=useState(false),[error,setError]=useState(''),[result,setResult]=useState(null);
 const attempt=useRef(null),resultRef=useRef(null);
 async function send(event){
  event.preventDefault();if(sending)return;
  const form=event.currentTarget;if(!form.reportValidity())return;
  const data=new FormData(form);
  const body=JSON.stringify({name:data.get('name'),email:data.get('email'),organization:data.get('organization'),topic:data.get('topic'),message:data.get('message'),consent:data.get('consent')==='on',website:data.get('website')});
  if(attempt.current?.body!==body){
   let saved;try{saved=JSON.parse(sessionStorage.getItem('decymber:company-enquiry')||'null')}catch{}
   attempt.current=saved?.body===body?saved:{body,key:crypto.randomUUID()};
   try{sessionStorage.setItem('decymber:company-enquiry',JSON.stringify(attempt.current))}catch{}
  }
  setSending(true);setError('');
  try{
   const response=await fetch(endpoint,{method:'POST',credentials:'omit',headers:{'content-type':'application/json','idempotency-key':attempt.current.key},body,signal:AbortSignal.timeout(25000)});
   const value=await response.json();
   if(!response.ok)throw Error(Object.values(value.fields||{}).join(' ')||value.error||'Unable to send your enquiry.');
   if(!value.accepted||!value.reference)throw Error('Your submission could not be confirmed. Please retry.');
   setResult(value);try{sessionStorage.removeItem('decymber:company-enquiry')}catch{}
   requestAnimationFrame(()=>resultRef.current?.focus());
  }catch(e){setError(e.name==='TimeoutError'?'The response timed out. Please retry the same form; its submission reference prevents duplicate enquiries.':e.name==='TypeError'?'We could not reach the enquiry service. Your message is still here; please retry.':e.message)}finally{setSending(false)}
 }
 return <section className="Block joinBlock" id="join"><div className="section-intro"><p className="subHead">Contact</p><h2 className="heading blockHeading">Tell us what you need to secure.</h2><p className="desc blockDesc">Describe your platform, the problem and the outcome you need. We will review the enquiry personally.</p></div>
 {result?<div className="enquiry-success" tabIndex="-1" ref={resultRef} role="status"><h3>Your enquiry has been received.</h3><p>Reference: <strong>{result.reference}</strong></p><p>{result.status==='sent'?'Your email confirmation has been sent.':result.status==='pending_setup'||result.status==='needs_review'?'Your enquiry is saved. Email confirmation is currently delayed.':'An email confirmation is queued. Please check your inbox and spam folder.'}</p><p>We will review your enquiry personally.</p><button className="wait" type="button" onClick={()=>{setResult(null);attempt.current=null}}>Send another enquiry</button></div>:
 <form className="enquiry-form" onSubmit={send} aria-label="Contact Decymber">
 <div className="enquiry-row"><label>Your name<input name="name" autoComplete="name" required minLength="2" maxLength="120"/></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength="254"/></label></div>
 <label>Organization <span className="optional">(optional)</span><input name="organization" autoComplete="organization" maxLength="200"/></label>
 <label>What would you like to discuss?<select name="topic" defaultValue="Quote or project discussion"><option>Quote or project discussion</option><option>AI Identity &amp; Access</option><option>Agent &amp; MCP security</option><option>Credentials &amp; third-party access</option><option>Incident evidence &amp; response</option><option>General question</option><option>Case correction</option></select></label>
 <label>Your message<textarea name="message" required minLength="10" maxLength="5000" rows="5" placeholder="Tell us about your platform, challenge and desired outcome."/></label>
 <div className="enquiry-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex="-1" autoComplete="off"/></label></div>
 <label className="enquiry-consent"><input name="consent" type="checkbox" required/><span>I agree that Decymber may use these details to respond to this enquiry.</span></label>
 <p className="contact-note">Please do not include passwords, API keys, personal records or confidential customer material.</p>
 {error&&<p className="enquiry-error" role="alert">{error}</p>}
 <button className="wait enquiry-submit" type="submit" disabled={sending}>{sending?'Sending enquiry…':'Send enquiry'}</button>
 </form>}</section>
}
