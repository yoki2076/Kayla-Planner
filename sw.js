// 停用版：清掉 Kayla 的舊快取並移除自己。不攔截任何請求。
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('kayla-')).map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
));
