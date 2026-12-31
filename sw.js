/* Офлайн-копія трекера. Після зміни файлів збільш номер версії. */
const V='tracker2027-v4',FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const FONT='https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&display=swap';
async function fonts(c){try{const r=await fetch(FONT);if(!r.ok)return;const css=await r.clone().text();await c.put(FONT,r);await c.addAll([...new Set(css.match(/https:\/\/fonts\.gstatic\.com[^)'"]+/g)||[])])}catch{/* без шрифту трекер працює із системним */}}
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));await fonts(c)}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tracker2027-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;
 e.respondWith(caches.open(V).then(async c=>await c.match(r,{ignoreSearch:r.mode=='navigate'})||(r.mode=='navigate'&&new URL(r.url).pathname==new URL(self.registration.scope).pathname?await c.match('index.html'):null)||fetch(r)))});
