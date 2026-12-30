const V='1.7.0-4e2597';
const OWN=self.registration.scope.endsWith('owner.html');
const C=(OWN?'mihwar-o-':'mihwar-a-')+V,X='mihwar-x';
const CORE=OWN?['owner.html','mot.js','sky.js','kur.js','owner.js','pdfv.js','icon-192.png']:['./','mot.js','sky.js','kur.js','app.js','fin.js','pdfv.js','read.js','ocr.js','ofis.js','manifest.webmanifest','icon-192.png'];
const TXT=/(\/|\.html|\.js)$/;
const EXT=/^https:\/\/(fonts\.googleapis\.com\/|fonts\.gstatic\.com\/|www\.gstatic\.com\/firebasejs\/|cdnjs\.cloudflare\.com\/ajax\/libs\/pdf\.js\/3\.11\.174\/|cdn\.jsdelivr\.net\/npm\/(tesseract\.js(-core)?@5\.1\.1|@tesseract\.js-data\/tur@1\.0\.0)\/)/;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(async u=>{
const r=await fetch(new Request(u,{cache:'reload'}));if(!r.ok)throw new Error(u);
if(TXT.test(u)&&!(await r.clone().text()).includes(V))throw new Error('version '+u);
await c.put(u,r)}))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==X&&(OWN?k.startsWith('mihwar-o-'):(k.startsWith('mihwar-')&&!k.startsWith('mihwar-o-')))).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
if(u.origin!==location.origin){if(EXT.test(q.url))e.respondWith(caches.open(X).then(async c=>{const h=await c.match(q);if(h)return h;const r=await fetch(q);if(r.ok)c.put(q,r.clone());return r}));return}
const p=u.pathname;
if(p.endsWith('/version.json')||p.endsWith('/sw.js'))return;
if(q.mode==='navigate'){const own=p.endsWith('/owner.html');
e.respondWith(caches.open(C).then(async c=>{const h=(await c.match(q,{ignoreSearch:true}))||(!OWN&&!own?await c.match('./'):null);if(h)return h;
const r=await fetch(q);if(r.ok&&OWN===own)c.put(OWN?'owner.html':'./',r.clone());return r}));return}
const v=u.searchParams.get('v');if(v&&v!==V)return;
e.respondWith(caches.open(C).then(async c=>{const h=await c.match(q,{ignoreSearch:true});if(h)return h;
const r=await fetch(q);
if(r.ok&&r.type==='basic'){if(/\.js$/.test(p)){if((await r.clone().text()).includes("'"+V+"'"))c.put(p.slice(p.lastIndexOf('/')+1),r.clone())}else c.put(q,r.clone())}
return r}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('./')))});
