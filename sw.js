/* Offline cache. Bump VERSION whenever app files change so the iPad picks up the new version. */
const VERSION = 'sg-v6';
const FILES = ['./', 'index.html', 'style.css', 'manifest.webmanifest', 'engine/util.js', 'engine/app.js',
  'banks/math_iep.js', 'banks/math_th.js', 'banks/english_ess.js', 'banks/reading_aloud.js', 'banks/chinese.js', 'banks/history.js',
  'banks/thai.js', 'banks/social_th.js', 'banks/science_iep.js', 'banks/english_int.js', 'banks/science_th.js',
  'banks/social_iep.js', 'banks/health.js', 'fonts/fonts.css',
  'fonts/andika-400-latin.woff2', 'fonts/andika-400-latin-ext.woff2', 'fonts/andika-700-latin.woff2', 'fonts/andika-700-latin-ext.woff2',
  'fonts/mitr-400-thai.woff2', 'fonts/mitr-400-latin.woff2', 'fonts/mitr-400-latin-ext.woff2',
  'fonts/mitr-600-thai.woff2', 'fonts/mitr-600-latin.woff2', 'fonts/mitr-600-latin-ext.woff2',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Network first (so updates arrive when online), cache as fallback when offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(res => {
    const copy = res.clone();
    caches.open(VERSION).then(c => c.put(e.request, copy));
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
