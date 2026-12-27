(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 if(reduce.matches)return;
 const {PI,sin,cos}=Math, tau=2*PI;
 // One clock for visible sections. Drawing resolution is bounded on high-DPI phones.
 function scene(selector,name,paint){
  const host=document.querySelector(selector);
  if(!host)return;
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  if(!ctx)return;
  canvas.className=name;canvas.setAttribute('aria-hidden','true');host.append(canvas);
  let frame=0,last=0,t=0,w,h,on=false,mx=0,my=0,x=0,y=0;
  function start(){if(on&&!document.hidden&&!reduce.matches&&!frame&&w&&h)frame=requestAnimationFrame(loop)}
  function loop(now){
   frame=0;if(!on||document.hidden||reduce.matches||!w||!h)return;
   if(now-last>30){
    const dt=Math.min(.06,(now-last)/1000);last=now;t+=dt;
    x+=(mx-x)*.125;y+=(my-y)*.125;
    ctx.clearRect(-w/2,-h/2,w,h);paint(ctx,w,h,t,x,y);
   }
   start();
  }
  new ResizeObserver(()=>{
   w=canvas.clientWidth;h=canvas.clientHeight;
   const d=Math.min(devicePixelRatio,1.65);
   canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,w*d/2,h*d/2);start()
  }).observe(canvas);
  new IntersectionObserver(([e])=>{on=e.isIntersecting;start()}).observe(canvas);
  document.addEventListener('visibilitychange',start);reduce.addEventListener('change',start);
  canvas.addEventListener('pointermove',e=>{mx=e.offsetX/w-.5;my=e.offsetY/h-.5});
  canvas.addEventListener('pointerleave',()=>{mx=my=0});
 }
 const dots=Array.from({length:44},(_,j)=>{
  const lat=PI*((j+.5)/44-.5),n=Math.ceil(94*cos(lat));
  return Array.from({length:n},(_,i)=>[cos(lat),sin(lat),tau*i/n,lat])
 }).flat();
 scene('.studio-grid','wn-space',(c,w,h,t,x,y)=>{
  const p=document.querySelector('.studio-grid')._pass||0;
  const R=w*(.21+.105*sin(p*PI)+.07*p),tilt=.72-p*1.16+y*1.6,ct=cos(tilt),st=sin(tilt),turn=t*.19+x*3+p*6.28;
  c.save();c.rotate(-.29);
  function orbit(front){
   for(let j=0;j<3;j++){
    c.save();c.rotate(j*.91-.48+.12*sin(t*.4+j));
    const a=R*(1.31+j*.09),b=R*(.22+j*.065);
    c.beginPath();c.ellipse(0,0,a,b,0,front?0:PI,front?PI:tau);
    c.strokeStyle=front?'#6cdeff80':'#448cbe45';c.lineWidth=.85;c.stroke();
    for(let i=25;i>=0;i--){
      const q=t*(.84+j*.18)+2.1*j-i*.014;
      if((sin(q)>0)!==front)continue;
      c.globalAlpha=1-i/26;c.beginPath();c.arc(a*cos(q),b*sin(q),i?1.55:3.1,0,tau);
      c.fillStyle=i?'#43dfff':'white';if(!i){c.shadowColor='#12daff';c.shadowBlur=14}c.fill()
    }
    c.restore()
   }
  }
  orbit(false);
  const light=c.createRadialGradient(-R*.26,-R*.4,0,0,0,R*1.1);
  light.addColorStop(0,'#103249');light.addColorStop(.79,'#04101d');light.addColorStop(.9,'#0e5b7a');light.addColorStop(1,'#0bb3ff00');
  c.fillStyle=light;c.beginPath();c.arc(0,0,R*1.1,0,tau);c.fill();
  for(const [a,b,l,lat] of dots){
   const q=l+turn,z=a*cos(q)*ct+b*st;if(z<-.08)continue;
   const pulse=sin(5*l+lat*8+t*1.4)*.5+.5,band=sin(lat*11+sin(3*l+t*.52)*2-t*1.6)*.5+.5;
   const r=R*(1+.04*pulse+.035*band+.45*(1-Math.min(1,p*3))*sin(l*6+lat*4));
   const p=Math.max(.65,w/460)*(.68+band*1.15+pulse*.5);
   c.fillStyle=band>.87?'#dcffff':'#55eaff';c.globalAlpha=.19+.53*band+.23*pulse;
   c.fillRect(a*sin(q)*r,(b*ct-a*cos(q)*st)*r,p,p)
  }
  c.globalAlpha=1;orbit(true);c.restore();
 });
 scene('.project-contact-copy','wn-signal',(c,w,h,t,x,y)=>{
  c.save();c.globalCompositeOperation='lighter';
  for(let i=0;i<38;i++){
   const k=i/37;c.beginPath();
   for(let j=0;j<=150;j++){
    const u=j/150,dx=u-.5-x;
    const wave=sin(tau*u*1.56-t*1.15+k*3.1)*.21+sin(u*14+t*.79-k*4)*.1;
    const py=h*((k-.5)*.24+wave*sin(u*PI)+y*.42*Math.exp(-dx*dx*28));
    c.lineTo((u-.5)*w,py)
   }
   c.strokeStyle=i%9===0?'#99ecffb0':i<20?'#297cff55':'#22d9ff65';c.lineWidth=.9;c.stroke()
  }
  c.restore()
 });
 document.querySelectorAll('#teamCards .tm-card').forEach(card=>{
  card.addEventListener('pointermove',e=>{
   if(e.pointerType==='touch'||reduce.matches)return;
   const b=card.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
   card.style.setProperty('--tilt',[(.5-y),(x-.5),.03,'12deg'].join(' '));
   card.style.setProperty('--px',x*100+'%');card.style.setProperty('--py',y*133+'%')
  });
  card.addEventListener('pointerleave',()=>card.style.removeProperty('--tilt'))
 });
 window.ScrollTrigger?.refresh();
})();
