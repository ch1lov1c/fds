(()=>{
'use strict';
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const $=(s,root=document)=>root.querySelector(s),all=(s,r=document)=>Array.from(r.querySelectorAll(s));
const {sin,cos,PI,abs,min,max}=Math,cl=x=>max(0,min(1,x)),ease=x=>(x=cl(x),x*x*(3-2*x)),mix=(a,b,p)=>a+(b-a)*p;
const el=(tag,c)=>{const a=document.createElement(tag);a.className=c;return a};
const live=new Map(),paint=new Map();
let busy=false;
function queue(){if(!busy){busy=true;requestAnimationFrame(step)}}
const io=new IntersectionObserver(list=>{for(const e of list){if(e.isIntersecting)live.set(e.target,paint.get(e.target));else live.delete(e.target)}queue()},{rootMargin:'15% 0px'});
function scene(host,fn){
 if(!host)return;
 if(!paint.has(host)){paint.set(host,[]);io.observe(host)}
 paint.get(host).push(fn);
}
function step(){
 busy=false;
 const H=innerHeight,W=innerWidth;
 const frame=Array.from(live,([o,actions])=>[o,o.getBoundingClientRect(),actions]);
 for(const [o,r,fns] of frame){
   if(!r.height)continue;
   const p=cl((H-r.top)/(r.height+H)),inward=ease((H-r.top)/(H*.58));
   for(const f of fns)f(r,p,inward,H,W,o)
 }
}
const reel=$('.reel'),logo=$('.hero-logo');
if(reel&&logo){
 const device=$('.device'),take=$('.take');
 scene(reel,(r,p,k,h)=>{
  const t=cl(-r.top/(r.height-take.offsetHeight)),v=ease(t/.14);
  logo.style.setProperty('--shine',v*100+'%');logo.style.scale=1+.64*v;
  logo.style.rotate='x '+(-v*72)+'deg';
  device.style.setProperty('--spec',(t-.64)*780+'%');
  const end=cl((-r.top-r.height+h)/h);
  take.style.clipPath=end>0?'inset(0 '+end*8+'% 0 round '+end*90+'px)':'none';
 })
}
scene($('.marquee'),(r,p,k,h,w,o)=>{
 o.style.transform='perspective(1300px) rotateX('+((.52-p)*42)+'deg) rotateZ('+((.50-p)*6)+'deg) scale(1.05)';
});
scene($('.sv-core'),(r,p,k,h,w,o)=>{o.style.transform='perspective(1000px) rotateY('+((p-.5)*68)+'deg) scale('+(.68+.37*sin(PI*p))+')'});
// Service faces share a housing. Each drawing uses the same local coordinates.
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const svg=s=>'<svg viewBox="0 0 300 258" fill="none" stroke="#82f7ff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+s+'</svg>';
const line=d=>'<path d="'+d+'"/>',box=(x,y,w,h,r=8,fill='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>',dot=(x,y,r=5,f='#87faff')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>';
const orbit=repeat(8,i=>'<ellipse cx="150" cy="133" rx="39" ry="80" transform="rotate('+22.5*i+' 150 133)"/>');
const faces=[
 box(24,30,252,195,14)+line('M24 64H276M44 100H122M44 117H105M44 144H88')+dot(43,47,3)+dot(57,47,3)+dot(71,47,3)+box(44,179,73,20,10,'#55eaff')+'<g transform="translate(201 146)">'+repeat(13,i=>'<ellipse rx="27" ry="54" transform="rotate('+i*14+')" />')+'</g>',
 box(88,15,124,228,19)+line('M135 27H165M137 230H163')+box(99,47,102,64,7,'#124867')+line('M99 100L128 75L148 93L176 72L201 99')+dot(125,62,6)+box(99,122,46,46)+box(155,122,46,46)+box(99,183,102,29,14,'#5eeaff')+line('M115 145h14m-7 -7v14M171 145h14m-7 -7v14'),
 box(65,65,170,132,34,'#0e3952')+box(42,107,23,53)+box(235,107,23,53)+line('M150 65V42M126 170Q150 185 174 170')+dot(150,33,8)+dot(113,125,13)+dot(187,125,13),
 orbit+dot(150,133,18),
 line('M45 191C49 15 213 236 251 69M45 191L49 46M251 69L212 219')+dot(49,46,7)+dot(212,219,7)+box(37,183,16,16,1,'#064065')+box(243,61,16,16,1,'#064065')+'<path d="M142 60L202 137L170 183H114L82 137Z M142 60V121" fill="#105374"/>'+dot(142,126,8)+box(112,193,60,21,3),
 repeat(4,i=>'<g transform="translate(0 '+i*28+')">'+line('M150 35L243 82L150 129L57 82Z')+'</g>')+line('M57 82V166M243 82V166M150 129V213M150 35V119'),
 box(28,42,244,171,13)+line('M44 186H255M44 60H73')+dot(94,186,6)+'<path d="M127 77L195 118L127 159Z" fill="#6fefff"/>',
 '<path fill="#15648b" d="M29 115L263 32L217 219L141 164L104 205L98 143Z"/>'+line('M98 143L223 65L123 157L104 205M123 157L141 164'),
 line('M66 70H115V130H183V70H227M66 190H115V130M183 130V190H227')+repeat(4,i=>box(i%2?225:23,i<2?48:168,46,44,10,'#154863'))+dot(148,130,17)
];
const list=$('#servicesList');
if(list&&innerHeight>=490){
 const rows=all('a.sv-row',list),room=el('div','showroom'),stage=el('div','objectStage');
 list.before(room);room.append(stage,list);stage.setAttribute('aria-hidden','true');
 const grid=repeat(11,i=>line('M'+(25+i*25)+' 0V258M0 '+i*25+'H300'));
 stage.innerHTML='<div class="objects"><div class="glassBody"><div>'+svg('<g opacity=".23">'+grid+'</g>')+'</div><div>'+svg('<g opacity=".5">'+line('M20 200H70V149H150V78H246V21M40 232V187H99V112H180V182H277')+dot(70,149)+dot(180,112)+'</g>')+'</div><div class="face"></div><div class="flame">'+svg('<g stroke="#fff" opacity=".8">'+line('M18 45V31Q18 17 32 17H56M244 240H267Q282 240 282 224V210')+'</g>')+'</div></div></div>';
 const body=$('.glassBody',stage),layers=[...body.children],face=layers[2];
 let shown=-1,hover=-1;
 rows.forEach((row,i)=>{
  row.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=i;queue()}});
  row.addEventListener('pointerleave',()=>{hover=-1;queue()});
  row.addEventListener('focus',()=>{hover=i;queue()});row.addEventListener('blur',()=>{hover=-1;queue()});
 });
 addEventListener('scroll',()=>{hover=-1},{passive:true});
 scene(room,(r,p,k,h,w)=>{
  const mobile=w<=850,focus=h*(mobile?.49:.5),first=rows[0].getBoundingClientRect();
  const value=max(0,min(rows.length-1,(focus-first.top)/first.height-.5)),idx=hover<0?Math.round(value):hover;
  const phase=value-Math.round(value),lift=sin(PI*phase)**2;
  const angle=17+phase*180-17*cos(PI*phase),width=body.clientWidth;
  if(shown!==idx){
   shown=idx;face.innerHTML=svg(faces[idx%faces.length]);
   body.style.setProperty('--hue',[0,26,70,95,137,186,286,10,46][idx]+'deg');
   rows.forEach((a,i)=>a.classList.toggle('active-product',i===idx));
  }
  stage.style.setProperty('--h',190+value*8);
  body.style.transform='rotateX('+(12+lift*17)+'deg) rotateY('+(-17+angle)+'deg) rotateZ('+(-9+sin(2*PI*phase)*9)+'deg) scale('+(1-.16*lift)+')';
  layers.forEach((a,i)=>a.style.transform='translateZ('+((i-1.6)*(width*(.083+lift*.16)))+'px)');
  rows.forEach((a,i)=>{
   const d=min(1,abs(value-i));
   a.style.setProperty('--fill',cl(value-i+.5));a.style.translate=(1-d)*(mobile?8:16)+'px 0';
   a.style.color=i===idx?'white':'#b0b6bd';
  })
 })
}
scene($('.studio-grid'),(r,p,k,h,w,o)=>{o._pass=p});
all('.studio-copy p,.studio-def dd,.legal-block,.faq-item,.price-table tbody tr,.sv-type,.case-block,.tm-media,.process-step,.pj-card,.project-form-card,.ft-line>.display,.wn-signal,.page-section .section-display,.studio-fact').forEach((o,i)=>{
 scene(o,(r,p,k,h,w)=>{
   const enter=1-ease((h-r.top)/min(h*.45,r.height*.55+142)),exit=ease((h*.14-r.bottom)/(h*.17)),dir=i%2?1:-1;
   if(o.matches('.studio-copy p,.studio-def dd,.legal-block')){
     o.classList.toggle('lit-copy',r.top<h*.63&&r.bottom>h*.25);o.style.translate=(enter*3)+'vw 0';
   }else if(o.matches('.faq-item,.price-table tbody tr')){
     o.style.translate=(enter*(w<650?28:70))+'px 0';o.style.opacity=1-.52*enter;
   }else if(o.matches('.ft-line>.display')){
     o.style.transform='perspective(850px) rotateX('+(enter*72)+'deg) translateX('+(enter*dir*16)+'%)';
   }else if(o.matches('.tm-media')){
     o.style.scale=1+enter*.16;
   }else if(o.matches('.process-step')){
     o.style.setProperty('--step',ease((h*.87-r.top)/(h*.5)));
   }else if(o.matches('.wn-signal')){
     o.style.scale=(1-enter*.6)+' 1';
   }else{
     o.style.transformOrigin='center bottom';
     o.style.rotate='1 '+dir+' 0 '+(enter*27-exit*14)+'deg';
     o.style.translate=dir*enter*4+'vw 0';o.style.scale=1-.095*enter;
   }
 })
});
const work=$('#work.track>.wrap');
if(work){
 const portal=el('div','prism');portal.setAttribute('aria-hidden','true');
 portal.innerHTML=repeat(12,()=>'<i></i>');work.prepend(portal);
 scene(work.parentElement,(r,p,k,h)=>{
  const v=cl(-r.top/(r.height-work.offsetHeight));
  [...portal.children].forEach((a,i)=>{
   const d=((i/12+v*1.65)%1);
   a.style.transform='translateZ('+(-1100+d*1540)+'px) rotate('+(i*15+v*136)+'deg)';
   a.style.opacity=sin(PI*d)*.85;
  })
 })
}
const team=$('#team'),cards=all('#teamCards .tm-card');
if(team&&cards.length&&innerHeight>=595){
 team.classList.add('runway');
 const frame=$('.wrap',team),buttons=el('div','castControl');
 buttons.innerHTML='<button type="button" aria-label="Предыдущая роль">←</button><span><i></i></span><button type="button" aria-label="Следующая роль">→</button>';
 frame.append(buttons);
 const bar=$('i',buttons);let current=0;
 function seek(i){
  const n=cards.length,idx=max(0,min(n-1,i)),y=scrollY+team.getBoundingClientRect().top+(team.offsetHeight-frame.offsetHeight)*idx/(n-1);
  if(typeof lenis!=='undefined'&&lenis)lenis.scrollTo(y,{duration:.62});else scrollTo({top:y,behavior:'smooth'});
 }
 buttons.firstChild.onclick=()=>seek(current-1);buttons.lastChild.onclick=()=>seek(current+1);
 cards.forEach((card,i)=>{card.onclick=()=>seek(i)});
 scene(team,(r,p,k,h,w)=>{
  const g=cl(-r.top/max(1,r.height-frame.offsetHeight)),v=g*(cards.length-1),t=Math.floor(v)+mix(v%1,ease(v%1),.68);
  current=Math.round(t);bar.style.transform='scaleX('+(.1+.9*g)+')';
  cards.forEach((a,i)=>{
   const d=i-t,b=abs(d),s=Math.sign(d),n=min(1,b);
   a.style.visibility=b>3.1?'hidden':'visible';
   if(b>3.1)return;
   a.style.zIndex=Math.round(50-b*10);
   a.style.setProperty('--pose','translate3d('+(s*((w<750?84:94)*n+55*(b-n)))+'%,'+(n*8+b*b*3)+'%,'+(-b*180)+'px) rotateY('+(-s*min(63,b*50))+'deg) rotateZ('+(d*7)+'deg)');
   a.style.filter='brightness('+max(.32,1-.42*b)+')';
   if(b<2.1){const img=$('img',a);if(img&&img.loading==='lazy')img.loading='eager'}
  })
 })
}
// A mesh of chrome discs folds a question mark into a check as the reader moves.
all('.faq').forEach(section=>{
 const heading=$('h2',section),list=$('.faq-list',section);
 if(!heading||!list)return;
 const head=el('div','sculptHead'),cv=el('canvas','answerShape'),c=cv.getContext('2d');if(!c)return;
 const label=$('.ac-label',section);
 section.classList.add('sculpt');(label||heading).before(head);if(label)head.append(label);head.append(heading,cv);cv.setAttribute('aria-hidden','true');
 const path=d=>{const x=document.createElementNS('http://www.w3.org/2000/svg','path');x.setAttribute('d',d);const n=x.getTotalLength();return Array.from({length:112},(_,i)=>x.getPointAtLength(i*n/111))};
 const a=path('M-51 -34C-52 -101 57 -99 54 -38C54 6 -1 -4 -1 37M-2 71L2 71'),b=path('M-72 -5L-20 51L72 -60');
 let size=0;
 all('details',list).forEach(item=>item.addEventListener('toggle',()=>{queue()}));
 scene(section,(r,p,k,h,w)=>{
   const width=cv.clientWidth,height=cv.clientHeight;
   if(!width||!height)return;
   if(size!==width+height){size=width+height;cv.width=width*1.6;cv.height=height*1.6}
   if(w<=850)p=cl(1-head.getBoundingClientRect().top/h);
   const phase=ease((p-.34)/.32),rot=2*PI*phase+.54*sin(p*PI*3),scale=min(cv.width,cv.height)/215;
   c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);
   c.translate(cv.width/2,cv.height/2);c.scale(scale,scale);
   const spots=a.map(({x,y},i)=>{
    x=mix(x,b[i].x,phase);y=mix(y,b[i].y,phase);const z=14*sin(i*.112+p*15);
    return [x*cos(rot)+z*sin(rot),y,-x*sin(rot)+z*cos(rot),i]
   }).sort((u,v)=>u[2]-v[2]);
   for(const [x,y,z,i] of spots){
    c.save();c.translate(x,y);c.rotate(i*.052+p*6);c.scale((.6+.4*Math.abs(cos(i*.09+p*8)))*(1+z*.003),1+z*.003);
    const grad=c.createLinearGradient(-14,-10,13,12);
    ['#d3fbff','#4dbdd7','#121f34','#0f2c56','#a1b9ff','#fff','#328caf'].forEach((col,j)=>grad.addColorStop(j/6,col));
    c.fillStyle=grad;c.beginPath();c.arc(0,0,16,0,PI*2);c.fill();c.restore()
   }
 })
});
scene($('.flow-head'),(r,p,k,h,w,o)=>{
 const art=$('.flow-plate svg',o);const t=cl(-r.top/r.height);
 o.style.setProperty('--light',85-72*t+'%');
 if(art)art.style.transform='rotateY('+t*59+'deg) rotateX('+t*34+'deg)';
});
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);new ResizeObserver(queue).observe(document.body);
document.fonts.ready.then(()=>{window.ScrollTrigger?.refresh();queue()});queue();
})();
