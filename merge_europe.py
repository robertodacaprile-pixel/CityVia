import json,re
from pathlib import Path
existing=json.load(open('web/places-extra.json'));raw=json.load(open('places-europe-raw.json'));photos=json.load(open('web/photos.json'));newphotos=json.load(open('photos-europe.json'))
def typ(x):
 s=x.lower()
 for k,r in [('museum','museum|gallery'),('church','church|cathedral|basilica|chapel|synagogue|mosque|abbey|monastery|temple'),('archaeology','archaeological|ancient roman|roman theatre'),('castle','castle|fortress|fortification|city gate'),('palace','palace|villa'),('piazza','square'),('theatre','theatre|theater|opera house|amphitheat'),('park','garden|park'),('bridge','bridge'),('fountain','fountain'),('monument','monument|memorial|obelisk|lighthouse|arch')]:
  if re.search(r,s):return k
 return 'monument'

n=0
for city,rs in raw.items():
 old=existing.setdefault(city,[]);seen={x[0] for x in old}
 for p in rs:
  if p['id'] in seen or not(-90<p['lat']<90 and -180<p['lon']<180):continue
  label=p['name'];year=p['year'].split('-')[0] if not p['year'].startswith('-') else '';year=year if year.isdigit() and 1000<=int(year)<=2026 else ''
  old.append([p['id'],label,round(p['lat'],5),round(p['lon'],5),typ(p['type']),[p['summary'],'','','',''],year,p['website']]);seen.add(p['id']);n+=1
 if not old:existing.pop(city,None)
Path('web/places-extra.json').write_text(json.dumps(existing,ensure_ascii=False,separators=(',',':')))
valid={p[0] for ps in existing.values() for p in ps}
photos.update({k:v for k,v in newphotos.items() if k in valid and v.get('title','').casefold()!='jota.jpg'})
Path('web/photos.json').write_text(json.dumps(photos,ensure_ascii=False,separators=(',',':')))
print('additional points',n,'total cities',len(existing),'points',sum(map(len,existing.values())),'photos',len(photos),'new',len(newphotos))
