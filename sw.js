/* Service worker: después de la primera carga, la presentación funciona sin internet.
   - Precarga: páginas, motor, fuentes y todos los medios listados en media/disponibles.js.
   - HTML/JS/CSS: primero la red (para ver los cambios), si no hay red, la caché.
   - Medios: primero la caché. Los videos responden a peticiones con Range (206).
   Cuando tools/procesar-medios cambia media/disponibles.js, MEDIA_VERSION cambia,
   el navegador instala un service worker nuevo y se rehace la caché. */
self.window = self;
importScripts("media/disponibles.js");
const VERSION = "tapis-" + (self.MEDIA_VERSION || "0") + "-e6";
const CORE = [
  "./", "index.html", "presenter.html", "styles.css", "data.js", "app.js", "media/disponibles.js",
  "fonts/fonts.css", "fonts/fraunces-latin.woff2", "fonts/fraunces-latin-ext.woff2",
  "fonts/fraunces-italic-latin.woff2", "fonts/fraunces-italic-latin-ext.woff2",
  "fonts/outfit-latin.woff2", "fonts/outfit-latin-ext.woff2"
];
const MEDIA = (self.MEDIA_READY || []);

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(CORE);
    // medias one by one: a missing file must not break the install
    for (const m of MEDIA) { try { await c.add(m); } catch (_) {} }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

const isMedia = (url) => url.pathname.includes("/media/") && !url.pathname.endsWith("disponibles.js");

async function fromCacheOrNet(req) {
  const c = await caches.open(VERSION);
  const hit = await c.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok && res.status === 200) c.put(req, res.clone());
  return res;
}

async function networkFirst(req) {
  const c = await caches.open(VERSION);
  try {
    const res = await fetch(req);
    if (res.ok && res.status === 200) c.put(req, res.clone());
    return res;
  } catch (err) {
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    throw err;
  }
}

async function rangeResponse(req) {
  const url = req.url.split("#")[0];
  const c = await caches.open(VERSION);
  let full = await c.match(url, { ignoreSearch: true });
  if (!full) {
    const res = await fetch(url);
    if (!res.ok) return res;
    await c.put(url, res.clone());
    full = res;
  }
  const buf = await full.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get("range") || "");
  const size = buf.byteLength;
  let start = m && m[1] ? +m[1] : 0;
  let end = m && m[2] ? +m[2] : size - 1;
  if (m && !m[1] && m[2]) { start = Math.max(0, size - +m[2]); end = size - 1; }
  end = Math.min(end, size - 1);
  return new Response(buf.slice(start, end + 1), {
    status: 206, statusText: "Partial Content",
    headers: {
      "Content-Type": full.headers.get("Content-Type") || "video/mp4",
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes"
    }
  });
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Netlify injects /.netlify/scripts/hud into the HTML: offline, answer with an empty script
  if (url.pathname.startsWith("/.netlify/")) {
    e.respondWith(fetch(req).catch(() => new Response("", { headers: { "Content-Type": "application/javascript" } })));
    return;
  }
  if (req.headers.has("range")) { e.respondWith(rangeResponse(req)); return; }
  e.respondWith(isMedia(url) || url.pathname.includes("/fonts/") ? fromCacheOrNet(req) : networkFirst(req));
});
