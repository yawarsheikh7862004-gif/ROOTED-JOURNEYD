(() => {
 const form=document.querySelector('#quick, form.planner');
 if(!form) return;
 const {Reserve:park,Quota:quota}=form.elements;
 const choice=new URLSearchParams(location.search).get('park')||document.body.dataset.park;
 park.selectedIndex=choice==='jhalana'?1:choice==='mukundra'?2:0;
 quota.selectedIndex=choice==='current'?1:0;
 function refresh(){
   quota.disabled=park.selectedIndex!==0;
   form.querySelector('#quota-field').hidden=quota.disabled;
   const fallback=form.querySelector('#backup');
   fallback.hidden=quota.disabled||quota.selectedIndex===1;
   fallback.querySelector('input').disabled=fallback.hidden;
   const vehicle=form.querySelector('[name="Vehicle"]');
   if(vehicle){
     for(const opt of vehicle.options) if(opt.text.startsWith("Canter")) opt.text="Canter";
     for(const opt of vehicle.options) opt.disabled=park.selectedIndex===3?false:opt.text.includes("Cruiser")?park.selectedIndex!==2:opt.text.includes("Canter")?park.selectedIndex===1:false;
     if(vehicle.selectedOptions[0]?.disabled)vehicle.selectedIndex=0;
   }
 }
 park.addEventListener('change',refresh);
 quota.addEventListener('change',refresh);
 refresh();
 if(form.id!=='quick') return;
 const ride=form.elements.Vehicle;
 const requested=new URLSearchParams(location.search).get('vehicle');
 if([...ride.options].some(option=>option.value===requested&&!option.disabled))ride.value=requested;
 
 const {Date:day,Phone:phone}=form.elements;
 day.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(new Date());
 phone.oninput=()=>phone.setCustomValidity(/^[+]?[0-9 ()-]+$/.test(phone.value)&&/^\d{7,15}$/.test(phone.value.replace(/\D/g,''))?'':'Enter a valid contact number.');
 form.onsubmit=e=>{
   e.preventDefault();
   phone.oninput();
   if(!form.reportValidity())return;
   const lines=[...new FormData(form)].filter(([,v])=>v).map(([key,val])=>key+': '+val.trim());
   location.href='https://wa.me/919602658904?text='+encodeURIComponent(['Hello The Safari Atlier, please send me a safari quote.',...lines].join('\n'));
 };
})();
const visibilityObserver=new IntersectionObserver(entries=>{
 document.body.classList.toggle('form-visible',entries.some(entry=>entry.isIntersecting));
});
document.querySelectorAll('#quick,form.planner').forEach(form=>visibilityObserver.observe(form));
const dock=document.createElement('div');
dock.className='phone-dock';
dock.innerHTML='<a href="tel:+919602658904">Call us</a><a href="https://wa.me/919602658904" aria-label="Chat on WhatsApp">WhatsApp</a>';
const icon=document.querySelector('.fab .wa svg, a[href*="wa.me"] svg');
if(icon)dock.lastElementChild.prepend(icon.cloneNode(true));
document.body.append(dock);

// Keep the reserve menu, mobile menu and keyboard state in sync.
(() => {
 const nav=document.getElementById('site-navigation'), toggle=document.querySelector('.nav-toggle');
 if(!nav||!toggle)return;
 const groups=[...nav.querySelectorAll('details')];
 function close(except=null, mobile=false){
   for(const group of groups)if(group!==except)group.open=false;
   if(mobile){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}
 }
 document.addEventListener('click',event=>{
   if(toggle.contains(event.target)){close();return}
   if(!nav.contains(event.target)||event.target.closest('a'))close(null,true);
   else close(event.target.closest('details'));
 });
 document.addEventListener('focusin',event=>{
   if(!toggle.contains(event.target))close(event.target.closest('#site-navigation details'),!nav.contains(event.target));
 });
 document.addEventListener('keydown',event=>{
   if(event.key!=='Escape')return;
   const active=groups.find(g=>g.open);
   const mobile=nav.classList.contains('open');
   close(null,true);
   if(mobile)toggle.focus();else if(active)active.querySelector('summary').focus();
 },true);
 window.addEventListener('pageshow',()=>close(null,true));
})();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){
   e.target.classList.add('showing');
   reveal.unobserve(e.target);
  }
 },{threshold:.08});
 document.querySelectorAll('.fare-card,.field-facts article,.closing>div').forEach(el=>reveal.observe(el));
}

(()=>{
const motion=window.gsap&&window.ScrollTrigger&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
if(motion)gsap.registerPlugin(ScrollTrigger);
const q=document.querySelector('#quick');
if(q){
 const reserve=q.elements.Reserve, label=document.createElement('label');
 label.className='full';
 label.innerHTML='Preferred zone (subject to allocation)<select name="Zone"><option value="">Any available</option>'+Array.from({length:10},(_,i)=>'<option>Zone '+(i+1)+'</option>').join('')+'</select>';
 q.querySelector('#backup').after(label);
 const select=label.querySelector('select');
 function sync(){if(reserve.selectedIndex)select.value=''; label.hidden=select.disabled=!select.value}
 select.value='Zone '+new URLSearchParams(location.search).get('zone');
 reserve.addEventListener('change',sync);select.addEventListener('change',sync);sync();
}
const map=document.querySelector('.atlas');
if(map){
 const stops=['Sultanpur','Nal Ghati','Padam Talao','Malik Talao','Kachida Valley','Kundal','Chidikho','Balas','Kuwalji','Halonda'];
 const notes=['Follow the woodland towards Sultanpur. Listen for langurs calling from the higher branches.','Look along the rocky edges of Nal Ghati. Sambar often stand still in the shade, almost invisible against the slope.','Look past the lotus leaves towards Jogi Mahal. Scan the shore for crocodiles and the shallows for wading birds.','At Malik Talao, watch the low branches above the water for kingfishers. The route also takes in dry woodland.','Kachida Valley opens into rocky slopes and scrub. A pair of binoculars helps pick out movement along distant ledges.','Kundal combines open ground with steep ridges. Look for nilgai where the grass meets the forest.','Near Chidikho, broken ground creates deep pockets of shade. Pause to listen for peafowl before scanning the hillside.','The Balas hills offer long views across dry forest. Watch the skyline for raptors riding the rising air.','The approach to Kuwalji takes you farther from town. Confirm the departure point and allow extra transfer time.','In the Halonda landscape, look for tracks in soft ground near water. Ask your guide how to tell a pugmark from a hoofprint.'];
 const pins=map.querySelectorAll('button'),panel=map.querySelector('article>div'),link=panel.querySelector('.request');
 function display(i){
  pins.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  panel.querySelector('small').textContent='ZONE '+String(i+1).padStart(2,'0');
  panel.querySelector('h3').textContent=stops[i];panel.querySelector('.notes').textContent=notes[i]+' Routes and sightings vary. Zone requests depend on permit availability.';
  link.href='enquiry.html?park=ranthambore&zone='+(i+1);link.textContent='Request zone '+(i+1)+' →';
  if(motion)gsap.fromTo(panel,{opacity:.3,y:12},{opacity:1,y:0,duration:.35,overwrite:true});
 }
 pins.forEach((b,i)=>b.onclick=()=>display(i));display(2);
 if(motion)gsap.to('.track',{strokeDashoffset:-130,scrollTrigger:{trigger:map,scrub:true}});
}
const hero=document.querySelector('.hero.front');
if(hero){
 const strip=document.createElement('div');strip.className='scene-strip';
 const img=hero.querySelector('img'),credit=hero.nextElementSibling;
 const scenes=['ranthambhore-06-tiger-portrait','jhalana-05-leopard-portrait','mukundra-04-river-and-cliffs'];
 ['Ranthambore','Jhalana','Mukundra'].forEach((name,i)=>{
  const btn=document.createElement('button');strip.append(btn);btn.textContent=name;btn.setAttribute('aria-pressed',i===0);
  btn.onclick=()=>{
   [...strip.children].forEach(b=>b.setAttribute('aria-pressed',b===btn));
   img.src='images/'+scenes[i]+'.webp';img.alt=name+' · AI illustration';credit.href='photo-credits.html#'+scenes[i];
   q.elements.Reserve.selectedIndex=i;q.elements.Reserve.dispatchEvent(new Event('change'));
   if(motion)gsap.fromTo(img,{opacity:.25,scale:1.08},{opacity:1,scale:1,duration:1.3,overwrite:true});
  };
 });
 hero.querySelector('.herotext').append(strip);
 if([1,2].includes(q.elements.Reserve.selectedIndex))strip.children[q.elements.Reserve.selectedIndex].click();
 q.elements.Reserve.addEventListener('change',()=>{const b=strip.children[q.elements.Reserve.selectedIndex];if(b&&b.getAttribute('aria-pressed')==='false')b.click()});
}
if(!motion)return;
gsap.from('.herotext>*',{y:20,opacity:0,duration:.8,stagger:.09,ease:'power3.out'});
document.querySelectorAll('.park-label,.atlas h2,.section h2,.story-copy').forEach(el=>gsap.from(el,{y:30,opacity:0,duration:.8,scrollTrigger:{trigger:el,start:'top 97%',once:true}}));
const road=document.createElement('div');road.className='road';road.setAttribute('aria-hidden','true');
const wheel=x=>'<g class="tyre"><circle cx="'+x+'" cy="47" r="11" fill="#14110c" stroke="#eee1bc" stroke-dasharray="2 3"/><circle cx="'+x+'" cy="47" r="6" fill="#b18c52"/><path d="M'+(x-5)+' 47h10m-5 -5v10" stroke="#16130d" stroke-width="3"/></g>';
road.innerHTML='<svg viewBox="0 0 112 60"><g stroke="#16130d" stroke-width="3" stroke-linejoin="round"><path d="M11 31V9H64L76 30M39 10v20" fill="none"/><path d="M8 26H72L99 30L104 46H8Z" fill="#cc9e33" stroke="#fcdf9d"/><path d="M41 27v17h27V28M6 23v16m96-4v8" stroke-width="6"/><path d="M46 32h9M93 34h7" stroke="#fdd588"/></g>'+wheel(26)+wheel(84)+'</svg>';
document.body.append(road);
const jeep=road.querySelector('svg');
gsap.set('.tyre',{transformOrigin:'center center'});
ScrollTrigger.create({start:0,end:'max',invalidateOnRefresh:true,onUpdate:s=>{
 gsap.set(jeep,{x:5+s.progress*(innerWidth-jeep.clientWidth-12),scaleX:s.direction,y:-Math.abs(Math.sin(s.progress*72))*4});
 gsap.set('.tyre',{rotation:s.progress*3200*s.direction});
}});
})();
if(window.gsap&&window.ScrollTrigger&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.querySelectorAll('.wild-story>div').forEach(scene=>{
 const timeline=gsap.timeline({scrollTrigger:{trigger:scene,start:'top bottom',end:'bottom top',scrub:.5}});
 timeline.fromTo(scene.querySelector('img'),{scale:1.23,yPercent:-6},{scale:1.23,yPercent:6,ease:'none',duration:1})
 .fromTo(scene.querySelector('strong'),{opacity:0,y:65},{opacity:1,y:0,duration:.39},0)
 .to(scene.querySelector('strong'),{y:-45,duration:.6},.4);
 });
}
if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const picture=document.querySelector('.front .heroimage');
 if(picture){
 const drift=gsap.to(picture,{objectPosition:'54% 48%',duration:5,repeat:1,yoyo:true,ease:'sine.inOut'});
 document.querySelector('.scene-strip').addEventListener('click',()=>drift.kill());
 }
 // Floating controls stay fixed; no lateral entrance animation.
}
