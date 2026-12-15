const CACHE_NAME = 'aashenee-v4-2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './style.css',
  './responsive.css',
  './core_app.js',
  './bilingual_dict.js',
  './bilingual_engine.js',
  './cards_and_birthday.js',
  './dual_voice.js',
  './exams_data.js',
  './geo_data.js',
  './layout_dpi.js',
  './other_subjects_data.js',
  './pwa_updater.js',
  './textbook_maps.js',
  './doc_vault.js',
  './dsm_seal.png',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        ASSETS.map((url) =>
          cache.add(url).catch(() => null)
        )
      )
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
