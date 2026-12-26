'use strict';
(()=>{
const $=(q,el=document)=>el.querySelector(q), all=(q,el=document)=>Array.from(el.querySelectorAll(q))
const on=(q,fn)=>all(q).forEach(el=>el.addEventListener('click',()=>fn(el)))
const motion=matchMedia('(prefers-reduced-motion: no-preference)')
const firstOpen=$('#opening')&&!$('#opening').hidden
if(firstOpen)setTimeout(()=>$('#opening').remove(),2000)
if(motion.matches&&'IntersectionObserver'in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}
 }),{threshold:.05})
 all('.outro .seal,.reader h2,.reader .card,.home .rj-editorial h2,.rj-field h2,#rates h2,#safaris h2,#zones h2,#about h2,#gallery h2,#accommodation h2').forEach(el=>observer.observe(el))
}
if(motion.matches&&matchMedia('(pointer:fine)').matches){
 all('.arch,.rj-ex-card,.gallery-item,.rj-field figure,.rj-tile').forEach(el=>{
  el.addEventListener('pointermove',e=>{
   const b=el.getBoundingClientRect()
   el.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*10+'deg')
   el.style.setProperty('--rx',((e.clientY-b.top)/b.height-.5)*-8+'deg')
  })
  el.addEventListener('pointerleave',()=>{el.style.removeProperty('--rx');el.style.removeProperty('--ry')})
 })
}
if(!$('#frontier'))return
// Switch views on demand. Keep the reader in control of the pace.
let current=0
const scenes=all('.scene'),story=all('.story')
function showScene(direction){
 current=(current+direction+scenes.length)%scenes.length
 scenes.forEach((el,i)=>{
  el.classList.toggle('active',i===current);el.setAttribute('aria-hidden',i!==current)
  story[i].hidden=i!==current
 })
 $('#num').textContent='0'+(current+1)
 $('.meter').style.setProperty('--shift',current*100+'%')
}
showScene(0)
on('[data-scene]',b=>showScene(Number(b.dataset.scene)))
function swipe(el,change){
 let start
 el.addEventListener('touchstart',e=>start=e.touches[0],{passive:true})
 el.addEventListener('touchend',e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
  if(Math.abs(dx)>65&&Math.abs(dy)<Math.abs(dx)*.6)change(dx<0?1:-1)
  start=null
 },{passive:true})
}
swipe($('#frontier'),showScene)
$('#frontier').addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key))showScene(e.key==='ArrowRight'?1:-1)})
const rail=$('.rj-ex-track')
function atEdge(){
 const width=rail.scrollWidth-rail.clientWidth
 $('[data-rj-dir="-1"]').disabled=rail.scrollLeft<=1
 $('[data-rj-dir="1"]').disabled=rail.scrollLeft>=width-1
}
rail.addEventListener('scroll',atEdge,{passive:true})
window.addEventListener('resize',atEdge)
atEdge()
const serviceOptions=all('input[name=travelService]')
all('.rj-ex-card a').forEach((a,index)=>a.addEventListener('click',()=>{
  const option=serviceOptions[index]
  if(!option)return
  option.checked=true
  option.dispatchEvent(new Event('change',{bubbles:true}))
  $('.rj-service-picker').open=true
}))
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(!$('#lightboxModal').classList.contains('hidden')) closeLightbox()
  if($('#mobile-menu-btn').getAttribute('aria-expanded')==='true')$('#mobile-menu-btn').click()
 }
})
on('.zone-tab',b=>{
 all('.zone-tab').forEach(other=>other.setAttribute('aria-pressed',other===b))
 if(motion.matches&&$('#zoneDetailCard').animate) $('#zoneDetailCard').animate([{opacity:.8,transform:'perspective(900px) rotateY(-6deg) translateZ(-35px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'})
})
})()
