// Page polish: scroll to top on every page change, fade-in of sections while scrolling, and a back-to-top button
import {useEffect,useState} from 'react';
import {useLocation} from 'react-router-dom';
export default function Effects(){const{pathname}=useLocation(),[top,setTop]=useState(false);
  useEffect(()=>{window.scrollTo(0,0)},[pathname]);
  useEffect(()=>{const on=()=>setTop(window.scrollY>600);on();window.addEventListener('scroll',on,{passive:true});return()=>window.removeEventListener('scroll',on)},[]);
  useEffect(()=>{if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
    const t=setTimeout(()=>document.querySelectorAll('main .sec,main .why,main .adm,main .cband').forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add('rv');io.observe(el)}}),60);
    return()=>{clearTimeout(t);io.disconnect()}},[pathname]);
  return top?<button className="totop" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>↑</button>:null}
