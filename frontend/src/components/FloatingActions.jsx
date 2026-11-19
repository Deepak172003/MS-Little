// Floating "Admission Form / Pay Fees" tabs and WhatsApp button on desktop; a bottom action bar on phones
import {Link,useLocation} from 'react-router-dom';
import {CONTACT} from '../content';
import {Icon} from './Icons';
export default function FloatingActions(){const{pathname}=useLocation();if(pathname.startsWith('/portal'))return null;
  return<><div className="fab"><Link to="/admissions"><Icon n="form"/>Admission Form</Link></div>
    <a className="wa" href={CONTACT.wa} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"><Icon n="whatsapp"/></a>
    <nav className="mbar" aria-label="Quick actions"><a href={'tel:'+CONTACT.tel}><Icon n="phone"/>Call</a><a href={CONTACT.wa} target="_blank" rel="noopener noreferrer"><Icon n="whatsapp"/>WhatsApp</a><Link to="/admissions"><Icon n="form"/>Apply</Link></nav></>}
