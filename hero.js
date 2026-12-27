(() => {
 'use strict';
 const one=s=>document.querySelector(s), hero=one('.hero'), deck=one('#work .pj-mini-grid');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 if(!hero || !deck || reduce.matches || one('.wn-art')) return;
 const cv=document.createElement('canvas'), ctx=cv.getContext('2d');
 cv.className='wn-art';cv.setAttribute('aria-hidden','true');
 hero.prepend(cv);
 const {sin,cos,PI}=Math;
 let w,h,raf=0,visible=true,tx=0,ty=0,x=0,y=0,last=0,clock=0,spread=0;
 const logo=one('.hero-logo'),bottom=one('.hero-bottom'),info=one('.hero-info p');
 function size(){
   const top=logo.offsetTop+logo.offsetHeight+(info.offsetHeight?info.offsetHeight+16:0);
   w=hero.clientWidth;h=Math.max(0,bottom.offsetTop-top);
   choice.hidden=swap.hidden=h<135;choice.style.top=(top+h*(w<=900?.84:.5))+"px";swap.style.top=(top+h*(w<=900?.84:.5))+'px';cv.style.top=top+'px';cv.style.height=h+'px';
   const d=Math.min(1.55,devicePixelRatio);
   cv.width=w*d;cv.height=h*d;ctx.setTransform(d,0,0,d,w/2,h/2);
   wake();
 }
 const shapes=[
  a=>[sin(a)+2*sin(2*a),cos(a)-2*cos(2*a),-sin(3*a)],
  a=>[2.86*sin(a),1.6*sin(2*a),1.12*cos(a)],
  a=>{const r=2.14+.68*cos(5*a);return [r*cos(a),r*sin(a),.92*sin(5*a)]}
 ].map(fn=>Array.from({length:156},(_,i)=>{
  const a=i*2*PI/156,p=fn(a),q=fn(a+.001);
  return [...p,...q.map((v,j)=>(v-p[j])*1000),a];
 }));
 let from=0,to=0,changed=0;
 const swap=document.createElement('button');
 swap.type='button';swap.className='wn-switch';swap.setAttribute('aria-label','Сменить форму');swap.innerHTML='<b aria-hidden="true">↻</b>';
 const choice=document.createElement('a');choice.className='flow-choice';
 const setChoice=()=>{choice.textContent=['Сайты ↗','Автоматизация ↗','3D ↗'][to];choice.href=['landing.html','automation.html','3d.html'][to]};
 setChoice();hero.append(swap,choice);
 function next(){
   if(to!==from&&clock-changed<1.35)return;
   from=to;to=(to+1)%3;changed=clock;setChoice();
 }
 swap.onclick=next;
 function draw(now){
   raf=0;if(!visible||document.hidden||h<112||reduce.matches)return;
   const dt=Math.min(.05,(now-last)/1000);
   if(dt<.015){wake();return}
   last=now;clock+=dt;
   const k=1-Math.exp(-7*dt);
   x+=(tx-x)*k;y+=(ty-y)*k;
   spread=hero._scrub!=null?Math.min(1,hero._scrub/.186):spread+(Math.min(1,Math.max(0,-hero.getBoundingClientRect().top/(hero.offsetHeight*.52)))-spread)*k;
   const t=clock, yaw=.45*sin(t*.58)+x*.65+spread*1.7,pitch=.24*cos(t*.76)+y*.55;
   const roll=t*.19+spread*2.7, c=cos(yaw),s=sin(yaw),u=cos(pitch),v=sin(pitch),f=cos(roll),g=sin(roll);
   function turn(a,b,d){
     const m=a*c+d*s,n=d*c-a*s,j=b*u-n*v;
     return [f*m-g*j,g*m+f*j,n*u+b*v];
   }
   const R=Math.min(w*.113,h*.119),gap=0;
   ctx.clearRect(-w/2,-h/2,w,h);
   if(hero._scrub==null&&t-changed>8.5&&spread<.1&&!choice.matches(":hover,:focus"))next();
   const progress=Math.min(1,(t-changed)/1.35),mix=progress**2*(3-2*progress);
   if(spread>.999)return;
   ctx.save();
   const grad=ctx.createLinearGradient(-w/2,0,w/2,0);
   ['#655aff','#89c7ff','#30ecff','#a393ff','#427aff'].forEach((col,i)=>grad.addColorStop(i/4,col));
   ctx.strokeStyle=grad;
   const count=w<700?26:44;
   for(let j=0;j<count;j++){
     const a=j/count,b=a-.5;
     ctx.lineWidth=j%9===0?1.6:.8;
     ctx.globalAlpha=(.075+.27*a*a+.25*spread)*(1-spread**3);
     ctx.beginPath();
     for(let i=0;i<=94;i++){
       const q=i/47-1,theta=q*4.6+t*.43+spread*6+b*1.9;
       const wave=sin(theta)*.21+cos(theta*1.9+b)*.055+b*.16;
       const X=q*w*.51,Y=h*wave*(.15+.85*sin(q*2)**2);
       const arc=q*PI+b*.44+spread*4,R=Math.min(w*.37,h*.4)*(1+b*.3);
       const z=spread*spread*(3-2*spread);
       ctx.lineTo(X*(1-z)+R*cos(arc)*z,Y*(1-z)+R*sin(arc)*z);
     }
     ctx.stroke();
   }
   ctx.restore();
   const parts=shapes[to].map((target,idx)=>{
     const [a,b,d,l,m,n,i]=mix===1?target:target.map((v,j)=>v*mix+shapes[from][idx][j]*(1-mix));
     const [X,Y,Z]=turn(a,b,d),[A,B,C]=turn(l,m,n);
     const zoom=R*(1-.38*gap)*12/(12-Z),q=1+gap*(.6+.38*sin(i*7));
     return [zoom*(X*q+gap*sin(i*19)),zoom*(Y*q+gap*cos(i*17)),Z,
       Math.atan2(B,A),Math.abs(C)/Math.hypot(l,m,n),zoom*(.52+.08*sin(i*3+t)),i];
   }).sort((a,b)=>a[2]-b[2]);
   hero.classList.add('orbit-ready');
   ctx.globalAlpha=1-spread**4;
   if(spread===1)return;
   for(const [a,b,z,angle,depth,r,i] of parts){
     const u=spread*spread*(3-2*spread),rad=Math.min(w*.37,h*.405)*(1+.12*sin(spread*PI));
     ctx.save();ctx.translate(a*(1-u)+rad*sin(i)*u,b*(1-u)+rad*cos(i)*u);ctx.rotate(angle*(1-u)-i*u);
     ctx.scale(r*(depth+.065+u*.14),r*(1+.48*u));
     const light=sin(i*4+t)*.28;
     const grad=ctx.createLinearGradient(-.32,-1,.32,1);
     grad.addColorStop(0,'#e1fcff');grad.addColorStop(.14,'#96b1dd');
     grad.addColorStop(.38+light*.45,'#0b1824');grad.addColorStop(.59+light*.4,'#19386b');
     grad.addColorStop(.79,sin(i+t*.42)>0?'#64eeff':'#8c89ff');grad.addColorStop(.86,'#e5ffff');grad.addColorStop(1,'#0a3346');
     ctx.beginPath();ctx.arc(0,0,1,0,2*PI);ctx.fillStyle=grad;ctx.fill();
     ctx.lineWidth=.035;ctx.strokeStyle=sin(3*i-t*2)>.72?'#a2faff':'#07131d';ctx.stroke();ctx.restore();
   }
   wake();
 }
 function wake(){if(!raf&&visible&&!document.hidden&&!reduce.matches&&h>=112)raf=requestAnimationFrame(draw)}
 hero.addEventListener('pointermove',e=>{tx=e.clientX/w-.5;ty=e.clientY/hero.clientHeight-.5});
 hero.addEventListener('pointerleave',()=>{tx=ty=0});
 document.addEventListener('visibilitychange',wake);reduce.addEventListener('change',wake);
 const ro=new ResizeObserver(size);[hero,logo,bottom,info].forEach(el=>ro.observe(el));size();
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()}).observe(cv);draw(performance.now()+20);

 addEventListener('scroll',()=>{if(spread<1||hero._scrub<.21)wake()},{passive:true});
 const cards=Array.from(deck.querySelectorAll('.pj-mini')), count=cards.length;
 if(count!==5)return;
 const bar=document.createElement('div');
 bar.className='wn-control';
 bar.innerHTML='<button type="button" aria-label="Предыдущий проект">←</button><span class="sr-only" aria-live="polite"></span><button type="button" aria-label="Следующий проект">→</button>';
 deck.after(bar);deck.classList.add('wn-deck');
 let current=0,start=null,swiped=false;
 function show(index){
   current=(index+count)%count;if(deck.seek){deck.seek(current);return}
   cards.forEach((card,i)=>{
     const offset=(i-current+7)%5-2,d=Math.abs(offset),side=Math.sign(offset);
     const shift=innerWidth<=740?[0,35,53]:[0,78,138];
     card.style.setProperty('--x',side*shift[d]+'%');
     card.style.setProperty('--s',[1,.8,.6][d]);
     card.style.setProperty('--a',-side*26+'deg');
     card.style.setProperty('--z',offset*3+'deg');
     card.style.zIndex=5-d;card.classList.toggle('wn-current',!d);
   });
   bar.children[1].setAttribute('aria-label',cards[current].getAttribute('aria-label'));
 }
 show(0);
 bar.firstChild.onclick=()=>show((deck.slide??current)-1);bar.lastChild.onclick=()=>show((deck.slide??current)+1);
 cards.forEach((card,i)=>{
   card.addEventListener('focus',()=>{if(card.matches(':focus-visible')) show(i)});
   card.addEventListener('click',e=>{
     if(e.detail&&swiped){e.preventDefault();swiped=false;return}
     if(i!==(deck.slide??current)&&!e.ctrlKey&&!e.metaKey){e.preventDefault();show(i)}
   },true);
 });
 deck.addEventListener('pointerdown',e=>{swiped=false;start=[e.clientX,e.clientY]});
 deck.addEventListener('pointercancel',()=>start=null);
 deck.addEventListener('dragstart',e=>e.preventDefault());
 deck.style.touchAction='pan-y pinch-zoom';
 deck.addEventListener('pointerup',e=>{
   if(!start)return;
   const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;
   if(Math.abs(dx)>Math.max(35,Math.abs(dy))){swiped=true;show((deck.slide??current)-Math.sign(dx))}
 });
 deck.addEventListener('keydown',e=>{
   if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();show((deck.slide??current)+(e.key==='ArrowRight'?1:-1));cards[current].focus({preventScroll:true})}
 });
 addEventListener('resize',()=>{if(!deck.seek)show(current)});
 window.ScrollTrigger?.refresh();
})();
