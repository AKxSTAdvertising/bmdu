(() => {
 const menu=document.querySelector('.menu'),nav=document.querySelector('.nav'),header=document.querySelector('.header');
 const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
 if(menu&&nav){
  menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu')}));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
 }
 const onScroll=()=>header?.classList.toggle('scrolled',window.scrollY>18);
 onScroll();window.addEventListener('scroll',onScroll,{passive:true});
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduce&&'IntersectionObserver'in window){
  document.documentElement.classList.add('reveal-ready');
  const targets=document.querySelectorAll('.manifesto-index,.manifesto-copy,.section-head,.cap-row,.work-card,.work-foot,.process article,.studio-aside,.studio-content,.contact-top,.contact-main>div,.contact-form');
  targets.forEach((el,i)=>{el.classList.add('reveal');if(i%4)el.classList.add('delay-'+(i%4))});
  const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');io.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -45px 0px'});
  targets.forEach(el=>io.observe(el));
 }
 const visual=document.querySelector('.hero-visual');
 if(visual&&!reduce&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  visual.addEventListener('pointermove',e=>{
   const r=visual.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   const disc=visual.querySelector('.visual-disc');if(disc)disc.style.translate=(x*10).toFixed(1)+'px '+(y*10).toFixed(1)+'px';
  });
  visual.addEventListener('pointerleave',()=>{const disc=visual.querySelector('.visual-disc');if(disc)disc.style.translate='0 0'});
 }
})();