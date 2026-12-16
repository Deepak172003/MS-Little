// SITE FOOTER (shown on every page). Text comes from ../content.js
import {Link} from 'react-router-dom';
import {QUICK,CONTACT,SOCIAL,SCHOOL,FOOTER_QUOTE,assetPath} from '../content';
import {SocialIcon} from './Social';
export default()=><footer className="ft"><div className="ft-in">
  <div className="ft-about"><img className="ft-logo" src={assetPath('/logo-round.png')} alt="MS Little Champs School"/><p><b>MS Little Champs School</b><br/>{SCHOOL.motto} · Nursery to Class 10</p><blockquote className="ft-quote">“{FOOTER_QUOTE}”</blockquote></div>
  <div className="ft-quick"><h4>Quick Links</h4>{QUICK.map(q=><Link key={q[0]} to={q[1]}>{q[0]}</Link>)}</div>
  <div className="ft-contact"><h4>Contact</h4>{CONTACT.address.map(a=><span key={a}>{a}<br/></span>)}<a href={'tel:'+CONTACT.tel}>{CONTACT.phone}</a><a href={'mailto:'+CONTACT.email}>{CONTACT.email}</a>
    <div className="socrow" style={{justifyContent:'flex-start'}}>{SOCIAL.map(s=><a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name} style={{"--c":s.color}}><SocialIcon n={s.name}/></a>)}</div></div></div>
  <p className="copy">© {new Date().getFullYear()} MS Little Champs School. All rights reserved.<span className="legal-links"><Link to="/terms">Terms of Use</Link><Link to="/privacy">Privacy Policy</Link></span></p></footer>;
