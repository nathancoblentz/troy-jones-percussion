{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
/* The picker bar around this page says which ink to use */
addEventListener('message',e=>{if(e.data==='indigo'||e.data==='bw')root.dataset.ink=e.data});
if(parent!==self)parent.postMessage('ready','*');
/* Menu */
const nav=$('nav'), menu=$('.menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)};
/* Parallax */
const layers=$$('[data-depth]').map(el=>({el,depth:+el.dataset.depth,box:el.closest('section,footer')}));
let queued=0;
const drift=()=>{queued=0;const vh=innerHeight;$('header').classList.toggle('solid',scrollY>40);
 for(const {el,depth,box} of layers){
  if(calm.matches){el.style.transform='';continue}
  const r=box.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)continue;
  const rest=Math.min(r.top+scrollY,(vh-r.height)/2);
  el.style.transform=`translate3d(0,${((r.top-rest)*depth).toFixed(1)}px,0)`;
 }};
const queue=()=>{queued||=requestAnimationFrame(drift)};
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);drift();
/* Sideways sliders: buttons carry data-go="id,1" */
$$('[data-go]').forEach(b=>b.onclick=()=>{
 const [id,d]=b.dataset.go.split(','),s=document.getElementById(id),step=s.children[1].offsetLeft-s.children[0].offsetLeft,end=s.scrollWidth-s.clientWidth,x=s.scrollLeft;
 s.scrollTo({left:+d>0?(x>=end-4?0:x+step):(x<=4?end:x-step),behavior:calm.matches?'auto':'smooth'});
});
$$('.slide').forEach(s=>s.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&e.target===s){e.preventDefault();$(`[data-go="${s.id},${d}"]`)?.click()}});
/* Contact form */
$$('[data-want]').forEach(b=>b.addEventListener('click',()=>{$('#want').value=b.dataset.want}));
$('.ask').onsubmit=e=>{e.preventDefault();e.target.reset();$('#sent').textContent='Nothing was sent, since this is a prototype. On the real site this goes to Troy.'};
}
