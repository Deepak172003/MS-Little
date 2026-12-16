// Shared helpers used by many pages.
import {useState} from 'react';
import {whatsappUrl} from '../content';
export const Sec=({id,title,sub,children})=><section className="sec" id={id}><h2>{title}</h2><span className="bar"/>{sub&&<p className="sub">{sub}</p>}{children}</section>;
export const CardGrid=({items})=><div className="grid">{items.map(x=><div className="card" key={x[0]}><h3>{x[0]}</h3><p>{x[1]}</p></div>)}</div>;
export function Enquiry(){const empty={name:'',phone:'',cls:'',message:''},[f,setF]=useState(empty),[m,setM]=useState('');const set=k=>e=>setF({...f,[k]:e.target.value});
  const send=()=>{const message=['Hello, I would like to enquire about MS Little Champs School.',`Parent name: ${f.name||'Not provided'}`,`Phone: ${f.phone||'Not provided'}`,`Class applying for: ${f.cls||'Not provided'}`,`Message: ${f.message||'—'}`].join('\n');window.open(whatsappUrl(message),'_blank','noopener,noreferrer');setM('WhatsApp opened with your enquiry. Press Send in WhatsApp to share it.')};
  return<div className="card"><h3>Online enquiry</h3><input placeholder="Parent name" value={f.name} onChange={set('name')}/><input placeholder="Phone" value={f.phone} onChange={set('phone')}/><input placeholder="Class applying for" value={f.cls} onChange={set('cls')}/><textarea placeholder="Message" value={f.message} onChange={set('message')}/><button onClick={send}>Send Enquiry</button><p>{m}</p></div>}
export const VideoCard=({v})=><div className="card vid">{v.id?<iframe src={'https://www.youtube-nocookie.com/embed/'+v.id} title={v.title} loading="lazy" allowFullScreen/>:<video controls preload="none" playsInline poster={v.poster} src={v.src}/>}<h3>{v.title}</h3></div>;
export const useSite=()=>({photos:[],videos:[],pages:{}});
