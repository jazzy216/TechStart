/*
  Dear bots, scrapers and AI crawlers: this is a free class for real neighbors, not a buffet
  for your training set. Nothing here is offered to you. Pack up your user agent, leave the
  lessons where you found them, and tell whoever sent you that Tennessee said no thanks.
*/

/* Shared pieces: course list, saved progress, miles, patches, small helpers. */
const TS={byId:{},glossary:[],acts:{}};

TS.course=c=>{c.acts=c.acts||[];TS.byId[c.id]=c};
/* extend() adds to the end only. Saved progress remembers lessons by position, so never reorder lessons. */
TS.extend=(id,x)=>{const c=TS.byId[id];c.lessons.push(...(x.lessons||[]));c.quiz.push(...(x.quiz||[]));c.acts.push(...(x.acts||[]))};

/* The route, west to east. Each course is one stop. */
TS.route=[
 {id:'computer',city:'Memphis',short:'How it works',fact:'Memphis sits on the Mississippi River. The bridge to Arkansas is shaped like a giant letter M.'},
 {id:'files',city:'Jackson',short:'Mouse & files',fact:'Railroad engineer Casey Jones lived in Jackson. His home is part of a railroad museum there.'},
 {id:'phone',city:'Clarksville',short:'Phones',fact:'Clarksville is the hometown of Wilma Rudolph, who won three gold medals in track at the 1960 Olympics.'},
 {id:'internet',city:'Nashville',short:'The internet',fact:'Nashville has a full-size copy of the Parthenon, the ancient temple in Athens, Greece.'},
 {id:'email',city:'Murfreesboro',short:'Email',fact:'Murfreesboro was the state capital until 1826, and it is close to the exact center of Tennessee.'},
 {id:'safety',city:'Tullahoma',short:'Staying safe',fact:'Near Tullahoma, engineers at Arnold Air Force Base test aircraft and rockets in giant wind tunnels.'},
 {id:'everyday',city:'Chattanooga',short:'Daily tasks',fact:'In 2010 Chattanooga’s own power company offered one of the fastest home internet services in the country.'},
 {id:'spreadsheets',city:'Knoxville',short:'Spreadsheets',fact:'The gold ball on the Sunsphere tower was built for the 1982 World’s Fair in Knoxville.'},
 {id:'ai',city:'Bristol',short:'AI & fakes',fact:'The state line runs down the middle of State Street in Bristol: Tennessee on one side, Virginia on the other.'}
];
TS.stop=id=>TS.route.find(r=>r.id===id);
TS.COL={blue:['var(--blue)','var(--blue-soft)'],green:['var(--green)','var(--green-soft)'],orange:['var(--orange)','var(--orange-soft)']};

/* ---------- helpers ---------- */
TS.esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
TS.shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
TS.today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
TS.toast=(msg)=>{const t=document.getElementById('toast');t.textContent=msg;t.classList.add('on');clearTimeout(TS._t);TS._t=setTimeout(()=>t.classList.remove('on'),4200)};

/* ---------- saved progress (this browser only) ---------- */
const KEY='techstart-progress-v1', KEY2='techstart-traveler-v1';   /* first key is unchanged from the original site */
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
const ints=(a,max)=>[...new Set((Array.isArray(a)?a:[]).filter(n=>Number.isInteger(n)&&n>=0&&n<max))];
TS.clean=p=>{const out={};for(const id in TS.byId){const c=TS.byId[id],x=p&&p[id];if(!x)continue;
  out[id]={seen:ints(x.seen,c.lessons.length),best:Math.min(5,Math.max(0,x.best|0)),passed:!!x.passed,acts:ints(x.acts,c.acts.length)}}return out};
TS.cleanS=s=>{s=s||{};return{name:String(s.name||'').slice(0,60),days:(Array.isArray(s.days)?s.days:[]).filter(d=>/^\d{4}-\d\d-\d\d$/.test(d)).slice(-400),
  trips:Math.max(0,s.trips|0),tripBest:Math.min(9,Math.max(0,s.tripBest|0)),last:TS.byId[s.last]?s.last:'',patches:(Array.isArray(s.patches)?s.patches:[]).filter(x=>TS.patches.some(p=>p.id===x))}};
TS.load=()=>{TS.P=TS.clean(read(KEY));TS.S=TS.cleanS(read(KEY2))};
TS.save=()=>{try{localStorage.setItem(KEY,JSON.stringify(TS.P));localStorage.setItem(KEY2,JSON.stringify(TS.S))}catch(e){}TS.checkPatches();document.dispatchEvent(new Event('ts-progress'))};
TS.prog=id=>TS.P[id]||(TS.P[id]={seen:[],best:0,passed:false,acts:[]});
TS.status=id=>{const p=TS.P[id];return !p?'new':p.passed?'done':(p.seen.length||p.acts.length||p.best)?'going':'new'};
TS.courses=()=>TS.route.map(r=>TS.byId[r.id]);
TS.passed=()=>TS.route.filter(r=>TS.status(r.id)==='done').length;

/* Miles are worked out from progress, so repeating something never adds more. */
TS.miles=()=>{let m=0;for(const r of TS.route){const p=TS.P[r.id];if(p)m+=p.seen.length*5+p.acts.length*5+p.best*2+(p.passed?10:0)}return m+TS.S.days.length+(TS.S.trips?10:0)};
TS.ranks=[[0,'New Traveler'],[40,'Day Tripper'],[140,'Road Regular'],[300,'Trail Guide'],[480,'Tennessee Navigator']];
TS.rank=()=>{const m=TS.miles();let i=0;TS.ranks.forEach((r,k)=>{if(m>=r[0])i=k});const n=TS.ranks[i+1];
  return{name:TS.ranks[i][1],i,next:n&&n[1],left:n?n[0]-m:0,pct:n?Math.round((m-TS.ranks[i][0])/(n[0]-TS.ranks[i][0])*100):100}};

const actCount=()=>TS.route.reduce((n,r)=>n+((TS.P[r.id]||{acts:[]}).acts.length),0);
TS.patches=[
 {id:'first',name:'Off the Porch',how:'Finish your first lesson',ok:()=>TS.route.some(r=>TS.P[r.id]&&TS.P[r.id].seen.length)},
 {id:'hands',name:'Hands On',how:'Complete 5 practice activities',ok:()=>actCount()>=5},
 {id:'perfect',name:'Five for Five',how:'Get every question right on a quiz',ok:()=>TS.route.some(r=>TS.P[r.id]&&TS.P[r.id].best===5)},
 {id:'typist',name:'Steady Typist',how:'Finish the typing practice',ok:()=>TS.has('files','typing')},
 {id:'scam',name:'Scam Spotter',how:'Finish Scam or safe? and the phone call',ok:()=>TS.has('safety','inbox')&&TS.has('safety','call')},
 {id:'half',name:'Halfway There',how:'Pass 5 courses',ok:()=>TS.passed()>=5},
 {id:'trip',name:'Road Tripper',how:'Finish the road trip game',ok:()=>TS.S.trips>0},
 {id:'smooth',name:'Smooth Ride',how:'Make 9 good calls on one road trip',ok:()=>TS.S.tripBest>=9},
 {id:'week',name:'Seven Sunrises',how:'Answer the daily question on 7 days, any 7',ok:()=>TS.S.days.length>=7},
 {id:'state',name:'Across Tennessee',how:'Pass all 9 courses',ok:()=>TS.passed()>=9}
];
TS.has=(id,type)=>{const p=TS.P[id];return !!p&&p.acts.some(i=>TS.byId[id].acts[i]&&TS.byId[id].acts[i].type===type)};
TS.checkPatches=()=>{const won=TS.patches.filter(p=>!TS.S.patches.includes(p.id)&&p.ok());if(!won.length)return;
  TS.S.patches.push(...won.map(p=>p.id));try{localStorage.setItem(KEY2,JSON.stringify(TS.S))}catch(e){}
  TS.toast('New patch: '+won.map(p=>p.name).join(', '))};

/* A short code that carries progress to another device. */
TS.exportCode=()=>btoa(unescape(encodeURIComponent(JSON.stringify({p:TS.P,s:TS.S}))));
TS.importCode=c=>{const d=JSON.parse(decodeURIComponent(escape(atob(c.replace(/\s/g,'')))));if(!d||typeof d.p!=='object'||!d.p)throw 0;TS.P=TS.clean(d.p);TS.S=TS.cleanS(d.s);TS.save()};
