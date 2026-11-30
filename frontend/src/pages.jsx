import {useState,useEffect} from 'react';
import {Link} from 'react-router-dom';
import {api} from './api';
import {SCHOOL,VISION,MISSION,PRINCIPAL,MANAGEMENT,ACHIEVEMENTS,HIGHLIGHTS,QUICK,EVENTS,GALLERY,assetPath} from './content';

const Sec=({id,title,sub,children})=><section className="sec" id={id}><h2>{title}</h2>{sub&&<p className="sub">{sub}</p>}{children}</section>;

export function Home(){
  const[n,setN]=useState([]);useEffect(()=>{api('/notices').then(d=>setN(d.slice(0,4))).catch(()=>{})},[]);
  return<>
    <section className="hero"><div><span className="badge">Admissions Open</span><h1>Let’s your child fly.</h1><p>{SCHOOL.motto}. A caring school for Nursery to Class 10, with a parent portal that keeps you close to your child’s day.</p>
      <Link className="btn" to="/admissions">Apply for admission</Link> <Link className="btn alt" to="/login">Parent login</Link></div>
      <img src={assetPath('/logo.jpg')} alt="MS Little Champs School emblem"/></section>
    <Sec title="Highlights"><div className="grid">{HIGHLIGHTS.map(h=><div className="card hl" key={h[1]}><div className="ico">{h[0]}</div><h3>{h[1]}</h3><p>{h[2]}</p></div>)}</div></Sec>
    <Sec title="Quick Links"><div className="grid">{QUICK.map(q=><Link className="card ql" key={q[0]} to={q[1]}><h3>{q[0]} →</h3><p>{q[2]}</p></Link>)}</div></Sec>
    <Sec title="Latest Updates"><div className="card">{n.length?n.map(x=><p key={x.id}><span className="tag">{x.date}</span>{x.title}</p>):<p>No updates yet.</p>}<Link to="/notices">All notices →</Link></div></Sec>
    <Sec title="About Us" sub="A school where every child is known by name."><div className="card"><p>{VISION}</p><Link className="btn" to="/about">Read more about us</Link></div></Sec>
  </>}

export function About(){return<>
  <h1>About Us</h1>
  <nav className="jump">{[['info','School Info'],['vm','Vision & Mission'],['principal','Principal’s Message'],['mgmt','Our Management'],['ach','Achievements']].map(j=><a key={j[0]} href={'#'+j[0]} onClick={e=>{e.preventDefault();document.getElementById(j[0]).scrollIntoView({behavior:'smooth'})}}>{j[1]}</a>)}</nav>
  <Sec id="info" title="School Info"><div className="card"><table><tbody>{SCHOOL.info.map(r=><tr key={r[0]}><th>{r[0]}</th><td>{r[1]}</td></tr>)}</tbody></table></div></Sec>
  <Sec id="vm" title="Vision & Mission"><div className="grid2"><div className="card"><h3>Our Vision</h3><p>{VISION}</p></div><div className="card"><h3>Our Mission</h3><ul>{MISSION.map(m=><li key={m}>{m}</li>)}</ul></div></div></Sec>
  <Sec id="principal" title="Principal’s Message"><div className="card pr"><div className="avatar">{PRINCIPAL.photo?<img src={PRINCIPAL.photo} alt={PRINCIPAL.name}/>:'👤'}</div><div>{PRINCIPAL.message.map((p,i)=><p key={i}>{p}</p>)}<b>{PRINCIPAL.name}</b><br/><small>{PRINCIPAL.title}</small></div></div></Sec>
  <Sec id="mgmt" title="Our Management"><div className="grid">{MANAGEMENT.map((m,i)=><div className="card tc" key={i}><div className="avatar">👤</div><h3>{m[0]}</h3><p>{m[1]}</p></div>)}</div></Sec>
  <Sec id="ach" title="Achievements"><div className="grid">{ACHIEVEMENTS.map(a=><div className="card hl" key={a[0]}><div className="ico">🏆</div><h3>{a[0]}</h3><p>{a[1]}</p></div>)}</div></Sec>
</>}

export const Gallery=()=><><h1>Gallery</h1><p className="sub">Photos, videos, events and school life. Replace these tiles with real pictures later.</p><div className="grid">{GALLERY.map(g=><div className="tile" key={g[0]} style={{background:`linear-gradient(135deg,${g[1]})`}}>{g[0]}</div>)}</div></>;
export function News(){const[n,setN]=useState([]);useEffect(()=>{api('/notices').then(setN).catch(()=>{})},[]);
  return<><h1>News & Events</h1><div className="grid2"><div className="card"><h3>Latest news</h3>{n.map(x=><p key={x.id}><span className="tag">{x.date}</span>{x.title}</p>)}</div><div className="card"><h3>Upcoming events</h3>{EVENTS.map(e=><p key={e[0]}><b>{e[0]}</b><br/>{e[1]} · {e[2]}</p>)}</div></div></>}
