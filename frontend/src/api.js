// FRONTEND-ONLY MODE: all data (students, teachers, attendance, fees, marks…) is kept in the browser (localStorage) so the site works with no server.
// When your backend is ready, set USE_MOCK=false and every screen calls the real /api instead (same paths).
export const USE_MOCK=true;
export const auth={get user(){try{return JSON.parse(localStorage.getItem('u'))}catch{return null}},set(t,u){localStorage.setItem('t',t);localStorage.setItem('u',JSON.stringify(u))},clear(){['t','u','loginAt','loginHow'].forEach(k=>localStorage.removeItem(k))}};

const KEY='mslc-demo-db-v3',OTP='123456',DAYS=['Mon','Tue','Wed','Thu','Fri','Sat'];
const ymd=(y,m,d)=>`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
const today=()=>{const n=new Date();return ymd(n.getFullYear(),n.getMonth()+1,n.getDate())};
const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
const rot=(a,i)=>a.map((_,k)=>a[(k+i)%a.length]);
const cid=s=>s.class+'-'+s.section;
const sum=a=>a.reduce((x,y)=>x+y,0);
const TERMS=[['Apr–Jun','2026-04-15'],['Jul–Sep','2026-07-15'],['Oct–Dec','2026-11-30'],['Jan–Mar','2027-02-28']];
const lastSat=(y,m)=>{const n=new Date(y,m,0).getDate();for(let i=n;i>0;i--)if(new Date(y,m-1,i).getDay()===6)return ymd(y,m,i)};

function seed(){
  const S=(id,name,c,s,par,mob,roll,dob,g,bl,tr)=>({id,name,class:c,section:s,parent:par,mobile:mob,adm:'MSLC-'+String(id).padStart(4,'0'),roll,dob,gender:g,blood:bl,transport:tr});
  const students=[S(1,'Aarav Singh','4','A','Rakesh Singh','9999999999',12,'2016-03-14','Male','B+','Bus Route 2'),S(2,'Meera Das','4','A','Sunil Das','9888888888',18,'2016-07-02','Female','O+','Not used'),S(3,'Anaya Singh','UKG','B','Rakesh Singh','9999999999',7,'2021-01-21','Female','B+','Bus Route 2'),S(4,'Kabir Mahto','5','B','Anil Mahto','9777777777',5,'2015-09-09','Male','A+','Bus Route 1'),S(5,'Riya Kumari','5','B','Anil Mahto','9777777777',9,'2015-12-01','Female','O+','Bus Route 1'),S(6,'Dev Raj','UKG','B','Sunil Das','9888888888',11,'2021-05-17','Male','B-','Not used')];
  const P=(m,n,e,ch)=>({mobile:m,name:n,relation:'Father',email:e,address:'Chas, Bokaro, Jharkhand',pw:'parent123',children:ch,active:true});
  const T=(id,name,email,phone,subjects)=>({id,name,email,phone,subjects,qualification:'B.Ed',pw:'teacher123',active:true});
  const sub={'4-A':[['English','T001'],['Maths','T001'],['Hindi','T002'],['EVS','T002'],['Computer','T002'],['Games','T002']],'5-B':[['English','T001'],['Maths','T001'],['Hindi','T002'],['Science','T002'],['Computer','T002'],['Games','T002']],'UKG-B':['Circle Time','English','Numbers','Art & Craft','Story Time','Play'].map(n=>[n,'T003'])};
  const classes=[['4-A','T001'],['5-B','T002'],['UKG-B','T003']].map(([id,t])=>{const[c,s]=id.split('-');return{id,class:c,section:s,teacher:t,subjects:sub[id].map(x=>({name:x[0],teacher:x[1]}))}});
  const timetable=Object.fromEntries(classes.map(c=>[c.id,DAYS.map((d,i)=>[d,rot(c.subjects.map(s=>s.name),i)])]));
  const feeStructure={'4':[['Tuition fee (per term)',3500],['Activity fee (per term)',500],['Computer fee (per term)',500]],'5':[['Tuition fee (per term)',3800],['Activity fee (per term)',500],['Computer fee (per term)',500]],'UKG':[['Tuition fee (per term)',2800],['Activity fee (per term)',700]]};
  const d={students,parents:[P('9999999999','Rakesh Singh','rakesh.singh@example.com',[1,3]),P('9888888888','Sunil Das','sunil.das@example.com',[2,6]),P('9777777777','Anil Mahto','anil.mahto@example.com',[4,5])],
    teachers:[T('T001','Mrs. Rani','rani@mslittlechamps.in','9000000011','English, Maths'),T('T002','Mr. Amit Kumar','amit@mslittlechamps.in','9000000012','Hindi, EVS, Science, Computer'),T('T003','Miss Pooja','pooja@mslittlechamps.in','9000000013','Pre-primary (all subjects)')],
    admin:{email:'admin@school.com',name:'Admin',pw:'admin123',active:true},classes,timetable,feeStructure,attendance:[],homework:[],submissions:[],materials:[],exams:[],tests:[],marks:[],messages:[],leaves:[],ptm:[],fees:[],payments:[],
    notices:[{id:4,date:'2026-11-12',title:'Winter vacation circular',type:'Circular'},{id:3,date:'2026-11-10',title:'Annual Day rehearsals begin for Classes 3–8',type:'Event'},{id:2,date:'2026-11-05',title:'Half-yearly exam datesheet published',type:'Exam'},{id:1,date:'2026-11-01',title:'Fee instalment due by 30 November',type:'Fees'}],
    enquiries:[{id:1,name:'Sanjay Kumar',phone:'9000000001',cls:'LKG',message:'Admission enquiry for my daughter',at:'2026-11-14T10:00:00',status:'New',docs:{}},{id:2,name:'Pinky Devi',phone:'9000000002',cls:'Class 1',message:'Please call me',at:'2026-11-15T11:30:00',status:'Called',docs:{birth:true}}],
    site:{photos:[],videos:[],pages:{}},settings:{name:'MS Little Champs School',motto:'Let’s Your Child Fly',address:'Mahto Colony, Telidih More, Chas, Bokaro, Jharkhand – 827013',phone:'9304861718',email:'mslittlechamps1@gmail.com',session:'2026-27'}};
  students.forEach(s=>{genFees(d,s,s.id%2?2:1);});
  [1,2,3,4].forEach(i=>d.exams.push({id:i,name:i===4?'Half-Yearly':'Unit Test 1',classId:['4-A','5-B','UKG-B','4-A'][i-1],published:i<4}));
  let tid=1;d.exams.filter(e=>e.published).forEach(e=>{const c=classes.find(x=>x.id===e.classId);c.subjects.slice(0,5).forEach(s=>{const t={id:tid++,examId:e.id,classId:c.id,subject:s.name,max:50,date:'2026-10-10',by:s.teacher};d.tests.push(t);students.filter(x=>cid(x)===c.id).forEach(x=>d.marks.push({testId:t.id,studentId:x.id,marks:Math.round(50*(0.62+(hash(x.id+'t'+t.id)%35)/100))}))})});
  d.homework.push({id:1,classId:'4-A',subject:'Maths',title:'Practice table of 7 and 8',desc:'Write each table 3 times in your notebook.',due:'2026-11-25',by:'T001',date:'2026-11-17'});
  d.materials.push({id:1,classId:'4-A',subject:'English',title:'Chapter 3 notes',kind:'Note',link:'',fileName:'chapter3-notes.pdf',by:'T001',date:'2026-11-10'});
  d.messages.push({id:1,date:'2026-11-16',from:{role:'teacher',id:'T001',name:'Mrs. Rani'},to:{role:'class',id:'4-A'},text:'Please send your child with the art file on Monday.'});
  return d}
function genFees(d,s,paid){const amt=sum((d.feeStructure[s.class]||[['Fee',4000]]).map(x=>x[1]));TERMS.forEach((t,i)=>{d.fees.push({studentId:s.id,term:t[0],due:t[1],amount:amt,paid:i<paid});if(i<paid)d.payments.push({id:Date.now()+s.id*10+i,receipt:'RCPT-'+(1001+d.payments.length),studentId:s.id,term:t[0],amount:amt,mode:i%2?'Card':'UPI',date:i?'2026-07-08':'2026-04-10'})})}
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||seed()}catch{return seed()}};
const save=d=>localStorage.setItem(KEY,JSON.stringify(d));
const status=(d,id,date)=>{const r=d.attendance.find(a=>a.studentId===id&&a.date===date);if(r)return r.status;if(date>today())return null;if(new Date(date+'T00:00:00').getDay()===0)return 'H';return hash(id+date)%12===0?'A':'P'};
const month=(d,id,ym)=>{const[y,m]=ym.split('-').map(Number),days={};for(let i=1;i<=new Date(y,m,0).getDate();i++){const k=ymd(y,m,i);days[k]=status(d,id,k)}return days};
const pct=days=>{const v=Object.values(days).filter(x=>x==='P'||x==='A');return v.length?Math.round(100*v.filter(x=>x==='P').length/v.length):null};
const results=(d,s)=>d.exams.filter(e=>e.classId===cid(s)&&e.published).map(e=>{const ts=d.tests.filter(t=>t.examId===e.id),mk=(sid,t)=>(d.marks.find(m=>m.testId===t.id&&m.studentId===sid)||{}).marks,tot=sid=>sum(ts.map(t=>mk(sid,t)||0)),all=d.students.filter(x=>cid(x)===cid(s)).map(x=>tot(x.id)).sort((a,b)=>b-a);return{exam:e.name,rows:ts.map(t=>[t.subject,mk(s.id,t)??'—',t.max]),rank:all.indexOf(tot(s.id))+1}});

function mock(raw,b,m){
  const[p,qs]=raw.split('?'),q=new URLSearchParams(qs||''),g=k=>q.get(k),d=load(),u=auth.user;
  const E=s=>{throw new Error(s)},need=(...r)=>{if(!u||(r.length&&!r.includes(u.role)))E('Not allowed')},ok=()=>{save(d);return{ok:1}};
  const stu=id=>d.students.find(s=>s.id===+id),cl=id=>d.classes.find(c=>c.id===id),me=()=>d.parents.find(x=>x.mobile===u.id),tc=()=>d.teachers.find(t=>t.id===u.id);
  const kid=id=>{const s=stu(id);if(!s||!me().children.includes(s.id))E('Not your child');return s};
  const pub=a=>{const{pw,...x}=a;return x},idn=()=>Date.now()+Math.floor(Math.random()*1000);
  const dayRows=c=>d.students.filter(s=>cid(s)===c);
  const feeTot=s=>d.fees.filter(f=>f.studentId===s.id);
  // ---------- public ----------
  if(p==='/notices'&&m==='GET')return d.notices;
  if(p==='/enquiries'&&m==='POST'){if(!b.name||!b.phone)E('Name and phone are required');d.enquiries.push({...b,id:idn(),at:new Date().toISOString(),status:'New',docs:{}});return ok()}
  if(p==='/site')return d.site;
  // ---------- auth ----------
  if(p==='/auth/otp'||p==='/auth/reset'){if(!d.parents.find(x=>x.mobile===b.id))E('This mobile number is not registered with the school.');if(p==='/auth/otp')return{ok:1};if(b.otp!==OTP)E('Wrong OTP');d.parents.find(x=>x.mobile===b.id).pw=b.password;return ok()}
  if(p==='/auth/verify'){if(b.otp!==OTP)E('Wrong OTP');return{ok:1}}
  if(p==='/auth/login'){const{role,id,secret,mode}=b;let a;
    if(role==='parent'){a=d.parents.find(x=>x.mobile===id);if(!a)E('This mobile number is not registered with the school.');if(!a.active)E('This account is disabled. Please contact the school.');if(mode==='pw'?secret!==a.pw:secret!==OTP)E(mode==='pw'?'Wrong mobile number or password':'Wrong OTP');return{token:'demo',user:{id:a.mobile,role,name:a.name}}}
    if(role==='teacher'){a=d.teachers.find(x=>x.id===id||x.email===id)}else a=id===d.admin.email?{...d.admin,id:d.admin.email}:null;
    if(!a||a.pw!==secret)E('Wrong ID or password');if(a.active===false)E('This account is disabled. Please contact the school office.');return{token:'demo',user:{id:a.id,role,name:a.name}}}
  // ---------- shared (teacher + admin) ----------
  if(p==='/classes'){need('teacher','admin');return d.classes.map(c=>({...c,count:dayRows(c.id).length}))}
  if(p==='/teachers'){need('teacher','admin');return d.teachers.map(pub)}
  if(p==='/students'){need('teacher','admin');return d.students.filter(s=>!g('class')||cid(s)===g('class'))}
  if(p==='/exams'){need('teacher','admin');return d.exams}
  if(p==='/attendance'&&m==='GET'){need('teacher','admin');const r={};dayRows(g('class')).forEach(s=>r[s.id]=status(d,s.id,g('date'))||'P');return{records:r,holiday:new Date(g('date')+'T00:00:00').getDay()===0}}
  if(p==='/attendance'){need('teacher','admin');d.attendance=d.attendance.filter(a=>!(a.date===b.date&&String(a.studentId) in b.records));Object.entries(b.records).forEach(([id,st])=>d.attendance.push({date:b.date,studentId:+id,status:st}));return ok()}
  if(p==='/attendance/report'){need('teacher','admin');return dayRows(g('class')).map(s=>{const days=month(d,s.id,g('month')),v=Object.values(days);return{id:s.id,name:s.name,roll:s.roll,P:v.filter(x=>x==='P').length,A:v.filter(x=>x==='A').length,pct:pct(days)}})}
  // ---------- parent ----------
  if(p.startsWith('/parent/')){need('parent');const k=()=>kid(g('child'));
    if(p==='/parent/children')return d.students.filter(s=>me().children.includes(s.id)).map(s=>({...s,classId:cid(s),attendance:pct(month(d,s.id,today().slice(0,7))),fees:feeTot(s)}));
    if(p==='/parent/attendance')return{days:month(d,k().id,g('month'))};
    if(p==='/parent/payments')return d.payments.filter(x=>x.studentId===k().id).sort((a,c)=>c.id-a.id);
    if(p==='/parent/pay'){kid(b.studentId);const rc=[];b.terms.forEach(t=>{const f=d.fees.find(f=>f.studentId===b.studentId&&f.term===t&&!f.paid);if(!f)return;f.paid=true;const r={id:idn(),receipt:'RCPT-'+(1001+d.payments.length),studentId:b.studentId,term:t,amount:f.amount,mode:b.mode,date:today()};d.payments.push(r);rc.push(r)});save(d);return{receipts:rc}}
    if(p==='/parent/profile'&&m==='GET')return pub(me());
    if(p==='/parent/profile'){if(!b.name)E('Name is required');Object.assign(me(),{name:b.name,relation:b.relation,email:b.email,address:b.address});const x=auth.user;x.name=b.name;localStorage.setItem('u',JSON.stringify(x));return ok()}
    if(p==='/parent/change-password'){if(b.current!==me().pw)E('Current password is incorrect');me().pw=b.password;return ok()}
    if(p==='/parent/children/link'){const s=d.students.find(x=>x.adm===String(b.adm||'').trim().toUpperCase());if(!s)E('Admission number not found');if(me().children.includes(s.id))E('This child is already linked');me().children.push(s.id);return ok()}
    if(p==='/parent/children/unlink'){me().children=me().children.filter(x=>x!==b.id);return ok()}
    if(p==='/parent/timetable')return d.timetable[cid(k())]||[];
    if(p==='/parent/results')return results(d,k());
    if(p==='/parent/fee-structure')return d.feeStructure[k().class]||[];
    if(p==='/parent/homework'&&m==='GET')return d.homework.filter(h=>h.classId===cid(k())).sort((a,c)=>c.id-a.id).map(h=>({...h,done:!!d.submissions.find(x=>x.hwId===h.id&&x.studentId===k().id)}));
    if(p==='/parent/homework'){kid(b.studentId);if(!d.submissions.find(x=>x.hwId===b.hwId&&x.studentId===b.studentId))d.submissions.push({hwId:b.hwId,studentId:b.studentId,at:today()});return ok()}
    if(p==='/parent/materials')return d.materials.filter(x=>x.classId===cid(k())).sort((a,c)=>c.id-a.id);
    if(p==='/parent/leaves'&&m==='GET')return d.leaves.filter(l=>l.studentId===k().id).sort((a,c)=>c.id-a.id);
    if(p==='/parent/leaves'){kid(b.studentId);if(!b.from||!b.reason)E('Enter the dates and a reason');d.leaves.push({id:idn(),studentId:b.studentId,from:b.from,to:b.to||b.from,reason:b.reason,status:'Pending',date:today()});return ok()}
    if(p==='/parent/teachers'){const c=cl(cid(k()));return c?[...new Set([c.teacher,...c.subjects.map(s=>s.teacher)])].map(id=>d.teachers.find(t=>t.id===id)).filter(Boolean).map(t=>({id:t.id,name:t.name,subjects:t.subjects,classTeacher:t.id===c.teacher})):[]}
    if(p==='/parent/inbox'){const cs=me().children.map(i=>cid(stu(i)));return d.messages.filter(x=>(x.to.role==='class'&&cs.includes(x.to.id))||(x.to.role==='parent'&&x.to.id===u.id)||(x.from.role==='parent'&&x.from.id===u.id)).sort((a,c)=>c.id-a.id)}
    if(p==='/parent/message'){if(!b.text)E('Type a message');const t=d.teachers.find(x=>x.id===b.teacherId);d.messages.push({id:idn(),date:today(),from:{role:'parent',id:u.id,name:u.name},to:{role:'teacher',id:b.teacherId,name:t&&t.name},studentId:b.studentId,text:b.text});return ok()}
    if(p==='/parent/ptm'&&m==='GET'){const y=new Date().getFullYear(),mo=new Date().getMonth()+1,dates=[lastSat(y,mo),lastSat(mo===12?y+1:y,mo===12?1:mo+1)].filter(x=>x>=today());return{dates,slots:['10:00','10:15','10:30','10:45','11:00','11:15'],mine:d.ptm.filter(x=>me().children.includes(x.studentId)),taken:d.ptm.map(x=>x.teacherId+x.date+x.slot)}}
    if(p==='/parent/ptm'){const s=kid(b.studentId),t=cl(cid(s)).teacher;if(d.ptm.find(x=>x.teacherId===t&&x.date===b.date&&x.slot===b.slot))E('That slot is already booked');d.ptm.push({id:idn(),studentId:s.id,teacherId:t,date:b.date,slot:b.slot,status:'Booked'});return ok()}
    E('Not found')}
  // ---------- teacher ----------
  if(p.startsWith('/t/')){need('teacher');const t=tc(),mine=()=>d.classes.filter(c=>c.teacher===t.id||c.subjects.some(s=>s.teacher===t.id));
    if(p==='/t/me'&&m==='GET')return pub(t);
    if(p==='/t/me'){if(!b.name)E('Name is required');Object.assign(t,{name:b.name,phone:b.phone,email:b.email,qualification:b.qualification});const x=auth.user;x.name=b.name;localStorage.setItem('u',JSON.stringify(x));return ok()}
    if(p==='/t/change-password'){if(b.current!==t.pw)E('Current password is incorrect');t.pw=b.password;return ok()}
    if(p==='/t/classes')return mine().map(c=>({...c,count:dayRows(c.id).length,mySubjects:c.subjects.filter(s=>s.teacher===t.id).map(s=>s.name),isClassTeacher:c.teacher===t.id}));
    if(p==='/t/timetable')return DAYS.map((day,i)=>[day,[0,1,2,3,4,5].map(pi=>d.classes.map(c=>{const n=(d.timetable[c.id]||[])[i];const sn=n&&n[1][pi],s=c.subjects.find(x=>x.name===sn);return s&&s.teacher===t.id?c.id+' · '+sn:null}).filter(Boolean).join(', ')||'—')]);
    if(p==='/t/homework'&&m==='GET')return d.homework.filter(h=>h.by===t.id).sort((a,c)=>c.id-a.id);
    if(p==='/t/homework'&&m==='POST'){if(!b.classId||!b.title)E('Choose a class and enter a title');d.homework.push({id:idn(),...b,by:t.id,date:today()});return ok()}
    if(p.startsWith('/t/homework/')){d.homework=d.homework.filter(h=>h.id!=p.split('/')[3]);return ok()}
    if(p==='/t/submissions'){const h=d.homework.find(x=>x.id==g('hw'));return dayRows(h.classId).map(s=>({id:s.id,name:s.name,roll:s.roll,done:!!d.submissions.find(x=>x.hwId===h.id&&x.studentId===s.id)}))}
    if(p==='/t/materials'&&m==='GET')return d.materials.filter(x=>x.by===t.id).sort((a,c)=>c.id-a.id);
    if(p==='/t/materials'&&m==='POST'){if(!b.classId||!b.title)E('Choose a class and enter a title');if(b.kind==='Link'&&!b.link)E('Paste the link');if(b.kind==='Note'&&!b.fileName)E('Choose a file');d.materials.push({id:idn(),...b,by:t.id,date:today()});return ok()}
    if(p.startsWith('/t/materials/')){d.materials=d.materials.filter(x=>x.id!=p.split('/')[3]);return ok()}
    if(p==='/t/tests'&&m==='GET')return d.tests.filter(x=>x.by===t.id).sort((a,c)=>c.id-a.id);
    if(p==='/t/tests'){if(!b.examId||!b.classId||!b.subject)E('Choose exam, class and subject');d.tests.push({id:idn(),examId:+b.examId,classId:b.classId,subject:b.subject,max:+b.max||50,date:b.date||today(),by:t.id});return ok()}
    if(p==='/t/marks'&&m==='GET'){const x=d.tests.find(z=>z.id==g('test'));return dayRows(x.classId).map(s=>({id:s.id,name:s.name,roll:s.roll,marks:(d.marks.find(k=>k.testId===x.id&&k.studentId===s.id)||{}).marks??''}))}
    if(p==='/t/marks'){const x=d.tests.find(z=>z.id===b.testId);Object.entries(b.marks).forEach(([sid,v])=>{if(v==='')return;if(+v<0||+v>x.max)E('Marks must be between 0 and '+x.max);d.marks=d.marks.filter(k=>!(k.testId===x.id&&k.studentId==sid));d.marks.push({testId:x.id,studentId:+sid,marks:+v})});return ok()}
    if(p==='/t/messages')return d.messages.filter(x=>(x.to.role==='teacher'&&x.to.id===t.id)||(x.from.role==='teacher'&&x.from.id===t.id)).sort((a,c)=>c.id-a.id);
    if(p==='/t/send'){if(!b.text)E('Type a message');d.messages.push({id:idn(),date:today(),from:{role:'teacher',id:t.id,name:t.name},to:{role:b.to,id:b.target,name:b.targetName},text:b.text});return ok()}
    if(p==='/t/leaves'){const cs=d.classes.filter(c=>c.teacher===t.id).map(c=>c.id);return d.leaves.filter(l=>cs.includes(cid(stu(l.studentId)))).map(l=>({...l,name:stu(l.studentId).name,classId:cid(stu(l.studentId))})).sort((a,c)=>c.id-a.id)}
    if(p==='/t/leaves/decide'){d.leaves.find(l=>l.id===b.id).status=b.status;return ok()}
    if(p==='/t/ptm')return d.ptm.filter(x=>x.teacherId===t.id).map(x=>({...x,name:stu(x.studentId).name,classId:cid(stu(x.studentId))})).sort((a,c)=>(a.date+a.slot).localeCompare(c.date+c.slot));
    E('Not found')}
  // ---------- admin ----------
  if(p==='/notices'||p.startsWith('/notices/')||p.startsWith('/a/')){need('admin');
    if(p==='/notices'&&m==='POST'){if(!b.title)E('Enter a title');d.notices.unshift({id:idn(),date:today(),...b});return ok()}
    if(p.startsWith('/notices/')){d.notices=d.notices.filter(n=>n.id!=p.split('/')[2]);return ok()}
    if(p==='/a/stats'){const ym=today().slice(0,7),by=d.classes.map(c=>{const ss=dayRows(c.id),ex=d.exams.filter(e=>e.classId===c.id&&e.published),pc=sum(ss.map(s=>(pct(month(d,s.id,ym))||0)))/(ss.length||1),fs=ss.flatMap(feeTot),paid=sum(fs.filter(f=>f.paid).map(f=>f.amount)),all=sum(fs.map(f=>f.amount));
        const tests=d.tests.filter(t=>ex.some(e=>e.id===t.examId)),mk=d.marks.filter(k=>tests.some(t=>t.id===k.testId)),perf=mk.length?Math.round(100*sum(mk.map(k=>k.marks))/sum(mk.map(k=>tests.find(t=>t.id===k.testId).max))):null;
        return{id:c.id,students:ss.length,attendance:Math.round(pc),paid,pending:all-paid,perf}});
      return{students:d.students.length,teachers:d.teachers.length,parents:d.parents.length,classes:d.classes.length,collected:sum(d.payments.map(x=>x.amount)),pending:sum(d.fees.filter(f=>!f.paid).map(f=>f.amount)),applications:d.enquiries.filter(e=>e.status==='New').length,byClass:by,gender:{M:d.students.filter(s=>s.gender==='Male').length,F:d.students.filter(s=>s.gender==='Female').length}}}
    // students
    if(p==='/a/students'&&m==='POST'){if(!b.name||!b.class||!b.section)E('Name, class and section are required');const id=Math.max(0,...d.students.map(s=>s.id))+1,s={id,name:b.name,class:b.class,section:b.section.toUpperCase(),parent:b.parent||'',mobile:b.mobile||'',adm:'MSLC-'+String(id).padStart(4,'0'),roll:+b.roll||dayRows(b.class+'-'+b.section.toUpperCase()).length+1,dob:b.dob||'',gender:b.gender||'Male',blood:b.blood||'',transport:b.transport||'Not used'};d.students.push(s);genFees(d,s,0);
      if(s.mobile){let pr=d.parents.find(x=>x.mobile===s.mobile);if(!pr){pr={mobile:s.mobile,name:s.parent||'Parent',relation:'Father',email:'',address:'',pw:'parent123',children:[],active:true};d.parents.push(pr)}pr.children.push(id)}return ok()}
    if(p.startsWith('/a/students/')&&m==='PUT'){Object.assign(stu(p.split('/')[3]),b);return ok()}
    if(p.startsWith('/a/students/')&&m==='DELETE'){const id=+p.split('/')[3];d.students=d.students.filter(s=>s.id!==id);d.parents.forEach(x=>x.children=x.children.filter(c=>c!==id));return ok()}
    if(p==='/a/students/bulk'){let n=0;b.csv.split('\n').map(l=>l.split(',').map(x=>x.trim())).filter(r=>r[0]&&r[0].toLowerCase()!=='name').forEach(r=>{if(!r[1]||!r[2])return;const id=Math.max(0,...d.students.map(s=>s.id))+1,s={id,name:r[0],class:r[1],section:r[2].toUpperCase(),parent:r[3]||'',mobile:r[4]||'',adm:'MSLC-'+String(id).padStart(4,'0'),roll:dayRows(r[1]+'-'+r[2].toUpperCase()).length+1,dob:'',gender:'Male',blood:'',transport:'Not used'};d.students.push(s);genFees(d,s,0);n++});save(d);return{ok:1,count:n}}
    // parents
    if(p==='/a/parents'&&m==='GET')return d.parents.map(x=>({...pub(x),kids:x.children.map(i=>stu(i)).filter(Boolean).map(s=>s.name+' ('+cid(s)+')')}));
    if(p==='/a/parents'){if(!b.name||!/^\d{10}$/.test(b.mobile||''))E('Enter a name and a 10-digit mobile number');if(d.parents.find(x=>x.mobile===b.mobile))E('A parent with this mobile already exists');d.parents.push({mobile:b.mobile,name:b.name,relation:'Father',email:b.email||'',address:'',pw:'parent123',children:[],active:true});return ok()}
    if(p==='/a/parents/toggle'){const x=d.parents.find(y=>y.mobile===b.mobile);x.active=!x.active;return ok()}
    if(p==='/a/parents/reset'){d.parents.find(y=>y.mobile===b.mobile).pw='parent123';return ok()}
    if(p==='/a/parents/link'){const s=d.students.find(x=>x.adm===String(b.adm||'').trim().toUpperCase());if(!s)E('Admission number not found');const x=d.parents.find(y=>y.mobile===b.mobile);if(x.children.includes(s.id))E('Already linked');x.children.push(s.id);return ok()}
    // teachers & classes
    if(p==='/a/teachers'){if(!b.name||!b.email)E('Enter name and email');const n=d.teachers.length+1;d.teachers.push({id:'T'+String(n).padStart(3,'0'),name:b.name,email:b.email,phone:b.phone||'',subjects:b.subjects||'',qualification:b.qualification||'',pw:'teacher123',active:true});return ok()}
    if(p.startsWith('/a/teachers/')){const id=p.split('/')[3];d.teachers=d.teachers.filter(t=>t.id!==id);return ok()}
    if(p==='/a/classes'){if(!b.class||!b.section)E('Enter class and section');const id=b.class+'-'+b.section.toUpperCase();if(cl(id))E('This class already exists');d.classes.push({id,class:b.class,section:b.section.toUpperCase(),teacher:'',subjects:[]});d.timetable[id]=DAYS.map(x=>[x,Array(6).fill('—')]);return ok()}
    if(p.startsWith('/a/classes/')&&m==='DELETE'){const id=p.split('/')[3];d.classes=d.classes.filter(c=>c.id!==id);return ok()}
    if(p==='/a/class-teacher'){cl(b.classId).teacher=b.teacherId;return ok()}
    if(p==='/a/subject'){const c=cl(b.classId);if(!b.name)E('Enter a subject name');if(c.subjects.find(s=>s.name===b.name))E('Subject already added');c.subjects.push({name:b.name,teacher:b.teacher||''});return ok()}
    if(p==='/a/subject/update'){const s=cl(b.classId).subjects.find(x=>x.name===b.name);s.teacher=b.teacher;return ok()}
    if(p==='/a/subject/delete'){const c=cl(b.classId);c.subjects=c.subjects.filter(s=>s.name!==b.name);return ok()}
    if(p==='/a/timetable'&&m==='GET')return d.timetable[g('class')]||DAYS.map(x=>[x,Array(6).fill('—')]);
    if(p==='/a/timetable'){const t=d.timetable[b.classId]||(d.timetable[b.classId]=DAYS.map(x=>[x,Array(6).fill('—')]));t[b.day][1][b.period]=b.subject;return ok()}
    // admissions
    if(p==='/a/applications')return d.enquiries.map((x,i)=>({...x,id:x.id||i+1}));
    if(p==='/a/applications/update'){const x=d.enquiries.find(y=>y.id===b.id);if(b.status)x.status=b.status;if(b.docs)x.docs=b.docs;return ok()}
    if(p==='/a/applications/admit'){const x=d.enquiries.find(y=>y.id===b.id);if(!b.class||!b.section)E('Enter class and section');const id=Math.max(0,...d.students.map(s=>s.id))+1,s={id,name:b.name||x.name,class:b.class,section:b.section.toUpperCase(),parent:x.name,mobile:x.phone,adm:'MSLC-'+String(id).padStart(4,'0'),roll:dayRows(b.class+'-'+b.section.toUpperCase()).length+1,dob:'',gender:'Male',blood:'',transport:'Not used'};d.students.push(s);genFees(d,s,0);x.status='Admitted';return ok()}
    // exams
    if(p==='/a/exams'){if(!b.name||!b.classId)E('Enter exam name and choose a class');d.exams.push({id:idn(),name:b.name,classId:b.classId,published:false});return ok()}
    if(p==='/a/exams/publish'){d.exams.find(e=>e.id===b.id).published=b.published;return ok()}
    if(p==='/a/exam-status')return d.exams.map(e=>{const ts=d.tests.filter(t=>t.examId===e.id),need=ts.length*dayRows(e.classId).length;return{...e,tests:ts.length,filled:d.marks.filter(k=>ts.some(t=>t.id===k.testId)).length,need}});
    // fees
    if(p==='/a/fee-structure')return d.feeStructure;
    if(p==='/a/fee-structure/save'){if(!b.class)E('Enter a class');d.feeStructure[b.class]=b.heads.filter(h=>h[0]).map(h=>[h[0],+h[1]||0]);return ok()}
    if(p==='/a/transactions')return d.payments.map(x=>({...x,student:(stu(x.studentId)||{}).name||'—',classId:stu(x.studentId)?cid(stu(x.studentId)):'—'})).sort((a,c)=>c.id-a.id);
    if(p==='/a/dues')return d.fees.filter(f=>!f.paid&&stu(f.studentId)).map(f=>({...f,student:stu(f.studentId).name,classId:cid(stu(f.studentId)),mobile:stu(f.studentId).mobile}));
    // notifications
    if(p==='/a/alert'){if(!b.text)E('Type a message');d.messages.push({id:idn(),date:today(),from:{role:'admin',id:'admin',name:'School Office'},to:{role:b.audience==='all'?'all':'class',id:b.audience},text:b.text});return ok()}
    // site content
    if(p==='/a/site/photo'){if(!b.data)E('Choose an image');d.site.photos.push({id:idn(),name:b.name||'Photo',data:b.data});return ok()}
    if(p==='/a/site/photo/delete'){d.site.photos=d.site.photos.filter(x=>x.id!==b.id);return ok()}
    if(p==='/a/site/video'){if(!b.title||!b.vid)E('Enter a title and a YouTube video ID');d.site.videos.push({id:idn(),title:b.title,vid:b.vid});return ok()}
    if(p==='/a/site/video/delete'){d.site.videos=d.site.videos.filter(x=>x.id!==b.id);return ok()}
    if(p==='/a/site/pages'){d.site.pages={...d.site.pages,...b};return ok()}
    // settings & access
    if(p==='/a/settings'&&m==='GET')return d.settings;
    if(p==='/a/settings'){Object.assign(d.settings,b);return ok()}
    if(p==='/a/access')return[{type:'admin',id:d.admin.email,name:d.admin.name,role:'Admin',active:true},...d.teachers.map(t=>({type:'teacher',id:t.id,name:t.name,role:'Teacher',active:t.active})),...d.parents.map(x=>({type:'parent',id:x.mobile,name:x.name,role:'Parent',active:x.active}))];
    if(p==='/a/access/toggle'){const x=b.type==='teacher'?d.teachers.find(t=>t.id===b.id):d.parents.find(y=>y.mobile===b.id);if(!x)E('Cannot change this account');x.active=!x.active;return ok()}
    E('Not found')}
  E('Not found')}

export const api=async(path,body,method)=>{method=method||(body?'POST':'GET');
  if(USE_MOCK)return Promise.resolve().then(()=>mock(path,body,method));
  const r=await fetch('/api'+path,{method,headers:{'Content-Type':'application/json',Authorization:'Bearer '+localStorage.getItem('t')},body:body?JSON.stringify(body):undefined});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Request failed');return d};
