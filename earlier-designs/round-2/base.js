{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion: reduce)'), small=matchMedia('(max-width:760px)');
/* The picker bar around this page says which ink to use */
addEventListener('message',e=>{if(e.data==='indigo'||e.data==='bw')root.dataset.ink=e.data});
if(parent!==self)parent.postMessage('ready','*');
/* Menu: full screen on phones, focus stays inside, Escape closes */
const top_=$('.top'), menu=$('.menu');
const setMenu=o=>{top_.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':''};
menu.onclick=()=>setMenu(!top_.classList.contains('open'));
top_.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
matchMedia('(min-width:1081px)').onchange=()=>setMenu(false);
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
/* Background scenes (Late Set) */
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
$$('[data-want]').forEach(b=>b.addEventListener('click',()=>{$('#want').value=b.dataset.want}));
$('.ask').onsubmit=e=>{e.preventDefault();e.target.reset();$('#sent').textContent='Got it. (Prototype: nothing was sent. On the real site this lands in Troy\'s inbox.)'};
$('.list').onsubmit=e=>{e.preventDefault();e.target.reset();$('.said').textContent='You\'re on the list. (Prototype: nothing was saved.)'};
}
