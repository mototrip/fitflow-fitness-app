// Retire the previous FitFlow offline worker without affecting other GitHub Pages apps.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  await Promise.all((await caches.keys()).filter(key => key.startsWith('fitflow-')).map(key => caches.delete(key)));
  await self.clients.claim();
  await self.registration.unregister();
})()));
