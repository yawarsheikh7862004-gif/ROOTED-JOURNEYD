(()=>{const d=document,r=d.documentElement;r.classList.add('js');
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// progress bar
const bar=d.createElement('div');bar.id='scroll-progress';d.body.prepend(bar);
// floating actions
const ico={fb:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M14 21v-8h3l.5-4H14V7c0-1 .3-1.6 1.8-1.6H18V2.2c-.5-.1-1.6-.2-3-.2-3.2 0-5 1.9-5 5v2H7v4h3v8z"/></svg>',ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r=".8" fill="currentColor"/></svg>',wa:'<svg fill="currentColor" aria-hidden="true" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.09 5.18 2 2 0 0 1 5.08 3h3a2 2 0 0 1 2 1.72l.5 2.81a2 2 0 0 1-.57 1.7L8.1 11.14a16 16 0 0 0 4.76 4.76l1.91-1.91a2 2 0 0 1 1.7-.57l2.81.5A2 2 0 0 1 22 16.92Z"/></svg>',up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>'};
const fab=d.createElement('div');fab.className='fab';
fab.innerHTML=`<button class="top" aria-label="Back to top">${ico.up}</button><a class="ig" href="https://www.instagram.com/atelierthesafari/?utm_source=qr&amp;r=nametag" target="_blank" rel="noopener" aria-label="Instagram @atelierthesafari">${ico.ig}</a><a class="wa" href="https://wa.me/919602658904" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ico.wa}</a><a class="fb" href="https://www.facebook.com/share/1F6FUHR6Jr/" target="_blank" rel="noopener" aria-label="Facebook">${ico.fb}</a><a class="phone" href="tel:+919602658904" aria-label="Call +91 96026 58904">${ico.phone}</a>`;
d.body.append(fab);const top=fab.querySelector('.top');top.onclick=()=>scrollTo({top:0,behavior:rm?'auto':'smooth'});
// scroll handling
const tb=d.querySelector('.topbar'),heroImg=d.querySelector('.hero .heroimage');let ly=0,tick=false;
const onS=()=>{const y=scrollY,h=r.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?y/h:0})`;
 if(tb){tb.classList.toggle('scrolled',y>40);tb.classList.toggle('hide',y>ly&&y>500&&!(d.querySelector('#site-navigation.open')));}
 top.classList.toggle('show',y>700);
 if(heroImg&&!heroImg.closest('.front')&&!rm&&y<innerHeight*1.2)heroImg.style.transform=`translate3d(0,${y*.18}px,0) scale(1.05)`;
 ly=y;tick=false};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onS)}},{passive:true});onS();
// reveal on scroll with stagger
const sel='.reveal,.section h2,.section .eyebrow,.tile,.home-feature,.split>*,.tiles>*,article,.enq-side a,.ig-banner>*';
const els=[...d.querySelectorAll(sel)].filter((e,i,a)=>a.indexOf(e)===i);
els.forEach(e=>{if(!e.classList.contains('reveal'))e.classList.add('rv');});
d.querySelectorAll('.home-feature').forEach((e,i)=>{e.classList.add(i%2?'rv-r':'rv-l')});
d.querySelectorAll('.tiles,.enq-side').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--d',i*.1+'s')));
if('IntersectionObserver'in window&&!rm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});els.forEach(e=>io.observe(e))}else els.forEach(e=>e.classList.add('in'));
// smooth in-page anchors
d.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href').length<2)return;const t=d.querySelector(a.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:rm?'auto':'smooth'})}});
// close mobile nav when a link is tapped
d.querySelectorAll('#site-navigation a').forEach(a=>a.addEventListener('click',()=>{const n=d.querySelector('#site-navigation');n&&n.classList.remove('open')}));
// perf: lazy-load below-the-fold images
d.querySelectorAll('img:not([loading])').forEach(i=>{i.loading='lazy';i.decoding='async'});
// enquiry page: progress bar + thank-you after send
const f=d.querySelector('form.planner');if(f){const p=f.querySelector('.planner-progress');if(p){const b=d.createElement('div');b.className='planner-bar';b.innerHTML='<i></i>';p.after(b);
 const upd=()=>{const m=/Step (\d+) of (\d+)/.exec(p.textContent);if(m)b.firstChild.style.width=(m[1]/m[2]*100)+'%'};new MutationObserver(upd).observe(p,{childList:true,characterData:true,subtree:true});upd()}
 f.addEventListener('submit',()=>setTimeout(()=>{const t=d.querySelector('.thanks');t&&t.classList.add('show')},400))}
})();
