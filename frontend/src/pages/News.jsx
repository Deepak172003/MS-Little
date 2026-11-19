// NEWS & EVENTS PAGE: news = notices, events from ../content.js (EVENTS)
import {useGet} from '../components/common';
import {EVENTS} from '../content';
export default function News(){const[n]=useGet('/notices');return<><h1>News & Events</h1><div className="grid2"><div className="card"><h3>Latest news</h3>{(n||[]).map(x=><p key={x.id}><span className="tag">{x.date}</span>{x.title}</p>)}</div><div className="card"><h3>Upcoming events</h3>{EVENTS.map(e=><p key={e[0]}><b>{e[0]}</b><br/>{e[1]} · {e[2]}</p>)}</div></div></>}
