// The app moved to a new address. This file replaces the old offline service worker at the old address:
// it deletes only the old app's caches (other apps on this origin are untouched), unregisters itself
// and reloads open pages, which then load the redirect page from the network.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const scope = self.registration.scope;
      const names = await caches.keys();
      await Promise.all(names.filter((n) => n.includes(scope)).map((n) => caches.delete(n)));
      await self.registration.unregister();
      const pages = await self.clients.matchAll({ type: 'window' });
      await Promise.all(pages.map((p) => p.navigate(p.url).catch(() => undefined)));
    })(),
  );
});
