(()=>{
'use strict';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],route=document.body.dataset.route;
const calm=matchMedia('(prefers-reduced-motion: reduce)'),clamp=v=>Math.min(1,Math.max(0,v));
const labels={'landing':'Лендинг','site-catering':'Меню и корзина','site-auto':'Запись на ремонт','site-master':'Портфолио','telegram-bot':'Диалог с ботом',miniapp:'Mini App',automation:'Интеграции',ai:'Нейросети','3d':'3D-модель',moscow:'Онлайн-студия',projects:'Кейсы',prices:'Цены',service:'Услуги','404':'404'};
const header=$('.page-head'), art=document.createElement('div');
const box=(x,y,w,h,r=5,fill='#12303a')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="#8bd9f4" stroke-opacity=".42"/>';
const line=(d,color='#70eeff',w=1.6)=>'<path d="'+d+'" stroke="'+color+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round" class="trace" pathLength="1"/>';
const dot=(x,y,r=3,col='#79edff')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/>';
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
function render(key){
 const screen=box(-100,-66,200,132,11,'url(#glass)')+line('M-100 -44H100','#42798b')+rep(3,i=>dot(-87+i*10,-55,2.4));
 const icon={
  'landing':box(-84,-29,81,76)+line('M10 -20H80M10 -9H57M10 10H71M10 20H44')+box(10,33,45,11,5,'#48ceee')+line('M-73 33L-49 0L-36 15L-25 3L-12 33Z'),
  'site-catering':rep(3,i=>box(-86+59*i,-30,53,64)+dot(-60+59*i,-6,16,'#337183')+dot(-60+59*i,-6,12,'#8feaf0')+box(-76+59*i,18,32,4))+line('M45 45H65L70 53H83L88 43H71M76 58H77M84 58H85'),
  'site-auto':line('M-80 17L-76 2L-46 -4L-24 -23H20L48 -4L75 1L83 18H69M36 18H-34M-65 18H-80M-39 -4H38L18 -17H-20ZM0 -16V-5', '#affaff',2.4)+[-50,52].map(x=>dot(x,17,14)+dot(x,17,9,'#0c2434')).join('')+box(-43,44,86,10,5,'#41c3db'),
  'site-master':rep(3,i=>box(-86+i*59,-30,53,80)+line('M'+(-59+i*59)+' -18l18 25 -18 30 -18 -30Z M'+(-59+i*59)+' -18v55')),
  'telegram-bot':box(-80,-29,97,25,11)+box(-15,4,94,23,11,'#187785')+rep(3,i=>dot(-67+i*10,44))+line('M-67 -16H2M-2 15H65'),
  miniapp:rep(6,i=>box(-83+i%3*58,-30+Math.floor(i/3)*36,49,28,5,i===2?'#35bfde':'#173e4b'))+box(-83,46,165,10,5,'#72eeff'),
  automation:line('M-78 10H-35V-18H32V10H76M-35 10V40H32V10')+[-78,-35,32,76].map(x=>box(x-10,0,20,20)).join('')+dot(0,-18)+dot(0,40),
  ai:rep(4,i=>rep(3,j=>line('M-70 '+(i*25-28)+'L0 '+(j*31-19)+'L68 10','#387e97',1)))+rep(4,i=>dot(-70,i*25-28,5))+rep(3,j=>dot(0,j*31-19,6))+dot(68,10,9),
  '3d':line('M0 -34L48 -11V32L0 56L-48 32V-11ZM-48 -11L0 12L48 -11M0 12V56M0 -34V9M-48 32L0 9L48 32','#8af1ff',2),
  moscow:line('M-86 43H86M-78 42V-4H-45V42M-36 42V-18L-12 -32V42M-3 42V-16L21 1V42M29 42L45 -26L60 42M67 42V7H83V42'),
  prices:rep(5,i=>box(-80+i*34,42-[20,34,41,57,72][i],21,[20,34,41,57,72][i],3,i===4?'#6deaff':'#1c5161'))+line('M-87 48H85'),
  projects:box(-82,-28,99,77)+box(24,-28,59,35)+box(24,14,59,35)+line('M-68 31L-36 -7L2 31ZM40 -10H65M40 31H65'),
  service:rep(3,i=>box(-82,-29+i*30,17,16,4,'#67dcec')+line('M-52 '+(-21+i*30)+'h'+(125-i*19))),
  '404':line('M-65 -15L-88 20H-50M-60 0V43M-16 -14H16V43H-16ZM64 -15L42 20H80M70 0V43','#87f7ff',5)
 };
 const face=screen+(icon[key]||icon.service);
 art.innerHTML='<svg viewBox="0 0 400 320" aria-hidden="true"><defs><linearGradient id="glass" x2=".82" y2="1"><stop stop-color="#285567"/><stop offset=".46" stop-color="#102330"/><stop offset="1" stop-color="#040a12"/></linearGradient><pattern id="grid-f" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" stroke="#77dfff" stroke-opacity=".24" fill="none"/></pattern></defs><g transform="translate(200 153)">'+
  rep(3,i=>'<g class="pane" style="--depth:'+(1-i)+'"><g transform="translate(0 '+(66-54*i)+') matrix(1.34 -.38 .58 .88 0 0)">'+(i===2?face:box(-100,-66,200,132,11,i?'#0c2836':'url(#grid-f)')+(i?line('M-90 44H-40V10H0V-36H76M-60 54V24H52V-10H85','#4a99b6')+dot(52,24):''))+'<rect class="pulse" x="-100" y="-66" width="200" height="132" rx="11" fill="none" stroke="#bafcff" stroke-width="2.2" style="animation-delay:-'+i*1.6+'s"/></g></g>')+
  '<g class="bead">'+dot(154,-94,4)+dot(-145,89,3)+'</g></g></svg>';
}
if(header){
 header.classList.add('flow-head');art.className='flow-plate';art.setAttribute('aria-hidden','true');
 header.querySelector('.wrap').append(art);render(route);
 new IntersectionObserver(([e])=>art.classList.toggle('away',!e.isIntersecting)).observe(header)
}
const meter=document.createElement('div');meter.className='flow-meter';meter.setAttribute('aria-hidden','true');document.body.append(meter);
const map=document.createElement('nav');map.className='flow-map';map.setAttribute('aria-label','Разделы страницы');
const list=all('main h1, main h2:not(.ft-lines),.legal-block h2').filter(el=>!el.closest('#svRoot,.footer,.cookie-notice')&&el.getBoundingClientRect().height);
const entries=[];
for(const el of list){
 const title=el.tagName==='H1'?'В начало':el.closest('#services')?'Услуги':el.innerText.replace(/^\d+\s*\/\s*/,'').split('\n')[0].trim();
 const b=document.createElement('button');b.type='button';
 const span=document.createElement('span');span.textContent=title.slice(0,46);b.append(span);
 b.onclick=()=>{const y=el.tagName==='H1'?0:el.getBoundingClientRect().top+scrollY-100;window.scrollTo({top:y,behavior:calm.matches?'instant':'smooth'})};
 map.append(b);entries.push([el,b]);
}
if(entries.length>1)document.body.append(map);
const targets=all('.sv-type,.case-block,.process-step,.price-group tr,.pj-card,.legal-block,.price-h2,.pj-title,.legal-block h2,.teaser-head .section-display,.team .section-display,.faq .section-display,.price-group h2,.sv-hero h2,.project-contact-copy h2');
for(const el of targets)if(el.tagName==='H2')el.classList.add('flow-rule');
const rows=all('.price-table .p'),value=e=>Number(e.textContent.replace(/\D/g,'')),largest=Math.max(1,...rows.map(value));
rows.forEach(e=>e.style.setProperty('--ratio',100*value(e)/largest+'%'));
const visible=new Set();
let pending=false,active=-1;
const watch=new IntersectionObserver(events=>{for(const e of events)e.isIntersecting?visible.add(e.target):visible.delete(e.target);queue()},{rootMargin:'15% 0px'});
targets.forEach(e=>watch.observe(e));
function queue(){if(!pending){pending=true;requestAnimationFrame(step)}}
function step(){
 pending=false;
 const vh=innerHeight,max=Math.max(1,document.documentElement.scrollHeight-vh);
 const progress=clamp(scrollY/max);
 const positions=[...visible].map(el=>[el,el.getBoundingClientRect()]);
 const next=Math.max(0,entries.findLastIndex(([el])=>el.getBoundingClientRect().top<vh*.39));
 const top=header?.getBoundingClientRect();
 meter.style.transform='scaleX('+progress+')';
 if(top&&top.bottom>0)art.style.setProperty('--sep',(clamp(-top.top/top.height)*38)+'px');
 if(active!==next){entries.forEach(([,b],i)=>{if(i===next)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current')});active=next}
 for(const [el,r] of positions){
  const shift=el.matches('.process-step')?r.left/innerWidth*.22:0;
  el.style.setProperty('--read',calm.matches?1:clamp((1-r.top/vh-shift)*3.1).toFixed(3));
  el.classList.toggle('is-reading',r.top<vh*.75&&r.bottom>vh*.21)
 }
}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);new ResizeObserver(queue).observe(document.body);
const pills=$('#svPills');
if(pills){
 const update=()=>{const key=pills.querySelector('[aria-selected=true]')?.dataset.sv;render(({sites:'landing',bots:'telegram-bot',model3d:'3d',integrations:'automation',design:'projects',tg:'telegram-bot',video:'projects'})[key]||key);queue()};
 new MutationObserver(update).observe(pills,{attributes:true,subtree:true,attributeFilter:['aria-selected']});update();
}
queue();document.fonts.ready.then(()=>{window.ScrollTrigger?.refresh();queue()});
})();
