const CACHE='ph-game-v4';
const ASSETS=["./", "index.html", "manifest.webmanifest", "icon.png", "apple-touch-icon.png", "assets/cancel.m4a", "assets/cloud-far.webp", "assets/cloud-front.webp", "assets/cloud-low.webp", "assets/cloud-mid.webp", "assets/console-nexgen.webp", "assets/crack.m4a", "assets/decide.m4a", "assets/dream-diamond.png", "assets/hand.webp", "assets/intro-boot.m4a", "assets/logo.webp", "assets/menu-theme.m4a", "assets/move.m4a", "assets/ph-logo.png", "assets/power-click.m4a", "assets/sky-bg.jpg", "assets/start.m4a", "assets/warning.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(url.pathname.endsWith('.m4a')) return; // audio direto da rede, sem interceptar
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
