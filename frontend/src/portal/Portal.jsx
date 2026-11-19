// PORTAL SHELL: sidebar with the sections of the logged-in role (parent / teacher / admin)
import {useState,Fragment} from 'react';
import {Navigate,useNavigate} from 'react-router-dom';
import {auth} from '../api';
import parent,{ParentShell} from './ParentPortal';import teacher from './TeacherPortal';import admin from './AdminPortal';
export default function Portal(){const u=auth.user,nav=useNavigate(),[tab,setTab]=useState(0);if(!u)return<Navigate to="/login"/>;
  const tabs={parent,teacher,admin}[u.role],View=tabs[tab][1],Wrap=u.role==='parent'?ParentShell:Fragment;
  return<><h1>Welcome, {u.name}</h1><div className="pl"><div className="side-select"><select aria-label="Portal section" value={tab} onChange={e=>setTab(+e.target.value)}>{tabs.map((t,i)=><option key={t[0]} value={i}>{t[0]}</option>)}</select><button className="alt" onClick={()=>{auth.clear();nav('/')}}>Log out</button></div><aside className="side">{tabs.map((t,i)=><button key={t[0]} className={i===tab?'on':''} onClick={()=>setTab(i)}>{t[0]}</button>)}<button onClick={()=>{auth.clear();nav('/')}}>Log out</button></aside>
    <section className="pbody"><h2 className="ph">{tabs[tab][0]}</h2><Wrap><View/></Wrap></section></div></>}
