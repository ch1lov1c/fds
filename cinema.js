(()=>{
'use strict';
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const $=s=>document.querySelector(s),cl=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=cl(x),x*x*(3-2*x)),mix=(a,b,t)=>a+(b-a)*t;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const ticks=[],stage=(el,fn)=>{
 const box=document.createElement('div');box.className='reel';el.before(box);box.append(el);el.classList.add('take');
 ticks.push(()=>{const r=box.getBoundingClientRect(),p=cl(-r.top/(r.height-el.offsetHeight));if(box.last===p&&box.width===innerWidth&&box.height===innerHeight)return;box.last=p;box.width=innerWidth;box.height=innerHeight;fn(p)});
};
function watch(){
 const gradient=(id,colors)=>'<linearGradient id="'+id+'" x2="95%" y2="43%">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="#'+c+'"/>').join('')+'</linearGradient>';
 const metal=gradient('steel',['283641','fafcff','596473','101922','8199ac','ffffff','34424f','9bb2c3','132432']);
 const gold=gradient('gold',['6b421d','fff7bd','a86a33','fce1a6','78401b','ffe9b7','98602e']);
 const circle=(r,c)=>'<circle r="'+r+'" fill="'+c+'"/>';
 const svg=(content,cls='',size=400)=>'<svg class="'+cls+'" viewBox="-200 -'+size/2+' 400 '+size+'">'+content+'</svg>';
 const radial=(n,f)=>rep(n,i=>'<g transform="rotate('+360*i/n+')">'+f(i)+'</g>');
 const link=rep(16,i=>'<g transform="translate(0 '+(i*47-375)+')"><rect x="-99" width="198" height="46" rx="8" fill="url(#steel)" stroke="#07111a" stroke-width="2"/><rect x="-49" y="6" width="98" height="42" rx="5" fill="url(#gold)" stroke="#18110a" stroke-width="2"/><path d="M-91 4H91M-45 9H45" stroke="white" opacity=".65"/></g>');
 const base=circle(200,'url(#steel)')+circle(189,'#06101b')+circle(184,'url(#gold)')+circle(174,'#111a22');
 const gears=radial(6,()=>'<g transform="translate(0 -105)">'+circle(51,'url(#gold)')+radial(20,()=>'<path d="M-4 -46V-55H4V-46" fill="#b99463"/>')+circle(43,'#09121b')+radial(7,()=>'<path d="M0 0V-45" stroke="#e9c186" stroke-width="6"/>')+circle(14,'url(#steel)')+'</g>')+circle(50,'url(#steel)');
 const face=circle(172,'url(#dial)')+radial(180,()=>'<path d="M0 -46V-164" stroke="#83cee1" opacity=".12" stroke-width=".7"/>')+radial(60,i=>i%5?'<path d="M0 -147v9" stroke="#e1e9ee" stroke-width="2"/>':'<rect x="-5" y="-147" width="10" height="32" fill="#d9b780" stroke="#fff1cd"/><rect x="-2" y="-143" width="4" height="23" fill="white"/>')+'<g text-anchor="middle" fill="#ffeac4" font-family="Georgia"><text y="-66" font-size="21" letter-spacing="3">ORA</text><text y="83" font-size="10" letter-spacing="2">AUTOMATIC</text></g>';
 const hands='<g stroke="#d3a266" stroke-width="3" fill="#fffde3"><path d="M-6 15L-4 -91L0 -107L5 -91L6 15Z" transform="rotate(-58)"/><path d="M-4 18L-3 -126L0 -137L4 -126L4 18Z" transform="rotate(58)"/></g><path d="M-25 -22L102 91" stroke="#5fe4ff" stroke-width="2"/>'+circle(9,'url(#gold)');
 return svg('<defs>'+metal+gold+'<radialGradient id="dial" cx=".28" cy=".2" r=".8"><stop stop-color="#345468"/><stop offset="1" stop-color="#03060a"/></radialGradient></defs>'+link,'band',752)+svg('<rect x="182" y="-27" width="40" height="54" rx="8" fill="url(#gold)"/>'+base+gears)+svg(face)+svg(hands)+svg('<circle r="175" stroke="url(#gold)" stroke-width="20" fill="none"/>'+radial(120,()=>'<path d="M0 -184L1 -167" stroke="#361700" stroke-width="3" opacity=".56"/>')+'<circle r="163" stroke="url(#steel)" stroke-width="5" fill="none"/><ellipse rx="146" ry="155" fill="url(#steel)" opacity=".09"/>');
}
const hero=$('.hero');
if(hero&&$('.wn-art')&&innerHeight>=530){
 const take=document.createElement('div'),bg=$('.hero-sticky');
 bg.before(take);take.append(bg,hero);
 take.insertAdjacentHTML('beforeend','<div class="cyclo"></div><div class="product" aria-hidden="true"><div class="device"><header>ORA<span>☰</span></header><article><small>COLLECTION</small>Éclipse</article><footer><strong>ВЫБРАТЬ ↗</strong></footer></div><div class="timepiece">'+watch()+'</div></div>'+
 [['3D-МОДЕЛЬ','Каждая <br>деталь','3d','Посмотреть 3D'],['САЙТ','В центре <br>кадра','landing','Разработка сайтов'],['MINI APP','На ладони','miniapp','Приложения в Telegram']].map(([n,h,url,t])=>'<section class="chapter"><b>'+n+'</b><h2>'+h+'</h2><a href="'+url+'.html">'+t+' ↗</a></section>').join('')+'<div class="reel-line"><i></i></div>');
 const body=$('.timepiece'),screen=$('.device'),sky=$('.cyclo'),line=$('.reel-line'),chapters=[...take.querySelectorAll('.chapter')];
 const copy=[...hero.children].filter(x=>!x.matches('.wn-art'));
 stage(take,p=>{
  const e=(a,b)=>ease((p-a)/(b-a)),intro=e(0,.14),build=e(.12,.33),close=e(.31,.47),site=e(.45,.64),phone=e(.69,.9),exit=e(.94,1),mobile=innerWidth<=760,W=take.clientWidth,H=take.clientHeight;
  const pale=site-phone;
  hero._scrub=p;hero.inert=p>.11;
  copy.forEach(x=>{x.style.opacity=1-intro;x.style.translate='0 '+(x.matches('.hero-bottom')?1:-1)*intro*25+'vh'});
  sky.style.opacity=e(.02,.16);sky.style.backgroundColor='rgba(228,237,235,'+pale+')';
  sky.style.backgroundImage='radial-gradient(ellipse at '+(70-42*pale)+'% 53%,rgba(39,102,128,'+(.78-.63*pale)+'),rgba(5,12,22,'+(1-pale)+') 78%)';
  take.style.background=pale>.5?'#e4edeb':'#070809';
  const sw=Math.min(W*(mobile?.87:.5),H*(mobile?.74:.91)),sh=sw*.64,ph=Math.min(H*(mobile?.49:.72),W*.96),pw=ph*.51;
  const cx=W*(mobile?.5:.31+.39*phone),cy=H*(mobile?.382:.51);
  const transform=(x,y,a,b,c,s)=>'translate(-50%,-50%) translate3d('+(x-W/2)+'px,'+(y-H/2)+'px,0) rotateX('+a+'deg) rotateY('+b+'deg) rotateZ('+c+'deg) scale('+s+')';
  const flip=Math.sin(phone*Math.PI),arc=Math.sin(site*Math.PI);
  screen.style.width=mix(sw,pw,phone)+'px';screen.style.height=mix(sh,ph,phone)+'px';
  screen.style.borderRadius=mix(14,pw*.14,phone)+'px';screen.classList.toggle('narrow',phone>.52);
  screen.style.transform=transform(cx,cy,34*(1-site)+flip*18,-48*(1-site)+flip*78,-9*(1-site)+phone*6,.68+.32*site);
  screen.style.opacity=e(.51,.63);
  const x=mix(W*(mobile?.50:.5+.20*build),cx+sw*.208*(1-phone),site);
  const y=mix(H*(mobile?.38:.51),cy-ph*.102*phone,site);
  const scale=mix(1+.26*arc,mix(sw*.275,pw*.51,phone)/body.offsetWidth,site);
  body.style.transform=transform(x,y,58*(1-close)+flip*18,-29*(1-close)-32*arc+flip*78, -55*(1-build)-21*(1-close)+phone*6,scale);
  body.style.opacity=e(.105,.205);
  [...body.children].forEach((el,i)=>{
   const pull=1-e(.265+i*.023,.36+i*.027);
   el.style.transform='translateZ('+((i-2)*pull*body.offsetWidth*.32)+'px) rotateZ('+((i-2)*(1-build)*72+(i===3?360*(1-close):0))+'deg)';
   el.style.opacity=i===0?e(.31,.45):e(.108+i*.019,.17+i*.024);
  });
  chapters.forEach((el,i)=>{
   const a=[e(.18,.26),e(.54,.63),e(.8,.89)][i],b=[e(.405,.50),e(.69,.77),0][i];
   el.style.opacity=a-b;el.inert=a-b<.5;el.style.transform='translateY('+(-50+(1-a-b)*60)+'%)';
  });
  line.style.opacity=intro;line.firstChild.style.transform='scaleX('+p+')';
  $('.product').style.transform='scale('+(1+.32*exit)+') rotate('+(-6*exit)+'deg)';
  $('.product').style.translate='0 '+(-exit*3)+'vh';
 });
}
const deck=$('.wn-deck'),work=$('#work');
if(deck&&innerHeight>=530){
 work.classList.add('track');
 const cards=[...deck.querySelectorAll('.pj-mini')],bar=$('.wn-control');
 function paint(){
  const raw=cl(-work.getBoundingClientRect().top/(work.offsetHeight-work.firstElementChild.offsetHeight))*4;
  if(deck.raw===raw&&deck.width===innerWidth)return;deck.raw=raw;deck.width=innerWidth;const t=raw*.32+(Math.floor(raw)+ease(raw%1))*.68;
  deck.slide=Math.round(t);
  cards.forEach((el,i)=>{
   const a=i-t,d=Math.abs(a),s=Math.sign(a),k=Math.min(1,d);
   el.style.setProperty('--camera','translate(-50%,-50%) translate3d('+s*(innerWidth<740?73:90)*(k+.61*(d-k))+'%,'+(Math.sin(a*1.8)*14+d*3)+'%,'+(-d*215+Math.sin(t*Math.PI)**2*78)+'px) rotateY('+(-s*k*43)+'deg) rotateX('+(-k*13)+'deg) rotateZ('+a*10+'deg)');
   el.style.filter='brightness('+Math.max(.15,1-.48*d)+')';el.style.zIndex=Math.round(100-d*20);el.classList.toggle('wn-current',i===deck.slide);
  });
  bar.children[1].setAttribute('aria-label',cards[deck.slide].getAttribute('aria-label'));
 }
 deck.seek=i=>{const y=work.getBoundingClientRect().top+scrollY+(work.offsetHeight-work.firstElementChild.offsetHeight)*((i+5)%5)/4;
 if(typeof lenis!=='undefined'&&lenis)lenis.scrollTo(y,{duration:.7});else scrollTo({top:y,behavior:'smooth'})};
 ticks.push(paint);
}
const art=$('.flow-head .flow-plate');
if(art){
 const head=$('.flow-head');
 ticks.push(()=>{
 const r=head.getBoundingClientRect(),p=ease(-r.top/r.height);if(r.bottom<0)return;
 art.style.rotate=(-p*14)+'deg';art.style.scale=1+.38*p;
 art.querySelectorAll('.pane').forEach((el,i)=>{
 el.style.translate=((i-1)*p*75)+'px '+((1-i)*p*95)+'px';el.style.rotate=(i-1)*p*34+'deg';
 });
 });
}
const objects=[...document.querySelectorAll('.pj-card .pj-media,.process-step,.legal-block h2')];
const live=new Set(),io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?live.add(e.target):live.delete(e.target));queue()},{rootMargin:'15%'});
objects.forEach(x=>io.observe(x));
let busy=false;
function update(){
 busy=false;ticks.forEach(fn=>fn());
 for(const x of live){
 const r=x.getBoundingClientRect(),p=ease((innerHeight-r.top)/(innerHeight*.44)),q=1-p;
 if(x.matches('.pj-media,.wn-space')){x.style.clipPath='inset('+q*18+'% '+q*37+'% round '+q*60+'px)';x.style.scale=.83+p*.17}
 else if(x.matches('.sv-type,.process-step,.tm-card')){x.style.rotate='y '+q*46+'deg';x.style.scale=1-q*.12}
 else x.style.translate=q*6+'vw 0';
 }
}
function queue(){if(!busy){busy=true;requestAnimationFrame(update)}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);update();document.fonts.ready.then(()=>{window.ScrollTrigger?.refresh();queue()});
})();
