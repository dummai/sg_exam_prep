/* Bump VERSION and the sg-version meta tag together when releasing changes. */
const VERSION = 'sg-v10';
const CACHE_PREFIX = 'sg-exam-prep-static-';
const CACHE = CACHE_PREFIX + VERSION;
const FILES = ['index.html', 'style.css', 'manifest.webmanifest', 'engine/util.js', 'engine/app.js',
  'engine/speech.js', 'engine/handwriting.js', 'engine/offline.js',
  'banks/math_iep.js', 'banks/math_th.js', 'banks/english_ess.js', 'banks/reading_aloud.js', 'banks/chinese.js', 'banks/history.js',
  'banks/thai.js', 'banks/social_th.js', 'banks/science_iep.js', 'banks/english_int.js', 'banks/science_th.js',
  'banks/social_iep.js', 'banks/health.js', 'fonts/fonts.css',
  'fonts/andika-400-latin.woff2', 'fonts/andika-400-latin-ext.woff2', 'fonts/andika-700-latin.woff2', 'fonts/andika-700-latin-ext.woff2',
  'fonts/mitr-400-thai.woff2', 'fonts/mitr-400-latin.woff2', 'fonts/mitr-400-latin-ext.woff2',
  'fonts/mitr-600-thai.woff2', 'fonts/mitr-600-latin.woff2', 'fonts/mitr-600-latin-ext.woff2',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

const scope = self.registration.scope;
const indexURL = new URL('index.html', scope).href;
const assetURLs = FILES.map(file => new URL(file, scope).href);
const assets = new Set(assetURLs);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // addAll commits only if every resource succeeds. A failed install leaves
    // the controlling worker and its cache in place.
    await cache.addAll(assetURLs.map(url => new Request(url, { cache: 'reload' })));
    const index = await cache.match(indexURL);
    if (!(await index.text()).includes(`name="sg-version" content="${VERSION}"`)) {
      throw new Error('The cached page and service worker are from different releases');
    }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const old = keys.filter(key => key !== CACHE && (
      key.startsWith(CACHE_PREFIX) || /^sg-v[1-6]$/.test(key)
    ));
    await Promise.all(old.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'SG_APPLY_UPDATE') event.waitUntil(self.skipWaiting());
  if (event.data?.type === 'SG_OFFLINE_STATUS' && event.ports[0]) {
    event.waitUntil((async () => {
      const cache = await caches.open(CACHE);
      const entries = await Promise.all(assetURLs.map(url => cache.match(url)));
      event.ports[0].postMessage({ version: VERSION, ready: entries.every(entry => entry?.ok) });
    })());
  }
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (request.mode === 'navigate') url.search = '';
  const key = url.href === scope && request.mode === 'navigate' ? indexURL : url.href;
  if (!assets.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(key)) || fetch(request);
  })());
});
