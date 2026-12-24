const UA='CityVia/1.7.4 (https://cityvia.roberto-dacaprile.chatgpt.site/)';
class InputError extends Error{}
const langs=new Set(['it','en','de','es','fr']);
const reply=(obj,status=200,cache='no-store')=>new Response(JSON.stringify(obj),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':cache,'X-Content-Type-Options':'nosniff'}});
function coord(s){const parts=String(s||'').split(',');if(parts.length!==2||parts.some(x=>!x.trim()))throw new InputError('Invalid coordinates');const a=parts.map(Number);if(a.length!==2||a.some(x=>!Number.isFinite(x))||a[0]<24||a[0]>82||a[1]<-32||a[1]>65)throw new InputError('Invalid Europe coordinates');return a.map(x=>+x.toFixed(5))}
function cleanText(x,max=500){return String(x||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').slice(0,max)}
async function upstream(url,options={},timeout=18000){let ctl=new AbortController();let timer=setTimeout(()=>ctl.abort(),timeout);try{const r=await fetch(url,{...options,signal:ctl.signal,headers:{'User-Agent':UA,'Accept':'application/json',...options.headers}});if(!r.ok)throw Error('Provider '+r.status); return await r.json()}finally{clearTimeout(timer)}}
const queryKind={sights:'nwr(around:R,LAT,LON)[tourism~"^(attraction|museum|gallery|viewpoint|artwork)$"][name];nwr(around:R,LAT,LON)[historic~"^(castle|monument|memorial|archaeological_site|ruins|fort|city_gate)$"][name];',things:'nwr(around:R,LAT,LON)[leisure~"^(park|garden|nature_reserve|playground)$"][name];nwr(around:R,LAT,LON)[amenity~"^(marketplace|theatre|cinema|arts_centre)$"][name];nwr(around:R,LAT,LON)[tourism~"^(viewpoint|zoo|aquarium|theme_park)$"][name];',eat:'nwr(around:R,LAT,LON)[amenity~"^(restaurant|fast_food|cafe|food_court)$"][name];',hotels:'nwr(around:R,LAT,LON)[tourism~"^(hotel|hostel|guest_house|motel|apartment)$"][name];',parking:'nwr(around:R,LAT,LON)[amenity=parking];',mobility:'nwr(around:R,LAT,LON)[tourism=information][name];nwr(around:R,LAT,LON)[amenity~"^(bus_station|ferry_terminal|police|hospital)$"][name];nwr(around:R,LAT,LON)[railway~"^(station|halt)$"][name];'};
async function fetchPlaces(u){let [lat,lon]=coord(u.searchParams.get('center'));let cat=u.searchParams.get('cat');if(!Object.hasOwn(queryKind,cat))throw new InputError('Invalid category');let r=cat==='sights'||cat==='things'?3200:2200;let q='[out:json][timeout:16];('+queryKind[cat].replaceAll('LAT',lat).replaceAll('LON',lon).replaceAll('R',r)+');out center 120;';let raw=await upstream('https://overpass.private.coffee/api/interpreter?'+new URLSearchParams({data:q}),{},17000);if(!Array.isArray(raw.elements))throw Error('Missing POI data');
 let dist=(p)=>Math.hypot((p.lat-lat)*111,(p.lon-lon)*111*Math.cos(lat*Math.PI/180));
 let p=(raw.elements||[]).map(el=>{let t=el.tags||{},pos=el.center||el;let name=t.name||t['name:it']||t['name:en']||(cat==='parking'?t.operator||t.parking||'Parking':null);if(!name||!Number.isFinite(pos.lat)||!Number.isFinite(pos.lon))return null;if(t.access==='private'||t.access==='no')return null;return {id:el.type+'/'+el.id,name,lat:pos.lat,lon:pos.lon,kind:t.tourism||t.historic||t.leisure||t.amenity||t.railway,website:t.website||t['contact:website']||'',phone:t.phone||t['contact:phone']||'',email:t.email||t['contact:email']||'',address:[t['addr:street'],t['addr:housenumber']].filter(Boolean).join(' '),wheelchair:t.wheelchair||'',fee:t.fee||'',charge:t.charge||'',price:t.price||t['price:range']||'',cuisine:t.cuisine||'',hours:t.opening_hours||'',capacity:t.capacity||'',disabledSpaces:t['capacity:disabled']||'',osm:'https://www.openstreetmap.org/'+el.type+'/'+el.id, dataDate:raw.osm3s?.timestamp_osm_base?.slice(0,10)||'',description:t.description||'',check:'check'} }).filter(Boolean).sort((a,b)=>dist(a)-dist(b));let seen=new Set();p=p.filter(x=>{let k=x.name.toLowerCase()+'|'+x.lat.toFixed(4)+'|'+x.lon.toFixed(4);if(seen.has(k))return false;seen.add(k);return true});return {places:p.slice(0,55),source:'OpenStreetMap / Overpass',updated:raw.osm3s?.timestamp_osm_base||null}}
// Explicit requests only; bounded cache, no automated retries. Per instance, not a distributed quota.
const placeMemo=new Map();let nextPlaceRequest=0,placeBackoff=0,placeInFlight=null;
async function places(u){const c=coord(u.searchParams.get('center')),cat=u.searchParams.get('cat');if(!Object.hasOwn(queryKind,cat))throw new InputError('Invalid category');const key=c.join(',')+'|'+cat,now=Date.now(),saved=placeMemo.get(key);if(saved&&now<saved.exp)return saved.value;if(placeInFlight?.key===key)return placeInFlight.promise;if(placeInFlight||now<nextPlaceRequest||now<placeBackoff)throw Error('Place service busy; retry manually');nextPlaceRequest=now+12000;const promise=fetchPlaces(u).then(value=>{placeMemo.set(key,{value,exp:Date.now()+3600000});if(placeMemo.size>100)placeMemo.delete(placeMemo.keys().next().value);return value}).catch(e=>{placeBackoff=Date.now()+60000;throw e;}).finally(()=>{placeInFlight=null});placeInFlight={key,promise};return promise;}
let ratesMemo=null,ratesPending=null;
async function rates(){if(ratesMemo&&Date.now()<ratesMemo.exp)return ratesMemo.value;if(ratesPending)return ratesPending;ratesPending=upstream('https://api.frankfurter.dev/v2/rates?base=EUR&quotes=GBP,CZK,HUF,PLN,RON,SEK,DKK,NOK,CHF,ISK,BAM,RSD,MKD,ALL,TRY,UAH,BYN,RUB,MDL,GEL,AMD,AZN',{},10000).then(value=>{if(!Array.isArray(value)||!value.length)throw Error('Missing FX data');ratesMemo={value,exp:Date.now()+300000};return value}).finally(()=>{ratesPending=null});return ratesPending;}
// The public service is volunteer-run. Only explicit journey requests; no retries or background polling.
// Conservative per-worker-instance cap (not a globally distributed quota).
let transitDay='',transitCount=0,nextTransitRequest=0;
function transitResult(raw,time){
 const requested=Date.parse(time),latest=requested+6*3600000;
 const valid=i=>{const start=Date.parse(i.startTime),end=Date.parse(i.endTime);return Number.isFinite(i.duration)&&i.duration>=0&&start>=requested&&start<=latest&&end>=start&&end<=requested+24*3600000&&Array.isArray(i.legs)&&i.legs.some(l=>l.mode&&l.mode!=='WALK')&&i.legs.every(l=>l.from&&l.to&&Number.isFinite(l.duration)&&l.duration>=0)};
 const itineraries=(Array.isArray(raw?.itineraries)?raw.itineraries:[]).filter(valid).slice(0,3).map(i=>({duration:i.duration,startTime:i.startTime,endTime:i.endTime,transfers:i.transfers,fares:i.fares||i.fare||null,legs:i.legs.map(l=>({mode:cleanText(l.mode,50),from:l.from,to:l.to,duration:l.duration,distance:Number(l.distance)||0,route:cleanText(l.routeShortName||l.displayName||l.routeLongName||'',150),agency:cleanText(l.agencyName||l.agency?.name||l.agency||'',150),headsign:cleanText(l.headsign||'',150),realTime:l.realTime===true,geometry:l.legGeometry||null,steps:(Array.isArray(l.steps)?l.steps:[]).slice(0,80).map(s=>({streetName:cleanText(s.streetName||'',200),relativeDirection:cleanText(s.relativeDirection||'',100),distance:Number(s.distance)||0}))}))}));
 return {source:'Transitous',external:itineraries.length===0,itineraries};
}
async function publicTransit(a,b,time){
 const now=Date.now(),requested=Date.parse(time),today=new Date(now).toISOString().slice(0,10);
 if(requested<now-120000||requested>now+7*86400000||Math.hypot(a[0]-b[0],a[1]-b[1])<.00005)return {source:'Transitous',external:true,itineraries:[]};
 if(transitDay!==today){transitCount=0;transitDay=today}
 if(now<nextTransitRequest||transitCount>=60)return {source:'Transitous',external:true,itineraries:[]};
 transitCount++;nextTransitRequest=now+12000;
 const query=new URLSearchParams({fromPlace:a.join(','),toPlace:b.join(','),time,numItineraries:'3',detailedLegs:'true',transitModes:'TRANSIT',directModes:'',withFares:'true'});
 return transitResult(await upstream('https://api.transitous.org/api/v5/plan?'+query,{},18000),time);
}
let nextStreetRequest=0;
function streetStep(s){let m=s.maneuver||{};return {streetName:cleanText(s.name||s.ref||'',200),relativeDirection:cleanText([m.type,m.modifier].filter(Boolean).join(':'),100),distance:Number(s.distance)||0}}
function streetResult(raw,a,b,mode,time){if(raw?.code!=='Ok'||!Array.isArray(raw.routes))return {source:'OSRM / OpenStreetMap',itineraries:[]};let start=new Date(time).toISOString();return {source:'OSRM / OpenStreetMap',estimated:true,itineraries:raw.routes.slice(0,1).filter(r=>Number.isFinite(r.duration)&&r.duration>=0&&Number.isFinite(r.distance)&&typeof r.geometry==='string').map(r=>{let end=new Date(Date.parse(time)+r.duration*1000).toISOString();return {duration:r.duration,startTime:start,endTime:end,transfers:0,fares:null,legs:[{mode,from:{name:'START',lat:a[0],lon:a[1],departure:start},to:{name:'END',lat:b[0],lon:b[1],arrival:end},duration:r.duration,distance:r.distance,geometry:{points:r.geometry,precision:6},realTime:false,steps:(r.legs||[]).flatMap(l=>l.steps||[]).slice(0,100).map(streetStep)}]}})}}
async function route(u){let a=coord(u.searchParams.get('from')), b=coord(u.searchParams.get('to'));if(Math.hypot(a[0]-b[0],a[1]-b[1])>5)throw new InputError('Use city-scale routing');let mode=u.searchParams.get('mode');if(!['WALK','CAR','TRANSIT'].includes(mode))throw new InputError('Invalid mode');let time=u.searchParams.get('time')||new Date().toISOString();if(!Number.isFinite(Date.parse(time)))throw new InputError('Invalid time');
 if(mode==='TRANSIT')return publicTransit(a,b,time);
 // Public demo service: one user-initiated request per second per instance; no retries, bulk calls or automation.
 if(Date.now()<nextStreetRequest)throw Error('Street routing busy; retry manually');nextStreetRequest=Date.now()+1200;
 const kind=mode==='WALK'?'foot':'car';let path=a.slice().reverse().join(',')+';'+b.slice().reverse().join(',');const q=new URLSearchParams({steps:'true',overview:'full',geometries:'polyline6',alternatives:'false',generate_hints:'false'});let raw=await upstream('https://routing.openstreetmap.de/routed-'+kind+'/route/v1/driving/'+path+'?'+q,{},15000);return streetResult(raw,a,b,mode,time)
}
async function handleApi(req){const u=new URL(req.url);try{
 if(req.method!=='GET'&&!(req.method==='POST'&&u.pathname==='/api/route'))return reply({error:'Method not allowed'},405);
 if(req.method==='POST'){if(!/^application\/json(?:;|$)/i.test(req.headers.get('Content-Type')||''))throw new InputError('JSON required');let text=await req.text();if(text.length>1000)throw new InputError('Request too large');let value;try{value=JSON.parse(text)}catch{throw new InputError('Invalid JSON')};if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).some(k=>!['from','to','mode','time'].includes(k))||Object.values(value).some(v=>typeof v!=='string'||v.length>80))throw new InputError('Invalid route input');u.search='';for(const [k,v] of Object.entries(value))u.searchParams.set(k,v);}

 let result,cache='private,max-age=0';if(u.pathname==='/api/places'){result=await places(u);cache='private,max-age=3600'}
 else if(u.pathname==='/api/rates'){result=await rates();cache='private,max-age=60'}
 else if(u.pathname==='/api/route'){result=await route(u);cache='no-store'}
 else if(u.pathname==='/api/city-photo'){result=await cityPhoto(u);cache=result.temporary?'no-store':result.found?'public,max-age=86400':'public,max-age=3600'}
 else return reply({error:'Not found'},404);return reply(result,200,cache);
 }catch(e){return reply({error:e instanceof InputError?String(e.message).slice(0,100):'Service temporarily unavailable',unavailable:!(e instanceof InputError)},e instanceof InputError?400:503)}}

// Wikimedia Commons: one geographically bounded, opt-in-by-city-selection lookup when no curated cover exists.
// Only representative landscape/landmark photos with verifiable authorship, location and reusable licence.
const coverCache=new Map();let nextCoverRequest=0,coverBackoff=0;
const coverNorm=s=>String(s||'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
const coverDistance=(a,b)=>{let k=Math.PI/180;return 6371*2*Math.asin(Math.min(1,Math.sqrt(Math.sin((a[0]-b[0])*k/2)**2+Math.cos(a[0]*k)*Math.cos(b[0]*k)*Math.sin((a[1]-b[1])*k/2)**2)))};
function validCoverLicense(s){return /^CC BY(?:-SA)? (?:1\.0|2\.0|2\.5|3\.0|4\.0)(?: [a-zA-Z]{2,3})?$/.test(s)||/^CC0(?: 1\.0)?$/.test(s)||s==='Public domain'}
function coverWikiURL(s,hosts){try{let u=new URL(String(s));return u.protocol==='https:'&&hosts.includes(u.hostname)?u.href:''}catch{return ''}}
function coverFromPages(raw,name,center){
 let match=coverNorm(name);const accepted=[];
 for(const p of raw?.query?.pages||[]){
  let i=p.imageinfo?.[0],m=i?.extmetadata||{},v=k=>cleanText(m[k]?.value,1000).trim(),title=String(p.title||'').replace(/^File:/,''),text=coverNorm(title+' '+v('ImageDescription')+' '+v('Categories')).replace(/panoramio/g,'');
  if(!i||!p.coordinates?.some(c=>Number.isFinite(c.lat)&&Number.isFinite(c.lon)&&coverDistance(center,[c.lat,c.lon])<=3)||!['image/jpeg','image/png','image/webp'].includes(i.mime)||i.width<640||i.height<360||i.width/i.height<1.12)continue;
  const lic=v('LicenseShortName'),artist=v('Artist')||(lic==='Public domain'?'Unknown author':''),photo=coverWikiURL(i.thumburl||i.url,['upload.wikimedia.org','thumb.wikimedia.org']),fileUrl=coverWikiURL(i.descriptionurl,['commons.wikimedia.org']);
  if(!photo||!fileUrl||!artist||!validCoverLicense(lic))continue;
  // Avoid faces, people, interiors, maps, documents, vehicles, flags and unrelated or ambiguous media.
  if(/\b(portrait|selfie|ritratto|interior|interno|grave|tomb|tomba|painting|drawing|schema|route map|logo|flag|stemma|collage|montage|bus|train|tram|vehicle|document|passport|sign|segnale|parking|parcheggio)\b/i.test(title))continue;
  const landmark=/panoram|skyline|cityscape|veduta|aerial|from above|vue |vista |duomo|cathedral|cattedrale|church|chiesa|basilic|castel|castle|schloss|piazza|square|palazz|palace|bridge|ponte|fortress|monument|historic|old town|centro storico|altstadt|stadtansicht|ortskern|churchtower|kirche|rathaus|eglise|église|chateau|château|pont |plaza|iglesia|catedral|cerk|crkv|grad\b/i;
  // Location is confirmed by geotag, title/description and recognizable external landmark wording.
  if(!match||!text.includes(match)||!landmark.test(text)||/360[°º]|equirectangular|spherical panorama/i.test(title))continue;
  let cleanTitle=title.replace(/panoramio/ig,'');let rank=(/panoram|skyline|cityscape|veduta|aerial|vista |vue /i.test(cleanTitle)?8:0)+(landmark.test(cleanTitle)?4:0)+(coverNorm(title).includes(match)?4:0)+Math.min(i.width/i.height,3);
  accepted.push({rank,result:{found:true,title,photo,attribution:{artist:artist.slice(0,220),license:lic,licenseUrl:v('LicenseUrl'),fileUrl},subject:name,source:'Wikimedia Commons · geotagged local photograph'}})
 }
 accepted.sort((a,b)=>b.rank-a.rank);return accepted[0]?.result||{found:false};
}
async function cityPhoto(u){
 const name=String(u.searchParams.get('name')||'').trim();if(name.length<2||name.length>120||/[<>\u0000-\u001f]/.test(name))throw new InputError('Invalid city name');
 const center=coord(u.searchParams.get('center')),key=coverNorm(name)+'|'+center.map(n=>n.toFixed(3)).join(','),now=Date.now(),saved=coverCache.get(key);
 if(saved&&saved.exp>now)return saved.value;
 if(now<nextCoverRequest||now<coverBackoff)return {found:false,temporary:true};
 nextCoverRequest=now+1800;
 const q=new URLSearchParams({action:'query',generator:'geosearch',ggsnamespace:'6',ggscoord:center.join('|'),ggsradius:'3000',ggslimit:'25',prop:'imageinfo|coordinates',iiprop:'url|extmetadata|mime|size',iiurlwidth:'960',iiextmetadatafilter:'Artist|LicenseShortName|LicenseUrl|ImageDescription|Categories',format:'json',formatversion:'2',maxlag:'5'});
 try{let raw=await upstream('https://commons.wikimedia.org/w/api.php?'+q,{},12000);if(raw.error)throw Error('Photo provider busy');let value=coverFromPages(raw,name,center);coverCache.set(key,{value,exp:now+(value.found?7*86400000:86400000)});if(coverCache.size>400)coverCache.delete(coverCache.keys().next().value);return value}
 catch{coverBackoff=Date.now()+60000;return {found:false,temporary:true}}
}
