const CACHE = 'ghep-hinh-30bd579d';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE)
  .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith('ghep-hinh-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
// dùng bản trong máy trước, có mạng thì tải bản mới để lần mở sau dùng
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const net = fetch(e.request);
  const saved = net.then(r => r.ok ? caches.open(CACHE).then(c => c.put(e.request, r.clone())) : null).catch(() => {});
  e.waitUntil(saved);
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || net.then(r => r.clone())));
});
