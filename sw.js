/* Per-file content-hash cache: fast offline/slow-network, only changed files re-fetch */
const MF = {
  "/": "3ddbf79380ed35a7",
  "/agent-context-md.html": "2f59a22313827c3f",
  "/agentseeai.html": "02ea11cbedd3fd4a",
  "/assets/bilal-about.webp": "b9442fe1d7a26f2e",
  "/assets/bilal-intro.webp": "755a87f9a875ae85",
  "/assets/hero-poster.webp": "6b89a5ce59ca86fd",
  "/assets/mobilebox.ico": "d45321d2df4037ba",
  "/assets/ss_camera.webp": "8980f1b9746739e6",
  "/assets/ss_home.webp": "c699c72858ebb155",
  "/assets/ss_playstore.webp": "cff79b74a7fba799",
  "/assets/ss_settings.webp": "9bf495a43d91fecf",
  "/cctv-detect-ai.html": "53dc0a35be6ef9aa",
  "/chessmind-local.html": "e9a0ae19fc112544",
  "/hyperboard-cloud.html": "7b3d2bef81b4d443",
  "/index.html": "3ddbf79380ed35a7",
  "/phoneboxai.html": "48b3cd686d145d6c"
};
const CACHE = 'pf-cache-v2';
const REL = 1;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    const urls = Object.keys(MF).map(p => p + '?v=' + MF[p]);
    await Promise.all(urls.map(u => c.add(new Request(u, {cache:'reload'})).catch(()=>{})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    const c = await caches.open(CACHE);
    const keep = new Set(Object.keys(MF).map(p => p + '?v=' + MF[p]));
    const all = await c.keys();
    await Promise.all(all.filter(r => !keep.has(new URL(r.url).pathname + new URL(r.url).search)).map(r => c.delete(r)));
    await self.clients.claim();
  })());
});

function versioned(url){
  let p = url.pathname;
  if(p === '/' || p === '') p = '/';
  const h = MF[p];
  return h ? p + '?v=' + h : null;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if(req.method !== 'GET') return;
  const url = new URL(req.url);
  if(url.origin !== self.location.origin) return; // external video/fonts: network
  const v = versioned(url);
  if(!v) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(v);
    if(hit) return hit;
    try {
      const res = await fetch(req);
      if(res && res.ok) c.put(v, res.clone());
      return res;
    } catch(err) {
      const fallback = await c.match(url.pathname);
      if(fallback) return fallback;
      throw err;
    }
  })());
});
