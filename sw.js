/* OFFSHORE ENGLISH ACADEMY — Service Worker
   Cache v44: term images are revealed on demand; no auto-open modules or generic vocabulary visuals.
   Does not access or clear localStorage (progress, points, reviews or translations). */

const CACHE = "oea-course-v44-on-demand-term-visuals";

const MODULES = Array.from({ length: 16 }, (_, i) => "./course-data" + (i + 1) + ".js");
const CORE = [
  "./", "./index.html", "./manifest.webmanifest", "./assets/cover-ship.jpg",
  "./assets/icon-192.png", "./assets/icon-512.png", "./oea-update.js",
  "./assessment-engine.js", "./js/oea-scene-enhancer.js", "./js/oea-term-image-map.js", "./js/oea-visual-map.js",
  "./assets/assistant-radio.png", "./assets/assistant-radio-speaking.png",
  "./assets/assistant-encouraging.png", "./assets/assistant-deck.png",
  "./assets/assistant-deck-explaining.png", "./assets/assistant-deck-listening.png",
  "./assets/assistant-engine.png", "./assets/assistant-engine-thinking.png",
  "./assets/assistant-platform.png",
  "./assets/module-photos/01_bridge-communication.jpg",
  "./assets/module-photos/02_navigation-watch.jpg",
  "./assets/module-photos/03_safety-briefing.jpg",
  "./assets/module-photos/04_deck-inspection.jpg",
  "./assets/module-photos/05_cargo-operations.jpg",
  "./assets/module-photos/06_firefighting.jpg",
  "./assets/module-photos/07_engine-room.jpg",
  "./assets/module-photos/08_medical-emergency.jpg",
  "./assets/module-photos/09_offshore-vessel.jpg",
  "./assets/module-photos/10_radar-ecdis.jpg",
  "./assets/module-photos/11_deck-securing.jpg",
  "./assets/module-photos/12_platform-operations.jpg",
  "./assets/module-photos/13_team-leadership.jpg",
  "./assets/module-photos/14_lifesaving-equipment.jpg",
  "./assets/module-photos/15_engine-department.jpg",
  "./assets/module-photos/16_master-interview.jpg",
  "./assets/01_mesa_de_cartas.jpg",
  "./assets/02_controles_de_proa.jpg",
  "./assets/03_consola_dp.jpg",
  "./assets/04_socaire.jpg",
  "./assets/05_cubierta.jpg",
  "./assets/06_departamento_de_maquinas.jpg",
  "./assets/07_cocina.jpg",
  "./assets/08_instruccion_general_monitor.jpg",
  "./assets/terms/watch-merchant-bridge.jpg",
  "./assets/terms/underway-fast-giant.jpg",
  "./assets/terms/offshore-supply-vessel-harvey-condor.jpg",
  "./assets/terms/dp-vessel-hos-black-rock.jpg",
  "./assets/terms/maneuvering-c-rambler.jpg",
  "./assets/terms/entering-port-avery-island.jpg",
  "./assets/terms/alongside-fast-hauler-fast-tiger.jpg",
  "./assets/terms/crew-rank-officers.jpg",
  "./assets/terms/helm-order-merchant-freighter.jpg",
  "./assets/terms/rudder-angle-indicator-passenger-ship.jpg",
  "./assets/terms/engine-telegraph-photo.jpg",
  "./assets/terms/fire-main-photo.jpg",
  "./assets/terms/radar-overlay-bulk-carrier.jpg",
  "./assets/terms/radar-range-scale-merchant-tanker.jpg", ...MODULES
];
const OPTIONAL_SCENES = [
  "./assets/bridge-navigation.jpg", "./assets/radio-vhf.jpg",
  "./assets/engine-room.jpg", "./assets/dp-operations.jpg",
  "./assets/deck-cargo.jpg", "./assets/safety-emergency.jpg",
  "./assets/offshore-platform.jpg", "./assets/listening-questions.jpg",
  "./assets/technical-explanation.jpg", "./assets/encouragement.jpg"
];
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE);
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
    await Promise.all(keys.filter(key => key.startsWith("oea-course-") && key !== CACHE).map(key => caches.delete(key)));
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
        status: 503, statusText: "Service Unavailable",
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  })());
});
