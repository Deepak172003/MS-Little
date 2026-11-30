// ACADEMICS PAGE: edit the list below.
import {CardGrid,Sec} from '../components/common';
import DownloadCard from '../components/DownloadCard';
import {SYLLABUS_FILES,BROCHURE} from '../content';
const ITEMS=[['Nursery, LKG & UKG','Play-based learning: phonics, numbers, rhymes, art and motor skills.'],['Classes 1–5','English, Hindi, Maths, EVS, Computers, Art and Games.'],['Classes 6–8','Science, Social Science, languages, Maths and Computer Lab work.'],['Classes 9–10','Board preparation with tests, revision plans and career guidance.'],['Teaching methodology','Activity-based lessons, regular assessment and small-group support.'],['Syllabus','Download the subject overview for each stage from the Downloads section below.']];
export default()=><><h1>Academics</h1><CardGrid items={ITEMS}/>
  <Sec title="Syllabus" sub="Download the syllabus for each class or stage."><div className="grid">{SYLLABUS_FILES.map(f=><DownloadCard key={f[0]} title={'Syllabus – '+f[0]} desc={f[2]} file={f[1]}/>)}</div></Sec>
  <Sec title="School Brochure" sub="Everything about the school in two pages."><div className="grid"><DownloadCard title="MS Little Champs Brochure" desc="Welcome, highlights, approach, how to apply and contact details" file={BROCHURE}/></div></Sec></>;
