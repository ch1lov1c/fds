(() => {
  const root=document.documentElement;
  let done=false;
  function reveal(){
    if(done)return;
    done=true;
    document.body.classList.remove('is-loading');
    root.classList.add('wn-enter');
    window.wnReady?.();
    setTimeout(()=>root.classList.add('loader-skip'),550);
  }
  window.wnReveal=reveal;
  setTimeout(reveal,1600);
  addEventListener('pageshow',e=>{if(e.persisted)reveal()});
  document.addEventListener('DOMContentLoaded',()=>{
    const wait=matchMedia('(prefers-reduced-motion: reduce)').matches||location.hash?0:Math.max(0,720-performance.now());
    Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,500))])
      .then(()=>setTimeout(()=>requestAnimationFrame(()=>requestAnimationFrame(reveal)),Math.max(0,wait-(performance.now()-start))));
    const start=performance.now();
  },{once:true});
})();
