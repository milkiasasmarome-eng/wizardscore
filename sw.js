/* Wizard Score: hält die App-Dateien für den Offline-Betrieb bereit.
   Einträge liegen nicht hier, sondern im Browser-Speicher der Seite.
   Bei jeder neuen Version VERSION erhöhen, dann räumt der Browser den alten Speicher auf. */
'use strict';
const VERSION = 'v58';
const CACHE = 'wizardscore-' + VERSION;
const DATEIEN = [
  './robots.txt',
  './stickers/wizard.webp',
  './stickers/wizard-sieg.webp',
  './stickers/gestaltenwandler.webp',
  './stickers/drache.webp',
  './stickers/fee-mit-drache.webp',
  './stickers/wolke.webp',
  './',
  './index.html',
  './stickers/bombe.webp',
  './stickers/fee-ohne-drache.webp',
  './stickers/hexe.webp',
  './stickers/jongleur.webp',
  './stickers/narr.webp',
  './stickers/vampir.webp',
  './stickers/werwolf.webp',
  './impressum.html',
  './datenschutz.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './fonts/outfit-latin-500-normal.woff2',
  './fonts/outfit-latin-700-normal.woff2',
  './fonts/inter-latin-400-normal.woff2',
  './fonts/inter-latin-600-normal.woff2',
  './fonts/outfit-latin-ext-500-normal.woff2',
  './fonts/outfit-latin-ext-700-normal.woff2',
  './fonts/inter-latin-ext-400-normal.woff2',
  './fonts/inter-latin-ext-600-normal.woff2',
  './fonts/inter-cyrillic-400-normal.woff2',
  './fonts/inter-cyrillic-600-normal.woff2'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(DATEIEN.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('wizardscore-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Zuerst aus dem Speicher antworten (schnell und offline), im Hintergrund die Datei auffrischen.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const treffer = await cache.match(req, { ignoreSearch: true });
    const netz = fetch(req)
      .then((res) => { if (res && res.ok && res.type === 'basic') cache.put(req, res.clone()); return res; })
      .catch(() => null);
    if (treffer) { e.waitUntil(netz); return treffer; }
    const res = (await netz) || (req.mode === 'navigate' ? await cache.match('./index.html') : null);
    return res || new Response('Offline und noch nicht gespeichert.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  })());
});
