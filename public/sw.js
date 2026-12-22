// Auth-Safe Service Worker cho PHYSILAB & PHYSICHOOT 11
// Chỉ cache các tài nguyên công khai (CSS, âm thanh, manifest, icon, pwa-client).
// Tuyệt đối KHÔNG cache /api/*, WebSocket, trang HTML bảo vệ hay file JS ngân hàng đề.

const CACHE_NAME = 'vl11-shell-v2';
const PUBLIC_SHELL = [
  '/styles.css',
  '/study.css',
  '/sound.js',
  '/manifest.json',
  '/pwa-client.js',
  '/icon-192.png',
  '/icon-512.png'
];
const PUBLIC_SHELL_SET = new Set(PUBLIC_SHELL);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PUBLIC_SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }

  // Bỏ qua origin khác, API, WebSocket và mọi trang/JS bảo vệ
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;
  if (!PUBLIC_SHELL_SET.has(url.pathname)) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(req);
      const networkPromise = fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            cache.put(req, res.clone());
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkPromise;
    })
  );
});
