// Permet de jouer sans connexion. Réseau d'abord, copie locale en secours.
const CACHE = 'echo-v1';
const FICHIERS = ['./', 'index.html', 'manifest.json', 'icone-192.png', 'icone-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(reponse => {
        if (reponse.ok) {
          const copie = reponse.clone();
          caches.open(CACHE).then(c => c.put(e.request, copie));
        }
        return reponse;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
