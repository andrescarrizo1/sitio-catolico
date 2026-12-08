// Service Worker para el Santo Rosario Interactivo y Coronilla (Scope: /rosario/)
const CACHE_VERSION = 'v2.0.0';
const PAGES_CACHE = `rosario-pages-${CACHE_VERSION}`;
const ASSETS_CACHE = `rosario-assets-${CACHE_VERSION}`;
const ACTIVE_CACHES = [PAGES_CACHE, ASSETS_CACHE];

const ROUTES_TO_PRECACHE = [
  '/rosario/',
  '/rosario/misterios-de-hoy/',
  '/rosario/como-rezar/',
  '/rosario/coronilla-divina-misericordia/',
  '/rosario/misterios-gozosos/',
  '/rosario/misterios-luminosos/',
  '/rosario/misterios-dolorosos/',
  '/rosario/misterios-gloriosos/',
];

const STATIC_ASSETS_TO_PRECACHE = [
  '/favicon.svg',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/fonts/plus-jakarta-sans-latin.woff2',
  '/fonts/cinzel-latin.woff2',
  '/fonts/lora-normal-latin.woff2',
  '/fonts/lora-italic-latin.woff2',
];

// Extrae todos los bundles /_astro/ referenciados en el HTML (href, src, component-url, renderer-url)
function extractAstroBundleUrls(html) {
  const urls = new Set();
  const matches = html.matchAll(/(\/_astro\/[a-zA-Z0-9._-]+\.(?:js|css|webp|jpg|png))/gi);
  for (const m of matches) {
    urls.add(m[1]);
  }
  return Array.from(urls);
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const pagesCache = await caches.open(PAGES_CACHE);
      const assetsCache = await caches.open(ASSETS_CACHE);

      // 1. Precachear assets estáticos base (fuentes, manifest, iconos)
      await Promise.allSettled(
        STATIC_ASSETS_TO_PRECACHE.map((url) => assetsCache.add(url))
      );

      // 2. Precachear rutas del Rosario y extraer sus bundles /_astro/ para soporte offline desde la primera visita
      const discoveredBundles = new Set();
      await Promise.allSettled(
        ROUTES_TO_PRECACHE.map(async (route) => {
          const response = await fetch(route, { cache: 'no-cache' });
          if (response && response.ok) {
            const clone = response.clone();
            await pagesCache.put(route, clone);
            const html = await response.text();
            for (const bundleUrl of extractAstroBundleUrls(html)) {
              discoveredBundles.add(bundleUrl);
            }
          }
        })
      );

      // 3. Precachear todos los bundles JS/CSS descubiertos y sus dependencias transitivas (.js)
      const queue = Array.from(discoveredBundles);
      const visited = new Set(queue);
      while (queue.length > 0) {
        const assetUrl = queue.shift();
        try {
          const res = await fetch(assetUrl, { cache: 'no-cache' });
          if (res && res.ok) {
            const clone = res.clone();
            await assetsCache.put(assetUrl, clone);
            if (assetUrl.endsWith('.js')) {
              const code = await res.text();
              const relImports = code.matchAll(/from\s*["']\.\/([a-zA-Z0-9._-]+\.js)["']/g);
              for (const imp of relImports) {
                const depUrl = `/_astro/${imp[1]}`;
                if (!visited.has(depUrl)) {
                  visited.add(depUrl);
                  queue.push(depUrl);
                }
              }
            }
          }
        } catch {
          // Continuar con el resto de assets
        }
      }

      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (!ACTIVE_CACHES.includes(key)) {
            return caches.delete(key);
          }
          return Promise.resolve();
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Solo interceptar mismo origen; nunca cachear APIs dinámicas
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  // 1. Assets inmutables hasheados (/ _astro/), fuentes e iconos: Cache-First con actualización de respaldo
  const isImmutableAsset =
    url.pathname.startsWith('/_astro/') ||
    url.pathname.startsWith('/fonts/') ||
    url.pathname.startsWith('/icons/') ||
    url.pathname === '/favicon.svg' ||
    url.pathname === '/manifest.json';

  if (isImmutableAsset) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const clone = networkResponse.clone();
            caches.open(ASSETS_CACHE).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        });
      })
    );
    return;
  }

  // 2. Páginas HTML del cluster /rosario/: Network-First con fallback a caché (ignorando query params como ?misterio=)
  if (url.pathname.startsWith('/rosario')) {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const clone = networkResponse.clone();
            caches.open(PAGES_CACHE).then((cache) => cache.put(url.pathname, clone));
          }
          return networkResponse;
        })
        .catch(async () => {
          const exactMatch = await caches.match(request, { ignoreSearch: true });
          if (exactMatch) return exactMatch;
          const pathMatch = await caches.match(url.pathname);
          if (pathMatch) return pathMatch;
          return caches.match('/rosario/');
        })
    );
  }
});
