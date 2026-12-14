/* Nubeltia service worker: lets the installed app open even without internet.
   Network-first: every visit asks the network so people always get the newest version, and only falls back to the
   saved copy when there is no connection. The main files (the page and config.js) bypass the browser HTTP cache so a
   new deploy shows up right away. Requests to other sites (Firebase, Google, Facebook, fonts, AI) are left alone. */
const VERSION = 'v17';   // bump this on every published change so everyone's cache refreshes
const CACHE = 'nubeltia-' + VERSION;
const CORE = ['./', 'config.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'favicon.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}));
});
self.addEventListener('activate', e => {
  e.waitUntil(Promise.all([
    self.clients.claim(),
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))),
  ]));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const isDoc = req.mode === 'navigate' || url.pathname.endsWith('/') || /(index\.html|config\.js)$/.test(url.pathname);
  e.respondWith(
    fetch(req, isDoc ? {cache: 'no-store'} : undefined).then(res => {
      if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
      return res;
    }).catch(() => caches.match(req, {ignoreSearch: true}).then(hit => hit || (req.mode === 'navigate' ? caches.match('./') : Response.error())))
  );
});
