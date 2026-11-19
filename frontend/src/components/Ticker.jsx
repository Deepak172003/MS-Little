// Slim scrolling bar above the menu with the latest notices (pauses on hover)
import {Link} from 'react-router-dom';
import {useGet} from './common';
export default function Ticker(){const[n]=useGet('/notices'),items=(n||[]).slice(0,6);if(!items.length)return null;
  const row=items.map(x=><Link key={x.id} to="/notices">📢 {x.title}</Link>);
  return<div className="ticker" aria-label="Latest notices"><b className="tk-label">Latest</b><div className="tk-view"><div className="tk-track"><span>{row}</span><span aria-hidden="true">{row}</span></div></div></div>}
