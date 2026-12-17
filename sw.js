const CACHE_NAME = 'greenhouse-effect-v1';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './audio/LineByLine_Part1_Lines1to4.mp3',
  './audio/LineByLine_Part2_Lines5to9.mp3',
  './audio/LineByLine_Part3_Lines10to15.mp3',
  './audio/LineByLine_Part4_Lines16to20.mp3',
  './audio/LineByLine_Part5_Lines21to28.mp3',
  './audio/Greenhouse_Effect_Part1_Author_and_Meaning.mp3',
  './audio/Greenhouse_Effect_Part2_Imagery_Symbols_Style.mp3',
  './audio/Greenhouse_Effect_Part3_QA_and_Summary.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request).then((response) => {
        return response;
      });
    })
  );
});