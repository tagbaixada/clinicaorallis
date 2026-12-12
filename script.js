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

// Custom video launch: a compact play control opens the video in an expanded viewer.
const videoPlayers=[...document.querySelectorAll('.treatment-video video, .feature-video video')];
let activeVideoPlayer=null;
function closeExpandedVideo(){
 if(!activeVideoPlayer)return;
 const player=activeVideoPlayer;
 const video=player.querySelector('video');
 if(video){video.pause();video.controls=false;}
 player.classList.remove('is-expanded');
 document.body.classList.remove('video-modal-open');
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
