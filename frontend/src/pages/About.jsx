// ABOUT US PAGE: School Info, Vision & Mission, Principal's Message, Achievements. Text lives in ../content.js
import { Sec, useSite } from '../components/common';
import { SCHOOL, VISION, MISSION, PRINCIPAL, ACHIEVEMENTS } from '../content';
const JUMP = [
  ['info', 'School Info'],
  ['vm', 'Vision & Mission'],
  ['principal', 'Principal’s Message'],
  ['ach', 'Achievements'],
];
export default function About() {
  const pg = useSite().pages;
  return (
    <>
      <h1>About Us</h1>
      <nav className="jump">
        {JUMP.map((j) => (
          <a
            key={j[0]}
            href={'#' + j[0]}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(j[0]).scrollIntoView({ behavior: 'smooth' });
            }}
          >
            {j[1]}
          </a>
        ))}
      </nav>
      <Sec id="info" title="School Info">
        <div className="card">
          <table>
            <tbody>
              {SCHOOL.info.map((r) => (
                <tr key={r[0]}>
                  <th>{r[0]}</th>
                  <td>{r[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Sec>
      <Sec id="vm" title="Vision & Mission">
        <div className="grid2">
          <div className="card vm-card vision-card">
            <div className="ico">✨</div>
            <h3>Our Vision</h3>
            <p>{VISION}</p>
            <p>We want every learner to feel safe, valued and ready to meet new challenges with curiosity and confidence.</p>
          </div>
          <div className="card vm-card mission-card">
            <div className="ico">🌱</div>
            <h3>Our Mission</h3>
            <ul>
              {MISSION.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="values-strip"><h3>What guides us</h3><p>Care · Curiosity · Confidence · Respect</p></div>
      </Sec>
      <Sec id="principal" title="Principal’s Message">
        <div className="card pr">
          <div className="avatar">
            {PRINCIPAL.photo ? <img src={PRINCIPAL.photo} alt={PRINCIPAL.name} /> : '👤'}
          </div>
          <div>
            {(pg.principalMessage ? [pg.principalMessage] : PRINCIPAL.message).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <b>{pg.principalName || PRINCIPAL.name}</b>
            <br />
            <small>{PRINCIPAL.title}</small>
          </div>
        </div>
      </Sec>
      <Sec id="ach" title="Achievements">
        <div className="grid">
          {ACHIEVEMENTS.map((a) => (
            <div className="card hl" key={a[0]}>
              <div className="ico">🏆</div>
              <h3>{a[0]}</h3>
              <p>{a[1]}</p>
            </div>
          ))}
        </div>
      </Sec>
    </>
  );
}
