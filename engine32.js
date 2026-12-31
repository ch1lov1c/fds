(()=>{
 const modules=document.currentScript.dataset.modules.split(' ');
 const pref=new URLSearchParams(location.search).get('motion');
 const {hardwareConcurrency:cores,deviceMemory:mem,connection:net}=navigator;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const mobile=matchMedia('(pointer:coarse)').matches;
 const constrained=net?.saveData||/^(slow-)?2g$/.test(net?.effectiveType)||
  (mem && mem<=4)||(cores && cores<=(mobile?6:4));
 const lite=window.wnLite=!!(reduced||pref==='lite'||(pref!=='full'&&constrained));
 const root=document.documentElement;
 if(lite){
  root.classList.add('wn-lite','no-gsap');
  document.querySelectorAll('.watch-stage').forEach(el=>el.classList.add('is-fallback'));
 }
 function load(file){
  const script=document.createElement('script');
  script.async=false;
  if(file==='main.js')window.wnMainLoaded=new Promise(resolve=>{script.onload=script.onerror=resolve});
  script.src='/'+file+(['main.js','flow.js','quote.js','scenes.js'].includes(file)?'?v=32':'');
  document.head.append(script);
 }
 for(const file of modules){
  if(lite&&!['main.js','quote.js','scenes.js'].includes(file))continue;
  const watch=file==='watch3d.bundle.js'&&document.querySelector('.watch-stage');
  if(watch&&'IntersectionObserver' in window){
   const io=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting){io.disconnect();load(file)}
   },{rootMargin:'500px'});
   io.observe(watch);
  }else load(file);
 }
 // Render the chrome knot once. Scrolling only moves the finished layer.
 const slot=lite&&document.querySelector('.first-orbit');
 if(!slot)return;
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d');
 if(!c)return;
 canvas.width=canvas.height=600;
 const path=[];
 for(let i=0;i<240;i++){
  const a=i*Math.PI/120;
  path.push({x:Math.sin(a)+2*Math.sin(2*a),y:Math.cos(a)-2*Math.cos(2*a),z:-Math.sin(3*a),a});
 }
 path.sort((a,b)=>a.z-b.z);
 for(const {x,y,z,a} of path){
  c.save();c.translate(300+x*79,310+y*79);c.rotate(a*3+.4);
  const g=c.createLinearGradient(-42,-36,42,36);
  ['#0c2940','#96ffff','#127dac','#081a32','#336588','#fafaff','#57eaff','#071324'].forEach((v,i)=>g.addColorStop(i/7,v));
  c.fillStyle=g;c.beginPath();c.ellipse(0,0,45+5*z,50+5*z,0,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(0,8,24,'+(.34-.33*z)+')';c.fill();c.restore();
 }
 slot.className='liteArt';slot.append(canvas);
 document.querySelector('.hero-bottom')?.before(slot);
})();
