const bar=document.querySelector('.topbar');
if(bar&&/(\/|index\.html)$/.test(location.pathname)){
const t=['Ranthambore tiger safari','Jeep & Canter safari','Safari zones 1–10','Morning & afternoon shifts','Plan your Ranthambore visit'].map(x=>'<span>✦ '+x+'</span>').join('');
document.querySelector('.hero')?.insertAdjacentHTML('afterend','<div class="at-strip" aria-hidden="true"><div>'+t+t+'</div></div>');}
document.body.insertAdjacentHTML('beforeend',`<nav class="at-bar" aria-label="Quick contact"><a href="tel:+919216432486">Call now</a><a href="https://wa.me/919602658904">WhatsApp</a></nav>`);


/* ===== luxe ===== */
(()=>{
const $$=s=>[...document.querySelectorAll(s)];
document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rozha+One&family=Hind:wght@400;600&display=swap">');
/* Hindi headings */
[['#rates','अपनी सफ़ारी चुनिए'],['.atlas','रणथम्भोर के दस ज़ोन'],['#journal','जंगल की डायरी'],['#contact','हमसे मिलिए'],['#faqs','आपके सवाल']].forEach(([s,t])=>document.querySelector(s+' h2')?.insertAdjacentHTML('beforebegin',`<span class="hi" lang="hi">${t}</span>`));
$$('.fare-card,.faq-item,.editorial details,.nc-grid a,.tariff,.atlas article,form.planner,#quick,.legal-copy').forEach(e=>{e.classList.add('paper')});
const f=document.querySelector('footer.nf');
if(f)for(let i=0;i<22;i++)f.insertAdjacentHTML('beforeend',`<i class="firefly" style="left:${Math.random()*96}%;top:${Math.random()*96}%;animation-delay:-${Math.random()*7}s"></i>`);
let ctx,osc,gain,on=true,t,started=false;
const btn=document.createElement('button');btn.className='snd';btn.type='button';document.body.append(btn);
const label=()=>{btn.textContent=!on?'🔇 Sound off':ctx?.state==='running'?'🔊 Sound on':'🔊 Tap for sound';btn.setAttribute('aria-pressed',String(on&&ctx?.state==='running'));};
const rev=()=>{
 if(!on||!ctx||ctx.state!=='running')return;
 const n=ctx.currentTime;
 gain.gain.cancelScheduledValues(n);gain.gain.setTargetAtTime(.12,n,.05);
 osc.frequency.setTargetAtTime(85,n,.1);clearTimeout(t);
 t=setTimeout(()=>{if(!ctx)return;gain.gain.setTargetAtTime(0,ctx.currentTime,.25);osc.frequency.setTargetAtTime(45,ctx.currentTime,.2);},350);
};
const ready=()=>{label();if(on&&ctx?.state==='running'&&!started){started=true;rev();}};
const start=()=>{
 if(!on)return;
 try{
  if(!ctx){
   const Audio=window.AudioContext||window.webkitAudioContext;
   if(!Audio){btn.textContent='Sound unavailable';btn.disabled=true;return;}
   ctx=new Audio();osc=ctx.createOscillator();osc.type='sawtooth';osc.frequency.value=45;
   const lp=ctx.createBiquadFilter();lp.frequency.value=260;
   gain=ctx.createGain();gain.gain.value=0;
   osc.connect(lp).connect(gain).connect(ctx.destination);osc.start();
   ctx.addEventListener('statechange',ready);
  }
  if(ctx.state!=='running')ctx.resume().then(ready).catch(label);
  ready();
 }catch(_){label();}
};
const unlock=e=>{if(e.target===btn||!on||ctx?.state==='running')return;start();};
['pointerdown','touchend','keydown','click'].forEach(ev=>addEventListener(ev,unlock,{passive:true}));
btn.onclick=()=>{
 if(on&&ctx?.state!=='running'){start();return;}
 on=!on;started=false;
 if(on)start();else if(ctx){clearTimeout(t);gain.gain.cancelScheduledValues(ctx.currentTime);gain.gain.setTargetAtTime(0,ctx.currentTime,.05);}
 label();
};
addEventListener('scroll',rev,{passive:true});
label();start(); // Try audible autoplay; browser may require a real user interaction.
})();

/* jeep roaming right > middle > left across the page */
(()=>{
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const car=document.createElement('div');car.className='roam';car.setAttribute('aria-hidden','true');car.innerHTML='<svg viewBox="0 0 40 70" width="40" height="70"><g fill="#111"><rect x="0" y="9" width="8" height="15" rx="3"/><rect x="32" y="9" width="8" height="15" rx="3"/><rect x="0" y="46" width="8" height="15" rx="3"/><rect x="32" y="46" width="8" height="15" rx="3"/></g><rect x="5" y="3" width="30" height="64" rx="8" fill="#cc9e33"/><rect x="9" y="7" width="22" height="14" rx="4" fill="#cc9e33"/><rect x="9" y="23" width="22" height="6" fill="#bfe0e8"/><rect x="9" y="32" width="22" height="30" rx="3" fill="#201c13"/><g fill="#e2a93b"><circle cx="15" cy="40" r="4"/><circle cx="25" cy="40" r="4"/><circle cx="20" cy="53" r="4"/></g><g fill="#fff3b0"><circle cx="12" cy="66" r="3"/><circle cx="28" cy="66" r="3"/></g></svg>';document.body.append(car);
let pos=0,busy=false,last=0;
const goal=()=>scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);
const at=p=>({x:(innerWidth-56)/2*(1+Math.cos(p*Math.PI*7))+8,y:150+Math.min(1,p*6)*(innerHeight*.45-150)+Math.sin(p*Math.PI*14)*innerHeight*.12});
function draw(){
const d=goal()-pos;pos+=d*.08;
const a=at(pos),b=at(pos+(d<0?-.004:.004));
const deg=Math.atan2(-(b.x-a.x),b.y-a.y+(d<0?-12:12))*180/Math.PI;
car.style.transform=`translate(${a.x}px,${a.y}px) rotate(${deg}deg)`;
if(Math.abs(d)>.002&&Date.now()-last>70){last=Date.now();const s=document.createElement('i');s.className='puff';const r=deg*Math.PI/180;s.style.cssText=`left:${a.x+12+Math.sin(r)*34}px;top:${a.y+24-Math.cos(r)*34}px`;document.body.append(s);setTimeout(()=>s.remove(),900);}
if(Math.abs(d)>.0005)requestAnimationFrame(draw);else busy=false;}
const go=()=>{if(!busy){busy=true;requestAnimationFrame(draw);}};
addEventListener('scroll',go,{passive:true});addEventListener('resize',go);draw();
})();
/* readability guard: recolour any text that is too faint on its background */
(()=>{
const lum=c=>{const m=c.match(/[\d.]+/g).map(Number);const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return[.2126*f(m[0])+.7152*f(m[1])+.0722*f(m[2]),m[3]??1]};
const fix=()=>document.querySelectorAll('body *').forEach(e=>{
if(![...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim())||e.closest('.hero,.tile,.closing,.wild-story,.journal .page,svg,select'))return;
let n=e,bg=null;while(n){const s=getComputedStyle(n);if(s.backgroundImage.includes('repeating')||s.backgroundImage.includes('232, 196, 106), rgb'))bg=.8;else{const[l,a]=lum(s.backgroundColor);if(a>.6)bg=l}if(bg!==null)break;n=n.parentElement}bg??=.008;
const[l]=lum(getComputedStyle(e).color);
if((Math.max(l,bg)+.05)/(Math.min(l,bg)+.05)<4.5)e.style.setProperty('color',bg>.18?'#120f0b':e.closest('a')?'#f1d58a':'#f3e9d0','important');});
fix();addEventListener('load',()=>{fix();setTimeout(fix,900)});document.addEventListener('click',()=>setTimeout(fix,400));
})();
/* grand footer */
(()=>{const f=document.querySelector('footer.nf');if(!f)return;
f.insertAdjacentHTML('afterbegin','<div class="gf"><p class="gf-hi" lang="hi">जंगल बुला रहा है</p><p class="gf-sub" lang="hi">रणथम्भोर ✦ झालाना ✦ मुकुंदरा</p><div class="gf-run" aria-hidden="true"><div>'+'<span lang="hi">पधारो म्हारे देस ✦ Discover Rajasthan ✦ </span>'.repeat(8)+'</div></div></div>');
f.insertAdjacentHTML('beforeend','<svg class="gf-hills" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true"><path fill="#3a2a0d" d="M0 160V90L150 40l130 55L450 20l180 80 140-55 170 60 130-70 130 50v75z"/><path fill="#140f07" d="M0 160v-40l200-45 190 55 210-60 200 55 190-40 210 45v30z"/></svg>');
const names={Reserves:'अभयारण्य',Plan:'यात्रा',Company:'हमारे बारे में',Policies:'नियम'};
f.querySelectorAll('.nf-cols h3').forEach(h=>{const t=names[h.textContent];if(t)h.insertAdjacentHTML('beforeend','<small lang="hi">'+t+'</small>');});})();
