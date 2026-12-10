/* OFFSHORE ENGLISH ACADEMY — Service Worker
   Cache v21: preserves course resources and adds the virtual-instructor assets.
   This file does not read, modify, or delete localStorage progress or reviews.
*/
'use strict';

const CACHE = 'oea-course-v21-instructor-scenes';

const MODULES = Array.from(
  { length: 16 },
  (_, i) => './course-data' + (i + 1) + '.js'
);

// Existing assistant artwork used by oea-update.js.
const ASSISTANT_IMAGES = [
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

// Optional JPG scenes uploaded for the virtual instructor.
// Missing optional images must not prevent the application from installing offline.
const INSTRUCTOR_SCENES = [
  './assets/bridge-navigation.jpg',
  './assets/radio-vhf.jpg',
  './assets/engine-room.jpg',
  './assets/dp-operations.jpg',
  './assets/deck-cargo.jpg',
  './assets/safety-emergency.jpg',
  './assets/offshore-platform.jpg',
  './assets/listening-questions.jpg',
  './assets/technical-explanation.jpg',
  './assets/warning-risk.jpg',
  './assets/encouragement.jpg'
];

const REQUIRED_CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/cover-ship.jpg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './oea-update.js',
  './assessment-engine.js',
  ...MODULES
];

const OPTIONAL_ASSETS = [
  ...ASSISTANT_IMAGES,
  ...INSTRUCTOR_SCENES,
  './js/oea-instructor.js'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);

    // Core files are required: fail installation if one is unavailable.
    await cache.addAll(REQUIRED_CORE);

    // Optional instructor files are cached individually; a missing image
    // cannot break the installation of the entire academy.
    await Promise.allSettled(
      OPTIONAL_ASSETS.map(async path => {
        try {
          const response = await fetch(path, { cache: 'reload' });
          if (response && response.ok) await cache.put(path, response);
        } catch (_) {
          // The app remains usable; this optional asset will load online later.
        }
      })
    );

    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter(key => key.startsWith('oea-course-') && key !== CACHE)
        .map(key => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const requestURL = new URL(request.url);
  // External services (translation, LanguageTool, etc.) remain network-only.
  if (requestURL.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (_) {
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
  })());
});
