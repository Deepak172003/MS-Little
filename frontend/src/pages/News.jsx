// NEWS & EVENTS PAGE: news = notices, events from ../content.js (EVENTS)
import {Sec,VideoCard,useSite} from '../components/common';
import {EVENT_PHOTOS,EVENT_VIDEOS} from '../content';
export default function News(){const site=useSite(),videos=[...site.videos.map(v=>({title:v.title,id:v.vid})),...EVENT_VIDEOS];return<><h1>Events</h1><Sec title="School Events & Celebrations"><div className="gal">{EVENT_PHOTOS.map(([title,src])=><figure key={src}><img src={src} alt={title} loading="lazy"/><figcaption>{title}</figcaption></figure>)}</div></Sec><Sec title="Event Videos"><div className="grid">{videos.map(v=><VideoCard key={v.src||v.id} v={v}/>)}</div></Sec></>}
