// Service Worker for Market Anons Paneli PWA
const CACHE_VERSION = 'market-anons-v2';
const CACHE_FILES = [
  '/Plaka-Anons/',
  '/Plaka-Anons/index.html',
  '/Plaka-Anons/manifest.webmanifest',
  '/Plaka-Anons/icon-192.png',
  '/Plaka-Anons/icon-512.png',
  '/Plaka-Anons/icon-maskable.png',
  '/Plaka-Anons/apple-touch-icon.png'
];

// Install - cache files
self.addEventListener('install', (event) => {
  console.log('[SW] Installing...');
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => {
        console.log('[SW] Caching files');
        return cache.addAll(CACHE_FILES);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate - clean old caches
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating...');
  event.waitUntil(
    caches.keys()
      .then(keys => {
        return Promise.all(
          keys.filter(key => key !== CACHE_VERSION)
            .map(key => {
              console.log('[SW] Deleting old cache:', key);
              return caches.delete(key);
            })
        );
      })
      .then(() => self.clients.claim())
  );
});

// Fetch - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then(cached => {
        if (cached) {
          console.log('[SW] Serving from cache:', event.request.url);
          return cached;
        }
        
        console.log('[SW] Fetching from network:', event.request.url);
        return fetch(event.request)
          .then(response => {
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }
            
            const responseClone = response.clone();
            caches.open(CACHE_VERSION)
              .then(cache => cache.put(event.request, responseClone));
            
            return response;
          })
          .catch(() => {
            console.log('[SW] Fetch failed, returning offline');
            return new Response('Offline - cached content not available');
          });
      })
  );
});
