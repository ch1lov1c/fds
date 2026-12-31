(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 if(reduce.matches)return;
 const {PI,sin,cos}=Math, tau=2*PI;
 // One clock for visible sections. Drawing resolution is bounded on high-DPI phones.
 function scene(selector,name,paint){
  if(window.wnLite && name!=='wn-space')return; const host=document.querySelector(selector);
  if(!host)return;
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  if(!ctx)return;
  canvas.className=name;canvas.setAttribute('aria-hidden','true');host.append(canvas);
  let frame=0,last=0,t=0,w,h,on=false,mx=0,my=0,x=0,y=0;
  function start(){if(window.wnLite)return;if(on&&!document.hidden&&!reduce.matches&&!frame&&w&&h)frame=requestAnimationFrame(loop)}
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
   const nextW=canvas.clientWidth,nextH=canvas.clientHeight;
   if(w===nextW&&h===nextH)return;
   w=nextW;h=nextH;
   const d=window.wnLite?1:Math.min(devicePixelRatio,1.65);
   canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,w*d/2,h*d/2);
   if(w&&h)paint(ctx,w,h,t,x,y);
   start()
  }).observe(canvas);
  new IntersectionObserver(([e])=>{on=e.isIntersecting;start()},{rootMargin:"150px"}).observe(host);
  document.addEventListener('visibilitychange',start);reduce.addEventListener('change',start);
  canvas.addEventListener('pointermove',e=>{mx=e.offsetX/w-.5;my=e.offsetY/h-.5});
  canvas.addEventListener('pointerleave',()=>{mx=my=0});
 }
 // Simplified land silhouettes, longitude and latitude in degrees.
 const land=new Path2D();
 for(const shape of [
 '-17 15 -10 29 0 36 11 37 20 32 32 31 43 12 51 12 42 0 40 -12 34 -21 31 -30 18 -35 11 -18 13 -4 9 4 -8 5',
 '-9 36 -9 44 -1 44 -5 49 8 55 5 60 19 70 33 69 44 66 66 69 71 73 104 77 113 72 140 72 180 66 180 59 164 62 159 51 154 58 141 53 131 42 129 35 121 40 122 30 110 21 106 9 99 14 104 1 98 6 92 22 86 21 77 8 68 23 57 26 48 30 57 22 44 13 34 31 27 36 40 40 29 42 20 38 14 45 16 38 7 44 2 42 0 37',
 '-168 66 -153 71 -126 70 -109 72 -85 70 -94 60 -82 54 -77 63 -55 52 -67 46 -74 40 -81 31 -81 25 -87 30 -96 28 -95 19 -87 21 -83 11 -77 8 -84 8 -94 16 -106 21 -116 32 -124 41 -124 50 -138 58 -151 61 -164 55 -158 61 -169 63',
 '-81 7 -72 12 -61 10 -50 2 -35 -6 -40 -18 -49 -28 -55 -36 -67 -54 -74 -51 -72 -34 -71 -19 -81 -5',
 '113 -22 121 -18 130 -12 138 -17 143 -11 153 -27 149 -37 139 -35 132 -31 115 -35',
 '-73 78 -54 83 -18 81 -22 69 -45 60 -53 68',
 '48 -13 50 -16 45 -26 43 -22','-8 50 -5 58 1 52','130 32 144 45 141 36','96 5 106 -6 115 -8 104 -8','109 1 118 7 116 -4 110 -4','131 -3 142 -2 151 -10 138 -8','166 -47 178 -37 174 -44'
 ]){
  const pts=shape.split(' ').map(Number);land.moveTo(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)land.lineTo(pts[i],pts[i+1]);land.closePath();
 }
 const dots=[],mask=document.createElement('canvas').getContext('2d');
 for(let lat=-78;lat<=82;lat+=2){
  const b=lat*PI/180,step=2/cos(b);
  for(let lon=-180;lon<180;lon+=step)if(mask.isPointInPath(land,lon,lat,'evenodd'))dots.push([cos(b),sin(b),lon*PI/180]);
 }
 scene('.studio-grid','wn-space',(c,w,h,t,x,y)=>{
  const progress=document.querySelector('.studio-grid')._pass||0;
  const R=Math.min(w,h)*(.292+.039*sin(progress*PI)),tilt=.34-y*.5,ct=cos(tilt),st=sin(tilt),turn=t*.12+x*.75+(progress-.4)*2.6-.58;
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
  c.lineWidth=.75;c.strokeStyle='#69ddff55';
  for(let j=0;j<2;j++)for(let i=-75;i<=75;i+=15){
   let visible=false;c.beginPath();
   for(let v=-180;v<=180;v+=3){
    const phi=(j?v:i)*PI/180,q=(j?i:v)*PI/180;
    if(j&&Math.abs(v)>90)continue;
    const a=cos(phi),b=sin(phi),z=a*cos(q)*ct+b*st;
    if(z<0){visible=false;continue}
    const dx=R*a*sin(q),dy=R*(a*cos(q)*st-b*ct);
    if(visible)c.lineTo(dx,dy);else c.moveTo(dx,dy);visible=true;
   }
   c.stroke()
  }
  const size=R*.025;
  for(const [a,b,l] of dots){
   const q=l+turn,z=a*cos(q)*ct+b*st;if(z<0)continue;
   c.fillStyle=z>.65?'#bbfaff':'#5adcff';c.globalAlpha=.52+.48*z;
   c.fillRect(a*sin(q)*R-size/2,(a*cos(q)*st-b*ct)*R-size/2,size,size)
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
