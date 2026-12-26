(()=>{const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const m=$('.am'),o=$('.ah-m'),set=v=>{m.classList.toggle('on',v);o.setAttribute('aria-expanded',v)};
o.onclick=()=>set(true);$('.am-x').onclick=()=>set(false);addEventListener('keydown',e=>e.key==='Escape'&&set(false));
if($('.shift')){let t,pm=0;const draw=()=>{const [a,b]=t.dataset.t.split('|');$('.am1 b').textContent=a;$('.pm1 b').textContent=b;$('.sky').classList.toggle('pm',!!pm);$('.am1').classList.toggle('on',!pm);$('.pm1').classList.toggle('on',!!pm);all('.tabs button').forEach(x=>x.classList.toggle('on',x===t))};
all('.tabs button').forEach(x=>x.onclick=()=>{t=x;draw()});$('.am1').onclick=()=>{pm=0;draw()};$('.pm1').onclick=()=>{pm=1;draw()};
const n=new Date().getMonth();t=all('.tabs button')[n==9?0:n>9||n==0?1:n<3?2:n<6?3:0];draw()}
if('IntersectionObserver'in window){document.documentElement.classList.add('js');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('rv');io.unobserve(e.target)}}));all('.gal figure,main article').forEach(x=>{x.classList.add('rv');io.observe(x)})}})();