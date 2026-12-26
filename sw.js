// Offline support for the hosted site. Online: always loads the newest version and saves a copy.
// Offline or slow: uses the saved copy. No need to edit this file when index.html changes.
const CACHE = "kpls-offline-v1";
const FILES = ["./", "manifest.webmanifest", "apple-touch-icon.png", "icon-192.png", "icon-512.png"];
const PAGE = new URL("./", self.location).href;
const TIMEOUT_MS = 4000;

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  // Other projects can share this web address, so only remove this app's own old copies
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("kpls-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || !url.href.startsWith(PAGE)) return;

  const path = url.href.split(/[?#]/)[0];
  const isPage = path === PAGE || path === PAGE + "index.html";
  if (!isPage && !FILES.some((f) => new URL(f, PAGE).href === path)) return;
  const key = isPage ? PAGE : path;

  const fromNetwork = fetch(key, { cache: "no-cache" }).then(async (res) => {
    if (!res.ok || res.redirected) throw new Error("bad response");
    const cache = await caches.open(CACHE);
    await cache.put(key, res.clone());
    return res;
  });
  e.waitUntil(fromNetwork.catch(() => {}));

  e.respondWith((async () => {
    const saved = await (await caches.open(CACHE)).match(key);
    if (!saved) return fromNetwork;
    const timeout = new Promise((resolve) => setTimeout(resolve, TIMEOUT_MS, saved));
    return Promise.race([fromNetwork.catch(() => saved), timeout]);
  })());
});
