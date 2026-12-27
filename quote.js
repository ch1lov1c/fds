(() => {
 const data=window.WN_DATA,dialog=document.querySelector('#quickEstimate');
 if(!data||!dialog||typeof dialog.showModal!=='function')return;
 const find=s=>dialog.querySelector(s),group=find('#qGroup'),product=find('#qService'),summary=find('.qresult'),form=document.getElementById('projectInquiry'),select=form.querySelector('select'),slot=find('.qslot'),view=find('.qview'),back=find('#qBack'),title=find('#qTitle');
 const home=form.parentNode,marker=document.createComment('Позиция формы');
 form.before(marker);
 const page=location.pathname.split('/').pop().split('.')[0];
 const pageKey={'telegram-bot':'bots.2',miniapp:'miniapp.0',automation:'integrations.1',ai:'ai.0','3d':'model3d.1','site-catering':'sites.3','site-auto':'sites.0','site-master':'sites.0'}[page]||'sites.0';
 const catalog=new Map(),event=(id)=>{try{window.ym?.(114893882,'reachGoal',id)}catch{}};
 data.serviceIds.forEach((key,i)=>{
   group.add(new Option(data.services[i][0],key));
   data.serviceTypes[key].types.forEach((item,j)=>catalog.set(key+'.'+j,item));
 });
 let brief='',last='',saved='',selectedBefore='',accepted=false;
 const message=form.elements.message;
 function display(){
   const item=catalog.get(product.value);
   summary.querySelector('strong').textContent=item.p?(item.from?'от ':'')+item.p.toLocaleString('ru-RU')+' ₽':'По запросу';
   summary.querySelector('p').textContent=(item.t==='за месяц'?'Оплата ':'Срок — ')+item.t;
   summary.querySelector('ul').replaceChildren(...item.f.map(s=>{const li=document.createElement('li');li.textContent=s;return li}));
   const draft='Здравствуйте! '+(brief?brief+' ':'')+'Хочу обсудить услугу «'+item.n+'». Подскажите, что нужно для оценки стоимости и сроков?';
   find('#qTelegram').href=data.site.telegram+'?text='+encodeURIComponent(draft);
   find('#qVk').href=data.site.vk;
   find('#qBrief').hidden=!brief;
   find('#qBrief').textContent=brief;
   last=product.value;
 }
 function load(key){
   const id=key.split('.')[0];group.value=id;
   product.replaceChildren(...data.serviceTypes[id].types.map((item,j)=>new Option(item.n,id+'.'+j)));
   product.value=key;display();
 }
 function step(active){
   view.hidden=active;slot.hidden=!active;back.hidden=!active;find('.qbar span').hidden=active;
   dialog.setAttribute('aria-labelledby',active?'qTitle':'qHeading');
   if(active){
     slot.append(form);select.value=product.value;
     title.textContent='Обсудить проект · '+catalog.get(product.value).n;
     if(!message.value.trim()||message.value===saved){
       saved=(brief?brief+' ':'')+'Нужна оценка стоимости и сроков. Услуга — '+catalog.get(product.value).n+'.';
       message.value=saved;
     }
     form.elements.name.focus({preventScroll:true});
   }
   dialog.scrollTop=0;
 }
 function open(key,context){
   if(dialog.open)return;
   brief=context||'';selectedBefore=select.value;accepted=false;
   const active=document.querySelector('#svPills [aria-selected=true]')?.dataset.sv;
   const fallback=active&&catalog.has(active+'.0')?active+'.0':pageKey;
   load(catalog.has(key)?key:last||fallback);
   step(false);dialog.showModal();dialog.scrollTop=0;event('wn_quote_open');
 }
 group.onchange=()=>load(group.value+'.0');
 product.onchange=display;
 find('#qContinue').onclick=()=>{step(true);event('wn_quote_contact')};
 back.onclick=()=>{step(false);product.focus({preventScroll:true})};
 find('#qClose').onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 form.addEventListener('reset',()=>{accepted=true;saved=''});
 dialog.addEventListener('close',()=>{
   if(home!==slot)marker.after(form);
   if(!accepted&&message.value===saved&&saved){message.value='';saved='';select.value=selectedBefore}
   if(accepted){
     const result=form.querySelector('#projectFormStatus');
     result.textContent='';result.classList.remove('is-success');
   }
 });
 for(const row of document.querySelectorAll('.price-table tbody tr')){
   const cell=row.querySelector('th'),name=cell?.querySelector('a')?.textContent.trim();
   const key=[...catalog].find(([,item])=>item.n===name)?.[0];
   if(!key)continue;
   const b=document.createElement('button');b.type='button';b.className='quote-line';b.dataset.quote=key;b.textContent='Обсудить ↗';b.setAttribute('aria-label','Обсудить услугу «'+name+'»');cell.append(b);
 }
 document.addEventListener('click',e=>{
   const el=e.target.closest('[data-quote],a[href$="#project-form"]');
   if(!el||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
   const key=el.dataset.quote||(el.href ? new URL(el.href).searchParams.get('service') : null);
   e.preventDefault();e.stopPropagation();open(key,el.dataset.brief);
 },true);
 document.body.classList.add('quote-ready');
})();
