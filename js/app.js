const h=React.createElement, {useState,useEffect,useRef}=React;
const mount=(id,C)=>ReactDOM.flushSync(()=>ReactDOM.createRoot(document.getElementById(id)).render(h(C)));
function useSeen(){const r=useRef(),[on,set]=useState(false);useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){set(true);o.disconnect()}},{threshold:.2});o.observe(r.current);return()=>o.disconnect()},[]);return[r,on?' seen':'']}
const Words=({text})=>{let n=0;return h('span',{'aria-label':text},text.split(' ').map((w,j)=>h(React.Fragment,{key:j},j?' ':'',h('span',{'aria-hidden':true,style:{whiteSpace:'nowrap'}},[...w].map((c,i)=>h('i',{key:i,style:{'--i':n++}},c))))))};

function Hero(){
 const [play,setPlay]=useState(0),[vid,setVid]=useState('wait');
 return h('section',{className:'hero two'},
  h('div',{key:play,className:'hello',onClick:()=>setPlay(play+1),title:'Click to replay'},
   h('p',{className:'hand'},'Hello, I’m'),h('h1',null,h(Words,{text:me.name})),h('p',null,me.role),
   h('a',{className:'btn',href:'#work'},'View my projects'),h('a',{className:'btn',href:me.resume,download:'Dhanusha_Sithiran_CV.pdf'},'Download resume')),
  h('div',{className:'stage'},
   vid!=='done'&&h('video',{className:'walkvid '+vid,src:'images/walk.mp4',autoPlay:true,muted:true,playsInline:true,onPlaying:()=>setVid('on'),onEnded:()=>setVid('done'),onError:()=>setVid('done')}),
   vid!=='on'&&h('div',{className:'hp'},h('img',{src:me.photo,alt:me.name})),
   h('div',{className:'hb'},h('i'),h('b',null,'Software Engineering Intern'),h('small',null,'· Qubits'))));
}

const news=[['Miracle fruit cures everything overnight',0],['University publishes its new exam timetable',1],['Drinking salt water charges your phone',0],['City library extends weekend opening hours',1],['Secret app doubles your money in one hour',0],['Weather office issues heavy rain advisory',1]];
const first=()=>{let n=Math.floor(Math.random()*news.length);try{const p=+localStorage.getItem('news');if(n===p)n=(n+1)%news.length;localStorage.setItem('news',n)}catch(e){}return n};
function Lens(){const [k,setK]=useState(first),[n,set]=useState(0);const [t,real]=news[k];
 const tap=()=>{if(n===1)return;if(n===2){setK((k+1)%news.length);set(0);return}set(1);setTimeout(()=>set(2),1500)};
 return h('button',{className:'screen lens s'+n+(n===2&&real?' real':''),onClick:tap},h('b',null,'“'+t+'”'),h('span',null,['Tap to scan this headline','Scanning…',`Demo result: looks ${real?'real':'fake'}. Tap for another.`][n]))}
function Rooms(){const [b,set]=useState([2,5]);
 return h('div',{className:'screen'},h('div',{className:'rooms'},[0,1,2,3,4,5,6,7].map(i=>h('button',{key:i,className:b.includes(i)?'booked':'',onClick:()=>set(b.includes(i)?b.filter(x=>x!==i):[...b,i])},101+i))),h('span',null,`${8-b.length} rooms free. Tap a room to book (demo).`))}
function Row({p:[t,d,s],i}){const [r,c]=useSeen();return h('article',{ref:r,className:'proj'+c},i?h(Rooms):h(Lens),h('div',null,h('h3',null,t),h('p',null,d),h('ul',null,s.split(', ').map(x=>h('li',{key:x},x)))))}
const Curve=()=>h('svg',{viewBox:'0 0 200 20',preserveAspectRatio:'none','aria-hidden':true},h('path',{d:'M3 12 Q27 0 51 12 T99 12 T147 12 T197 12'}));
const Work=()=>h('section',{id:'work'},h('h2',null,h('span',{className:'good'},'Selected projects',h(Curve))),me.projects.map((p,i)=>h(Row,{key:i,p,i})));

function Certificates(){const [r,c]=useSeen();return h('section',{ref:r,id:'certificates',className:'awards'+c},h('h2',null,'My ',h('span',{className:'good ruled'},'certificates',h('svg',{viewBox:'0 0 200 6',preserveAspectRatio:'none','aria-hidden':true},h('path',{d:'M3 3 H197'})))),
 h('p',{className:'intro'},`I keep learning beyond my diploma. These are the ${me.awards.length} course certificates I have earned in JavaScript, TypeScript, SQL and AI tools. Select one to view it in full.`),
 h('div',{className:'wall'},me.awards.map(([t,by,f])=>h('a',{key:f,href:`images/certs/${f}.webp`,target:'_blank',rel:'noopener'},h('figure',null,h('img',{src:`images/certs/${f}.webp`,alt:t+' certificate',loading:'lazy'})),h('h3',null,t),h('p',null,by),h('span',null,'View certificate')))))}

const ICON={
 mail:h('svg',{viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'},h('rect',{x:3,y:5,width:18,height:14,rx:3}),h('path',{d:'M3.5 7l8.5 6 8.5-6'})),
 git:h('svg',{viewBox:'0 0 16 16',fill:'currentColor'},h('path',{d:'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z'})),
 in:h('b',null,'in')};
function ContactPhoto(){const [r,c]=useSeen(),v=useRef(),[bad,setBad]=useState(false);
 useEffect(()=>{const e=v.current;if(e&&c)e.play().catch(()=>{})},[c]);
 return h('div',{ref:r,className:'cp'+c},
  bad?h('img',{src:me.photo,alt:me.name}):h('video',{ref:v,src:'images/contact.mp4',poster:me.photo,muted:true,loop:true,playsInline:true,preload:'auto','aria-label':me.name+' waving hello',onError:()=>setBad(true),onClick:e=>e.target.play()}),
  h('div',{className:'plate'},h('b',null,me.name),h('small',null,'Available for internships & projects')))}
function Contact(){const [msg,set]=useState('Copy');
 const old=()=>{const t=document.createElement('textarea');t.value=me.email;document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();set(ok?'Copied':'Copy')};
 const copy=()=>{navigator.clipboard?navigator.clipboard.writeText(me.email).then(()=>set('Copied'),old):old();setTimeout(()=>set('Copy'),2000)};
 const mail='mailto:'+me.email;
 return h('section',{id:'contact'},h('div',{className:'friends'},
  h('div',null,h('h2',null,'Let’s be friends'),
   h('p',null,'Hiring, collaborating or just want to say hi? My inbox is always open and I usually reply within a day.'),
   h('div',{className:'mail'},h('a',{href:mail},me.email),h('button',{onClick:copy,'aria-live':'polite'},msg)),
   h('div',{className:'reach'},[['Send an email',mail,'mail'],['GitHub',me.github,'git'],['LinkedIn',me.linkedin,'in']].map(([t,u,k])=>h('a',{key:t,href:u,className:'rb '+k,target:k==='mail'?undefined:'_blank',rel:'noopener'},h('span',{className:'ic'},ICON[k]),h('span',{className:'tx'},t),h('span',{className:'ar'},'→'))))),
  h('div',{className:'me'},h('a',{className:'hi',href:mail+'?subject=Hi'},'Say hi!'),
   h(ContactPhoto))))}
mount('r-hero',Hero);mount('r-work',Work);mount('r-awards',Certificates);mount('r-contact',Contact);