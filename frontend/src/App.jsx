// APP: ticker + menu (hamburger on phones) + page routes + footer + floating actions.
// To add a page: create src/pages/MyPage.jsx, import it here, add one NAV item and one ROUTES entry.
import {useState,useEffect} from 'react';
import {HashRouter,Routes,Route,NavLink,Link,useLocation} from 'react-router-dom';
import Home from './pages/Home';import About from './pages/About';import Academics from './pages/Academics';import Infrastructure from './pages/Infrastructure';
import Admissions from './pages/Admissions';import Gallery from './pages/Gallery';import News from './pages/News';import Notices from './pages/Notices';
import Footer from './components/Footer';import FloatingActions from './components/FloatingActions';import Effects from './components/Effects';
import Terms from './pages/Terms';import Privacy from './pages/Privacy';import Contact from './pages/Contact';import Login from './pages/Login';import Portal from './portal/Portal';
import {assetPath} from './content';
const NAV=[['/','Home'],['/about','About Us'],['dd','Academics',[['/academics','Academics'],['/admissions','Admissions'],['/news','News & Events'],['/notices','Notices']]],['/infrastructure','Infrastructure'],['/gallery','Gallery'],['/contact','Contact']];
const ROUTES=[['/',Home],['/about',About],['/academics',Academics],['/infrastructure',Infrastructure],['/admissions',Admissions],['/gallery',Gallery],['/news',News],['/notices',Notices],['/contact',Contact],['/terms',Terms],['/privacy',Privacy],['/login',Login],['/portal',Portal]];
function Dropdown({label,items}){const[open,setOpen]=useState(false),{pathname}=useLocation(),act=items.some(i=>i[0]===pathname);useEffect(()=>setOpen(false),[pathname]);
  return<div className={'dd'+(open?' open':'')+(act?' act':'')}><button className="dd-btn" aria-haspopup="true" aria-expanded={open} onClick={()=>setOpen(!open)}>{label} <span className="caret" aria-hidden="true">▾</span></button><div className="dd-menu">{items.map(i=><NavLink key={i[0]} to={i[0]} end>{i[1]}</NavLink>)}</div></div>}
function Header(){const[open,setOpen]=useState(false),[sc,setSc]=useState(false),{pathname}=useLocation();useEffect(()=>setOpen(false),[pathname]);
  useEffect(()=>{const f=()=>setSc(window.scrollY>12);f();window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f)},[]);
  return<header className={'site-header'+(sc?' scrolled':'')}><Link to="/" className="brand" aria-label="MS Little Champs School – home"><img src={assetPath('/logo-round.png')} alt="MS Little Champs School – Let’s Your Child Fly"/></Link>
    <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}><span/><span/><span/></button>
    <nav className={'nav'+(open?' open':'')} aria-label="Main menu">{NAV.map(n=>n[2]?<Dropdown key={n[0]} label={n[1]} items={n[2]}/>:<NavLink key={n[0]} to={n[0]}>{n[1]}</NavLink>)}<NavLink className="loginlink" to="/login">Login</NavLink></nav></header>}
export default()=><HashRouter><Header/><main><Routes>{ROUTES.map(r=>{const P=r[1];return<Route key={r[0]} path={r[0]} element={<P/>}/>})}</Routes></main><Footer/><FloatingActions/><Effects/></HashRouter>;
