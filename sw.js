/* OFFSHORE ENGLISH ACADEMY — Service Worker
   Cache v15: includes the virtual instructor script and all instructor images.
   Existing localStorage progress, points, reviews and translations are untouched.
*/
const CACHE = 'oea-course-v18-instructor-offline';

const MODULES = Array.from(
  { length: 16 },
  (_, i) => './course-data' + (i + 1) + '.js'
);

const INSTRUCTOR_IMAGES = [
  './assets/assistant-radio.png',
  './assets/assistant-radio-speaking.png',
  './assets/assistant-encouraging.png',
  './assets/assistant-deck.png',
  './assets/assistant-deck-explaining.png',
  './assets/assistant-deck-listening.png',
  './assets/assistant-engine.png',
  './assets/assistant-engine-thinking.png',
  './assets/assistant-platform.png'
];

const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/cover-ship.jpg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './oea-update.js',
  './assessment-engine.js',
  ...MODULES,
  ...INSTRUCTOR_IMAGES
];

self.addEventListener('install', event => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(CORE);
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      // Remove only older OEA caches; do not touch unrelated site caches.
      await Promise.all(
        keys
          .filter(key => key.startsWith('oea-course-') && key !== CACHE)
          .map(key => caches.delete(key))
      );

      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const requestURL = new URL(request.url);

  // External services (translation, LanguageTool, etc.) remain network-only.
  if (requestURL.origin !== self.location.origin) return;

  event.respondWith(
    (async () => {
      const cached = await caches.match(request);
      if (cached) return cached;

      try {
        const response = await fetch(request);

        if (response && response.ok) {
          const cache = await caches.open(CACHE);
          await cache.put(request, response.clone());
        }

        return response;
      } catch (error) {
        if (request.mode === 'navigate') {
          const offlinePage = await caches.match('./index.html');
          if (offlinePage) return offlinePage;
        }

        return new Response('This resource is not available offline.', {
          status: 503,
          statusText: 'Service Unavailable',
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      }
    })()
  );
});
