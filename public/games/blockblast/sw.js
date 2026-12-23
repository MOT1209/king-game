/* Block Blast service worker — نطاقه مجلد اللعبة فقط.
 * استراتيجية network-first: الأحدث من الشبكة عند التوفر، والكاش بديلًا دون اتصال. */
const CACHE_NAME = 'block-blast-v3';
const APP_SHELL = [
    './',
    './index.html',
    './manifest.webmanifest',
    './style.css',
    './src/main.js',
    './src/board.js',
    './src/pieces.js',
    './src/scoring.js',
    './src/hint.js',
    './src/progression.js',
    './src/gameState.js',
    './src/storage.js',
    './src/audio.js',
    './src/ui/boardView.js',
    './src/ui/trayView.js',
    './src/ui/dragController.js',
    './assets/fonts/fonts.css',
    './assets/fonts/tajawal-400-arabic.woff2',
    './assets/fonts/tajawal-400-latin.woff2',
    './assets/fonts/tajawal-700-arabic.woff2',
    './assets/fonts/tajawal-700-latin.woff2',
    './assets/fonts/tajawal-900-arabic.woff2',
    './assets/fonts/tajawal-900-latin.woff2',
    './assets/icons/icon.svg',
    './assets/icons/icon-192.png',
    './assets/icons/icon-512.png',
    './assets/icons/icon-maskable-512.png',
    './assets/icons/icon-180.png'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(APP_SHELL))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    event.respondWith(
        fetch(request)
            .then(response => {
                const copy = response.clone();
                caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
                return response;
            })
            .catch(async () => {
                const cached = await caches.match(request, { ignoreSearch: true });
                if (cached) return cached;
                if (request.mode === 'navigate') {
                    const index = await caches.match('./index.html', { ignoreSearch: true });
                    if (index) return index;
                }
                return Response.error();
            })
    );
});
