const pages=[...document.querySelectorAll('.journal .page')];
const seen=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('seen')),{threshold:.45});
pages.forEach(p=>seen.observe(p));
const turn=()=>pages.forEach((p,i)=>{const n=pages[i+1];if(!n)return;const gap=n.getBoundingClientRect().top-p.getBoundingClientRect().top;p.style.setProperty('--p',Math.min(1,Math.max(0,1-gap/p.offsetHeight)).toFixed(3));});
addEventListener('scroll',()=>requestAnimationFrame(turn),{passive:true});turn();
