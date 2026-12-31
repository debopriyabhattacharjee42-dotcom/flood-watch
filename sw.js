self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{const c=res.clone();if(res.ok)caches.open("fma").then(x=>x.put(r,c));return res}).catch(()=>caches.match(r)))});
