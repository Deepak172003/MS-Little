// PRIVACY POLICY for the public school website.
import LegalPage from '../components/LegalPage';
import {CONTACT,LEGAL_UPDATED} from '../content';
const S=[
['Who we are',['MS Little Champs School, '+CONTACT.address.slice(1).join(', ')+' (“the school”, “we”). This policy explains how we handle information shared through the public school website.']],
['Information you share',['If you contact us through an enquiry form, we receive the details you enter, such as your name, phone number, class of interest and message. If you contact us by email, phone or WhatsApp, we receive the information you choose to share through that service.']],
['How we use information',['We use enquiry details to respond to questions and discuss admissions or school information. We do not sell enquiry details. We may share information with service providers when needed to operate the website or reply to your request, and when required by law.']],
['External services',['Links to WhatsApp, email, maps and social media open services operated by others. Their own privacy policies apply when you use those services.']],
['Children’s photographs',['Photographs, names and videos of children are published on this website only with the written consent of their parents. To ask about a photograph or request its removal, contact the school.']],
['Your choices',['You may ask us to review, correct or delete information you sent through the website, subject to school record-keeping duties. Write to '+CONTACT.email+'.']],
['Changes to this policy',['We may update this policy from time to time. Changes take effect when published on this page.']],
['Contact us',['Questions about privacy: '+CONTACT.email+' or '+CONTACT.phone+'.']]];
export default()=><LegalPage title="Privacy Policy" updated={LEGAL_UPDATED} intro="We respect your family’s privacy. This policy explains how the school handles information shared through this website." sections={S}/>;
