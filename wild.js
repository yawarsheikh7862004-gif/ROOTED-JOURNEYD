(() => {
  'use strict';
  // Keep the proprietor spelling consistent, including pages with older HTML.
  const correctName=value=>value.replace(/\b(?:Sohel|Sohael|Sohail|Suhail|Suhel)\s+Khan\b/gi,'Sohael Khan');
  document.title=correctName(document.title);
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let node;
  while((node=walker.nextNode())){
    if(node.parentElement&&!node.parentElement.closest('script,style,textarea,noscript')){
      const corrected=correctName(node.nodeValue);
      if(corrected!==node.nodeValue)node.nodeValue=corrected;
    }
  }
  document.querySelectorAll('[alt],[title],[aria-label],meta[content]').forEach(el=>{
    for(const attr of ['alt','title','aria-label','content']){
      const value=el.getAttribute(attr);
      if(value!==null&&correctName(value)!==value)el.setAttribute(attr,correctName(value));
    }
  });
  document.querySelectorAll('script[type="application/ld+json"]').forEach(el=>{
    el.textContent=correctName(el.textContent);
    try{
      const data=JSON.parse(el.textContent);
      const update=value=>{
        if(!value||typeof value!=='object')return;
        if(Array.isArray(value.sameAs)&&value.sameAs.some(link=>typeof link==='string'&&link.includes('instagram.com/atelierthesafari'))&&!value.sameAs.includes('https://www.facebook.com/share/1F6FUHR6Jr/')){
          value.sameAs.push('https://www.facebook.com/share/1F6FUHR6Jr/');
        }
        Object.values(value).forEach(update);
      };
      update(data);
      el.textContent=JSON.stringify(data);
    }catch(_){}
  });
  const L=[['Home','index.html'],['Ranthambore','ranthambore.html'],['Jhalana leopards','jhalana.html'],['Mukundra','mukundra-hills.html'],['Safari timings','index.html#shift'],['Facilitation fees','facilitation-fees.html'],['How booking works','how-booking-works.html'],['Enquiry','enquiry.html'],['About us','about-us.html'],['Contact','contact-us.html']];
  // All shared header Enquire controls open the dedicated page.
  function enquiryLink(a) {
    const raw=a.getAttribute('href') || '';
    if(a.classList.contains('top-enquire')){
      a.href=document.body.classList.contains('enquiry-page')?'enquiry.html#enquiry-form':'enquiry.html';
      return;
    }
    if(/^(?:index\.html)?(?:\?[^#]*)?#quote$/.test(raw)){
      const query=raw.includes('?')?raw.slice(raw.indexOf('?'),raw.indexOf('#')):'';
      a.href='enquiry.html'+query;
    }
  }
  document.querySelectorAll('a[href]').forEach(enquiryLink);
  // Use the exact Instagram link supplied by the owner, including its QR query.
  document.querySelectorAll('a[href*="instagram.com/atelierthesafari"]').forEach(a=>{a.href='https://www.instagram.com/atelierthesafari/?utm_source=qr&r=nametag';});
  // Instagram is also reachable in the footer, including on mobile.
  const footer=document.querySelector('footer.nf .nf-top')||document.querySelector('footer');
  if(footer&&!footer.querySelector('a[href*="instagram.com/atelierthesafari"]')){
    const instagram=document.createElement('a');
    instagram.className='footer-instagram';
    instagram.href='https://www.instagram.com/atelierthesafari/?utm_source=qr&r=nametag';
    instagram.target='_blank';instagram.rel='noopener';
    instagram.setAttribute('aria-label','Instagram @atelierthesafari');
    instagram.textContent='Instagram · @atelierthesafari';
    footer.append(instagram);
  }
  if(footer&&!footer.querySelector('a[href*="facebook.com/"]')){
    const facebook=document.createElement('a');
    facebook.className='footer-instagram footer-facebook';
    facebook.href="https://www.facebook.com/share/1F6FUHR6Jr/";
    facebook.target='_blank';facebook.rel='noopener';
    facebook.setAttribute('aria-label','The Safari Atlier on Facebook');
    facebook.textContent='Facebook';
    footer.append(facebook);
  }


  // Public XML sitemap, visible alongside the regular footer links.
  const publicFooter=document.querySelector('footer');
  if(publicFooter&&!publicFooter.querySelector('a[href$="sitemap.xml"]')){
    const sitemap=document.createElement('a');
    sitemap.href='sitemap.xml';
    sitemap.textContent='Sitemap (XML)';
    const column=publicFooter.querySelector('.nf-cols > div:last-child');
    if(!column)sitemap.className='footer-instagram';
    (column||publicFooter.querySelector('.nf-top')||publicFooter).append(sitemap);
  }

  // Zone-map links can be regenerated after load; preserve their query parameters.
  document.addEventListener('click', e=>{
    const a=e.target.closest('a[href]');
    if(a)enquiryLink(a);
  },true);
  const m=document.createElement('div');
  m.className='wm';
  m.id='atelier-menu';
  m.setAttribute('aria-hidden','true');
  m.innerHTML='<button class="mb" type="button">Close ✕</button>'+L.map(([n,u])=>`<a href="${u}">${n}</a>`).join('');
  document.body.append(m);
  const b=document.createElement('button');
  b.className='mb atelier-menu-trigger';b.type='button';b.textContent='Menu 🐾';
  b.setAttribute('aria-controls',m.id);b.setAttribute('aria-expanded','false');
  (document.querySelector('.topbar')||document.body).append(b);
  function toggle(open){
    m.classList.toggle('on',open);
    m.setAttribute('aria-hidden',String(!open));b.setAttribute('aria-expanded',String(open));
    if(open)m.querySelector('button').focus();
  }
  b.addEventListener('click',()=>toggle(true));
  m.addEventListener('click',e=>{if(e.target.closest('a,button')){toggle(false);if(e.target.closest('button'))b.focus();}});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('on')){toggle(false);b.focus();}});
  const params=new URLSearchParams(location.search);
  const parkMap={ranthambore:'Ranthambore',jhalana:'Jhalana',mukundra:'Mukundra Hills',current:'Ranthambore',chambal:'Chambal boat'};
  const vehicleMap={jeep:'Jeep (Gypsy)',canter:'Canter',cruiser:'Cruiser'};
  const fieldLabels={name:'Name',phone:'WhatsApp number',park:'Reserve',date:'Date',indians:'Indian guests',foreigners:'Foreign guests',vehicle:'Vehicle',shift:'Shift',zone:'Zone preference',quota:'Booking type',extras:'Extras',email:'Email',notes:'Special requests'};
  document.querySelectorAll('form.wf').forEach(form=>{
    const field=name=>form.elements.namedItem(name);
    const set=(name,value)=>{const el=field(name);if(el&&value!=null&&Array.from(el.options||[]).some(o=>o.value===value))el.value=value;};
    set('park',parkMap[(params.get('park')||'').toLowerCase()]);
    set('vehicle',vehicleMap[(params.get('vehicle')||'').toLowerCase()]);
    set('zone',params.get('zone'));
    if(params.get('park')==='current')set('quota','Current (short notice)');
    const day=field('date'),phone=field('phone'),indians=field('indians'),foreigners=field('foreigners');
    if(day){const now=new Date();day.min=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;}
    if(phone){phone.removeAttribute('pattern');phone.addEventListener('input',()=>phone.setCustomValidity(''));}
    const clearGuests=()=>{if(indians)indians.setCustomValidity('');};
    if(indians)indians.addEventListener('input',clearGuests);
    if(foreigners)foreigners.addEventListener('input',clearGuests);
    form.addEventListener('submit',e=>{
      e.preventDefault();
      if(phone){
        const value=phone.value.trim(),digits=value.replace(/\D/g,'');
        phone.setCustomValidity(/^\+?[0-9 ()-]+$/.test(value)&&digits.length>=7&&digits.length<=15?'':'Please enter a valid WhatsApp number.');
      }
      if(indians&&foreigners)indians.setCustomValidity(Number(indians.value)+Number(foreigners.value)>0?'':'Please enter at least one guest.');
      if(!form.reportValidity())return;
      const lines=Array.from(new FormData(form)).filter(([,v])=>String(v).trim()!=='').map(([k,v])=>(fieldLabels[k]||k)+': '+v);
      const msg=['Hello The Safari Atlier, I would like a safari quotation.',...lines].join('\n');
      location.href='https://wa.me/919602658904?text='+encodeURIComponent(msg);
    });
  });
  const S={'October':['06:30–10:00','14:30–18:00'],'November–January':['07:00–10:30','14:00–17:30'],'February–March':['06:30–10:00','14:30–18:00'],'April–June':['06:00–09:30','15:00–18:30']};
  const sel=document.getElementById('mo'),k=document.querySelector('.sk'),tm=document.getElementById('tm');
  if(sel&&k&&tm){
    let p=0;const show=()=>{const shift=S[sel.value];if(!shift)return;tm.textContent=(p?'Evening ':'Morning ')+shift[p];k.classList.toggle('pm',!!p);};
    Object.keys(S).forEach(x=>sel.add(new Option(x)));sel.value='November–January';sel.addEventListener('change',show);show();setInterval(()=>{p^=1;show();},3500);
  }
})();
