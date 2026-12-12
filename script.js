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
// Hero image carousel: advance reliably through all five supplied portrait images.
const heroCarousel=document.querySelector('.hero-carousel');
const heroSlides=heroCarousel?[...heroCarousel.querySelectorAll('.hero-carousel-image')]:[];
if(heroSlides.length>1){
 let heroIndex=0;
 const activateHeroSlide=(index)=>{
  heroIndex=(index+heroSlides.length)%heroSlides.length;
  heroSlides.forEach((slide,i)=>{
   const active=i===heroIndex;
   slide.classList.toggle('is-active',active);
   slide.style.opacity=active?'1':'0';
   slide.style.zIndex=active?'1':'0';
   slide.setAttribute('aria-hidden',String(!active));
  });
 };
 activateHeroSlide(0);
 window.setInterval(()=>activateHeroSlide(heroIndex+1),2500);
}

// Present patient reviews in the familiar Google order: reviewer name, stars, comment.
document.querySelectorAll('.testimonial-slide').forEach(slide=>{
 const name=slide.querySelector('.reviewer-name strong');
 const stars=slide.querySelector('.stars');
 const comment=slide.querySelector('blockquote');
 const avatar=slide.querySelector('.review-avatar');
 const small=slide.querySelector('.reviewer-name small');
 const index=slide.querySelector('.review-index');
 if(name&&stars&&comment){
  const heading=document.createElement('div');
  heading.className='google-review-name';
  heading.textContent=name.textContent;
  slide.insertBefore(heading,slide.firstChild);
  slide.insertBefore(stars,heading.nextSibling);
  slide.insertBefore(comment,stars.nextSibling);
 }
 if(avatar)avatar.remove();
 if(small)small.remove();
 if(index)index.remove();
 const reviewer=slide.querySelector('.reviewer');
 if(reviewer)reviewer.remove();
});

// Official brand logo: show image only if it loads, otherwise keep the text lockup.
document.querySelectorAll('.brand-logo').forEach(img=>{
 img.addEventListener('load',()=>img.classList.add('logo-ready'));
 img.addEventListener('error',()=>img.classList.remove('logo-ready'));
 if(img.complete&&img.naturalWidth>0)img.classList.add('logo-ready');
});

// Patient reviews: horizontal multi-card carousel with touch, arrows and gentle auto-scroll.
const carousel=document.querySelector('.testimonial-carousel');
if(carousel){
 const viewport=carousel.querySelector('.testimonial-viewport');
 const slides=[...carousel.querySelectorAll('.testimonial-slide')];
 const prev=carousel.querySelector('.review-prev');
 const next=carousel.querySelector('.review-next');
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let paused=false, autoTimer=null;
 const step=()=>{const card=slides[0];if(!card)return card?.getBoundingClientRect().width||0;const style=getComputedStyle(viewport);return card.getBoundingClientRect().width+(parseFloat(style.columnGap)||parseFloat(style.gap)||0)};
 const move=direction=>viewport.scrollBy({left:direction*step(),behavior:'smooth'});
 if(prev)prev.addEventListener('click',()=>move(-1));
 if(next)next.addEventListener('click',()=>move(1));
 carousel.addEventListener('mouseenter',()=>paused=true);
 carousel.addEventListener('mouseleave',()=>paused=false);
 carousel.addEventListener('focusin',()=>paused=true);
 carousel.addEventListener('focusout',e=>{if(!carousel.contains(e.relatedTarget))paused=false});
 document.addEventListener('visibilitychange',()=>paused=document.hidden);
 if(!reducedMotion){
  autoTimer=window.setInterval(()=>{
   if(paused)return;
   const atEnd=viewport.scrollLeft+viewport.clientWidth>=viewport.scrollWidth-8;
   viewport.scrollTo({left:atEnd?0:viewport.scrollLeft+step(),behavior:'smooth'});
  },6500);
 }
}
// Custom video launch: a compact play control opens the video in an expanded viewer.
const videoPlayers=[...document.querySelectorAll('.treatment-video video, .feature-video video')];
let activeVideoPlayer=null;
let activeVideoPlaceholder=null;
function closeExpandedVideo(){
 if(!activeVideoPlayer)return;
 const player=activeVideoPlayer;
 const video=player.querySelector('video');
 if(video){video.pause();video.controls=false;}
 player.classList.remove('is-expanded');
 document.body.classList.remove('video-modal-open');
 // Devolve o player ao ponto original depois de removê-lo do contexto
 // transformado da seção, que impediria o position:fixed de cobrir a página.
 if(activeVideoPlaceholder&&activeVideoPlaceholder.parentNode){
  activeVideoPlaceholder.parentNode.insertBefore(player,activeVideoPlaceholder);
  activeVideoPlaceholder.remove();
 }
 activeVideoPlaceholder=null;
 activeVideoPlayer=null;
}
videoPlayers.forEach((video)=>{
 const player=video.parentElement;
 if(!player)return;
 player.classList.add('video-player');
 video.controls=false;
 video.setAttribute('controlsList','nodownload noplaybackrate');
 video.setAttribute('playsinline','');
 const playButton=document.createElement('button');
 playButton.type='button';
 playButton.className='video-play-button';
 playButton.setAttribute('aria-label','Ampliar e reproduzir vídeo');
 playButton.textContent='▶';
 const closeButton=document.createElement('button');
 closeButton.type='button';
 closeButton.className='video-close-button';
 closeButton.setAttribute('aria-label','Fechar vídeo ampliado');
 closeButton.textContent='×';
 player.append(playButton,closeButton);
 playButton.addEventListener('click',()=>{
  if(activeVideoPlayer&&activeVideoPlayer!==player)closeExpandedVideo();
  activeVideoPlayer=player;
  activeVideoPlaceholder=document.createComment('video-player-position');
  player.parentNode.insertBefore(activeVideoPlaceholder,player);
  // O modal fica diretamente no body para não herdar transform/stacking
  // contexts das seções animadas durante a rolagem.
  document.body.appendChild(player);
  player.classList.add('is-expanded');
  document.body.classList.add('video-modal-open');
  video.controls=true;
  const playback=video.play();
  if(playback&&typeof playback.catch==='function')playback.catch(()=>{});
 });
 closeButton.addEventListener('click',closeExpandedVideo);
});
document.addEventListener('keydown',(event)=>{
 if(event.key==='Escape'&&activeVideoPlayer)closeExpandedVideo();
});
document.addEventListener('fullscreenchange',()=>{
 if(!document.fullscreenElement&&activeVideoPlayer){
  // Keep the custom expanded viewer active unless the user closed it explicitly.
 }
});


// Reveal page sections on scroll (desktop and mobile), respecting reduced-motion settings.
(()=>{
 const sections=[...document.querySelectorAll('main>section.section')].filter(section=>!section.classList.contains('hero'));
 if(!sections.length)return;
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reducedMotion||!('IntersectionObserver' in window)){
  sections.forEach(section=>section.classList.add('section-is-visible'));
  return;
 }
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    entry.target.classList.add('section-is-visible');
    observer.unobserve(entry.target);
   }
  });
 },{threshold:0.08,rootMargin:'0px 0px -6% 0px'});
 sections.forEach(section=>{
  section.classList.add('section-reveal-ready');
  observer.observe(section);
 });
})();
