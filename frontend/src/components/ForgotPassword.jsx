// Forgot / reset password using an OTP sent to the parent's registered mobile (used on the Login page and inside the portal)
import {useState} from 'react';
import {api} from '../api';
import {mask} from './common';
export default function ForgotPassword({mobile='',locked=false}){
  const[id,setId]=useState(mobile),[step,setStep]=useState(1),[otp,setOtp]=useState(''),[pw,setPw]=useState(''),[pw2,setPw2]=useState(''),[err,setErr]=useState('');
  const send=async()=>{try{await api('/auth/otp',{id});setStep(2);setErr('')}catch(e){setErr(e.message)}};
  const reset=async()=>{if(pw.length<6)return setErr('Password must be at least 6 characters');if(pw!==pw2)return setErr('Passwords do not match');try{await api('/auth/reset',{id,otp,password:pw});setStep(3);setErr('')}catch(e){setErr(e.message)}};
  if(step===3)return<p className="ok">✔ Password changed. You can now log in with your new password.</p>;
  return<div><h3 style={{marginTop:0}}>Forgot password</h3>
    {step===1?<><label>Registered mobile number</label><input value={id} disabled={locked} inputMode="numeric" onChange={e=>setId(e.target.value)}/><button onClick={send}>Send OTP</button></>
    :<><p>OTP sent to <b>{mask(id)}</b></p><label>OTP</label><input value={otp} inputMode="numeric" maxLength={6} onChange={e=>setOtp(e.target.value)}/><label>New password</label><input type="password" value={pw} onChange={e=>setPw(e.target.value)}/><label>Confirm new password</label><input type="password" value={pw2} onChange={e=>setPw2(e.target.value)}/><button onClick={reset}>Reset password</button></>}
    <p className="err">{err}</p><small>Demo OTP: 123456</small></div>}
