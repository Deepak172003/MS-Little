// APP: ticker + menu (hamburger on phones) + page routes + footer + floating actions.
// To add a page: create src/pages/MyPage.jsx, import it here, add one NAV item and one ROUTES entry.
import {useState,useEffect} from 'react';
import {HashRouter,Routes,Route,NavLink,Link,useLocation} from 'react-router-dom';
import Home from './pages/Home';import About from './pages/About';import Academics from './pages/Academics';import Infrastructure from './pages/Infrastructure';
import Admissions from './pages/Admissions';import Gallery from './pages/Gallery';import News from './pages/News';import Notices from './pages/Notices';
import Footer from './components/Footer';import Ticker from './components/Ticker';import FloatingActions from './components/FloatingActions';import Effects from './components/Effects';
import Contact from './pages/Contact';import Login from './pages/Login';import Portal from './portal/Portal';
const NAV=[['/','Home'],['/about','About Us'],['/academics','Academics'],['/infrastructure','Infrastructure'],['/admissions','Admissions'],['/gallery','Gallery'],['/news','News & Events'],['/notices','Notices'],['/contact','Contact']];
const ROUTES=[['/',Home],['/about',About],['/academics',Academics],['/infrastructure',Infrastructure],['/admissions',Admissions],['/gallery',Gallery],['/news',News],['/notices',Notices],['/contact',Contact],['/login',Login],['/portal',Portal]];
function Header(){const[open,setOpen]=useState(false),{pathname}=useLocation();useEffect(()=>setOpen(false),[pathname]);
  return<header><Link to="/" className="brand" aria-label="MS Little Champs School – home"><img src="./logo-round.png" alt="MS Little Champs School – Let’s Your Child Fly"/></Link>
    <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}><span/><span/><span/></button>
    <nav className={'nav'+(open?' open':'')} aria-label="Main menu">{NAV.map(n=><NavLink key={n[0]} to={n[0]}>{n[1]}</NavLink>)}<NavLink className="loginlink" to="/login">Login</NavLink></nav></header>}
export default()=><HashRouter><Ticker/><Header/><main><Routes>{ROUTES.map(r=>{const P=r[1];return<Route key={r[0]} path={r[0]} element={<P/>}/>})}</Routes></main><Footer/><FloatingActions/><Effects/></HashRouter>;
