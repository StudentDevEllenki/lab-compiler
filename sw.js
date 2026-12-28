// Serves the student's own files to the preview panel in Web Project mode, so that
// links, forms and scripts work between pages as they would on a real website.
// index.html puts the files in the "lab-preview" cache each time Run is clicked.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

const PREVIEW = new URL("preview/", self.registration.scope).href;

self.addEventListener("fetch", e => {
  if (!e.request.url.startsWith(PREVIEW)) return;      // everything else loads as normal
  e.respondWith((async () => {
    const url = e.request.url.split(/[?#]/)[0];
    const hit = await (await caches.open("lab-preview")).match(url);
    if (hit) return hit;
    const name = decodeURIComponent(url.slice(PREVIEW.length).split("/").slice(1).join("/"));
    return new Response("There is no file called \"" + name + "\" in this project. " +
      "Check the spelling, and capital and small letters.",
      { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  })());
});
