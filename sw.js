// PASARGAD VI — service worker. Bump V on every release so phones pick up the new build.
const V = 'v29';
importScripts('https://storage.googleapis.com/workbox-cdn/releases/7.3.0/workbox-sw.js');
const { registerRoute } = workbox.routing;
const { NetworkFirst, CacheFirst } = workbox.strategies;
const PAGE = 'pv-page-' + V, ASSETS = 'pv-assets-' + V;
workbox.core.clientsClaim();
self.skipWaiting();
// Remove caches from older versions.
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('pv-') && k !== PAGE && k !== ASSETS).map(k => caches.delete(k))))
));
// Page: network first (new version when online), cached copy when offline.
registerRoute(({ request }) => request.mode === 'navigate', new NetworkFirst({ cacheName: PAGE, networkTimeoutSeconds: 8 }));
registerRoute(({ url }) => /\.(png|webmanifest|woff2?|js)$/.test(url.pathname) || url.origin !== location.origin, new CacheFirst({ cacheName: ASSETS }));
