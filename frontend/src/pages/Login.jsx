// LOGIN PAGE. Parent: mobile + OTP (with OTP verification step), or mobile + password, plus Forgot password. Teacher/Admin: ID + password.
import {useState,useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import {api,auth} from '../api';
import {mask} from '../components/common';
import ForgotPassword from '../components/ForgotPassword';
export default function Login(){
  const nav=useNavigate(),[role,setRole]=useState('parent'),[mode,setMode]=useState('otp'),[id,setId]=useState(''),[secret,setSecret]=useState(''),[sent,setSent]=useState(false),[wait,setWait]=useState(0),[err,setErr]=useState(''),[info,setInfo]=useState('');
  useEffect(()=>{if(wait<=0)return;const t=setTimeout(()=>setWait(wait-1),1000);return()=>clearTimeout(t)},[wait]);
  const pick=r=>{setRole(r);setMode(r==='parent'?'otp':'pw');setSent(false);setSecret('');setErr('');setInfo('')};
  const sendOtp=async()=>{try{await api('/auth/otp',{id});setSent(true);setWait(30);setErr('');setInfo('OTP sent to '+mask(id))}catch(e){setErr(e.message)}};
  const go=async()=>{try{const d=await api('/auth/login',{role,id,secret,mode});auth.set(d.token,d.user);localStorage.setItem('loginAt',new Date().toLocaleString('en-IN'));localStorage.setItem('loginHow',mode==='otp'?'Mobile + OTP':'Password');nav('/portal')}catch(e){setErr(e.message)}};
  const label=role==='parent'?'Mobile number':role==='teacher'?'Staff ID or email':'Admin email';
  return<div className="card" style={{maxWidth:440,margin:'auto'}}><h2>Login</h2>
    <div className="tabs">{['parent','teacher','admin'].map(r=><button key={r} className={role===r?'':'alt'} onClick={()=>pick(r)}>{r}</button>)}</div>
    {mode==='forgot'?<><ForgotPassword/><p><button className="linkbtn" onClick={()=>{setMode('otp');setErr('')}}>← Back to login</button></p></>:<>
      <label>{label}</label><input value={id} inputMode={role==='parent'?'numeric':undefined} disabled={sent} onChange={e=>setId(e.target.value)}/>
      {mode==='otp'?(sent?<>
          <label>Enter OTP (verification)</label><input value={secret} inputMode="numeric" maxLength={6} onChange={e=>setSecret(e.target.value)}/>
          <button onClick={go}>Verify OTP & Login</button>
          <p><button className="linkbtn" disabled={wait>0} onClick={sendOtp}>{wait>0?'Resend OTP in '+wait+'s':'Resend OTP'}</button> · <button className="linkbtn" onClick={()=>{setSent(false);setSecret('');setInfo('')}}>Change number</button></p></>
        :<button onClick={sendOtp}>Send OTP</button>)
      :<><label>Password</label><input type="password" value={secret} onChange={e=>setSecret(e.target.value)}/><button onClick={go}>Log in</button></>}
      {role==='parent'&&<p>{mode==='otp'?<button className="linkbtn" onClick={()=>{setMode('pw');setSent(false);setSecret('');setErr('')}}>Login with password instead</button>:<button className="linkbtn" onClick={()=>{setMode('otp');setSecret('');setErr('')}}>Login with OTP instead</button>}</p>}
      <p><button className="linkbtn" onClick={()=>role==='parent'?setMode('forgot'):setInfo('Please contact the school office to reset your password.')}>Forgot password?</button></p>
      <p className="ok">{info}</p><p className="err">{err}</p>
      <small>Demo — Parent: 9999999999 · OTP 123456 · password parent123. Teacher: T001 or rani@mslittlechamps.in / teacher123. Admin: admin@school.com / admin123.</small></>}
  </div>}
