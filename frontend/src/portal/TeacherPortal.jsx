// TEACHER PANEL: Dashboard, Student Management, Attendance, Homework, Study Material, Examinations, Parent Communication, Notices, Profile.
import {useState} from 'react';
import {api} from '../api';
import {useGet,SubTabs,F,Sel,Msg,useAct,useForm,T,readFile,todayStr,clsLabel} from '../components/common';
import Notices from '../pages/Notices';
import {PERIOD_TIMES} from './parentData';
const myClasses=()=>useGet('/t/classes');
const first=c=>c&&c[0]?c[0].id:'';
const clsOpts=c=>(c||[]).map(x=>[x.id,clsLabel(x)]);

/* ---- Dashboard ---- */
function Today(){const[t]=useGet('/t/timetable'),[c]=myClasses(),[lv]=useGet('/t/leaves'),[h]=useGet('/t/homework'),dn=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date().getDay()],row=(t||[]).find(r=>r[0]===dn);
  return<><div className="grid"><div className="card"><h3>Assigned classes</h3><div className="stat">{(c||[]).length}</div></div><div className="card"><h3>Pending leave requests</h3><div className="stat">{(lv||[]).filter(l=>l.status==='Pending').length}</div></div><div className="card"><h3>Homework given</h3><div className="stat">{(h||[]).length}</div></div></div>
  <div className="card" style={{marginTop:14}}><h3>Today’s timetable ({dn})</h3>{row?<T head={['Period','Time','Class · Subject']} rows={row[1].map((x,i)=>[i+1,PERIOD_TIMES[i],x])}/>:<p>No classes today.</p>}</div></>}
function Weekly(){const[t]=useGet('/t/timetable');return<div className="card"><h3>Weekly Timetable</h3>{t&&<T head={['Day',...PERIOD_TIMES]} rows={t.map(r=>[<b>{r[0]}</b>,...r[1]])}/>}</div>}
function Assigned(){const[c]=myClasses();return<div className="card"><h3>Assigned Classes</h3><T head={['Class','Students','Role','My subjects']} rows={(c||[]).map(x=>[clsLabel(x),x.count,x.isClassTeacher?'Class teacher':'Subject teacher',x.mySubjects.join(', ')||'—'])}/></div>}
const Dashboard=()=><SubTabs tabs={[['Today',Today],['Time-table',Weekly],['Assigned Classes',Assigned]]}/>;

/* ---- Student Management ---- */
function ViewStudents(){const[c]=myClasses(),[sel,setSel]=useState(''),id=sel||first(c),[s]=useGet('/students?class='+(id||'none'));
  return<div className="card"><h3>View Students</h3><Sel l="Class" opts={clsOpts(c)} value={id} onChange={e=>setSel(e.target.value)}/><T head={['Roll','Name','Admission No.','Parent','Mobile']} rows={(s||[]).map(x=>[x.roll,x.name,x.adm,x.parent,x.mobile])}/></div>}
function ClassSection(){const[c]=myClasses();return<div className="grid">{(c||[]).map(x=><div className="card" key={x.id}><h3>{clsLabel(x)}</h3><p>{x.count} students</p><p>{x.isClassTeacher?'You are the class teacher.':'You teach: '+x.mySubjects.join(', ')}</p><small>All subjects: {x.subjects.map(s=>s.name).join(', ')}</small></div>)}</div>}
const Students=()=><SubTabs tabs={[['View Students',ViewStudents],['Class & Section',ClassSection]]}/>;

/* ---- Attendance Management ---- */
function Mark(){const[c]=myClasses(),[sel,setSel]=useState(''),[date,setDate]=useState(todayStr()),[ov,setOv]=useState({}),id=sel||first(c),[r]=useGet('/attendance?class='+(id||'none')+'&date='+date),[s]=useGet('/students?class='+(id||'none')),[m,e,run]=useAct();
  const val=x=>ov[x]||(r&&r.records[x])||'P',save=()=>run(()=>api('/attendance',{classId:id,date,records:Object.fromEntries((s||[]).map(x=>[x.id,val(x.id)]))}),'Attendance saved. Parents can now see it.');
  return<div className="card"><h3>Mark Attendance</h3><div className="row2"><Sel l="Class" opts={clsOpts(c)} value={id} onChange={e=>{setSel(e.target.value);setOv({})}}/><F l="Date" type="date" max={todayStr()} value={date} onChange={e=>{setDate(e.target.value||todayStr());setOv({})}}/></div>
    {r&&r.holiday&&<p className="note">This date is a Sunday (holiday).</p>}
    <T head={['Roll','Name','Status']} rows={(s||[]).map(x=>[x.roll,x.name,<button className={'sm '+(val(x.id)==='A'?'':'alt')} onClick={()=>setOv({...ov,[x.id]:val(x.id)==='A'?'P':'A'})}>{val(x.id)==='A'?'Absent':'Present'}</button>])}/>
    <button onClick={save}>Save attendance</button> <button className="alt" onClick={()=>setOv(Object.fromEntries((s||[]).map(x=>[x.id,'P'])))}>Mark all present</button><Msg m={m} e={e}/></div>}
function Report(){const[c]=myClasses(),[sel,setSel]=useState(''),[mo,setMo]=useState(todayStr().slice(0,7)),id=sel||first(c),[r]=useGet('/attendance/report?class='+(id||'none')+'&month='+mo);
  return<div className="card"><h3>Attendance Report</h3><div className="row2"><Sel l="Class" opts={clsOpts(c)} value={id} onChange={e=>setSel(e.target.value)}/><F l="Month" type="month" max={todayStr().slice(0,7)} value={mo} onChange={e=>setMo(e.target.value||mo)}/></div><T head={['Roll','Name','Present','Absent','Attendance']} rows={(r||[]).map(x=>[x.roll,x.name,x.P,x.A,x.pct==null?'—':x.pct+'%'])}/></div>}
function Leaves(){const[l,load]=useGet('/t/leaves'),dec=async(id,status)=>{await api('/t/leaves/decide',{id,status});load()};
  return<div className="card"><h3>Leave Requests</h3><p className="note">Requests from parents of the classes where you are class teacher.</p><T head={['Student','Class','From','To','Reason','Status','']} rows={(l||[]).map(x=>[x.name,x.classId,x.from,x.to,x.reason,<span className={x.status==='Approved'?'ok':x.status==='Rejected'?'bad':''}>{x.status}</span>,x.status==='Pending'?<><button className="sm" onClick={()=>dec(x.id,'Approved')}>Approve</button> <button className="sm alt" onClick={()=>dec(x.id,'Rejected')}>Reject</button></>:''])} empty="No leave requests."/></div>}
const Attendance=()=><SubTabs tabs={[['Mark Attendance',Mark],['Attendance Report',Report],['Leave Requests',Leaves]]}/>;

/* ---- Homework ---- */
function CreateHw(){const[c]=myClasses(),empty={classId:'',subject:'',title:'',desc:'',due:''},[f,set,setF]=useForm(empty),[m,e,run]=useAct(),cid=f.classId||first(c),cls=(c||[]).find(x=>x.id===cid),subs=cls?(cls.mySubjects.length?cls.mySubjects:cls.subjects.map(s=>s.name)):[];
  return<div className="card"><h3>Create Homework</h3><Sel l="Class" opts={clsOpts(c)} value={cid} onChange={set('classId')}/><Sel l="Subject" opts={subs} value={f.subject||subs[0]||''} onChange={set('subject')}/><F l="Title" value={f.title} onChange={set('title')}/><label>Details</label><textarea rows={3} value={f.desc} onChange={set('desc')}/><F l="Due date" type="date" value={f.due} onChange={set('due')}/>
    <button onClick={()=>run(async()=>{await api('/t/homework',{...f,classId:cid,subject:f.subject||subs[0]});setF(empty)},'Homework posted. Parents can see it.')}>Post homework</button><Msg m={m} e={e}/></div>}
function Submissions(){const[h,load]=useGet('/t/homework'),[sel,setSel]=useState(''),id=sel||(h&&h[0]&&h[0].id),[s]=useGet(id?'/t/submissions?hw='+id:'/t/submissions?hw=0');
  if(h&&!h.length)return<div className="card"><p>No homework posted yet.</p></div>;
  return<div className="card"><h3>View Submissions</h3><Sel l="Homework" opts={(h||[]).map(x=>[x.id,x.classId+' · '+x.subject+' · '+x.title])} value={id} onChange={e=>setSel(e.target.value)}/>
    {id&&Array.isArray(s)&&<T head={['Roll','Student','Status']} rows={s.map(x=>[x.roll,x.name,x.done?<span className="ok">Submitted</span>:<span className="bad">Pending</span>])}/>}
    <p><button className="sm alt" onClick={async()=>{if(window.confirm('Delete this homework?')){await api('/t/homework/'+id,null,'DELETE');setSel('');load()}}}>Delete this homework</button></p><small>Parents mark homework as submitted from their portal.</small></div>}
const Homework=()=><SubTabs tabs={[['Create Homework',CreateHw],['View Submissions',Submissions]]}/>;

/* ---- Study Material ---- */
function MatForm({kind}){const[c]=myClasses(),empty={classId:'',subject:'',title:'',link:''},[f,set,setF]=useForm(empty),[file,setFile]=useState(null),[m,e,run]=useAct(),cid=f.classId||first(c),cls=(c||[]).find(x=>x.id===cid),subs=cls?cls.subjects.map(s=>s.name):[];
  const go=()=>run(async()=>{const body={classId:cid,subject:f.subject||subs[0],title:f.title,kind};if(kind==='Note'){body.data=await readFile(file);body.fileName=file.name}else body.link=f.link;await api('/t/materials',body);setF(empty);setFile(null)},'Shared with parents of '+cid+'.');
  return<div className="card"><h3>{kind==='Note'?'Upload Notes':'Share Resources'}</h3><Sel l="Class" opts={clsOpts(c)} value={cid} onChange={set('classId')}/><Sel l="Subject" opts={subs} value={f.subject||subs[0]||''} onChange={set('subject')}/><F l="Title" value={f.title} onChange={set('title')}/>
    {kind==='Note'?<><label>File (PDF, image or document, up to 300 KB in this demo)</label><input type="file" onChange={e=>setFile(e.target.files[0])}/></>:<F l="Link (website or YouTube)" value={f.link} onChange={set('link')} placeholder="https://"/>}
    <button onClick={go}>{kind==='Note'?'Upload':'Share'}</button><Msg m={m} e={e}/></div>}
function MyMaterials(){const[l,load]=useGet('/t/materials');return<div className="card"><h3>My Uploads</h3><T head={['Date','Class','Subject','Title','Type','']} rows={(l||[]).map(x=>[x.date,x.classId,x.subject,x.title,x.kind,<button className="sm alt" onClick={async()=>{await api('/t/materials/'+x.id,null,'DELETE');load()}}>Delete</button>])}/></div>}
const Material=()=><SubTabs tabs={[['Upload Notes',()=><MatForm kind="Note"/>],['Share Resources',()=><MatForm kind="Link"/>],['My Uploads',MyMaterials]]}/>;

/* ---- Examination Management ---- */
function AddTest(){const[c]=myClasses(),[ex]=useGet('/exams'),empty={examId:'',classId:'',subject:'',max:'50',date:''},[f,set,setF]=useForm(empty),[m,e,run]=useAct(),cid=f.classId||first(c),cls=(c||[]).find(x=>x.id===cid),subs=cls?(cls.mySubjects.length?cls.mySubjects:cls.subjects.map(s=>s.name)):[],exams=(ex||[]).filter(x=>x.classId===cid);
  return<div className="card"><h3>Add Test</h3><Sel l="Class" opts={clsOpts(c)} value={cid} onChange={set('classId')}/>{exams.length?<Sel l="Exam" opts={exams.map(x=>[x.id,x.name])} value={f.examId||exams[0].id} onChange={set('examId')}/>:<p className="note">The school office has not created an exam for this class yet.</p>}<Sel l="Subject" opts={subs} value={f.subject||subs[0]||''} onChange={set('subject')}/><F l="Maximum marks" type="number" value={f.max} onChange={set('max')}/><F l="Test date" type="date" value={f.date} onChange={set('date')}/>
    <button onClick={()=>run(async()=>{await api('/t/tests',{...f,classId:cid,examId:f.examId||(exams[0]&&exams[0].id),subject:f.subject||subs[0]})},'Test added. You can now enter marks.')}>Add test</button><Msg m={m} e={e}/></div>}
function EnterMarks(){const[t]=useGet('/t/tests'),[sel,setSel]=useState(''),id=sel||(t&&t[0]&&t[0].id),[s]=useGet(id?'/t/marks?test='+id:'/t/marks?test=0'),[v,setV]=useState({}),[m,e,run]=useAct(),test=(t||[]).find(x=>x.id==id);
  if(t&&!t.length)return<div className="card"><p>Add a test first.</p></div>;
  return<div className="card"><h3>Enter Marks</h3><Sel l="Test" opts={(t||[]).map(x=>[x.id,x.classId+' · '+x.subject+' · '+x.date])} value={id} onChange={e=>{setSel(e.target.value);setV({})}}/>
    {test&&Array.isArray(s)&&<><T head={['Roll','Student','Marks (out of '+test.max+')']} rows={s.map(x=>[x.roll,x.name,<input style={{width:90,margin:0}} type="number" value={v[x.id]??x.marks} onChange={e=>setV({...v,[x.id]:e.target.value})}/>])}/><button onClick={()=>run(async()=>{await api('/t/marks',{testId:test.id,marks:v});setV({})},'Marks saved.')}>Save marks</button></>}<Msg m={m} e={e}/><small>The school office publishes results to parents.</small></div>}
const Exams=()=><SubTabs tabs={[['Add Tests',AddTest],['Enter Marks',EnterMarks]]}/>;

/* ---- Parent Communication ---- */
function Send(){const[c]=myClasses(),[to,setTo]=useState('class'),[cs,setCs]=useState(''),[st,setSt]=useState(''),[text,setText]=useState(''),[m,e,run]=useAct(),cid=cs||first(c),[s]=useGet('/students?class='+(cid||'none')),sid=st||(s&&s[0]&&s[0].mobile);
  const go=()=>run(async()=>{const x=(s||[]).find(y=>y.mobile===sid);await api('/t/send',to==='class'?{to:'class',target:cid,targetName:cid,text}:{to:'parent',target:sid,targetName:x&&x.parent,text});setText('')},'Message sent.');
  return<div className="card"><h3>Send Updates</h3><Sel l="Send to" opts={[['class','All parents of a class'],['parent','One parent']]} value={to} onChange={e=>setTo(e.target.value)}/><Sel l="Class" opts={clsOpts(c)} value={cid} onChange={e=>setCs(e.target.value)}/>{to==='parent'&&<Sel l="Parent of" opts={(s||[]).map(x=>[x.mobile,x.name+' (parent: '+x.parent+')'])} value={sid} onChange={e=>setSt(e.target.value)}/>}<label>Message</label><textarea rows={3} value={text} onChange={e=>setText(e.target.value)}/><button onClick={go}>Send message</button><Msg m={m} e={e}/></div>}
function Inbox(){const[l,load]=useGet('/t/messages'),[rep,setRep]=useState({}),[m,e,run]=useAct();
  const reply=x=>run(async()=>{await api('/t/send',{to:'parent',target:x.from.id,targetName:x.from.name,text:rep[x.id]});setRep({...rep,[x.id]:''});load()},'Reply sent.');
  return<div className="card"><h3>Messages</h3><Msg m={m} e={e}/>{(l||[]).length?(l||[]).map(x=><div className="msg" key={x.id}><small>{x.date} · {x.from.role==='teacher'?'You → '+(x.to.name||x.to.id):x.from.name+' → you'}</small><p>{x.text}</p>{x.from.role==='parent'&&<div className="row2"><input style={{margin:0}} placeholder="Write a reply" value={rep[x.id]||''} onChange={ev=>setRep({...rep,[x.id]:ev.target.value})}/><button className="sm" onClick={()=>reply(x)}>Reply</button></div>}</div>):<p>No messages yet.</p>}</div>}
function Ptm(){const[l]=useGet('/t/ptm');return<div className="card"><h3>PTM Bookings</h3><T head={['Date','Time','Student','Class']} rows={(l||[]).map(x=>[x.date,x.slot,x.name,x.classId])} empty="No parents have booked a meeting yet."/></div>}
const Comm=()=><SubTabs tabs={[['Send Updates',Send],['Messages',Inbox],['PTM Bookings',Ptm]]}/>;

/* ---- Teacher Profile ---- */
function Details(){const[p]=useGet('/t/me');return p&&p.name?<DetailsForm p={p}/>:<p>Loading…</p>}
function DetailsForm({p}){const[f,set]=useForm(p),[m,e,run]=useAct();return<div className="card"><h3>Update Details</h3><F l="Name" value={f.name} onChange={set('name')}/><F l="Staff ID" value={f.id} disabled/><F l="Email" value={f.email} onChange={set('email')}/><F l="Phone" value={f.phone} onChange={set('phone')}/><F l="Qualification" value={f.qualification} onChange={set('qualification')}/><button onClick={()=>run(()=>api('/t/me',f),'Profile updated.')}>Save details</button><Msg m={m} e={e}/></div>}
function Pw(){const[f,set,setF]=useForm({current:'',password:'',again:''}),[m,e,run]=useAct();
  const save=()=>run(async()=>{if(f.password.length<6)throw new Error('New password must be at least 6 characters');if(f.password!==f.again)throw new Error('New passwords do not match');await api('/t/change-password',{current:f.current,password:f.password});setF({current:'',password:'',again:''})},'Password changed.');
  return<div className="card"><h3>Change Password</h3><F l="Current password" type="password" value={f.current} onChange={set('current')}/><F l="New password" type="password" value={f.password} onChange={set('password')}/><F l="Confirm new password" type="password" value={f.again} onChange={set('again')}/><button onClick={save}>Change password</button><Msg m={m} e={e}/><small>Demo current password: teacher123</small></div>}
const Profile=()=><SubTabs tabs={[['Update Details',Details],['Change Password',Pw]]}/>;

export default [['Dashboard',Dashboard],['Student Management',Students],['Attendance Management',Attendance],['Homework',Homework],['Study Material',Material],['Examination Management',Exams],['Parent Communication',Comm],['Notices',Notices],['Teacher Profile',Profile]];
