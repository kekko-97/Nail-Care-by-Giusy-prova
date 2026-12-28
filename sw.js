// Riceve gli avvisi dell'agenda anche quando e' chiusa.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('push', e => { const m = e.data.json(); e.waitUntil(self.registration.showNotification(m.title, { body: m.body, tag: m.tag, icon: 'icona-192.png' })) });
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.matchAll({ type: 'window' }).then(l => { const w = l.find(c => c.url.includes('agenda')); return w ? w.focus() : clients.openWindow('agenda.html') })) });
