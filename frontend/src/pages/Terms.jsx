// TERMS OF USE for the public school website.
import LegalPage from '../components/LegalPage';
import {CONTACT,LEGAL_UPDATED} from '../content';
const S=[
['Using this website',['This website shares information about MS Little Champs School, its facilities, events and admissions. By using the site, you agree to use it lawfully and respectfully.','We may update website content and these terms from time to time. Changes take effect when published here.','These terms are governed by the laws of India. Any dispute will be subject to the courts at Bokaro, Jharkhand.']],
['Enquiries and admissions',['Information on this website is provided as a general guide. Please contact the school office to confirm current admission requirements, class timings, fees and other details. Sending an enquiry does not confirm admission or reserve a place.']],
['School content and photographs',['The text, logo, photographs and videos on this website belong to MS Little Champs School or are used with permission. Please do not copy or reuse them without written permission. Photographs of children are published only with their parents’ consent.']],
['External links',['This website may link to services such as WhatsApp, email, maps or social media. Those services are operated by others and their own terms and privacy policies apply when you use them.']],
['Limits of liability',['We take care to keep the information on this website current, but details may change. Contact the school office to confirm information before relying on it.']],
['Contact us',['MS Little Champs School, '+CONTACT.address.slice(1).join(', ')+'. Phone: '+CONTACT.phone+'. Email: '+CONTACT.email+'.']]];
export default()=><LegalPage title="Terms of Use" updated={LEGAL_UPDATED} intro="Please read these terms before using the MS Little Champs School website." sections={S}/>;
