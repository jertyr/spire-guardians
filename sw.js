// Offline support: always try the network first so updates show up,
// and fall back to the saved copy when there is no connection.
const CACHE = 'spire-guardians-jerry-v3';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('spire-guardians') && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).pathname.endsWith('.mp4')) return; // stream videos straight from the network, never save them
  e.respondWith(
    fetch(new URL(e.request.url).origin === location.origin ? new Request(e.request.url, { cache: 'no-cache' }) : e.request) // no-cache: ask the site if there is a newer version instead of trusting a 10 minute old copy
      .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
