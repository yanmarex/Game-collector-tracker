/* Service worker de Video Game Collector Tracker. VERSION se sustituye al empaquetar. */
const VERSION = '29af5aa726';
const CORE = 'gct-core-' + VERSION;
const IMG = 'gct-img';
const PRECACHE = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];
const IMG_MAX = 400;
const abs = u => new URL(u, self.registration.scope).pathname;
const OWN = new Set(PRECACHE.map(abs));
const PAGES = new Set(['./', './index.html'].map(abs));

self.addEventListener('install', e => {
  // La página es obligatoria: si no se puede guardar, la instalación falla y sigue la versión anterior.
  e.waitUntil(caches.open(CORE).then(async c => {
    await c.add(new Request('./index.html', {cache: 'reload'}));
    await Promise.allSettled(PRECACHE.filter(u => u !== './index.html').map(u => c.add(new Request(u, {cache: 'reload'}))));
  }));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('gct-core-') && k !== CORE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => { if(e.data === 'SKIP_WAITING') self.skipWaiting(); });

async function trimImages(cache){
  const keys = await cache.keys();
  for(let i = 0; i < keys.length - IMG_MAX; i++) await cache.delete(keys[i]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if(req.method !== 'GET') return;
  const url = new URL(req.url);

  if(url.origin === location.origin){
    // Solo los archivos de esta app: otras páginas o carpetas del mismo sitio no se tocan.
    if(!OWN.has(url.pathname)) return;
    const isPage = PAGES.has(url.pathname);
    e.respondWith((async () => {
      const cache = await caches.open(CORE);
      if(isPage){
        // Red primero (con tope de 4 s) para que una versión nueva llegue sin tocar nada; sin conexión, la copia guardada.
        try{
          const res = await Promise.race([
            fetch(req, {cache: 'no-cache'}),
            new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4000))
          ]);
          if(res && res.ok && res.type === 'basic'){ cache.put('./index.html', res.clone()); return res; }
        }catch(err){}
        const page = await cache.match('./index.html', {ignoreSearch: true}) || await cache.match('./', {ignoreSearch: true});
        if(page) return page;
        return fetch(req);
      }
      const hit = await cache.match(req, {ignoreSearch: true});
      if(hit) return hit;
      const res = await fetch(req);
      if(res && res.ok && res.type === 'basic') cache.put(req, res.clone());
      return res;
    })());
    return;
  }

  // Carátulas externas (RAWG): caché de imágenes, nunca respuestas opacas. La API no se intercepta.
  if(req.destination === 'image' && url.protocol === 'https:' && url.hostname === 'media.rawg.io'){
    e.respondWith((async () => {
      const cache = await caches.open(IMG);
      const hit = await cache.match(req.url);
      if(hit) return hit;
      try{
        const res = await fetch(req.url, {mode: 'cors', credentials: 'omit'});
        if(res && res.ok && res.type !== 'opaque'){ cache.put(req.url, res.clone()); trimImages(cache); }
        return res;
      }catch(err){ return fetch(req); }   // sin CORS: se carga como lo haría la página, sin guardarla
    })());
  }
});
