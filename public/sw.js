// YSSCHOOL Service Worker (Network-First 내비게이션 + 해시 정적 자산 캐싱)
const CACHE_NAME = 'ysschool-cache-v3';
const MEDIA_EXT_RE = /\.(mp3|mp4|wav|webm|ogg|m4a)$/i;
const PRECACHE_URLS = [
  '/',
  '/morning',
  '/manifest.json',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/favicon.ico',
];

// 1. 설치 단계: 오프라인 폴백용 핵심 리소스 프리캐싱
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
      .catch((err) => {
        console.warn('[SW] Pre-caching failed:', err);
      })
  );
});

// 2. 활성화 단계: 구버전(v1 등) 캐시 즉시 제거
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME) {
              return caches.delete(cacheName);
            }
          })
        )
      )
      .then(() => self.clients.claim())
  );
});

// 3. 네트워크 요청 인터셉트
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // 동일 오리진 HTTP(S) 요청만 처리 (외부 CDN·유튜브·확장 프로그램 제외)
  if (!url.protocol.startsWith('http')) return;
  if (url.origin !== self.location.origin) return;

  // API, Next.js 내부 RSC/데이터 요청, 대용량 미디어·Range 요청은 항상 네트워크 직결
  if (
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/_next/data/') ||
    url.searchParams.has('_rsc') ||
    MEDIA_EXT_RE.test(url.pathname) ||
    event.request.headers.has('range') ||
    event.request.headers.get('RSC') === '1' ||
    event.request.headers.has('Next-Router-State-Tree')
  ) {
    return;
  }

  // HTML 페이지 이동: Network-First (최신 배포 즉시 반영 + 오프라인 시 캐시 폴백)
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        })
        .catch(async () => {
          const cached = await caches.match(event.request);
          if (cached) return cached;
          const fallback = await caches.match('/');
          return fallback || Response.error();
        })
    );
    return;
  }

  // 해시된 Next.js 정적 번들 및 아이콘: Cache-First
  if (
    url.pathname.startsWith('/_next/static/') ||
    url.pathname.startsWith('/icons/')
  ) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) return cachedResponse;
        return fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        });
      })
    );
    return;
  }

  // 그 외 동일 오리진 리소스: Network-First (최신 파일 유지 + 오프라인 폴백)
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(async () => {
        const cached = await caches.match(event.request);
        return cached || Response.error();
      })
  );
});
