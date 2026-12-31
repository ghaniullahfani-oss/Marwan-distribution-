const CACHE_NAME = 'adiyan-erp-v1';
const ASSETS = ['/Marwan-distribution-/', '/Marwan-distribution-/index.html', '/Marwan-distribution-/manifest.json'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});
