const CACHE = "dream-drawer-beta-v7";
const ASSETS = [
  "./", "./index.html", "./app.css", "./app.js", "./cloud.js", "./config.js",
  "./manifest.webmanifest", "./privacy.html", "./delete-account.html",
  "./assets/icon-192.png", "./assets/icon-512.png", "./assets/icon-maskable-512.png"
];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS))));
self.addEventListener("activate", event => event.waitUntil(Promise.all([
  caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))),
  self.clients.claim()
])));
self.addEventListener("fetch", event => {
  if(event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if(url.origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).then(response => {
    const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));return response;
  }).catch(()=>caches.match(event.request)));
});
