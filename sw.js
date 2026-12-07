const CACHE_NAME = 'schedully-cache-v842';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/styles.css?v=20261127_v842',
  '/app_v3.js?v=20261127_v842',
  '/firebase-config.js?v=20261127_v829',
  '/ocr_parser.js?v=20261127_v827',
  '/ics_csv_parser_v3.js?v=20261127_v825',
  '/timetable_engine.js?v=20261127_v823',
  '/i18n.js?v=20261127_v832',
  '/manifest.json?v=20260906_v444',
  '/logo-transparent.png',
  '/icon-192.png',
  '/icon-512.png',
  '/logo.jpg',
  '/tng_qr.png'
];

const CDN_RUNTIME_HOSTS = new Set([
  'cdn.tailwindcss.com',
  'cdn.jsdelivr.net',
  'cdnjs.cloudflare.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'www.gstatic.com'
]);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => {
        const oldKeys = keys.filter((key) => key !== CACHE_NAME);
        const hadPreviousCache = oldKeys.length > 0;
        return Promise.all(oldKeys.map((key) => caches.delete(key))).then(() => hadPreviousCache);
      })
      .then((hadPreviousCache) => {
        return self.clients.claim().then(() => {
          // Only notify open tabs when upgrading from an older SW version — never force-reload first-time visitors!
          if (!hadPreviousCache) return;
          return self.clients.matchAll({ type: 'window' }).then((clients) => {
            clients.forEach((client) => {
              client.postMessage({ type: 'SW_UPDATED' });
            });
          });
        });
      })
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.headers.has('range')) return;

  const url = new URL(event.request.url);

  // 1. Handle local app assets with Stale-While-Revalidate for instantaneous sub-millisecond response
  if (url.origin === self.location.origin) {
    if (event.request.mode === 'navigate') {
      event.respondWith(
        fetch(event.request)
          .then((response) => {
            if (response && response.ok) {
              const toCache = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, toCache));
            }
            return response;
          })
          .catch(() => caches.match(event.request).then((res) => res || caches.match('/index.html') || caches.match('/')))
      );
    } else {
      event.respondWith(
        caches.match(event.request).then((cachedResponse) => {
          const fetchPromise = fetch(event.request)
            .then((networkResponse) => {
              if (networkResponse && networkResponse.ok) {
                const toCache = networkResponse.clone();
                caches.open(CACHE_NAME).then((cache) => cache.put(event.request, toCache));
              }
              return networkResponse;
            })
            .catch(() => null);

          return cachedResponse || fetchPromise;
        })
      );
    }
    return;
  }

  // 2. Cache essential CDN scripts, fonts & Tailwind runtime so Offline PWA mode renders 100% intact
  if (CDN_RUNTIME_HOSTS.has(url.hostname)) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        const networkFetch = fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse && (networkResponse.ok || networkResponse.type === 'opaque')) {
              const toCache = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, toCache).catch(() => {}));
            }
            return networkResponse;
          })
          .catch(() => cachedResponse);

        return cachedResponse || networkFetch;
      })
    );
  }
});



