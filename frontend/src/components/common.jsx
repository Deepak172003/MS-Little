// Shared helpers used by many pages.
import {useState,useEffect} from 'react';
import {api} from '../api';
import {whatsappUrl} from '../content';
export const useGet=p=>{const[d,setD]=useState(null);const load=()=>api(p).then(setD).catch(()=>setD([]));useEffect(()=>{load()},[p]);return[d,load]};
export const Sec=({id,title,sub,children})=><section className="sec" id={id}><h2>{title}</h2><span className="bar"/>{sub&&<p className="sub">{sub}</p>}{children}</section>;
export const CardGrid=({items})=><div className="grid">{items.map(x=><div className="card" key={x[0]}><h3>{x[0]}</h3><p>{x[1]}</p></div>)}</div>;
export function Enquiry(){const empty={name:'',phone:'',cls:'',message:''},[f,setF]=useState(empty),[m,setM]=useState('');const set=k=>e=>setF({...f,[k]:e.target.value});
  const send=()=>{const message=['Hello, I would like to enquire about MS Little Champs School.',`Parent name: ${f.name||'Not provided'}`,`Phone: ${f.phone||'Not provided'}`,`Class applying for: ${f.cls||'Not provided'}`,`Message: ${f.message||'—'}`].join('\n');window.open(whatsappUrl(message),'_blank','noopener,noreferrer');setM('WhatsApp opened with your enquiry. Press Send in WhatsApp to share it.')};
  return<div className="card"><h3>Online enquiry</h3><input placeholder="Parent name" value={f.name} onChange={set('name')}/><input placeholder="Phone" value={f.phone} onChange={set('phone')}/><input placeholder="Class applying for" value={f.cls} onChange={set('cls')}/><textarea placeholder="Message" value={f.message} onChange={set('message')}/><button onClick={send}>Send enquiry on WhatsApp</button><p>{m}</p></div>}
export const VideoCard=({v})=><div className="card vid">{v.id?<iframe src={'https://www.youtube-nocookie.com/embed/'+v.id} title={v.title} loading="lazy" allowFullScreen/>:<video controls preload="none" playsInline poster={v.poster} src={v.src}/>}<h3>{v.title}</h3></div>;
export const mask=id=>'******'+String(id||'').slice(-4);
export function SubTabs({tabs}){const[i,setI]=useState(0),V=tabs[i][1];return<><div className="pills">{tabs.map((t,k)=><button key={t[0]} className={k===i?'on':''} onClick={()=>setI(k)}>{t[0]}</button>)}</div><V/></>}
/* ---- small form/table helpers used by the Teacher and Admin panels ---- */
export const useForm=init=>{const[f,setF]=useState(init);return[f,k=>e=>setF({...f,[k]:e.target.value}),setF]};
export const F=({l,...p})=><><label>{l}</label><input {...p}/></>;
export const Sel=({l,opts,...p})=><><label>{l}</label><select {...p}>{opts.map(o=>Array.isArray(o)?<option key={o[0]} value={o[0]}>{o[1]}</option>:<option key={o}>{o}</option>)}</select></>;
export const useAct=()=>{const[m,setM]=useState(''),[e,setE]=useState('');const run=async(fn,ok)=>{try{await fn();setM(ok);setE('')}catch(x){setE(x.message);setM('')}};return[m,e,run]};
export const Msg=({m,e})=><>{m&&<p className="ok">✔ {m}</p>}{e&&<p className="err">{e}</p>}</>;
export const T=({head,rows,empty})=>rows.length?<div className="tw"><table><thead><tr>{head.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>:<p>{empty||'Nothing here yet.'}</p>;
export const Bars=({rows,unit='%',max=100})=><div className="bars">{rows.map(r=><div key={r[0]} className="bar-row"><span>{r[0]}</span><div className="bar-track"><div className="bar-fill" style={{width:Math.min(100,100*(r[1]||0)/max)+'%'}}/></div><b>{r[1]==null?'—':r[1]+unit}</b></div>)}</div>;
export const readFile=(file,max=300000)=>new Promise((res,rej)=>{if(!file)return rej(new Error('Choose a file'));if(file.size>max)return rej(new Error('File too large for the demo (max '+Math.round(max/1000)+' KB)'));const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(new Error('Could not read the file'));r.readAsDataURL(file)});
export const todayStr=()=>{const n=new Date();return n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0')};
export const clsLabel=c=>'Class '+c.class+'-'+c.section;
export const useSite=()=>{const[s]=useGet('/site');return s&&s.pages?s:{photos:[],videos:[],pages:{}}};
