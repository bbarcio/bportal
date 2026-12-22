// Momentum Labs service worker.
// Network first: whenever the device is online, every file comes fresh from the site (revalidated past the
// browser's own cache), so players always get the newest version with nothing to do. The saved copy is used
// only when there's no connection, so the game still opens offline after the first visit.
const CACHE = 'momentum-labs';
const SHELL = ['./', './manifest.webmanifest', './apple-touch-icon.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', event => {
  self.skipWaiting();                                         // a new worker takes over at once, no waiting for tabs to close
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'no-cache' })))).catch(() => {}));
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  const key = isPage ? new URL('./', self.registration.scope).href : url.origin + url.pathname;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(url.href, { cache: 'no-cache', credentials: 'same-origin' });
      if (res && res.ok) cache.put(key, res.clone()).catch(() => {});
      return res;
    } catch (err) {                                            // offline: fall back to the saved copy
      const hit = await cache.match(key);
      if (hit) return hit;
      throw err;
    }
  })());
});
