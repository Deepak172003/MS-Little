// A card with a Download button for a PDF in public/downloads
import {Icon} from './Icons';
export default function DownloadCard({title,desc,file}){return<a className="card dl" href={file} download><span className="dl-ico"><Icon n="download"/></span><div><h3>{title}</h3>{desc&&<p>{desc}</p>}<span className="btn sm">Download PDF</span></div></a>}
