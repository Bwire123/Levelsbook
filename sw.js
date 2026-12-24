// Survey Assistant service worker. Change VERSION whenever you upload a new index.html.
const VERSION = "levelbook-v14";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png"];
const LIBS = [
  "https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js",
  "https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js",
  "https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.2/dist/jspdf.plugin.autotable.min.js"
];
self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(CORE);
    await Promise.all(LIBS.map(async u => { try { await c.put(u, await fetch(u, { mode: "no-cors" })); } catch (x) {} }));
  })());
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    if (r.mode === "navigate") {
      try { const n = await fetch(r); if (n && n.ok) c.put("./index.html", n.clone()); return n; }
      catch (x) { return (await c.match("./index.html")) || (await c.match("./")) || Response.error(); }
    }
    const hit = await c.match(r, { ignoreSearch: true });
    if (hit) return hit;
    try { const n = await fetch(r); if (n && (n.ok || n.type === "opaque")) c.put(r, n.clone()); return n; }
    catch (x) { return Response.error(); }
  })());
});
