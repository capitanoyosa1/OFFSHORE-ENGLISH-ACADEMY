/* OFFSHORE ENGLISH ACADEMY — Service Worker
   Cache v22: existing app + optional JPG training scenes.
   Does not access or clear localStorage (progress, points, reviews or translations). */
const CACHE = "oea-course-v22-instructor-scenes";

const MODULES = Array.from(
  { length: 16 },
  (_, i) => "./course-data" + (i + 1) + ".js"
);

const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/cover-ship.jpg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./oea-update.js",
  "./assessment-engine.js",
  "./js/oea-scene-enhancer.js",
  "./assets/assistant-radio.png",
  "./assets/assistant-radio-speaking.png",
  "./assets/assistant-encouraging.png",
  "./assets/assistant-deck.png",
  "./assets/assistant-deck-explaining.png",
  "./assets/assistant-deck-listening.png",
  "./assets/assistant-engine.png",
  "./assets/assistant-engine-thinking.png",
  "./assets/assistant-platform.png",
  ...MODULES
];

const OPTIONAL_SCENES = [
  "./assets/bridge-navigation.jpg",
  "./assets/radio-vhf.jpg",
  "./assets/engine-room.jpg",
  "./assets/dp-operations.jpg",
  "./assets/deck-cargo.jpg",
  "./assets/safety-emergency.jpg",
  "./assets/offshore-platform.jpg",
  "./assets/listening-questions.jpg",
  "./assets/technical-explanation.jpg",
  "./assets/encouragement.jpg",
  "./assets/warning-risk.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE);
    // Scene images are optional: a missing JPG must not break app installation.
    await Promise.all(OPTIONAL_SCENES.map(async url => {
      try {
        const response = await fetch(url, { cache: "reload" });
        if (response && response.ok) await cache.put(url, response);
      } catch (_) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter(key => key.startsWith("oea-course-") && key !== CACHE)
        .map(key => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const requestURL = new URL(request.url);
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
      if (request.mode === "navigate") {
        const offlinePage = await caches.match("./index.html");
        if (offlinePage) return offlinePage;
      }
      return new Response("This resource is not available offline.", {
        status: 503,
        statusText: "Service Unavailable",
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  })());
});
