/* Wordlighter: start up, offline saving, and links that carry a puzzle inside them. */
(() => {
'use strict';
const W = window.W, h = W.h;
let newer = false; const newBar = () => { if (!newer || document.querySelector('.newbar') || !/home|who/.test(document.body.dataset.at)) return; document.getElementById('app').firstElementChild.append(h('div.newbar', { role: 'status' }, h('span', 'A new version is ready.'), W.btn('Get it now', 'go', () => location.reload()))); };
W.start = () => { ['pointerdown', 'pointerup', 'touchend', 'click'].forEach(k => document.addEventListener(k, W.wake, { passive: true })); document.addEventListener('pointerup', W.unlockTalk, { once: true, passive: true });
  document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('dblclick', e => e.preventDefault()); document.addEventListener('contextmenu', e => { if (!/INPUT|TEXTAREA/.test(e.target.tagName)) e.preventDefault(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) W.hush(); });
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) { const sw = navigator.serviceWorker, had = !!sw.controller; sw.addEventListener('controllerchange', () => { if (had) { newer = true; newBar(); } });
    sw.register('sw.js', { updateViaCache: 'none' }).then(reg => { let t = Date.now(); document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - t > 600000) { t = Date.now(); reg.update().catch(() => {}); } }); return sw.ready; }).then(W.markReady).catch(() => {}); } else if (location.protocol === 'file:') W.markReady();
  new MutationObserver(newBar).observe(document.body, { attributes: true, attributeFilter: ['data-at'] });
  if (W.openLink && W.openLink()) return; addEventListener('hashchange', () => W.openLink && W.openLink());
  W.me() ? W.home() : W.who(); };
W.start();
})();
