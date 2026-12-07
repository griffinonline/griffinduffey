/* Cleanup worker. The site used to register a service worker for a private
   trip page (removed 12/2026). Browsers that installed it keep checking this
   URL for updates, so this version clears its caches and unregisters itself. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
  })());
});
