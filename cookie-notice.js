(() => {
  'use strict';
  const notice = document.getElementById('cookieNotice');
  if (!notice || window.__wnCookieBoot) return;
  window.__wnCookieBoot = true;
  const key = 'wn_analytics_v2', lifetime = 180 * 86400000, id = 114893882;
  const status = document.getElementById('wnChoice');
  const read = () => {
    try {
      const record = JSON.parse(localStorage.getItem(key));
      if (record && record.until > Date.now() && typeof record.allow === 'boolean') return record.allow;
    } catch {}
    return null;
  };
  let active = false;
  function enable() {
    if (active || location.hostname !== 'webnicss.ru') return;
    active = true;
    const ym = window.ym = window.ym || function(){ (ym.a = ym.a || []).push(arguments); };
    ym.l = Date.now();
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + id;
    document.head.appendChild(tag);
    ym(id, 'init', {trackLinks:true, accurateTrackBounce:true, webvisor:false, clickmap:false});
  }
  function show(allow) {
    notice.hidden = allow !== null;
    if (status) status.textContent = allow === null ? 'Выбор пока не сделан.' : allow ? 'Аналитика разрешена.' : 'Аналитика отключена.';
    if (allow === true) enable();
    if (allow !== true && active) location.reload();
  }
  function choose(allow) {
    try { localStorage.setItem(key, JSON.stringify({allow,until:Date.now()+lifetime})); } catch {}
    show(allow);
  }
  document.getElementById('cookieNoticeDismiss').onclick = () => choose(false);
  document.getElementById('wnAllow').onclick = () => choose(true);
  document.getElementById('wnSettings')?.addEventListener('click', () => {
    notice.hidden = false;
    document.getElementById('cookieNoticeDismiss').focus();
  });
  window.addEventListener('storage', e => { if (!e.key || e.key === key) show(read()); });
  window.addEventListener('pageshow', e => { if (e.persisted) show(read()); });
  show(read());
})();
