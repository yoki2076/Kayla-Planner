// 離線快取：網頁本體與 Firebase SDK 會被快取，沒網路時也能開啟。
// 資料同步（googleapis.com）一律不經過快取。更新網站後需重新整理兩次才會看到新版。
const C = 'kayla-v3';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => c.addAll(['./', './index.html', './firebase-config.js', './manifest.webmanifest', './favicon.ico', './icons/favicon.svg', './icons/icon-192.png', './icons/apple-touch-icon.png']).catch(() => {})));
});
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const sdk = u.hostname === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/');
  if (u.origin !== location.origin && !sdk) return;
  e.respondWith(caches.open(C).then(async c => {
    const hit = await c.match(r);
    const net = fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
