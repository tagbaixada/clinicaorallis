const menuButton=document.querySelector('.menu-toggle');
const menu=document.querySelector('.nav');
function closeMenu(){if(!menuButton||!menu)return;menu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰'}
if(menuButton&&menu){
 menuButton.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰'});
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
 document.addEventListener('click',e=>{if(menu.classList.contains('open')&&!menu.contains(e.target)&&!menuButton.contains(e.target))closeMenu()});
}
document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});

// Official brand logo: show image only if it loads, otherwise keep the text lockup.
document.querySelectorAll('.brand-logo').forEach(img=>{
 img.addEventListener('load',()=>img.classList.add('logo-ready'));
 img.addEventListener('error',()=>img.classList.remove('logo-ready'));
 if(img.complete&&img.naturalWidth>0)img.classList.add('logo-ready');
});

// Testimonial slider: auto-advance, progress segments, arrow and keyboard support.
const carousel=document.querySelector('.testimonial-carousel');
if(carousel){
 const slides=[...carousel.querySelectorAll('.testimonial-slide')];
 const segments=[...carousel.querySelectorAll('.review-progress-segment')];
 const prev=carousel.querySelector('.review-prev');
 const next=carousel.querySelector('.review-next');
 const currentCounter=document.getElementById('review-current');
 const duration=6500;
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let current=0, elapsed=0, lastTick=0, paused=false, tickId=null;
 function show(index){
  current=(index+slides.length)%slides.length;
  elapsed=0;
  slides.forEach((slide,i)=>{const active=i===current;slide.classList.toggle('active',active);slide.hidden=!active;slide.setAttribute('aria-hidden',String(!active))});
  segments.forEach((segment,i)=>{segment.classList.toggle('active',i===current);segment.classList.toggle('completed',i<current);segment.setAttribute('aria-current',i===current?'true':'false');const fill=segment.querySelector('.segment-fill');if(fill)fill.style.width=i<current?'100%':'0%'});
  if(currentCounter)currentCounter.textContent=String(current+1).padStart(2,'0');
 }
 function goNext(){show(current+1)}
 function goPrev(){show(current-1)}
 if(prev)prev.addEventListener('click',goPrev);
 if(next)next.addEventListener('click',goNext);
 segments.forEach((segment,i)=>segment.addEventListener('click',()=>show(i)));
 carousel.addEventListener('mouseenter',()=>paused=true);
 carousel.addEventListener('mouseleave',()=>paused=false);
 carousel.addEventListener('focusin',()=>paused=true);
 carousel.addEventListener('focusout',e=>{if(!carousel.contains(e.relatedTarget))paused=false});
 document.addEventListener('visibilitychange',()=>{paused=document.hidden});
 if(!reducedMotion){
  lastTick=performance.now();
  tickId=window.setInterval(()=>{
   const now=performance.now(),delta=now-lastTick;lastTick=now;
   if(!paused){elapsed+=delta;const activeFill=segments[current]?.querySelector('.segment-fill');if(activeFill)activeFill.style.width=Math.min(100,elapsed/duration*100)+'%';if(elapsed>=duration)goNext()}
  },50);
 }
 show(0);
}

// Animações discretas ao rolar e lazy loading das fotos de fundo.
(()=>{
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const selectors=['.intro .section-label','.intro-grid','.intro-gallery','.services .section-label','.services .section-head','.service-card','.feature-image','.feature-content','.team-copy','.team-photos','.gallery-band .photo','.testimonials .section-label','.testimonial-head','.testimonial-carousel','.contact-top','.contact-details','.map-embed','.final-cta'];
 const items=[...new Set(selectors.flatMap(s=>[...document.querySelectorAll(s)]))];
 if(!reduce&&'IntersectionObserver' in window){
  document.documentElement.classList.add('js-motion');
  items.forEach((el,i)=>{el.classList.add('reveal-item');if(el.matches('.service-card,.intro-gallery .photo,.gallery-band .photo'))el.classList.add('reveal-delay-'+(i%3+1))});
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -45px 0px'});
  items.forEach(el=>observer.observe(el));
 }
 const photos=[...document.querySelectorAll('.photo')];
 const load=el=>{const value=getComputedStyle(el).getPropertyValue('--photo').trim();const path=value.startsWith('url(')?value.slice(4,-1).replace(/^['"]|['"]$/g,''):'';if(path)el.style.backgroundImage='url("'+path+'")'};
 if('IntersectionObserver' in window){
  const imageObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){load(entry.target);imageObserver.unobserve(entry.target)}}),{rootMargin:'250px 0px'});
  photos.forEach(el=>{if(el.closest('.hero'))load(el);else imageObserver.observe(el)});
 }else photos.forEach(load);
})();
