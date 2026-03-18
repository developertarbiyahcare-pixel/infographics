const CACHE_NAME = 'infographic-builder-v3-robust';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(urlsToCache);
      })
  );
  self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  // Network-First Strategy dengan dukungan CDN (CORS/Opaque)
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Validasi: Pastikan respons valid.
        // Kita izinkan status 0 (opaque/cors) agar script dari CDN (aistudiocdn, tailwind, dll) bisa dicache.
        if (!response || (response.status !== 200 && response.status !== 0)) {
          return response;
        }
        
        // Clone response karena stream hanya bisa dikonsumsi sekali
        const responseToCache = response.clone();
        
        // Caching logika
        caches.open(CACHE_NAME)
          .then((cache) => {
            // Jangan cache method POST atau request chrome-extension
            if (event.request.method === 'GET' && !event.request.url.startsWith('chrome-extension')) {
                cache.put(event.request, responseToCache);
            }
          });
          
        return response;
      })
      .catch(() => {
        // Jika offline, cari di cache
        return caches.match(event.request);
      })
  );
});

self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});