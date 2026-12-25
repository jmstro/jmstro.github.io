/* Rumpus Room: start up, and save the app on the device so it opens with no internet. */
(() => {
'use strict';
const G = window.G, h = G.h;
let newer = false;
const newBar = () => { if (!newer || document.querySelector('.newbar') || document.body.dataset.at !== 'home') return;
  document.getElementById('app').firstElementChild.append(h('div.newbar', { role: 'status' }, h('span', 'A new version is ready.'), h('button.btn.go', { type: 'button', onclick: () => location.reload() }, 'Get it now'))); };
const start = () => {
  /* sound can only begin after a first touch */
  ['pointerdown', 'pointerup', 'touchend', 'click'].forEach(k => document.addEventListener(k, G.wake, { passive: true }));
  /* stop the page zooming or showing menus when little fingers tap fast */
  document.addEventListener('gesturestart', e => e.preventDefault());
  document.addEventListener('dblclick', e => e.preventDefault());
  document.addEventListener('contextmenu', e => { if (!/INPUT|TEXTAREA/.test(e.target.tagName)) e.preventDefault(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') G.closeSheet(); });
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) { try { const sw = navigator.serviceWorker, had = !!sw.controller;
      sw.addEventListener('controllerchange', () => { if (had) { newer = true; newBar(); } });
      sw.register('sw.js', { updateViaCache: 'none' }).then(reg => { let t = Date.now(); document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - t > 600000) { t = Date.now(); reg.update().catch(() => {}); } }); }).catch(() => {}); } catch (e) {} }
  new MutationObserver(newBar).observe(document.body, { attributes: true, attributeFilter: ['data-at'] });
  G.home(); G.welcome(); };
start();
})();
