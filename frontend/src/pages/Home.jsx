// HOME PAGE, top to bottom: Hero → Welcome → Toppers → Our Approach → Principal → Social → Gallery → Videos → Admission + Latest Updates → Contact.
// All text lives in ../content.js
import {useState} from 'react';
import {Link} from 'react-router-dom';
import BannerSlider from '../components/BannerSlider';
import Ticker from '../components/Ticker';
import {Sec,useGet,VideoCard,useSite} from '../components/common';
import {SocialIcon} from '../components/Social';
import {Icon} from '../components/Icons';
import {WELCOME,HIGHLIGHTS,TOPPER_YEAR,TOPPER_CLASSES,TOPPERS,APPROACH,PRINCIPAL,SOCIAL,ADMISSION_FORM,APPLY_STEPS,WHY,WHY_INTRO,GALLERY_PHOTOS,VIDEOS,CONTACT,assetPath} from '../content';
const COLORS=['#7cb342','#ffb300','#1b3a5c','#ee7f1a','#8e24aa','#d81b60'];
function Toppers(){const[c,setC]=useState(TOPPER_CLASSES[0]);
  return<Sec title="Our Toppers" sub={'Academic session '+TOPPER_YEAR}><div className="pills">{TOPPER_CLASSES.map(x=><button key={x} className={x===c?'on':''} onClick={()=>setC(x)}>Class {x}</button>)}</div>
    <div className="grid3">{TOPPERS[c].map(t=><div className="card tp" key={t.rank}><span className="medal">{['🥇','🥈','🥉'][t.rank-1]}</span><div className="avatar">{t.photo?<img src={t.photo} alt={t.name}/>:'🎓'}</div><h3>{t.name}</h3><p><b>{t.score}</b></p><small>Class {c} · Rank {t.rank}</small></div>)}</div></Sec>}
export default function Home(){const[n]=useGet('/notices'),site=useSite(),pg=site.pages;return<>
  <h1 className="sr-only">MS Little Champs School – Nursery to Class 10</h1>
  <BannerSlider/>
  <Ticker/>
  <section className="sec"><div className="split2"><div><h2>{WELCOME.title[0]}<em>{WELCOME.title[1]}</em></h2><span className="bar"/>{[pg.welcome||WELCOME.text[0],...WELCOME.text.slice(1)].map(t=><p key={t}>{t}</p>)}<Link className="btn" to="/about">Read more →</Link></div><img className="wimg" src={assetPath('/photos/event-4.webp')} alt="Students of MS Little Champs School enjoying a school activity"/></div>
    <div className="grid hlgrid" style={{marginTop:26}}>{HIGHLIGHTS.map(h=><div className="card hl" key={h[1]}><div className="ico">{h[0]}</div><h3>{h[1]}</h3><p>{h[2]}</p></div>)}</div></section>
  <Toppers/>
  <Sec title="Our Approach"><div className="appr">
    <div className="col">{APPROACH.slice(0,3).map((a,i)=><div className="ai" key={a[0]}><span className="num" style={{background:COLORS[i]}}>0{i+1}</span><div><h3>{a[0]}</h3><p>{a[1]}</p></div></div>)}</div>
    <img src={assetPath('/photos/event-2.webp')} alt="Students enjoying a fruit activity" style={{objectPosition:"40% 50%"}}/>
    <div className="col">{APPROACH.slice(3).map((a,i)=><div className="ai" key={a[0]}><span className="num" style={{background:COLORS[i+3]}}>0{i+4}</span><div><h3>{a[0]}</h3><p>{a[1]}</p></div></div>)}</div></div></Sec>
  <Sec title="Principal’s Message"><div className="pm"><div className="pframe"><div className="pbox"/>{PRINCIPAL.photo?<img src={PRINCIPAL.photo} alt={PRINCIPAL.name}/>:<div className="pph">👤</div>}</div>
    <div><h3 style={{fontSize:26,margin:0}}>{pg.principalName||PRINCIPAL.name}</h3><p className="role">Principal</p><p><i>{pg.principalMessage||PRINCIPAL.message[0]}</i></p><Link className="btn alt" to="/about">Read full message</Link></div></div></Sec>
  <Sec title="Follow Us on Social Media"><div className="social2">{SOCIAL.map(s=><div className="soc" key={s.name} style={{'--c':s.color}}><span className="sico"><SocialIcon n={s.name}/></span><b>{s.name}</b><small>{s.handle}</small>{s.shot&&<a href={s.url} target="_blank" rel="noopener noreferrer"><img className="shot" src={s.shot} alt={s.name+' page screenshot'} loading="lazy"/></a>}<a className="btn sm" href={s.url} target="_blank" rel="noopener noreferrer">Follow us on {s.name}</a></div>)}</div></Sec>
  <Sec title="Gallery"><div className="gal">{[...site.photos.map(x=>[x.data,x.name]),...GALLERY_PHOTOS].slice(0,4).map(g=><figure key={g[0]}><img src={g[0]} alt={g[1]} loading="lazy"/><figcaption>{g[1]}</figcaption></figure>)}</div><p><Link className="btn alt" to="/gallery">View full gallery →</Link></p></Sec>
  <Sec title="Videos"><div className="grid">{[...site.videos.map(x=>({title:x.title,id:x.vid})),...VIDEOS].slice(0,3).map(v=><VideoCard key={v.title} v={v}/>)}</div><p><Link className="btn alt" to="/gallery">More videos →</Link></p></Sec>
  <section className="why"><div className="why-in"><div><h2>Why <em>MS Little Champs?</em></h2><span className="bar"/><p>{WHY_INTRO}</p><div className="btnrow left"><Link className="btn" to="/admissions">Apply for admission</Link><a className="btn alt" href={"tel:"+CONTACT.tel}>Call {CONTACT.phone}</a></div></div>
    <div className="why-grid">{WHY.map(w=><div className="why-card" key={w[1]}><span className="why-ico">{w[0]}</span><div><h3>{w[1]}</h3><p>{w[2]}</p></div></div>)}</div></div></section>
  <section className="adm"><div className="adm-in"><div><h2>Admission Open</h2><p>If you share our vision of child-centric education, we would like to invite you to join us. Apply online or visit the school for more details.</p><Link className="btn" to="/admissions">Apply now</Link> <Link className="btn alt2" to="/contact">Enquire</Link> <a className="btn alt2" href={ADMISSION_FORM} download>Download form</a></div>
    <div className="upd"><h3>Latest Updates</h3>{(n||[]).slice(0,5).map(x=><p key={x.id}><span className="tag">{x.date}</span>{x.title}</p>)}<Link to="/notices">All notices →</Link></div></div><h3 className="how">How to apply</h3><div className="steps">{APPLY_STEPS.map((t,i)=><div className="step" key={t}><span>{i+1}</span>{t}</div>)}</div></section>
  <section className="sec cband"><h2>Contact Us</h2><span className="bar"/><p>Welcome to MS Little Champs School. We are glad to have you around.</p>
    <div className="cinfo"><div className="ci"><span className="cic"><Icon n="pin"/></span><div>{CONTACT.address.map(a=><span key={a}>{a}<br/></span>)}</div></div>
      <div className="ci"><span className="cic"><Icon n="phone"/></span><div><a href={"tel:"+CONTACT.tel}>{CONTACT.phone}</a></div></div>
      <div className="ci"><span className="cic"><Icon n="mail"/></span><div><a href={"mailto:"+CONTACT.email}>{CONTACT.email}</a></div></div></div>
    <div className="btnrow"><Link className="btn" to="/contact">Send an enquiry</Link><a className="btn alt2" href={CONTACT.wa} target="_blank" rel="noopener noreferrer">WhatsApp us</a></div></section></>}
