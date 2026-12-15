(() => {
 'use strict'
 const byId = id => document.getElementById(id)
 const form = byId('safariBookingForm'), card = byId('quote-card')
 if (!form || !card) return
 const node = (tag, cls, text) => {
   const x = document.createElement(tag)
   x.className = cls
   if (text) x.textContent = text
   return x
 }
 const button = (name, cls, label) => {
   const b = node('button',cls,name)
   b.type = 'button'
   if (label) b.setAttribute('aria-label',label)
   return b
 }
 const label = id => form.querySelector('label[for="'+id+'"]')
 const services = Array.from(form.querySelectorAll('[name=travelService]'))
 const servicePicker = form.querySelector('.rj-service-picker')
 const serviceSummary = servicePicker.querySelector('summary')
 servicePicker.addEventListener('keydown',e=>{if(e.key==='Escape'&&servicePicker.open){servicePicker.open=false;serviceSummary.focus()}})
 const selectedLabel = node('span','chosen')
 serviceSummary.append(selectedLabel)
 const serviceDone = button('Done','pick-done')
 servicePicker.append(serviceDone)
 serviceDone.onclick=()=>{servicePicker.open=false;serviceSummary.focus()}
 const selected = () => services.filter(c=>c.checked)
 const guests = byId('tourGuests'), date = byId('safariDate')
 const feedback = byId('bookingFeedback')
 const submit = form.querySelector('button[type=submit]')
 const fallback = form.querySelector('a[href*="wa.me"]').closest('p')
 const help = form.lastElementChild
 const rate = byId('formRateSummary')
 const heading = card.firstElementChild
 const messages = Array.from(card.children).filter(x=>x!==form && x!==heading)
 const fees = node('details','booking-terms')
 const summary = node('summary','','Fees, permits & refund policy')
 const termsContent = node('div','terms-content')
 const foot = node('div','booking-note')
 foot.append(rate.querySelector('strong'))
 fees.append(summary,termsContent)
 termsContent.append(...messages)
 const track = node('ol','trip-steps')
 track.setAttribute('aria-label','Enquiry progress')
 track.setAttribute('aria-live','polite')
 const panels = ['Trip','Safari','Contact'].map((caption,i)=>{
   const el=node('div','trip-panel trip-'+i)
   el.setAttribute('role','group')
   el.setAttribute('aria-label',caption)
   return el
 })
 const day = date.parentElement
 const countBox = node('div','guest-field')
 const stepper = node('div','guest-counter')
 const minus = button('−','fewer','Remove a traveller'),plus=button('+','more-guests','Add a traveller')
 stepper.append(minus,guests,plus)
 countBox.append(label('tourGuests'),stepper)
 const refreshCount=()=>minus.disabled=Number(guests.value)<=1
 const adjust=delta=>{
   guests.value=String(Math.max(1,Math.floor(Number(guests.value)||1)+delta))
   guests.dispatchEvent(new Event('change',{bubbles:true}))
   refreshCount()
 }
 plus.onclick=()=>adjust(1)
 minus.onclick=()=>adjust(-1)
 guests.addEventListener('input',refreshCount)
 refreshCount()
 const dates=node('div','trip-dates')
 dates.append(day,countBox)
 const notes=node('details','trip-notes')
 notes.append(node('summary','','Add trip notes (optional)'),label('tourNotes'),byId('tourNotes'))
 notes.querySelector('textarea').rows=2
 panels[0].append(servicePicker,dates,notes)
 const safari=byId('safariFields')
 const rateField=node('div','visitor')
 rateField.append(label('visitorRate'),byId('visitorRate'))
 safari.prepend(rateField)
 panels[1].append(safari)
 panels[2].append(byId('guestName').parentElement,label('guestPhone').parentElement,byId('guestEmail').parentElement)
 const footer=node('div','form-actions')
 const back=button('Back','trip-back')
 const next=button('Continue','trip-next')
 next.type='submit'
 footer.append(back,next,submit)
 form.classList.remove('space-y-3.5')
 form.replaceChildren(track,...panels,feedback,footer,fallback,help)
 card.append(foot,fees)
 card.classList.add('compact')
 let current=0
 const path=()=>services[0].checked ? [0,1,2] : [0,2]
 function update(){
   const answers=selected()
   selectedLabel.textContent=answers.length===1?answers[0].value:answers.length+' selected'
   selectedLabel.title=answers.map(el=>el.value).join(', ')
   byId('rj-service-count').textContent=answers.length+' selected'
   track.replaceChildren(...path().map((n,index)=>{
     const li=node('li',n===current?'active':n<current?'complete':'')
     if(n===current)li.setAttribute('aria-current','step')
     li.append(node('b','',n<current?'✓':String(index+1)),node('span','',panels[n].getAttribute('aria-label')))
     return li
   }))
 }
 function clear(){feedback.classList.add('hidden');feedback.textContent=''}
 function show(n,focus=true){
   current=n
   clear()
   panels.forEach((x,i)=>x.hidden=i!==current)
   back.hidden=n===0
   next.hidden=n===2
   submit.hidden=fallback.hidden=help.hidden=n!==2
   update()
   if(focus){
     fees.open=false
     const panel=panels[n]
     panel.tabIndex=-1
     panel.focus({preventScroll:true})
     const rect=card.getBoundingClientRect()
     if(rect.top<80 || rect.bottom>window.innerHeight-24) byId('booking-form').scrollIntoView?.({block:'start',behavior:'instant'})
   }
 }
 const warn=(msg,control)=>{
   feedback.className='trip-error'
   feedback.textContent=msg
   control.focus()
 }
 function selectedServices(){
   if(selected().length)return true
   if(current!==0)show(0)
   servicePicker.open=true
   warn('Choose at least one service to continue.',serviceSummary)
   return false
 }
 function validate(n){
   if(n===0&&!selectedServices())return false
   for(const control of panels[n].querySelectorAll('input,select,textarea')){
     if(!control.disabled&&!control.checkValidity()){
       if(n!==current)show(n)
       warn(control.validationMessage,control)
       return false
     }
   }
   if(n===2){
     for(const id of ['guestName','guestPhone']){
       if(!byId(id).value.trim()){warn('Please complete this field.',byId(id));return false}
     }
   }
   return true
 }
 back.onclick=()=>show(path()[path().indexOf(current)-1])
 form.addEventListener('input',clear)
 services.forEach(c=>c.addEventListener('change',update))
 form.addEventListener('submit',e=>{
   if(current===2){
     if(path().every(validate))return
     e.preventDefault();e.stopImmediatePropagation();return
   }
   e.preventDefault()
   e.stopImmediatePropagation()
   if(e.submitter!==submit){
     if(!validate(current))return
     servicePicker.open=false
     show(path()[path().indexOf(current)+1])
   }
 },true)
 document.querySelectorAll('a[href="#booking-form"],a[href="#safariBookingForm"]').forEach(a=>{
   a.addEventListener('click',()=>{
     const cards=Array.from(document.querySelectorAll('.rj-ex-card'))
     const service=cards.indexOf(a.closest('.rj-ex-card'))
     if(service!==-1||a.closest('#safari-packages')){
       const choice=service<0?7:service
       services.forEach((box,i)=>box.checked=i===choice)
       services[choice].dispatchEvent(new Event('change',{bubbles:true}))
     }
     servicePicker.open=false
     show(0,false)
   })
 })
 show(0,false)
})()
