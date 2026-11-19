// NOTICES PAGE
import {useGet} from '../components/common';
export default function Notices(){const[n]=useGet('/notices');return<><h1>Notices & Announcements</h1>{(n||[]).map(x=><div className="card" key={x.id}><b>{x.date}</b> · {x.type} — {x.title}</div>)}</>}
