(()=>{
const TEXT='AI-generated · not real'
const FULL='AI-generated image. It has no connection with any real place, animal, property, vehicle or event.'
const skip=/logo|favicon/i
const make=()=>{const s=document.createElement('span');s.textContent=TEXT;s.title=FULL;s.className='ai-tag';s.style.cssText='position:absolute;z-index:1;background:rgba(0,0,0,.65);color:#fff;font:600 10px/1.4 sans-serif;padding:2px 6px;border-radius:4px;white-space:nowrap;pointer-events:none;margin:0';return s}
const tags=new Map()
function place(){
  document.querySelectorAll('img, body *:not(.ai-tag)').forEach(el=>{
    const img=el.tagName==='IMG'
    const src=img?el.getAttribute('src')||'':getComputedStyle(el).backgroundImage
    if(!/\.(webp|jpe?g)/i.test(src)||skip.test(src))return
    let s=tags.get(el)
    if(!s){s=make();tags.set(el,s);el.after(s)}
    s.style.display=el.offsetWidth>60?'block':'none'
    s.style.left=(el.offsetLeft+6)+'px'
    s.style.top=(el.offsetTop+6)+'px'
  })
}
addEventListener('load',place);addEventListener('resize',place);setInterval(place,1500);place()
})()
