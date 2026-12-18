const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const add=(p,cls,html)=>{const e=document.createElement('div');e.className=cls;e.innerHTML=html;p.append(e);return e};
const img=`${me.name[0]}<img src="${me.photo}" alt="${me.name}" onerror="this.remove()">`;
$('#logo').textContent=me.name; document.title=me.name+' | Portfolio';
$('#bio').textContent=me.bio;
$$('[data-p]').forEach(e=>e.innerHTML=img);

// card stack
const roles=[
 ["Developer","developer","50% 25%"],
 ["Problem solver","problem","50% 15%"],
 ["Lifelong learner","learner","45% 20%"]];
let cards=roles.map(([t,k,pos],i)=>add($('#stack'),'pol',`<div class="photo scene s${i}"><img src="images/${k}.jpeg" alt="${t}" style="object-position:${pos}" onerror="this.onerror=null;this.src=me.photo"></div><p class="hand">${t}</p>`));
const lay=()=>cards.forEach((c,i)=>{c.style.zIndex=9-i;c.style.transform=`rotate(${i*6}deg) translateX(${i*12}px)`});
lay();
let busy=false;
$('#stack').onclick=()=>{if(busy)return;busy=true;cards[0].style.transform='translateX(-110%) rotate(-15deg)';setTimeout(()=>{cards.push(cards.shift());lay();busy=false},400)};

me.stats.forEach(([v,l])=>add($('#stats'),'',`<b data-n="${v}">0</b>${l}`));
me.journey.forEach(([y,t,d,a])=>add($('#time'),'step card rv',`<header><b>${y}</b><span>${a}</span></header><h3>${t}</h3><p>${d}</p>`));

// scroll reveal + count up
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('on');io.unobserve(e.target);
 e.target.querySelectorAll('[data-n]').forEach(b=>{let t0;const run=t=>{t0??=t;const k=Math.min((t-t0)/1500,1);b.textContent=Math.round(k*b.dataset.n)+'';if(k<1)requestAnimationFrame(run)};requestAnimationFrame(run)})}),{threshold:.2});
$$('.rv').forEach(e=>io.observe(e));

// draggable skills
const board=$('#board');
const chips=me.skills.map(s=>add(board,'chip',s));
function scatter(){const cols=innerWidth<700?2:4,rows=Math.ceil(chips.length/cols),w=board.clientWidth/cols,h=board.clientHeight/rows;
 const slot=chips.map((_,i)=>i);for(let i=slot.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[slot[i],slot[j]]=[slot[j],slot[i]]}
 chips.forEach((c,i)=>{const n=slot[i];
  c.style.left=(n%cols)*w+8+Math.random()*Math.max(0,w-c.offsetWidth-16)+'px';
  c.style.top=Math.floor(n/cols)*h+4+Math.random()*Math.max(0,h-c.offsetHeight-8)+'px';
  c.style.transform=`rotate(${Math.random()*30-15}deg)`})}
scatter(); $('#mix').onclick=scatter; addEventListener('resize',scatter);
chips.forEach(c=>{
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);const dx=e.clientX-c.offsetLeft,dy=e.clientY-c.offsetTop;c.style.transition='none';
  c.onpointermove=m=>{c.style.left=Math.max(0,Math.min(board.clientWidth-c.offsetWidth,m.clientX-dx))+'px';c.style.top=Math.max(0,Math.min(board.clientHeight-c.offsetHeight,m.clientY-dy))+'px'};
  c.onlostpointercapture=()=>{c.onpointermove=null;c.style.transition=''}}});

// scroll-drawn journey road
const time=$('#time'),road=$('#road'),dot=$('#dot');let len=0;
function build(){const w=time.clientWidth,h=time.clientHeight,small=innerWidth<700;let d=`M ${small?20:w/2} 0`,y=0;
 for(let i=1;i<=me.journey.length;i++){const ny=h*i/me.journey.length,x=small?20:w/2,b=(i%2?1:-1)*(small?18:90);d+=` C ${x+b} ${y+60}, ${x-b} ${ny-60}, ${x} ${ny}`;y=ny}
 road.setAttribute('d',d);$('#ghost').setAttribute('d',d);len=road.getTotalLength();road.style.strokeDasharray=len;scroll()}
function scroll(){const r=time.getBoundingClientRect(),k=Math.max(0,Math.min(1,(innerHeight*.6-r.top)/r.height));
 road.style.strokeDashoffset=len*(1-k);const p=road.getPointAtLength(len*k);dot.style.left=p.x+'px';dot.style.top=p.y+'px';
 $('#bar').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%'}
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',build);addEventListener('load',build);dot.style.backgroundImage=`url("${me.photo}")`;build();
