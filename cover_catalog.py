"""Build city cover catalog from Wikimedia Commons image metadata and exact city entities.
No Wikipedia text, no unlicensed images. Serial bounded requests stop on rate limit.
"""
import json,re,html,urllib.parse,urllib.request,unicodedata,math,time
from pathlib import Path
from enrich_places import CITIES as BASE
from enrich_europe import CITIES as EXTRA
UA='CityVia/1.7.3 editorial (https://cityvia.roberto-dacaprile.chatgpt.site/)'
def get(base,params):
 params['format']='json';params['maxlag']='5'
 req=urllib.request.Request(base+'?'+urllib.parse.urlencode(params),headers={'User-Agent':UA,'Accept':'application/json'})
 with urllib.request.urlopen(req,timeout=30) as f:d=json.load(f)
 if 'error' in d:raise RuntimeError(d['error'])
 return d
def norm(x):return ''.join(c for c in unicodedata.normalize('NFKD',str(x).replace('_',' ').lower()) if not unicodedata.combining(c)).strip()
def strip(s):return html.unescape(re.sub('<[^>]*>',' ',str(s or ''))).strip()
def km(a,b):
 x,y,z,w=map(math.radians,[a[0],a[1],b[0],b[1]])
 return 6371*2*math.asin(min(1,math.sqrt(math.sin((x-z)/2)**2+math.cos(x)*math.cos(z)*math.sin((y-w)/2)**2)))
def vals(e,k):
 return [c.get('mainsnak',{}).get('datavalue',{}).get('value') for c in sorted(e.get('claims',{}).get(k,[]),key=lambda c:c.get('rank')!='preferred') if c.get('rank')!='deprecated']
photos=json.load(open('web/photos.json')); atlas=json.load(open('web/cities.json')); extra=json.load(open('web/places-extra.json'))
m={k.replace('_',' '):v for k,v in {**BASE,**EXTRA,'København':'Q1748'}.items()}
# Additional places with specific verified landmark photo names, always tied to city/coordinate evidence.
# Fetch city entities including label, coordinate and main representative image (P18).
entities={}
for i in range(0,len(m),35):
 ids=list(m.values())[i:i+35]
 d=get('https://www.wikidata.org/w/api.php',{'action':'wbgetentities','ids':'|'.join(ids),'props':'claims|labels','languages':'en|it'})
 entities.update(d.get('entities',{}));print('entities',len(entities),flush=True);time.sleep(.6)
aliases={'Athens':['Athína','Athina','Athens'],'Copenhagen':['København'],'Bruxelles':['Brussel','Brussels'],'Reykjavík':['Reykjavik'],'Moscow':['Moskva'],'Saint Petersburg':['Sankt-Peterburg','Saint Petersburg'],'Nicosia':['Lefkosía','Nicosia'],'Belgrade':['Beograd','Belgrade'],'Bucharest':['București'],'Pristina':['Pristina','Prishtina'],'Kyiv':['Kyiv','Kiev'],'Geneva':['Genève'],'Firenze':['Firenze','Florence'],'Köln':['Cologne','Köln'],'Munich':['München'],'Český Krumlov':['Český Krumlov'],'Istanbul':['Istanbul','İstanbul']}
names={}
for c in atlas:names.setdefault(norm(c[0]),[]).append(c)
mapped={};filemap={}
for name,qid in m.items():
 e=entities.get(qid,{}); co=next((x for x in vals(e,'P625') if isinstance(x,dict) and 'latitude' in x),None)
 if not co:continue
 a=(co['latitude'],co['longitude']); ns=[name]+aliases.get(name,[])+[v.get('value','') for v in e.get('labels',{}).values()]
 candidates=[c for n in ns for c in names.get(norm(n),[])]
 if not candidates:continue
 c=min(candidates,key=lambda x:km(a,x[2:4]))
 if km(a,c[2:4])>18:continue
 key=norm(c[0])+'|'+c[1]; mapped[name]=(key,c,qid)
 if name in ['Trieste','Roma','Venezia','Milano','Napoli'] and name in photos:continue
 for f in vals(e,'P18')[:3]:
  if isinstance(f,str) and re.search(r'\.(jpg|jpeg|png|webp)$',f,re.I) and not re.search(r'flag|coat of arms|wappen|map\b|logo\b|montage|collage',f,re.I):
   filemap.setdefault(f,[]).append((name,key,c,qid));break
print('mapped',len(mapped),'city image files',len(filemap),flush=True)
verified={}; files=list(filemap)
for j in range(0,len(files),20):
 batch=files[j:j+20]; d=get('https://commons.wikimedia.org/w/api.php',{'action':'query','titles':'|'.join('File:'+f for f in batch),'prop':'imageinfo','iiprop':'url|extmetadata|mime|size','iiurlwidth':'960','iiextmetadatafilter':'Artist|LicenseShortName|LicenseUrl|ImageDescription|Credit','redirects':'1','formatversion':'2'})
 q=d.get('query',{}); red={norm(v['to'].removeprefix('File:')):norm(v['from'].removeprefix('File:')) for v in q.get('redirects',[])}; by={norm(k):k for k in batch}
 for pg in q.get('pages',[]):
  title=pg.get('title','').removeprefix('File:'); f=by.get(norm(title)) or by.get(red.get(norm(title),''))
  if not f or not pg.get('imageinfo'):continue
  x=pg['imageinfo'][0];md=x.get('extmetadata',{});val=lambda k:strip(md.get(k,{}).get('value')); lic=val('LicenseShortName'); artist=val('Artist'); url=x.get('thumburl'); link=x.get('descriptionurl')
  if not (re.match(r'^CC BY(?:-SA)? [1-4]\.0$',lic) or lic.startswith('CC0') or lic=='Public domain'):continue
  if not artist and lic!='Public domain':continue
  if x.get('mime') not in ('image/jpeg','image/png','image/webp') or not url or not link or x.get('width',0)<480 or x.get('height',0)<240:continue
  for name,key,c,qid in filemap[f]:
   verified[key]={'found':True,'title':title,'photo':url,'attribution':{'artist':artist[:220] or 'Unknown author','license':lic,'licenseUrl':val('LicenseUrl'),'fileUrl':link},'city':c[0],'country':c[1],'lat':c[2],'lon':c[3],'source':'Wikidata '+qid,'subject':name}
 print('verified',len(verified),flush=True);time.sleep(.6)
# Preserve Trieste and other known good covers unchanged.
for name in ['Trieste','Roma','Venezia','Milano','Napoli']:
 if name in mapped and name in photos:
  key,c,qid=mapped[name];verified[key]={**photos[name],'city':c[0],'country':c[1],'lat':c[2],'lon':c[3],'source':'Curated Commons','subject':name}
# Use the most recognizable verified local POI only where city-image metadata is absent.
priority=re.compile(r'cathedral|cattedrale|duomo|castel|castle|basilic|palais|piazza|square|ponte|bridge|panoram|fort|rijksmuseum|opera',re.I)
bad=re.compile(r'grave|tomb|tomba|cement|cemet|plan\.png|siteplan|map\b|dipinto|painting|interior|interno|logo|collage|montage|model|maquette',re.I)
for name,(key,c,qid) in mapped.items():
 if key in verified:continue
 candidates=[]
 for i,p in enumerate(extra.get(name,[])):
  r=photos.get(p[0]); 
  if not r or not r.get('attribution') or bad.search(p[1]+' '+r.get('title','')) or km(c[2:4],p[2:4])>15:continue
  if p[4] in ['castello','castle','church','piazza','bridge','palace','monument','theatre','museum','archaeology']:candidates.append((int(bool(priority.search(p[1])))*10 + (3 if p[4] in ['castle','church','piazza','bridge'] else 0)-i/100,p,r))
 if candidates:
  _,p,r=max(candidates,key=lambda x:x[0]);verified[key]={**r,'city':c[0],'country':c[1],'lat':c[2],'lon':c[3],'source':'Verified local POI '+p[0],'subject':p[1]}
Path('web/city-covers.json').write_text(json.dumps(verified,ensure_ascii=False,separators=(',',':')))
print('FINAL',len(verified),flush=True)
print([(r['city'],r['title']) for r in verified.values() if r['city'] in ['Trieste','Firenze','Cremona','Bologna','Paris','London','Barcelona','Praha','Wien','Messina','Genova','Valletta']])
