import json,re,math
from pathlib import Path
raw=json.load(open('places-raw.json'));labels=json.load(open('labels-enriched.json'));photos=json.load(open('photo-enriched.json'));old=json.load(open('web/photos.json'));old.update(photos)
# Explicit exclusion of the unrelated conference image; preserve the verified soup.
old={k:v for k,v in old.items() if v.get('title','').casefold()!='jota.jpg'}
# remove mislabelled or ambiguous photos from guessed candidates when subject too generic.
old.pop('Prosciutto cotto in crosta e kren',None)
old.pop('Sardoni impanati',None)
old.pop('Crepes',None)
def typ(x):
 s=x.lower()
 for k,r in [('museum','museum|gallery'),('church','church|cathedral|basilica|chapel|synagogue|mosque|abbey|monastery|temple'),('archaeology','archaeological|ancient roman|roman theatre'),('castle','castle|fortress|fortification|city gate'),('palace','palace|villa'),('piazza','square'),('theatre','theatre|theater|opera house|amphitheat'),('park','garden|park'),('bridge','bridge'),('fountain','fountain'),('monument','monument|memorial|obelisk|lighthouse|arch')]:
  if re.search(r,s):return k
 return 'monument'
result={}
for city,places in raw.items():
 seen=set();rr=[]
 for p in places:
  id=p['id'];label,desc=labels.get(id,[['','','','',''],[p['summary'],'','','','']])
  label[0]=label[0] or p['name'];desc[0]=desc[0] or p['summary']
  if not p['name'] or p['name'] in seen:continue
  # Skip objects without reliable coordinate or descriptive classification; keep original official guide separate.
  if not(-90<p['lat']<90 and -180<p['lon']<180):continue
  seen.add(p['name'])
  year=p['year'].split('-')[0] if not p['year'].startswith('-') else '';year=year if year.isdigit() and 1000<=int(year)<=2026 else ''
  rr.append([id,label[0],round(p['lat'],5),round(p['lon'],5),typ(p['type']),desc,year,p['website']])
 if rr:result[city]=rr
Path('web/places-extra.json').write_text(json.dumps(result,ensure_ascii=False,separators=(',',':')))
# Keep only image entries referenced by the catalogue or a culinary/editorial record.
keep={r[0] for rs in result.values() for r in rs}
old={k:v for k,v in old.items() if not (re.fullmatch(r'Q\d+',k) and k not in keep)}
Path('web/photos.json').write_text(json.dumps(old,ensure_ascii=False,separators=(',',':')))
print('catalog',len(result),sum(map(len,result.values())),'photos',len(old),'photo dish/hero',sum(not re.fullmatch(r'Q\d+',k) for k in old))
