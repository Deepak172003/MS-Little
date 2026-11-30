// PARENT PORTAL: Dashboard, Login & Security, Child Profile, Attendance, Fees & Payments, Academic Info, Exams & Results, Notices, Parent Account.
// Sample data lives in parentData.js and in the mock api.js.
import {useState,useContext,createContext} from 'react';
import {useNavigate} from 'react-router-dom';
import {api,auth} from '../api';
import {useGet,SubTabs,mask,T,Sel,useSite} from '../components/common';
import {EVENTS,ACHIEVEMENTS,syllabusFor} from '../content';
import ForgotPassword from '../components/ForgotPassword';
import {saveHtml,receiptHtml,reportHtml} from '../components/download';
import Notices from '../pages/Notices';
import {todayStr,PERIOD_TIMES,SYLLABUS,CALENDAR,ROUTES,COMPETITIONS,grade} from './parentData';

const Ctx=createContext({kids:[],kid:null,reload:()=>{}});const useKid=()=>useContext(Ctx);
const money=n=>'₹'+Number(n).toLocaleString('en-IN');
const nice=d=>new Date(d+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const Sample=()=><p className="note">Sample data for preview. Real details will show here once the school connects its records.</p>;
const Rows=({rows})=><table><tbody>{rows.map(r=><tr key={r[0]}><th>{r[0]}</th><td>{r[1]}</td></tr>)}</tbody></table>;
const NeedKid=C=>function Guard(){const{kid}=useKid();return kid?<C kid={kid}/>:<div className="card"><p>No child is linked to your account yet. Open <b>Parent Account → Manage Children</b> to add one.</p></div>};

export function ParentShell({children}){const[k,load]=useGet('/parent/children'),[sel,setSel]=useState(null);if(!k)return<p>Loading…</p>;const kid=k.find(x=>x.id===sel)||k[0]||null;
  return<Ctx.Provider value={{kids:k,kid,reload:load}}>{k.length>1&&<div className="kidbar"><label htmlFor="kidsel">Viewing child:</label><select id="kidsel" value={kid.id} onChange={e=>setSel(+e.target.value)}>{k.map(x=><option key={x.id} value={x.id}>{x.name} — Class {x.class}-{x.section}</option>)}</select></div>}{children}</Ctx.Provider>}

/* ---------- Dashboard ---------- */
const Dashboard=NeedKid(({kid})=>{const[n]=useGet('/notices');const due=kid.fees.filter(f=>!f.paid).reduce((a,f)=>a+f.amount,0),next=CALENDAR.filter(e=>e[0]>=todayStr()).slice(0,3);
  return<><div className="grid"><div className="card"><h3>{kid.name}</h3><p>Class {kid.class}-{kid.section} · Roll {kid.roll}</p></div><div className="card"><h3>Attendance this month</h3><div className="stat">{kid.attendance==null?'—':kid.attendance+'%'}</div></div><div className="card"><h3>Fees due</h3><div className="stat">{money(due)}</div></div></div>
  <div className="grid2" style={{marginTop:14}}><div className="card"><h3>Upcoming</h3>{next.map(e=><p key={e[0]}><span className="tag">{nice(e[0])}</span>{e[1]}</p>)}</div><div className="card"><h3>Latest notices</h3>{(n||[]).slice(0,3).map(x=><p key={x.id}><span className="tag">{x.date}</span>{x.title}</p>)}</div></div></>});

/* ---------- Login & Security ---------- */
function ParentLogin(){const u=auth.user,nav=useNavigate();
  return<div className="card"><h3>Parent Login</h3><Rows rows={[['Logged in as',u.name],['Registered mobile',mask(u.id)],['Login method',localStorage.getItem('loginHow')||'Mobile + OTP'],['Signed in at',localStorage.getItem('loginAt')||'—'],['Session','This device']]}/><p><button className="alt" onClick={()=>{auth.clear();nav('/login')}}>Log out of this device</button></p></div>}
function OtpVerify(){const u=auth.user,[sent,setSent]=useState(false),[otp,setOtp]=useState(''),[msg,setMsg]=useState(''),[err,setErr]=useState('');
  const send=async()=>{try{await api('/auth/otp',{id:u.id});setSent(true);setErr('');setMsg('OTP sent to '+mask(u.id))}catch(e){setErr(e.message)}};
  const verify=async()=>{try{await api('/auth/verify',{id:u.id,otp});setMsg('✔ Mobile number verified.');setSent(false);setOtp('');setErr('')}catch(e){setErr(e.message)}};
  return<div className="card"><h3>OTP Verification</h3><p>Your mobile number <b>{mask(u.id)}</b> is <span className="ok">verified</span>. You can verify it again at any time.</p>
    {sent?<><label>Enter OTP</label><input value={otp} inputMode="numeric" maxLength={6} onChange={e=>setOtp(e.target.value)}/><button onClick={verify}>Verify OTP</button></>:<button onClick={send}>Send OTP</button>}
    <p className="ok">{msg}</p><p className="err">{err}</p><small>Demo OTP: 123456</small></div>}
const ForgotTab=()=><div className="card"><p>Forgot your password? Set a new one with an OTP sent to your registered mobile.</p><ForgotPassword mobile={auth.user.id} locked/></div>;
const LoginSecurity=()=><SubTabs tabs={[['Parent Login',ParentLogin],['OTP Verification',OtpVerify],['Forgot Password',ForgotTab]]}/>;

/* ---------- Child Profile ---------- */
const StudentDetails=NeedKid(({kid})=><div className="card"><h3>Student Details</h3><Rows rows={[['Name',kid.name],['Admission No.',kid.adm],['Date of birth',nice(kid.dob)],['Gender',kid.gender],['Blood group',kid.blood],['Transport',kid.transport]]}/></div>);
const ClassSection=NeedKid(({kid})=><div className="card"><h3>Class & Section</h3><Rows rows={[['Class',kid.class],['Section',kid.section],['Roll No.',kid.roll],['Class teacher',kid.teacher],['Session','2026-27']]}/></div>);
function ParentDetails(){const[p]=useGet('/parent/profile');return p&&p.name?<div className="card"><h3>Parent Details</h3><Rows rows={[['Name',p.name],['Relation',p.relation],['Mobile',p.mobile],['Email',p.email],['Address',p.address]]}/></div>:<p>Loading…</p>}
const ChildProfile=()=><SubTabs tabs={[['Student Details',StudentDetails],['Class & Section',ClassSection],['Parent Details',ParentDetails]]}/>;

/* ---------- Attendance ---------- */
const Daily=NeedKid(({kid})=>{const[date,setDate]=useState(todayStr()),[r]=useGet('/parent/attendance?child='+kid.id+'&month='+date.slice(0,7));
  const st=r&&r.days?r.days[date]:undefined,lab={P:['Present','ok'],A:['Absent','bad'],H:['Holiday / Sunday','']}[st]||['No record yet',''],recent=r&&r.days?Object.entries(r.days).filter(x=>x[0]<=date&&x[1]).slice(-7).reverse():[];
  return<div className="card"><h3>Daily Attendance — {kid.name}</h3><label htmlFor="ad">Select date</label><input id="ad" type="date" max={todayStr()} value={date} onChange={e=>setDate(e.target.value||todayStr())}/>
    <p className="big"><span className={lab[1]}>{lab[0]}</span> <small>on {nice(date)}</small></p><h4>Recent days</h4><table><tbody>{recent.map(x=><tr key={x[0]}><td>{nice(x[0])}</td><td className={x[1]==='P'?'ok':x[1]==='A'?'bad':''}>{x[1]==='P'?'Present':x[1]==='A'?'Absent':'Holiday'}</td></tr>)}</tbody></table><Sample/></div>});
const Monthly=NeedKid(({kid})=>{const[ym,setYm]=useState(todayStr().slice(0,7)),[r]=useGet('/parent/attendance?child='+kid.id+'&month='+ym),days=(r&&r.days)||{},keys=Object.keys(days),v=Object.values(days);
  const P=v.filter(x=>x==='P').length,A=v.filter(x=>x==='A').length,off=keys.length?new Date(keys[0]+'T00:00:00').getDay():0;
  return<div className="card"><h3>Monthly Report — {kid.name}</h3><label htmlFor="am">Select month</label><input id="am" type="month" max={todayStr().slice(0,7)} value={ym} onChange={e=>setYm(e.target.value||ym)}/>
    <div className="grid" style={{margin:'12px 0'}}><div className="card"><h3>Present</h3><div className="stat">{P}</div></div><div className="card"><h3>Absent</h3><div className="stat">{A}</div></div><div className="card"><h3>Attendance</h3><div className="stat">{P+A?Math.round(100*P/(P+A))+'%':'—'}</div></div></div>
    <div className="cal">{['S','M','T','W','T','F','S'].map((d,i)=><b key={i} className="ch">{d}</b>)}{Array(off).fill(0).map((_,i)=><span key={'o'+i}/>)}{keys.map(k=><div key={k} className={'cd '+(days[k]||'N')}><b>{+k.slice(8)}</b><small>{days[k]||''}</small></div>)}</div>
    <p className="legend"><span className="cd P">P</span> Present <span className="cd A">A</span> Absent <span className="cd H">H</span> Holiday</p><Sample/></div>});
const Leave=NeedKid(({kid})=>{const[l,load]=useGet('/parent/leaves?child='+kid.id),E0={from:todayStr(),to:'',reason:''},[f,setF]=useState(E0),[m,setM]=useState(''),[err,setErr]=useState('');
  const go=async()=>{try{await api('/parent/leaves',{...f,studentId:kid.id});setM('Leave application sent to the class teacher.');setErr('');setF(E0);load()}catch(e){setErr(e.message);setM('')}};
  return<><div className="card"><h3>Leave Application — {kid.name}</h3><label>From</label><input type="date" value={f.from} onChange={e=>setF({...f,from:e.target.value})}/><label>To (optional)</label><input type="date" value={f.to} onChange={e=>setF({...f,to:e.target.value})}/><label>Reason</label><textarea rows={2} value={f.reason} onChange={e=>setF({...f,reason:e.target.value})}/><button onClick={go}>Submit application</button><p className="ok">{m}</p><p className="err">{err}</p></div>
  <div className="card"><h3>My applications</h3><T head={['From','To','Reason','Status']} rows={(l||[]).map(x=>[nice(x.from),nice(x.to),x.reason,<span className={x.status==='Approved'?'ok':x.status==='Rejected'?'bad':''}>{x.status}</span>])} empty="No applications yet."/></div></>});
const Attendance=()=><SubTabs tabs={[['Daily Attendance',Daily],['Monthly Report',Monthly],['Leave Application',Leave]]}/>;

/* ---------- Fees & Payments ---------- */
const FeeStructure=NeedKid(({kid})=>{const[s]=useGet('/parent/fee-structure?child='+kid.id);return<><div className="card"><h3>Fee Structure — Class {kid.class}</h3>{s&&s.length?<table><tbody>{s.map(r=><tr key={r[0]}><td>{r[0]}</td><td>{money(r[1])}</td></tr>)}<tr><th>Total per term</th><th>{money(s.reduce((a,r)=>a+r[1],0))}</th></tr></tbody></table>:<p>{s?'Fee structure not added yet.':'Loading…'}</p>}</div>
  <div className="card"><h3>Instalments</h3><div className="tw"><table><thead><tr><th>Period</th><th>Due date</th><th>Amount</th><th>Status</th></tr></thead><tbody>{kid.fees.map(f=><tr key={f.term}><td>{f.term}</td><td>{nice(f.due)}</td><td>{money(f.amount)}</td><td className={f.paid?'ok':'bad'}>{f.paid?'Paid':'Due'}</td></tr>)}</tbody></table></div></div></>});
const OnlinePay=NeedKid(({kid})=>{const{reload}=useKid(),unpaid=kid.fees.filter(f=>!f.paid),[sel,setSel]=useState([]),[mode,setMode]=useState('UPI'),[msg,setMsg]=useState(''),[err,setErr]=useState('');
  const total=unpaid.filter(f=>sel.includes(f.term)).reduce((a,f)=>a+f.amount,0),tog=t=>setSel(sel.includes(t)?sel.filter(x=>x!==t):[...sel,t]);
  const pay=async()=>{if(!sel.length)return setErr('Select at least one instalment');try{const r=await api('/parent/pay',{studentId:kid.id,terms:sel,mode});setMsg('Payment successful. Receipt: '+r.receipts.map(x=>x.receipt).join(', ')+'. See Payment History.');setSel([]);setErr('');reload()}catch(e){setErr(e.message)}};
  return<div className="card"><h3>Online Payment — {kid.name}</h3>{msg&&<p className="ok">✔ {msg}</p>}
    {unpaid.length?<><p>Select the instalments to pay:</p>{unpaid.map(f=><label key={f.term} className="chk"><input type="checkbox" checked={sel.includes(f.term)} onChange={()=>tog(f.term)}/> {f.term} — {money(f.amount)} <small>(due {nice(f.due)})</small></label>)}
      <label htmlFor="pm">Payment method</label><select id="pm" value={mode} onChange={e=>setMode(e.target.value)}><option>UPI</option><option>Debit / Credit Card</option><option>Net Banking</option></select>
      <p className="big">Total: {money(total)}</p><button onClick={pay}>Pay {money(total)}</button><p className="err">{err}</p><small>Demo only: no real money is charged.</small></>:<p className="ok">All fees are paid. Thank you!</p>}</div>});
const History=NeedKid(({kid})=>{const[p]=useGet('/parent/payments?child='+kid.id);
  return<div className="card"><h3>Payment History — {kid.name}</h3><div className="tw"><table><thead><tr><th>Receipt</th><th>Date</th><th>Period</th><th>Amount</th><th>Mode</th><th></th></tr></thead><tbody>{(p||[]).map(x=><tr key={x.id}><td>{x.receipt}</td><td>{nice(x.date)}</td><td>{x.term}</td><td>{money(x.amount)}</td><td>{x.mode}</td><td><button className="sm alt" onClick={()=>saveHtml('Receipt-'+x.receipt+'.html',receiptHtml(x,kid))}>Receipt</button></td></tr>)}</tbody></table></div>{p&&!p.length&&<p>No payments yet.</p>}</div>});
const Fees=()=><SubTabs tabs={[['Fee Structure',FeeStructure],['Online Payment',OnlinePay],['Payment History',History]]}/>;

/* ---------- Academic Info ---------- */
const Timetable=NeedKid(({kid})=>{const[t]=useGet('/parent/timetable?child='+kid.id);return<div className="card"><h3>Timetable — Class {kid.class}-{kid.section}</h3>{t&&t.length?<div className="tw"><table><thead><tr><th>Day</th>{PERIOD_TIMES.map(p=><th key={p}>{p}</th>)}</tr></thead><tbody>{t.map(r=><tr key={r[0]}><th>{r[0]}</th>{r[1].map((x,i)=><td key={i}>{x}</td>)}</tr>)}</tbody></table></div>:<p>{t?'Timetable not added yet.':'Loading…'}</p>}<small>Set by the school office.</small></div>});
const Syllabus=NeedKid(({kid})=>{const s=SYLLABUS[kid.class],f=syllabusFor(kid.class);return<div><h3>Syllabus — Class {kid.class}</h3>{f?<div className="card dlbar"><div><h3>{f[0]}: syllabus guide</h3><p>{f[2]}. Subject-wise topics, marks and assessment pattern.</p></div><a className="btn" href={f[1]} download>Download PDF</a></div>:s?<div className="grid">{s.map(x=><div className="card" key={x[0]}><h3>{x[0]}</h3><p>{x[1]}</p></div>)}</div>:<p>Syllabus not added yet.</p>}</div>});
function CalendarTab(){const now=todayStr();return<div className="card"><h3>Academic Calendar 2026-27</h3><div className="tw"><table><tbody>{CALENDAR.map(e=><tr key={e[0]+e[1]} style={{opacity:e[0]<now?.5:1}}><td>{nice(e[0])}</td><td>{e[1]}</td><td><span className="tag">{e[2]}</span></td></tr>)}</tbody></table></div><Sample/></div>}
const Homework=NeedKid(({kid})=>{const[h,load]=useGet('/parent/homework?child='+kid.id);return<div className="card"><h3>Homework — Class {kid.class}-{kid.section}</h3>{(h||[]).map(x=><div className="msg" key={x.id}><b>{x.subject}: {x.title}</b><p>{x.desc}</p><small>Posted {x.date} · Due {x.due?nice(x.due):'—'}</small><p>{x.done?<span className="ok">✔ Submitted</span>:<button className="sm" onClick={async()=>{await api('/parent/homework',{hwId:x.id,studentId:kid.id});load()}}>Mark as submitted</button>}</p></div>)}{h&&!h.length&&<p>No homework right now.</p>}</div>});
const Materials=NeedKid(({kid})=>{const[l]=useGet('/parent/materials?child='+kid.id);return<div className="card"><h3>Study Material</h3><T head={['Date','Subject','Title','Open']} rows={(l||[]).map(x=>[x.date,x.subject,x.title,x.kind==='Link'?<a className="btn sm" href={x.link} target="_blank" rel="noopener noreferrer">Open link</a>:x.data?<a className="btn sm" href={x.data} download={x.fileName}>Download</a>:<small>{x.fileName}</small>])} empty="No study material shared yet."/></div>});
const Academic=()=><SubTabs tabs={[['Timetable',Timetable],['Homework',Homework],['Study Material',Materials],['Syllabus',Syllabus],['Academic Calendar',CalendarTab]]}/>;

/* ---------- Exams & Results ---------- */
const Results=NeedKid(({kid})=>{const[R]=useGet('/parent/results?child='+kid.id),[ex,setEx]=useState('');if(!R)return<p>Loading…</p>;if(!R.length)return<div className="card"><h3>Results & Report Card</h3><p>No results have been published yet. You will see them here once the school publishes them.</p></div>;
  const r=R.find(x=>x.exam===ex)||R[0],num=v=>Number(v)||0,tot=r.rows.reduce((a,x)=>a+num(x[1]),0),max=r.rows.reduce((a,x)=>a+x[2],0),pc=max?Math.round(1000*tot/max)/10:0,g=grade(pc);
  return<div className="card"><h3>Results & Report Card — {kid.name}</h3><div className="pills">{R.map(x=><button key={x.exam} className={x.exam===r.exam?'on':''} onClick={()=>setEx(x.exam)}>{x.exam}</button>)}</div>
    <div className="tw"><table><thead><tr><th>Subject</th><th>Marks</th><th>Out of</th></tr></thead><tbody>{r.rows.map(x=><tr key={x[0]}><td>{x[0]}</td><td>{x[1]}</td><td>{x[2]}</td></tr>)}<tr><th>Total</th><th>{tot}</th><th>{max}</th></tr></tbody></table></div>
    <p className="big">{pc}% · Grade {g} · Class rank {r.rank}</p><button onClick={()=>saveHtml('Report-Card-'+kid.adm+'.html',reportHtml(kid,r.exam,r.rows,tot,max,pc,g,r.rank))}>Download report card</button> <button className="alt" onClick={()=>window.print()}>Print</button></div>});

/* ---------- Parent Account ---------- */
function UpdateProfile(){const[p]=useGet('/parent/profile');return p&&p.name?<ProfileForm p={p}/>:<p>Loading…</p>}
function ProfileForm({p}){const[f,setF]=useState(p),[m,setM]=useState(''),[err,setErr]=useState(''),set=k=>e=>setF({...f,[k]:e.target.value});
  const save=async()=>{try{await api('/parent/profile',f);setM('Profile updated.');setErr('')}catch(e){setErr(e.message);setM('')}};
  return<div className="card"><h3>Update Profile</h3><label>Name</label><input value={f.name} onChange={set('name')}/><label>Relation to child</label><select value={f.relation} onChange={set('relation')}><option>Father</option><option>Mother</option><option>Guardian</option></select><label>Mobile (registered number)</label><input value={f.mobile} disabled/><label>Email</label><input value={f.email} onChange={set('email')}/><label>Address</label><textarea rows={2} value={f.address} onChange={set('address')}/><button onClick={save}>Save profile</button><p className="ok">{m}</p><p className="err">{err}</p></div>}
function ChangePw(){const[f,setF]=useState({current:'',password:'',again:''}),[m,setM]=useState(''),[err,setErr]=useState(''),set=k=>e=>setF({...f,[k]:e.target.value});
  const save=async()=>{if(f.password.length<6)return setErr('New password must be at least 6 characters');if(f.password!==f.again)return setErr('New passwords do not match');try{await api('/parent/change-password',{current:f.current,password:f.password});setM('Password changed.');setErr('');setF({current:'',password:'',again:''})}catch(e){setErr(e.message);setM('')}};
  return<div className="card"><h3>Change Password</h3><label>Current password</label><input type="password" value={f.current} onChange={set('current')}/><label>New password</label><input type="password" value={f.password} onChange={set('password')}/><label>Confirm new password</label><input type="password" value={f.again} onChange={set('again')}/><button onClick={save}>Change password</button><p className="ok">{m}</p><p className="err">{err}</p><small>Demo current password: parent123 (if you have not changed it).</small></div>}
function ManageChildren(){const{kids,reload}=useKid(),[adm,setAdm]=useState(''),[m,setM]=useState(''),[err,setErr]=useState('');
  const link=async()=>{try{await api('/parent/children/link',{adm});setM('Child linked.');setErr('');setAdm('');reload()}catch(e){setErr(e.message);setM('')}};
  const unlink=async k=>{if(window.confirm('Remove '+k.name+' from your account?')){await api('/parent/children/unlink',{id:k.id});reload()}};
  return<><div className="card"><h3>Linked Children</h3>{kids.length?<table><tbody>{kids.map(k=><tr key={k.id}><td><b>{k.name}</b><br/><small>Class {k.class}-{k.section} · {k.adm}</small></td><td><button className="sm alt" onClick={()=>unlink(k)}>Remove</button></td></tr>)}</tbody></table>:<p>No children linked.</p>}</div>
    <div className="card"><h3>Add a child</h3><label>Admission number</label><input value={adm} placeholder="e.g. MSLC-0002" onChange={e=>setAdm(e.target.value)}/><button onClick={link}>Link child</button><p className="ok">{m}</p><p className="err">{err}</p><small>Demo: try MSLC-0002. In the real system the school verifies the child before linking.</small></div></>}
const Account=()=><SubTabs tabs={[['Update Profile',UpdateProfile],['Change Password',ChangePw],['Manage Children',ManageChildren]]}/>;


/* ---------- School Communication, Teacher Communication, Transport, Activities ---------- */
function Inbox(){const[l]=useGet('/parent/inbox');return<div className="card"><h3>Messages from school & teachers</h3>{(l||[]).map(x=><div className="msg" key={x.id}><small>{x.date} · {x.from.role==='parent'?'You → '+(x.to.name||'teacher'):x.from.name}</small><p>{x.text}</p></div>)}{l&&!l.length&&<p>No messages yet.</p>}</div>}
const SchoolComm=()=><SubTabs tabs={[['Notices & Circulars',Notices],['Messages',Inbox]]}/>;
const ContactTeacher=NeedKid(({kid})=>{const[t]=useGet('/parent/teachers?child='+kid.id),[tid,setTid]=useState(''),[text,setText]=useState(''),[m,setM]=useState(''),[err,setErr]=useState(''),id=tid||(t&&t[0]&&t[0].id);
  const go=async()=>{try{await api('/parent/message',{teacherId:id,studentId:kid.id,text});setM('Message sent. Replies appear in School Communication → Messages.');setErr('');setText('')}catch(e){setErr(e.message);setM('')}};
  return<div className="card"><h3>Contact Teacher</h3>{t&&t.length?<><Sel l="Teacher" opts={t.map(x=>[x.id,x.name+(x.classTeacher?' (class teacher)':'')+' — '+x.subjects])} value={id} onChange={e=>setTid(e.target.value)}/><label>Message</label><textarea rows={3} value={text} onChange={e=>setText(e.target.value)}/><button onClick={go}>Send message</button></>:<p>{t?'No teachers assigned to this class yet.':'Loading…'}</p>}<p className="ok">{m}</p><p className="err">{err}</p></div>});
const PtmSchedule=NeedKid(({kid})=>{const[p]=useGet('/parent/ptm');return<div className="card"><h3>PTM Schedule</h3><p>Parent-teacher meetings are held on the last Saturday of every month. Upcoming: {p&&p.dates.length?p.dates.map(nice).join(' · '):'—'}</p><T head={['Date','Time','Status']} rows={((p&&p.mine)||[]).filter(x=>x.studentId===kid.id).map(x=>[nice(x.date),x.slot,x.status])} empty="You have not booked a meeting yet."/></div>});
const PtmBook=NeedKid(({kid})=>{const[p,load]=useGet('/parent/ptm'),[date,setDate]=useState(''),[slot,setSlot]=useState(''),[m,setM]=useState(''),[err,setErr]=useState(''),d=date||(p&&p.dates[0]);
  const go=async()=>{try{await api('/parent/ptm',{studentId:kid.id,date:d,slot});setM('Meeting booked for '+nice(d)+' at '+slot+'.');setErr('');setSlot('');load()}catch(e){setErr(e.message);setM('')}};
  return<div className="card"><h3>Book PTM Appointment — {kid.name}</h3>{p&&p.dates.length?<><Sel l="Date" opts={p.dates.map(x=>[x,nice(x)])} value={d} onChange={e=>setDate(e.target.value)}/><p>Choose a time:</p><div className="pills">{p.slots.map(x=><button key={x} className={x===slot?'on':''} onClick={()=>setSlot(x)}>{x}</button>)}</div><button disabled={!slot} onClick={go}>Confirm booking</button></>:<p>{p?'No PTM dates are open for booking.':'Loading…'}</p>}<p className="ok">{m}</p><p className="err">{err}</p></div>});
const TeacherComm=()=><SubTabs tabs={[['Contact Teacher',ContactTeacher],['PTM Schedule',PtmSchedule],['Book PTM Appointment',PtmBook]]}/>;
const Transport=NeedKid(({kid})=>{const r=ROUTES[kid.transport];return<><div className="card"><h3>Bus Route & Timing — {kid.name}</h3>{r?<Rows rows={[['Route',kid.transport],['Stops',r.stops.join(' → ')],['Pickup time',r.pickup],['Drop time',r.drop]]}/>:<p>{kid.name} is not using school transport.</p>}<Sample/></div><div className="card"><h3>Live Tracking</h3><p>Live bus tracking is an optional feature. It will work once GPS devices are fitted on the buses and connected to the system.</p></div></>});
const Events=()=><div className="card"><h3>School Events</h3><T head={['Event','When','Details']} rows={EVENTS.map(e=>[e[0],e[1],e[2]])}/></div>;
const Competitions=()=><div className="card"><h3>Competitions</h3><T head={['Competition','Date','For']} rows={COMPETITIONS.map(c=>[c[0],nice(c[1]),c[2]])}/><Sample/></div>;
const Achieve=()=><div className="card"><h3>Achievements</h3><T head={['Area','Details']} rows={ACHIEVEMENTS.map(a=>[a[0],a[1]])}/><small>The school adds real achievements here.</small></div>;
const Activities=()=><SubTabs tabs={[['Events',Events],['Competitions',Competitions],['Achievements',Achieve]]}/>;

export default [['Dashboard',Dashboard],['Login & Security',LoginSecurity],['Child Profile',ChildProfile],['Attendance',Attendance],['Fees & Payments',Fees],['Academic Info',Academic],['Exams & Results',Results],['School Communication',SchoolComm],['Teacher Communication',TeacherComm],['Transport',Transport],['Activities & Events',Activities],['Parent Account',Account]];
