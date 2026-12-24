'use strict';
// Static, source-verified city covers; new cities use a bounded, city-centre-only lookup.
// No GPS coordinates are sent to the photo provider.
const coverTexts={
 it:['Foto della città non disponibile','Copertina: ','Foto e licenza'],
 en:['No verified city photo available','Cover: ','Photo and licence'],
 de:['Kein verifiziertes Stadtfoto verfügbar','Stadtfoto: ','Foto und Lizenz'],
 es:['No hay foto verificada de la ciudad','Portada: ','Foto y licencia'],
 fr:['Aucune photo vérifiée de la ville','Couverture : ','Photo et licence']
};
for(const [l,c] of Object.entries(coverTexts)){TEXT[l].noCover=c[0];TEXT[l].coverSubject=c[1];TEXT[l].coverCredit=c[2]}
for(const [l,c] of Object.entries({it:'Guida in linea',en:'Online guide',de:'Online-Hilfe',es:'Guía en línea',fr:'Guide en ligne'}))TEXT[l].onlineGuide=c;
const cityCoverCatalog=fetch('/city-covers.json?v=16').then(r=>r.ok?r.json():{}).catch(()=>({}));
const cityCoverSession=new Map();
function coverNorm(value){return String(value??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim()}
function coverDistance(a,b){const k=Math.PI/180;return 6371*2*Math.asin(Math.min(1,Math.sqrt(Math.sin((a[0]-b[0])*k/2)**2+Math.cos(a[0]*k)*Math.cos(b[0]*k)*Math.sin((a[1]-b[1])*k/2)**2)))}
function validCover(r){try{let photo=new URL(r.photo),source=new URL(r.attribution.fileUrl);return r.found&&photo.protocol==='https:'&&['upload.wikimedia.org','thumb.wikimedia.org'].includes(photo.hostname)&&source.protocol==='https:'&&source.hostname==='commons.wikimedia.org'&&!!r.attribution.license&&!!r.attribution.artist&&!!r.title}catch{return false}}
function localCityCover(data,c){let aliases=[c[0],...String(c[6]||'').split(',')].map(coverNorm);for(let n of aliases){let r=data[n+'|'+c[1]];if(validCover(r)&&Number.isFinite(r.lat)&&Number.isFinite(r.lon)&&coverDistance([c[2],c[3]],[r.lat,r.lon])<=10)return r}
return null}
async function resolveCityCover(c){const index=await cityCoverCatalog;const found=localCityCover(index,c);if(found)return found;let key=c.slice(0,4).join('|');if(cityCoverSession.has(key))return cityCoverSession.get(key);let promise=(async()=>{try{let res=await fetch('/api/city-photo?'+new URLSearchParams({name:c[0],center:c[2]+','+c[3]}),{signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(14000):undefined});if(!res.ok)throw Error('photo provider');let r=await res.json();if(r.temporary)cityCoverSession.delete(key);return validCover(r)?r:null}catch{return null}})();cityCoverSession.set(key,promise);if(cityCoverSession.size>100)cityCoverSession.delete(cityCoverSession.keys().next().value);return promise}
function preloadCover(url){return new Promise(resolve=>{let img=new Image(),timer=setTimeout(()=>resolve(false),14000);img.onload=()=>{clearTimeout(timer);resolve(true)};img.onerror=()=>{clearTimeout(timer);resolve(false)};img.src=url})}
