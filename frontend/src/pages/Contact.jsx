// CONTACT PAGE: details come from ../content.js (CONTACT)
import {Enquiry} from '../components/common';
import {Icon} from '../components/Icons';
import {CONTACT} from '../content';
export default()=><><h1>Contact Us</h1><div className="grid2"><div className="card"><h3>Visit us</h3>
  <p className="cl"><span className="cic sm"><Icon n="pin"/></span><span>{CONTACT.address.join(', ')}</span></p>
  <p className="cl"><span className="cic sm"><Icon n="phone"/></span><a href={'tel:'+CONTACT.tel}>{CONTACT.phone}</a></p>
  <p className="cl"><span className="cic sm"><Icon n="mail"/></span><a href={'mailto:'+CONTACT.email}>{CONTACT.email}</a></p>
  <div className="btnrow left"><a className="btn" href={CONTACT.wa} target="_blank" rel="noopener noreferrer">WhatsApp us</a><a className="btn alt" href={CONTACT.map} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></div></div><Enquiry/></div></>;
