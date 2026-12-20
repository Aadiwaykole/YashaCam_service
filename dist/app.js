const phone='917744913737';
const menu=document.querySelector('.menu');
menu?.addEventListener('click',()=>{const opened=document.querySelector('.links').classList.toggle('open');menu.setAttribute('aria-expanded',opened);menu.textContent=opened?'×':'☰'});
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{const group=btn.closest('.filter-area');group.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));group.querySelectorAll('[data-category]').forEach(x=>x.hidden=btn.dataset.filter!=='all'&&x.dataset.category!==btn.dataset.filter)}));
document.querySelectorAll('form[data-quote]').forEach(form=>{const service=form.elements.service;const initial=new URLSearchParams(location.search).get('service');if(initial&&service){if(!Array.from(service.options).some(o=>o.value===initial)) service.add(new Option(initial,initial));service.value=initial}const cameras=form.querySelector('[data-cameras]');function update(){if(cameras)cameras.hidden=!/CCTV|Camera|DVR|NVR|Not sure/i.test(service.value)}service?.addEventListener('change',update);update();form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const lines=['Hello YashaCAM, I would like to request a quotation.'];for(const [k,v] of new FormData(form)){if(v&&(!(k==='Camera count')||!cameras?.hidden))lines.push((k==='service'?'Service':k)+': '+v)}window.open('https://wa.me/'+phone+'?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener,noreferrer');const status=form.querySelector('[role=status]');if(status)status.textContent='Your enquiry is ready in WhatsApp. Review and send it there.'})});
const gallery=document.querySelector('#gallery-dialog');document.querySelector('[data-gallery]')?.addEventListener('click',()=>gallery.showModal());document.querySelector('[data-close]')?.addEventListener('click',()=>gallery.close());gallery?.addEventListener('click',e=>{if(e.target===gallery)gallery.close()});
const installationDialog=document.querySelector('#installation-dialog');
if(installationDialog){
 const cards=Array.from(document.querySelectorAll('[data-installation]'));
 let index=0, returnFocus=null;
 const visible=()=>cards.filter(card=>!card.hidden);
 const render=()=>{
  const active=visible(),card=active[index];if(!card)return;
  const photo=card.querySelector('.installation-photo').cloneNode(true);
  installationDialog.querySelector('#installation-dialog-photo').replaceChildren(photo);
  installationDialog.querySelector('#installation-dialog-title').textContent=card.querySelector('strong').textContent;
  installationDialog.querySelector('#installation-dialog-category').textContent=card.querySelector('small').textContent;
  installationDialog.querySelector('#installation-dialog-count').textContent=(index+1)+' of '+active.length;
 };
 const move=delta=>{const count=visible().length;if(count){index=(index+delta+count)%count;render()}};
 cards.forEach(card=>card.addEventListener('click',()=>{returnFocus=card;index=visible().indexOf(card);render();installationDialog.showModal()}));
 installationDialog.querySelector('[data-installation-prev]').addEventListener('click',()=>move(-1));
 installationDialog.querySelector('[data-installation-next]').addEventListener('click',()=>move(1));
 installationDialog.querySelector('[data-installation-close]').addEventListener('click',()=>installationDialog.close());
 installationDialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}if(e.key==='ArrowRight'){e.preventDefault();move(1)}});
 installationDialog.addEventListener('click',e=>{if(e.target===installationDialog)installationDialog.close()});
 installationDialog.addEventListener('close',()=>returnFocus?.focus());
}
const heroCarousel=document.querySelector('.hero-carousel');
if(heroCarousel){
 const slides=[...heroCarousel.querySelectorAll('.hero-slide')],dots=[...heroCarousel.querySelectorAll('[data-hero-dot]')];
 const heading=heroCarousel.querySelector('#hero-heading'),description=heroCarousel.querySelector('#hero-description'),explore=heroCarousel.querySelector('#hero-explore'),copy=heroCarousel.querySelector('.hero-copy'),pauseBtn=heroCarousel.querySelector('[data-hero-pause]');
 const content=[
  {headline:['Advanced security.','Smarter surveillance.','Peace of mind.'],desc:'Professional CCTV surveillance, access control and automation solutions for homes, businesses and industries.',link:'/solutions/',label:'Explore Solutions'},
  {headline:['Industrial security.','Reliable surveillance.','Every day.'],desc:'Professional CCTV systems for factories, warehouses and commercial facilities.',link:'/services/cctv-installation/',label:'Explore CCTV Installation'},
  {headline:['Smarter homes.','Secure entrances.','Simpler living.'],desc:'Video door phones and intelligent security solutions for modern residences.',link:'/services/video-door-phones/',label:'Explore Home Security'}
 ];
 let i=0,timer=null,paused=window.matchMedia('(prefers-reduced-motion: reduce)').matches,focused=false;
 function clear(){if(timer){clearInterval(timer);timer=null}}
 function show(n){i=(n+slides.length)%slides.length;slides.forEach((s,j)=>s.classList.toggle('is-active',i===j));dots.forEach((dot,j)=>dot.setAttribute('aria-current',String(i===j)));const item=content[i];heading.replaceChildren(document.createTextNode(item.headline[0]),document.createElement('br'),document.createTextNode(item.headline[1]),document.createElement('br'));const accent=document.createElement('span');accent.textContent=item.headline[2];heading.append(accent);description.textContent=item.desc;explore.href=item.link;explore.textContent=item.label;copy.classList.remove('is-changing');void copy.offsetWidth;copy.classList.add('is-changing')}
 function restart(){clear();if(!paused&&!focused&&!document.hidden)timer=setInterval(()=>show(i+1),3000)}
 function syncPause(){pauseBtn.textContent=paused?'▶':'Ⅱ';pauseBtn.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');pauseBtn.title=paused?'Play slideshow':'Pause slideshow'}
 heroCarousel.querySelector('[data-hero-prev]').addEventListener('click',()=>{show(i-1);restart()});heroCarousel.querySelector('[data-hero-next]').addEventListener('click',()=>{show(i+1);restart()});dots.forEach((dot,j)=>dot.addEventListener('click',()=>{show(j);restart()}));
 pauseBtn.addEventListener('click',()=>{paused=!paused;syncPause();restart()});heroCarousel.addEventListener('focusin',e=>{focused=e.target.matches(':focus-visible');restart()});heroCarousel.addEventListener('focusout',e=>{if(!heroCarousel.contains(e.relatedTarget)){focused=false;restart()}});document.addEventListener('visibilitychange',restart);syncPause();restart();
}
/* Store the user's theme choice and keep it in sync on every page. */
const themeToggle=document.querySelector('[data-theme-toggle]');
if(themeToggle){
 function syncTheme(){
  const dark=document.documentElement.dataset.theme==='dark';
  themeToggle.setAttribute('aria-pressed',String(dark));
  themeToggle.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
  themeToggle.title=dark?'Switch to light mode':'Switch to dark mode';
 }
 themeToggle.addEventListener('click',()=>{
  const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
  document.documentElement.dataset.theme=next;
  try{localStorage.setItem('yashacam-theme',next)}catch(e){}
  syncTheme();
 });
 window.addEventListener('storage',event=>{if(event.key==='yashacam-theme'){document.documentElement.dataset.theme=event.newValue==='dark'?'dark':'light';syncTheme()}});
 syncTheme();
}

/* Property links preselect the society enquiry without bypassing validation. */
const requestedProperty = new URLSearchParams(location.search).get('property');
if(requestedProperty){document.querySelectorAll('form[data-quote]').forEach(form=>{const field=form.elements['Property type'];if(field&&[...field.options].some(o=>o.value===requestedProperty))field.value=requestedProperty;});}
/* Only genuine approved entries are displayed; ten empty slots are provided in the source file. */
const societyDetails=[...document.querySelectorAll('[data-societies]')];
if(societyDetails.length){
 let societyData;
 const loadSocieties=()=>societyData ||= fetch('/assets/society-clients.json').then(response=>{if(!response.ok)throw Error('Portfolio unavailable');return response.json()}).then(items=>Array.isArray(items)?items.filter(x=>x&&typeof x.name==='string'&&x.name.trim()).slice(0,10):[]);
 societyDetails.forEach(details=>details.addEventListener('toggle',async()=>{
  if(!details.open || details.dataset.loaded)return;
  const status=details.querySelector('.society-status'), list=details.querySelector('.society-list');
  status.textContent='Loading society portfolio…';
  try{
   const entries=await loadSocieties();
   if(!entries.length){status.textContent='Society client references are available on request. The approved portfolio will be added here.';details.dataset.loaded='true';return}
   list.replaceChildren();
   entries.forEach(entry=>{const item=document.createElement('li'),name=document.createElement('strong');name.textContent=entry.name.trim();item.append(name);if(typeof entry.location==='string'&&entry.location.trim()){const locationLabel=document.createElement('small');locationLabel.textContent=entry.location.trim();item.append(locationLabel)}list.append(item)});
   list.hidden=false;status.hidden=true;details.dataset.loaded='true';
  }catch(e){status.textContent='The portfolio is temporarily unavailable. Contact our team for society references.';societyData=undefined;}
 }));
}
