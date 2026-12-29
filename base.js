{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion: reduce)'), small=matchMedia('(max-width:760px)');
/* Color switch, remembered from page to page */
const ink=$('.ink'), keep=v=>{try{if(v)localStorage.setItem('ink',v);else return localStorage.getItem('ink')}catch{}};
const setInk=v=>{root.dataset.ink=v;ink.setAttribute('aria-checked',v==='indigo')};
setInk(keep()==='bw'?'bw':'indigo');
ink.onclick=()=>{const v=root.dataset.ink==='bw'?'indigo':'bw';setInk(v);keep(v)};
/* Menu: full screen on phones, focus stays inside, Escape closes */
const top_=$('.top'), menu=$('.menu');
const setMenu=o=>{top_.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':''};
menu.onclick=()=>setMenu(!top_.classList.contains('open'));
top_.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
matchMedia('(min-width:1161px)').onchange=()=>setMenu(false);
addEventListener('keydown',e=>{if(!top_.classList.contains('open'))return;
 if(e.key==='Escape'){setMenu(false);menu.focus()}
 if(e.key==='Tab'){const f=[...top_.querySelectorAll('a,button')],a=f[0],z=f.at(-1);if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
/* Parallax, gentler on phones */
const layers=$$('[data-depth]').map(el=>({el,depth:+el.dataset.depth,box:el.closest('section,footer')}));
let queued=0;
const drift=()=>{queued=0;const vh=innerHeight;top_.classList.toggle('solid',scrollY>40);
 for(const {el,depth,box} of layers){
  if(calm.matches){el.style.transform='';continue}
  const r=box.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)continue;
  const rest=Math.min(r.top+scrollY,(vh-r.height)/2);
  el.style.transform=`translate3d(0,${((r.top-rest)*depth*(small.matches?.5:1)).toFixed(1)}px,0)`;
 }};
const queue=()=>{queued||=requestAnimationFrame(drift)};
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);drift();
/* Rise in once */
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');e.target.classList.remove('wait');seen.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('[data-rise]').forEach(g=>(g.dataset.rise==='kids'?[...g.children]:[g]).forEach((el,i)=>{el.style.setProperty('--i',i);if(el.getBoundingClientRect().top>innerHeight){el.classList.add('wait');seen.observe(el)}}));
/* The drumhead: a round window that opens to the full stage, then closes to a circle again at the contact form */
const stage=$('.stage');
if(stage){const rings=$('.rings'),open=$('.say'),end=$('#contact');
 const clamp=v=>Math.min(1,Math.max(0,v)), ease=v=>v*v*(3-2*v);
 const size=()=>{const w=innerWidth,h=innerHeight,phone=small.matches,r0=phone?w*.47:Math.min(h*.45,w*.29),x=phone?w*.5:w*.73,y=phone?r0+44:h*.53;
  const a=clamp((scrollY-h*.12)/(open.offsetTop-h*.45-h*.12)), b=clamp((h*1.2-end.getBoundingClientRect().top)/(h*.5));
  const full=Math.hypot(Math.max(x,w-x),Math.max(y,h-y))+4, t=ease(a)*(1-ease(b)), r=r0+(full-r0)*t;
  for(const [k,v] of [['--r',r],['--r0',r0],['--x',x],['--y',y]])root.style.setProperty(k,v.toFixed(1)+'px');
  root.style.setProperty('--z',Math.max(1,r*.96/r0).toFixed(3));rings.style.opacity=clamp(1-t*4)};
 let q=0;const ask=()=>{q||=requestAnimationFrame(()=>{q=0;size()})};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('load',size);size()}
/* Tap the drum: a ring goes out and you hear a tom */
const drum=$('.drum');let audio;
if(drum)drum.onclick=()=>{const w=$('.wave');w.classList.remove('hit');w.offsetWidth;w.classList.add('hit');
 try{audio||=new AudioContext();audio.resume();const t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(78,t+.16);g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.6);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.62);
 const n=audio.createBufferSource(),b=audio.createBuffer(1,1800,audio.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3*.3;n.buffer=b;n.connect(audio.destination);n.start(t)}catch{}};
/* Service menu on the home page: the round photo follows the row you're on */
$$('[data-show]').forEach(a=>{const f=()=>$$('.swap img').forEach((m,i)=>m.classList.toggle('on',i===+a.dataset.show));a.addEventListener('pointerenter',f);a.addEventListener('focus',f)});
/* Service tabs, each with its own address */
const tabs=$$('[role=tab]');
if(tabs.length){const pick=(t,focus)=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(focus)t.focus()};
 tabs.forEach((t,i)=>{t.onclick=()=>{pick(t);history.replaceState(null,'','#'+t.id)};t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=tabs[(i+d+tabs.length)%tabs.length];pick(n,true);history.replaceState(null,'','#'+n.id)}}});
 const go=()=>{const t=tabs.find(t=>'#'+t.id===location.hash);if(t){pick(t);t.scrollIntoView({block:'center'})}else if(!location.hash)pick(tabs[0])};pick(tabs[0]);addEventListener('hashchange',go);go()}
/* Background scenes */
const scenes=$$('.stage img');
if(scenes.length){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)scenes.forEach((s,i)=>s.classList.toggle('on',i===+e.target.dataset.scene))}),{rootMargin:'-50% 0px -50% 0px'});$$('[data-scene]').forEach(s=>io.observe(s))}
/* Phone button steps aside once the form is on screen */
new IntersectionObserver(([e])=>$('.thumb').classList.toggle('off',e.isIntersecting||e.boundingClientRect.top<0)).observe($('#contact'));
/* Sliders: buttons carry data-go="id,1" */
$$('[data-go]').forEach(b=>b.onclick=()=>{
 const [id,d]=b.dataset.go.split(','),s=document.getElementById(id),step=s.children[1].offsetLeft-s.children[0].offsetLeft,end=s.scrollWidth-s.clientWidth,x=s.scrollLeft;
 s.scrollTo({left:+d>0?(x>=end-4?0:x+step):(x<=4?end:x-step),behavior:calm.matches?'auto':'smooth'});
});
$$('.slide').forEach(s=>s.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&e.target===s){e.preventDefault();$(`[data-go="${s.id},${d}"]`)?.click()}});
/* Forms */
/* The sentence follows what you're asking about */
const NOTE={'Gear for sale':["I've got my eye on",'the snare'],'Drum tuning':["The drums I've got are",'a five-piece kit'],'Studio Sessions':["What I'd record is",'my audition solo']};
const setNote=()=>{const [t,ph]=NOTE[$('#want').value]||['The part that keeps falling apart is','that one fill'];$('#ask-note').textContent=t;$('#note').placeholder=ph;$('.ask .btn').textContent={'Gear for sale':'Ask about the gear','Drum tuning':'Ask about drum tuning','Studio Sessions':'Ask about a session'}[$('#want').value]||'Ask about lessons'};
$('#want').value=document.body.dataset.topic;$('#want').addEventListener('change',setNote);setNote();
$$('[data-want]').forEach(b=>b.addEventListener('click',()=>{$('#want').value=b.dataset.want;setNote();if(b.dataset.note)$('#note').value=b.dataset.note}));
$('.ask').onsubmit=e=>{e.preventDefault();e.target.reset();setNote();$('#sent').textContent='Got it. (Prototype: nothing was sent. On the real site this lands in Troy\'s inbox.)'};
$('.list').onsubmit=e=>{e.preventDefault();e.target.reset();$('.said').textContent='You\'re on the list. (Prototype: nothing was saved.)'};
}
