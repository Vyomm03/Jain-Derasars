const CACHE_NAME = "derasar-yatra-v3";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/styles.css",
  "./assets/route8-shortcut.png",
  "./js/main.js",
  "./js/data/config.js",
  "./js/data/i18n.js",
  "./js/data/routes.js",
  "./js/data/temples.js",
  "./js/data/tirthankars.js",
  "./js/lib/geo.js",
  "./js/lib/maps.js",
  "./js/lib/share.js",
  "./js/lib/storage.js",
  "./js/ui/controls.js",
  "./js/ui/customBuilder.js",
  "./js/ui/dom.js",
  "./js/ui/filterSheet.js",
  "./js/ui/icons.js",
  "./js/ui/routeCard.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(cached => {
      const network = fetch(event.request)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
