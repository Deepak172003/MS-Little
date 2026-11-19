// Small social icons (Facebook, Instagram, YouTube, X)
export const SocialIcon=({n})=>{const p={width:26,height:26,viewBox:'0 0 24 24','aria-hidden':true};
  if(n==='Facebook')return<svg {...p}><path fill="currentColor" d="M14 8V6.5c0-.7.3-1 1-1h2V2h-3c-3 0-4.5 1.8-4.5 4.3V8H7v3.5h2.5V22H14V11.5h2.8L17.2 8z"/></svg>;
  if(n==='Instagram')return<svg {...p} fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>;
  if(n==='YouTube')return<svg {...p}><rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor"/><path d="M10 9l5 3-5 3z" fill="#fff"/></svg>;
  return<svg {...p} stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 4l14 16M19 4L5 20"/></svg>};
