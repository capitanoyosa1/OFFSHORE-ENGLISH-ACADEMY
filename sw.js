
const CACHE = 'oea-course-v6';

const MODULES = Array.from(
  { length: 16 },
  (_, i) => './course-data' + (i + 1) + '.js'
);

const CORE = [
  './',
  './index.html',
  './assessment-engine.js',
  './manifest.webmanifest',
  './assets/cover-ship.jpg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  ...MODULES
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(key => key !== CACHE)
            .map(key => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request)
      .then(cached => {
        if (cached) return cached;

        return fetch(event.request)
          .then(response => {
            if (response.ok) {
              const copy = response.clone();

              caches.open(CACHE)
                .then(cache => cache.put(event.request, copy));
            }

            return response;
          })
          .catch(() => caches.match('./index.html'));
      })
  );
});
