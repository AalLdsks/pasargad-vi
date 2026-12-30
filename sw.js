importScripts('https://storage.googleapis.com/workbox-cdn/releases/7.3.0/workbox-sw.js');
const { registerRoute } = workbox.routing;
const { StaleWhileRevalidate, CacheFirst } = workbox.strategies;
workbox.core.clientsClaim();
self.skipWaiting();
registerRoute(({ request }) => request.mode === 'navigate', new StaleWhileRevalidate({ cacheName: 'pv-page' }));
registerRoute(({ url }) => /\.(png|webmanifest|woff2?|js)$/.test(url.pathname) || url.origin !== location.origin, new CacheFirst({ cacheName: 'pv-assets' }));
