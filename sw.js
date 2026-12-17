/* AASHENEE — Flat-Root Service Worker (Zero Folders • Instant Offline + On-Demand Music Cache v4.8) */
const APP_VERSION = "aashenee-flat-v4.8";
const CACHE_NAME = "aashenee-cache-" + APP_VERSION;
const MUSIC_CACHE = "aashenee-music-cache-v1";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./dsm_seal.png",
  "./style.css",
  "./responsive.css",
  "./geo_data.js",
  "./other_subjects_data.js",
  "./exams_data.js",
  "./bilingual_dict.js",
  "./core_app.js",
  "./textbook_maps.js",
  "./projects_pack.js",
  "./cards_and_birthday.js",
  "./bilingual_engine.js",
  "./dual_voice.js",
  "./layout_dpi.js",
  "./computer_data.js",
  "./computer_course.js",
  "./study_spark.js",
  "./music_playlist.json",
  "./pwa_updater.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(CORE_ASSETS.map((u) => cache.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== MUSIC_CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // On-demand cache-first strategy for audio/MP3 tracks (fast & 100% offline after first play!)
  if (/\.(mp3|ogg|m4a|wav)$/i.test(url.pathname)) {
    event.respondWith(
      caches.open(MUSIC_CACHE).then((cache) =>
        cache.match(event.request).then((cached) => {
          if (cached) return cached;
          return fetch(event.request).then((netRes) => {
            if (netRes && netRes.status === 200) {
              cache.put(event.request, netRes.clone());
            }
            return netRes;
          });
        })
      )
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((netRes) => {
        if (netRes && netRes.status === 200) {
          const copy = netRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return netRes;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match("./index.html")))
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
