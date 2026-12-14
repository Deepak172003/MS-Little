// INFRASTRUCTURE PAGE: edit the list below.
import {FACILITY_PHOTOS} from '../content';
export default()=><><h1>Infrastructure & Facilities</h1><div className="grid3">{FACILITY_PHOTOS.map(([title,src,description])=><article className="card" key={title}><img src={src} alt={title} loading="lazy" style={{width:'100%',height:220,objectFit:'cover',borderRadius:12}}/><h3>{title}</h3><p>{description}</p></article>)}</div></>;
