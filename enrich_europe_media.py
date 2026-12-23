"""One bounded batch sequence for freely licensed European landmark photographs.
Stop immediately on provider rate limit. Never use ambiguous food-name photos."""
import json,re,html,time,urllib.parse,collections,unicodedata,urllib.error
from pathlib import Path
from enrich_places import get
raw=json.load(open('places-europe-raw.json'));old=json.load(open('places-raw.json'))
eucities=['Paris','Barcelona','Ljubljana','Praha','Wien','London','Berlin','Madrid','Stockholm','Zagreb','Reykjavík','Budapest','Bruxelles','Lisboa','Athens','Warszawa','Helsinki','Dublin','Marseille','Valletta','Graz','Salzburg','München','Rijeka','Split']
p=Path('photos-europe.json');out=json.loads(p.read_text()) if p.exists() else {}
known=json.load(open('web/photos.json'));known.update(out)
fmap=collections.defaultdict(list)
# Round-robin across cities, top two from each, then further photos of larger cities.
comb={**{k:old[k] for k in eucities if k in old},**raw}
for i in range(4):
 for city,ps in comb.items():
  if len(ps)<=i:continue
  t=ps[i];f=t['file']
  if t['id'] not in known and f.lower().endswith(('.jpg','.jpeg','.png','.webp')):fmap[f].append(t['id'])
def norm(x):return ''.join(c for c in unicodedata.normalize('NFKD',x.lower().replace('_',' ')) if not unicodedata.combining(c)).strip()
files=list(fmap)
for j in range(0,min(len(files),240),30):
 batch=files[j:j+30]
 try:
  r=get('https://commons.wikimedia.org/w/api.php',{'action':'query','titles':'|'.join('File:'+t for t in batch),'prop':'imageinfo','iiprop':'url|extmetadata|mime','iiurlwidth':'640','iiextmetadatafilter':'Artist|LicenseShortName|LicenseUrl','format':'json','redirects':'1'},35)
  q=r.get('query',{});ren={norm(x['to'].removeprefix('File:')):x['from'].removeprefix('File:') for x in q.get('redirects',[])};m={norm(t):t for t in batch}
  for pg in q.get('pages',{}).values():
   title=pg.get('title','').removeprefix('File:');key=m.get(norm(title)) or m.get(norm(ren.get(norm(title),'')))
   if not key or not pg.get('imageinfo'):continue
   i=pg['imageinfo'][0];x=i.get('extmetadata',{});v=lambda k:html.unescape(re.sub('<[^>]*>',' ',str(x.get(k,{}).get('value','')))).strip();lic=v('LicenseShortName')
   if not ((lic.startswith('CC BY') and 'NC' not in lic and 'ND' not in lic) or lic.startswith('CC0') or 'Public domain' in lic):continue
   if i.get('mime') not in ('image/jpeg','image/png','image/webp'):continue
   pic=i.get('thumburl',i.get('url','')).split('?')[0];artist=v('Artist')[:180]
   if not pic or not artist and 'Public domain' not in lic:continue
   for k in fmap[key]:out[k]={'found':True,'title':title,'photo':pic,'attribution':{'artist':artist,'license':lic,'licenseUrl':v('LicenseUrl'),'fileUrl':i.get('descriptionurl')}}
  p.write_text(json.dumps(out,ensure_ascii=False));print('verified',len(out),flush=True)
 except urllib.error.HTTPError as e:
  print('provider response',e,flush=True)
  if e.code in (429,403):break
 except Exception as e: print(e,flush=True);break
 time.sleep(2)
