const files=["./1200.png","./16.png","./180.png","./192.png","./32.png","./512.png","./about.html","./aossie-logo.svg","./index.html","./info.css","./logo.svg","./manifest.webmanifest","./privacy.html","./robots.txt","./sitemap.xml","./terms.html","./_app/version.json","./_app/immutable/assets/2.BnQou0rc.css","./_app/immutable/assets/index.Dth2wg2e.js","./_app/immutable/assets/inter-cyrillic-ext-wght-normal.BG0jYTdU.woff2","./_app/immutable/assets/inter-cyrillic-wght-normal.D0yUc97B.woff2","./_app/immutable/assets/inter-extra-wght-normal.DV7v7bcN.woff2","./_app/immutable/assets/inter-greek-ext-wght-normal.C3crNfvN.woff2","./_app/immutable/assets/inter-greek-wght-normal.BtSaepdR.woff2","./_app/immutable/assets/inter-latin-ext-wght-normal.DZcvxkTI.woff2","./_app/immutable/assets/inter-latin-wght-normal.CYcOjjCb.woff2","./_app/immutable/assets/inter-vietnamese-wght-normal.BnELliOh.woff2","./_app/immutable/chunks/BLXQ4ufn.js","./_app/immutable/chunks/Beqi9dRN.js","./_app/immutable/chunks/BlJSeRmU.js","./_app/immutable/chunks/CJtH5O_Z.js","./_app/immutable/chunks/C_xEbsBV.js","./_app/immutable/chunks/D5n7nwPH.js","./_app/immutable/chunks/L8-iJ2PA.js","./_app/immutable/chunks/Tajvzt7p.js","./_app/immutable/entry/app.9ylnw-1V.js","./_app/immutable/entry/payload.DSmR2FwN.js","./_app/immutable/entry/start.PhXWOXcv.js","./_app/immutable/nodes/0.DHAQhFjI.js","./_app/immutable/nodes/1.CIAvhgZf.js","./_app/immutable/nodes/2.CaSdI5ar.js","./_app/immutable/workers/layout.worker-BAb_moSm.js","./_app/immutable/workers/parser.worker-dTcBzzOZ.js","./_app/immutable/workers/retrieval.worker-KRoLRtb7.js","./_app/immutable/workers/chunks/CRI8TgJl.js"],version=1798793343346;
const prefix='repoatlas:'+self.registration.scope+':'
const name=prefix+version
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==name)await caches.delete(k)
await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
const url=new URL(e.request.url)
if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
const key=e.request.mode==='navigate'&&url.pathname===new URL(self.registration.scope).pathname?'./index.html':e.request
e.respondWith(caches.open(name).then(async c=>(await c.match(key,{ignoreVary:true}))||fetch(e.request)))
})
