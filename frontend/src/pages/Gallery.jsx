// GALLERY PAGE: photos and videos from ../content.js plus anything the admin uploads in Admin → Gallery & Content
import {Sec,VideoCard,useSite} from '../components/common';
import {GALLERY_PHOTOS,VIDEOS} from '../content';
export default function Gallery(){const site=useSite(),photos=[...site.photos.map(x=>[x.data,x.name]),...GALLERY_PHOTOS],videos=[...site.videos.map(x=>({title:x.title,id:x.vid})),...VIDEOS];
  return<><h1>Gallery</h1><Sec title="Photos"><div className="gal">{photos.map((g,i)=><figure key={i}><img src={g[0]} alt={g[1]} loading="lazy"/><figcaption>{g[1]}</figcaption></figure>)}</div></Sec>
  <Sec title="Videos"><div className="grid">{videos.map(v=><VideoCard key={v.title+(v.id||v.src)} v={v}/>)}</div></Sec></>}
