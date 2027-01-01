// Keeps the whole app on the phone, so that it opens with no network.
// Change VERSION at each release: the old copy is then replaced.
const VERSION = 'e104ecc2e6', CACHE = 'ten-words-' + VERSION;
const FILES = [
  "./",
  "index.html",
  "words.json",
  "stories.json",
  "manifest.webmanifest",
  "fonts/barlow-400.woff2",
  "fonts/barlow-500.woff2",
  "fonts/barlow-600.woff2",
  "fonts/barlow-700.woff2",
  "fonts/barlow-condensed-600.woff2",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png"
];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('ten-words-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c =>
    (await c.match(e.request, { ignoreSearch: true })) ||
    (e.request.mode === 'navigate' && await c.match('./')) ||
    fetch(e.request)));
});
