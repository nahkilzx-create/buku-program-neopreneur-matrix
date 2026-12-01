const CACHE='nm-ebook-v7';
const CORE=["./", "index.html", "assets/style.css?v=5", "assets/app.js?v=5", "assets/text.js?v=5", "assets/favicon.png", "assets/venturex-128.png", "assets/venturex-256.png", "vendor/page-flip.browser.js", "vendor/qrcode.js", "manifest.webmanifest", "pages/sd/01.jpg", "pages/sd/02.jpg", "pages/sd/03.jpg", "pages/sd/04.jpg", "pages/sd/05.jpg", "pages/sd/06.jpg", "pages/sd/07.jpg", "pages/sd/08.jpg", "pages/sd/09.jpg", "pages/sd/10.jpg", "pages/sd/11.jpg", "pages/sd/12.jpg", "pages/sd/13.jpg", "pages/sd/14.jpg", "pages/sd/15.jpg", "pages/sd/16.jpg", "pages/sd/17.jpg", "pages/sd/18.jpg", "pages/sd/19.jpg", "pages/sd/20.jpg", "pages/sd/21.jpg", "pages/sd/22.jpg", "pages/sd/23.jpg", "pages/sd/24.jpg", "pages/thumb/01.jpg", "pages/thumb/02.jpg", "pages/thumb/03.jpg", "pages/thumb/04.jpg", "pages/thumb/05.jpg", "pages/thumb/06.jpg", "pages/thumb/07.jpg", "pages/thumb/08.jpg", "pages/thumb/09.jpg", "pages/thumb/10.jpg", "pages/thumb/11.jpg", "pages/thumb/12.jpg", "pages/thumb/13.jpg", "pages/thumb/14.jpg", "pages/thumb/15.jpg", "pages/thumb/16.jpg", "pages/thumb/17.jpg", "pages/thumb/18.jpg", "pages/thumb/19.jpg", "pages/thumb/20.jpg", "pages/thumb/21.jpg", "pages/thumb/22.jpg", "pages/thumb/23.jpg", "pages/thumb/24.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url); if(u.origin!==location.origin) return;
  if(u.pathname.endsWith('.pdf')) return;
  if(r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/')){
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res;}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));}return res;})));
});
