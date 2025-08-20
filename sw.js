const CACHE_NAME = 'trade-analyst-ai-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/index.tsx',
  '/favicon.svg',
  'https://cdn.tailwindcss.com'
];

// Install event: open a cache and add the app shell files.
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache and caching app shell');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event: serve from cache first, then fall back to network.
self.addEventListener('fetch', event => {
  // We only want to handle GET requests.
  if (event.request.method !== 'GET') {
    return;
  }
  
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
        // Try to get the response from the cache.
        const cachedResponse = await cache.match(event.request);
        // If we have a cached response, return it.
        if (cachedResponse) {
            return cachedResponse;
        }

        // If it's not in the cache, fetch it from the network.
        try {
            const networkResponse = await fetch(event.request);
            // For our own resources (same origin), put the response in the cache.
            if (event.request.url.startsWith(self.location.origin) && !event.request.url.includes('esm.sh')) {
                 cache.put(event.request, networkResponse.clone());
            }
            return networkResponse;
        } catch (error) {
            console.error('Fetching failed:', error);
            // You could return a custom offline page here if you had one.
            throw error;
        }
    })
  );
});

// Activate event: clean up old caches.
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
