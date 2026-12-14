// HOME HERO BANNERS: text and real buttons are code; the photo on the right is an image in public/hero/.
// To change a banner edit its entry in SLIDES. To use your own photo, put it in public/hero/ and change `photo`.
// `pos` = which part of the photo stays visible (x% y%).
import {useState,useEffect} from 'react';
import {Link} from 'react-router-dom';
import {assetPath} from '../content';
const SLIDES=[
 {theme:'sky',photo:assetPath('/hero/h1.webp'),pos:'50% 70%',alt:'Students together in front of the school building',kicker:'Admissions Open',title:['A Perfect Start for a ','Successful Life'],sub:'Learn · Explore · Excel',cta:['Join Our School','/admissions'],ghost:['Our Academics','/academics']},
 {theme:'sun',photo:assetPath('/hero/h2.webp'),pos:'50% 40%',alt:'Smiling students looking at a globe',kicker:'Welcome to MS Little Champs',title:['Where Every Child ','Shines'],sub:'Encouraging curiosity, creativity and confidence.',cta:['Explore More','/about'],ghost:['See Gallery','/gallery'],chips:[['📖','Interactive Learning'],['🪷','Personal Care & Attention'],['⭐','Excellent Results']]},
 {theme:'board',photo:assetPath('/hero/h3.webp'),pos:'50% 30%',alt:'A student dreaming about the future at her desk',kicker:'Quality Education',title:['Learn Today… ','Lead Tomorrow…'],sub:'Quality education for a brighter future.',cta:['Discover Our School','/academics'],ghost:['Contact Us','/contact']},
 {theme:'navy',photo:assetPath('/hero/h4.webp'),pos:'50% 35%',alt:'Smiling students outside the school',kicker:'Nursery to Class 10',title:['Building Bright ','Futures Together'],sub:'A nurturing environment for holistic development.',cta:['Enroll Now','/admissions'],ghost:['See Gallery','/gallery'],chips:[['🎓','Expert Faculty'],['🏆','Holistic Learning'],['👥','Safe & Caring Campus']]}];
const Chev=({flip})=><svg viewBox="0 0 24 24" width="22" height="22" style={flip?{transform:'scaleX(-1)'}:null} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>;
export default function BannerSlider(){
  const[i,setI]=useState(0),[pause,setPause]=useState(false),n=SLIDES.length,s=SLIDES[i];
  useEffect(()=>{if(pause)return;const t=setInterval(()=>setI(x=>(x+1)%n),6000);return()=>clearInterval(t)},[pause,n]);
  return<div className="slider" role="region" aria-roledescription="carousel" aria-label="School highlights" onMouseEnter={()=>setPause(true)} onMouseLeave={()=>setPause(false)} onFocus={()=>setPause(true)} onBlur={()=>setPause(false)}>
    <div className={'bs t-'+s.theme} key={i}>
      <div className="bs-ring"/>
      <div className="bs-photo"><img src={s.photo} alt={s.alt} style={{objectPosition:s.pos}}/></div>
      <div className="bs-text">
        <div className="bs-brand"><img src={assetPath('/logo-round.png')} alt=""/><span><b>MS Little Champs School</b><small>Let’s Your Child Fly</small></span></div>
        <span className="bs-kick">{s.kicker}</span>
        <h2>{s.title[0]}<em>{s.title[1]}</em></h2><p>{s.sub}</p>
        <div className="bs-cta"><Link className="cta" to={s.cta[1]}>{s.cta[0]} →</Link><Link className="ghost" to={s.ghost[1]}>{s.ghost[0]}</Link></div>
        {s.chips&&<div className="chips">{s.chips.map(c=><span key={c[1]}>{c[0]} {c[1]}</span>)}</div>}
      </div>
    </div>
    <button className="arrow prev" aria-label="Previous banner" onClick={()=>setI((i+n-1)%n)}><Chev flip/></button><button className="arrow next" aria-label="Next banner" onClick={()=>setI((i+1)%n)}><Chev/></button>
    <div className="dots">{SLIDES.map((_,k)=><button key={k} aria-label={'Show banner '+(k+1)} aria-current={k===i} className={k===i?'on':''} onClick={()=>setI(k)}/>)}</div></div>}
