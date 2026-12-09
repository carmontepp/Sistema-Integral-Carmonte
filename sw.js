// Permite instalar Carmonte como app en Android. No guarda nada en caché:
// la app siempre trae la versión más nueva y los datos siempre vienen del sistema.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
