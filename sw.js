const V='pathaka-v9',SHELL=['./','index.html','css/main.css','css/ambience.css','js/facts.js','js/chars-i18n.js','js/quiz-i18n.js','js/app.js','js/ambience.js','manifest.webmanifest','icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 // Google's TTS endpoint answers the Range header that <audio> always sends with 404. Fetch it ourselves without Range.
 if(u.hostname==='translate.google.com'&&u.pathname==='/translate_tts'){e.respondWith(fetch(u.href,{mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer'}));return;}
 if(r.method!=='GET'||u.origin!==location.origin||/\.pdf$/i.test(u.pathname)) return; // books are large: network only
 e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));});
