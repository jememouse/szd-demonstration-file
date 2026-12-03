const CACHE_NAME = 'nonstandard-mfg-deck-v16';
const PRECACHE_URLS = [
  '/',
  '/vendor/three.min.js',
  '/vendor/heyijiapack-logo.webp',
  '/vendor/qr-ppt.webp',
  '/vendor/qr-heyijiapack.webp',
  '/vendor/qr-wechat.webp',
  '/images/geo-seo-dashboard.webp',
  '/images/base-01-plaque.webp',
  '/images/expert-chu.webp',
  '/images/expert-wang.webp',
  '/images/expert-pu.webp',
  '/images/expert-chen.webp',
  '/images/expert-li.webp',
  '/images/director-yu.webp',
  '/images/base-05-center.webp',
  '/images/leader-wangjie.webp',
  '/images/partner-you.webp',
  '/images/partner-chen.webp',
  '/images/ai-design-01.webp',
  '/images/ai-design-02.webp',
  '/images/ai-design-03.webp',
  '/images/ai-design-04.webp',
  '/images/ai-design-05.webp',
  '/images/ai-design-06.webp',
  '/images/ai-design-07.webp',
  '/images/slide-01.webp',
  '/images/slide-02.webp',
  '/images/slide-03.webp',
  '/images/slide-04.webp',
  '/images/slide-05.webp',
  '/images/slide-06.webp',
  '/images/slide-07.webp',
  '/images/slide-08.webp',
  '/images/slide-09.webp',
  '/images/slide-10.webp',
  '/images/slide-11.webp',
  '/images/slide-12.webp',
  '/images/slide-13.webp',
  '/images/slide-14.webp',
  '/images/slide-15.webp',
  '/images/slide-16.webp',
  '/images/slide-17.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // 静态资源（图片、JS）：缓存优先，后台回源
  if (url.pathname.startsWith('/images/') || url.pathname.startsWith('/vendor/')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // HTML 主文档：网络优先，断网时回退缓存
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('/')))
  );
});
