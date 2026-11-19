// ADMISSIONS PAGE: process, eligibility, documents, fees, enquiry form.
import {Enquiry} from '../components/common';
const BLOCKS=[['Admission process',['Submit online enquiry','Visit school for interaction','Submit documents','Pay fees and confirm seat']],['Eligibility',['Nursery: 3+ years','LKG: 4+ years','UKG: 5+ years','Class 1: 6+ years (as on 1 April)']],['Required documents',['Birth certificate','Aadhaar of child and parent','Previous report card / TC','4 passport photos']],['Fee structure',['Class-wise fee table is available at the school office. [Add fee details here]']]];
export default()=><><h1>Admissions</h1><div className="grid2"><div>{BLOCKS.map(b=><div className="card" key={b[0]}><h3>{b[0]}</h3><ul>{b[1].map(x=><li key={x}>{x}</li>)}</ul></div>)}</div><Enquiry/></div></>;
