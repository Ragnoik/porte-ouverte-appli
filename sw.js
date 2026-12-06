// Service worker de l'appli La Porte Ouverte : tout est gardé sur le téléphone pour jouer sans réseau.
const VERSION='porte-751a899623';
const FICHIERS=["./", "./appli.js", "./brumeuil/atlas-de-brumeuil.html", "./brumeuil/brumeneuve.html", "./brumeuil/bureau-des-objets-perdus.html", "./brumeuil/contes-de-la-porte-ouverte.html", "./brumeuil/elections-des-toits.html", "./brumeuil/grimoire-de-la-boulangerie.html", "./brumeuil/la-remontee-de-la-lente.html", "./brumeuil/les-attrapeurs-de-cauchemars.html", "./brumeuil/les-cloches-d-augustin.html", "./brumeuil/metier-des-tisserandes.html", "./brumeuil/minute-et-les-horloges-sauvages.html", "./brumeuil/radio-brumeuil.html", "./brumeuil/reussite-du-veilleur.html", "./brumeuil/theatre-des-ombres.html", "./brumeuil/veilleur-de-minuit.html", "./icones/apple-touch-icon.png", "./icones/favicon.png", "./icones/icone-192.png", "./icones/icone-512.png", "./icones/icone-maskable-192.png", "./icones/icone-maskable-512.png", "./index.html", "./la-porte-ouverte.html", "./manifest.webmanifest", "./premiere-nuit/bulles-de-savon.html", "./premiere-nuit/carillon-de-minuit.html", "./premiere-nuit/carnet-de-nuit.html", "./premiere-nuit/ciel-de-paris.html", "./premiere-nuit/feu-de-camp.html", "./premiere-nuit/fourmiliere.html", "./premiere-nuit/galerie-de-minuit.html", "./premiere-nuit/guerre-des-lichens.html", "./premiere-nuit/herbier-de-minuit.html", "./premiere-nuit/iles-imaginaires.html", "./premiere-nuit/jardin-de-sable.html", "./premiere-nuit/la-derniere-rame.html", "./premiere-nuit/lanterne-du-marais.html", "./premiere-nuit/musique-de-minuit.html", "./premiere-nuit/rosace.html", "./premiere-nuit/tout-le-monde-au-lit.html", "./premiere-nuit/vague-de-pendules.html"];
const POLICES='porte-polices';
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FICHIERS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!==POLICES).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.origin===location.origin){
  e.respondWith(caches.open(VERSION).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>r.mode==='navigate'?c.match('./la-porte-ouverte.html'):Response.error()))));
  return;
 }
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
  e.respondWith(caches.open(POLICES).then(c=>c.match(r).then(hit=>{
   const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>hit);
   return hit||net;
  })));
 }
});
