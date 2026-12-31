(()=>{
 const root=document.documentElement;
 let done=false;
 function reveal(){
  if(done)return;
  done=true;
  document.body.classList.remove('is-loading');
  root.classList.add('wn-enter');
  setTimeout(()=>root.classList.add('loader-skip'),400);
  window.wnReady?.();
 }
 window.wnReveal=reveal;
 setTimeout(reveal,Math.max(0,1500-performance.now()));
 addEventListener('pageshow',e=>{if(e.persisted)reveal()});
 document.addEventListener('DOMContentLoaded',()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||location.hash)return reveal();
  const hero=document.querySelector('.hero');
  const firstFrame=new Promise(resolve=>{
   if(!hero||window.wnLite||hero.classList.contains('orbit-ready'))return resolve();
   const io=new MutationObserver(()=>{
    if(hero.classList.contains('orbit-ready')){io.disconnect();resolve()}
   });
   io.observe(hero,{attributes:true,attributeFilter:['class']});
   setTimeout(()=>{io.disconnect();resolve()},1350);
  });
  const minTime=new Promise(resolve=>setTimeout(resolve,Math.max(0,550-performance.now())));
  Promise.all([document.fonts.ready,minTime,firstFrame,window.wnMainLoaded])
   .then(()=>requestAnimationFrame(()=>requestAnimationFrame(reveal)));
 },{once:true});
})();
