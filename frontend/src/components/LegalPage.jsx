// Layout for Terms of Use and Privacy Policy: title, short intro, jump links and numbered sections.
// A section is [heading, [paragraph or [list items], ...]]
export default function LegalPage({title,updated,intro,sections}){
  const go=i=>document.getElementById('s'+i).scrollIntoView({behavior:'smooth',block:'start'});
  return<div className="legalpage"><h1>{title}</h1><p className="note">Last updated: {updated}</p><p>{intro}</p>
    <nav className="jump" aria-label="Sections">{sections.map((s,i)=><a key={i} href={'#s'+i} onClick={e=>{e.preventDefault();go(i)}}>{i+1}. {s[0]}</a>)}</nav>
    {sections.map((s,i)=><section className="legal" id={'s'+i} key={i}><h2>{i+1}. {s[0]}</h2>{s[1].map((b,j)=>Array.isArray(b)?<ul key={j}>{b.map(x=><li key={x}>{x}</li>)}</ul>:<p key={j}>{b}</p>)}</section>)}</div>}
