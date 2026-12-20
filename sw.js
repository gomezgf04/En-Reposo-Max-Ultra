var C='reposo-v7';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
// Primero la red (siempre la versión nueva); sin conexión, la copia guardada
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(function(c){
    return new Promise(function(ok){
      var t=setTimeout(function(){c.match(r,{ignoreSearch:true}).then(function(m){if(m)ok(m)})},4000);
      fetch(r,{cache:'no-store'}).then(function(res){clearTimeout(t);if(res&&res.ok)c.put(r,res.clone());ok(res)}).catch(function(){clearTimeout(t);c.match(r,{ignoreSearch:true}).then(function(m){ok(m||Response.error())})});
    });
  }));
});
