'use strict';
// Position exists only in this page's memory. Only the on/off preference persists.
let gpsAccuracy=null,gpsFixTime=0,gpsLayer=null,gpsState='gpsIdle',gpsTown='',gpsBusy=false,gpsIntent=0,citySelection=0,atlasReady=Promise.resolve(false),gpsWork=null;
function gpsAutoEnabled(){try{return localStorage.getItem('cityvia-gps-auto')!=='off'}catch{return true}}
function nearestCity(point,catalog,distance){if(!Array.isArray(point)||point.length!==2||!point.every(Number.isFinite)||!Array.isArray(catalog)||!catalog.length)return null;let best=null,bestD=Infinity;for(const c of catalog){if(!Number.isFinite(c[2])||!Number.isFinite(c[3]))continue;const d=distance(point,[c[2],c[3]]);if(d<bestD||(Math.abs(d-bestD)<0.000001&&Number(c[4])>Number(best?.[4]||0))){best=c;bestD=d}}return best?{city:best,distance:bestD}:null}
function geoStatus(state=gpsState,town=gpsTown){gpsState=state;gpsTown=town;const el=$('#gpsStatus');if(!el)return;let msg=t(state);if(town)msg+=' · '+town;if((state==='gpsLocated'||state==='gpsFound')&&Number.isFinite(gpsAccuracy))msg+=' · '+t('gpsAccuracy')+' '+Math.round(gpsAccuracy).toLocaleString(lang)+' m';el.textContent=msg;el.dataset.state=state;$('#gps').disabled=gpsBusy;$('#gpsMap').disabled=!geo;}
function paintGps(){if(!map||!gpsLayer)return;gpsLayer.clearLayers();if(!geo)return;if(Number.isFinite(gpsAccuracy)&&gpsAccuracy>0)L.circle(geo,{radius:Math.min(gpsAccuracy,100000),color:'#2168b5',weight:1,fillColor:'#66a4ed',fillOpacity:.12,interactive:false}).addTo(gpsLayer);L.circleMarker(geo,{radius:9,color:'#fff',weight:3,fillColor:'#1764ce',fillOpacity:1}).addTo(gpsLayer).bindTooltip(t('gpsYou'));$('#gpsMap').disabled=false;}
function gpsFailure(error){return error?.code===1?'gpsDenied':error?.code===3?'gpsTimeout':'gpsUnavailable'}
function readPosition(fresh=false){return new Promise((ok,fail)=>{if(!navigator.geolocation)return fail({code:2});navigator.geolocation.getCurrentPosition(p=>{const lat=p.coords.latitude,lon=p.coords.longitude,accuracy=p.coords.accuracy;if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return fail({code:2});ok({point:[lat,lon],accuracy:Number.isFinite(accuracy)?accuracy:null,time:p.timestamp||Date.now()})},fail,{enableHighAccuracy:fresh,maximumAge:fresh?0:60000,timeout:14000})})}
async function getGPS(fresh=false){let r=await readPosition(fresh);geo=r.point;gpsAccuracy=r.accuracy;gpsFixTime=r.time;paintGps();return geo;}
function centerGps(){if(geo){map.setView(geo,Math.max(map.getZoom(),15));paintGps();}}
async function locateCity(manual=false){
 if(gpsBusy)return gpsWork;if(!manual&&!gpsAutoEnabled()){geoStatus('gpsOff','');return}
 const request=++gpsIntent,selection=citySelection;gpsBusy=true;geoStatus('gpsSearching','');
 gpsWork=(async()=>{try{const fix=await readPosition(manual);if(request!==gpsIntent)return;geo=fix.point;gpsAccuracy=fix.accuracy;gpsFixTime=fix.time;paintGps();const available=await atlasReady;if(request!==gpsIntent)return;
 const match=available?nearestCity(geo,atlas,dist):null;
 if(!match||match.distance>100){geoStatus(available?'gpsOutside':'gpsAtlasMissing','');if(manual)centerGps();return}
 const name=match.city[0]+', '+cname(match.city[1]);
 // Never take a deliberate city selection away while the automatic fix is pending.
 if(citySelection===selection&&request===gpsIntent){chooseCity(match.city,true);$('#country').value='all';$('#origin').value='gps';showNav();centerGps();geoStatus('gpsLocated',name);}
 else geoStatus('gpsFound',name);
 }catch(e){if(request===gpsIntent)geoStatus(gpsFailure(e),'');}finally{gpsBusy=false;geoStatus();}})();return gpsWork;
}
function gpsSetup(){gpsLayer=L.layerGroup().addTo(map);$('#gpsAuto').checked=gpsAutoEnabled();$('#gps').onclick=()=>locateCity(true);$('#gpsMap').onclick=()=>{if(geo)centerGps();else locateCity(true)};$('#gpsAuto').onchange=()=>{const enabled=$('#gpsAuto').checked;try{localStorage.setItem('cityvia-gps-auto',enabled?'on':'off')}catch{};if(enabled){if(gpsBusy){gpsWork?.finally(()=>{if(gpsAutoEnabled())locateCity(false)})}else locateCity(false)}else{gpsIntent++;geoStatus('gpsOff','')}};geoStatus(gpsAutoEnabled()?'gpsIdle':'gpsOff','');}
function gpsLanguage(){geoStatus();paintGps()}
