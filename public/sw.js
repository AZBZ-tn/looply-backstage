/* Service worker minimal — Backstage affiche des données live (revenus,
   comptes) : jamais de cache pour l'API, réseau systématique. Sert
   uniquement à satisfaire les critères d'installation PWA. */
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', () => {}); // toujours réseau, aucune interception
