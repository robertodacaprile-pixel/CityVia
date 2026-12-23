import json,zipfile,collections
eu=set("AD AL AT AX BA BE BG BY CH CY CZ DE DK EE ES FI FO FR GB GG GI GR HR HU IE IM IS IT JE XK LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS RU SE SI SJ SK SM TR UA VA AM AZ GE".split())
data={}
region_map=dict(zip('01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20'.split(),'13 17 18 15 08 06 12 07 03 11 14 01 16 20 19 09 04 10 02 05'.split()))
city_names={('IT','Rome'):'Roma',('IT','Florence'):'Firenze',('IT','Venice'):'Venezia',('IT','Milan'):'Milano',('IT','Naples'):'Napoli',('IT','Genoa'):'Genova',('IT','Turin'):'Torino',('IT','Padua'):'Padova',('IT','Leghorn'):'Livorno',('IT','Syracuse'):'Siracusa',('CZ','Prague'):'Praha',('AT','Vienna'):'Wien',('PT','Lisbon'):'Lisboa',('GR','Athens'):'Athína'}
for path,fname,italy in [('/tmp/cityvia-cities500.zip','cities500.txt',False),('/tmp/cityvia-IT.zip','IT.txt',True)]:
 with zipfile.ZipFile(path) as z, z.open(fname) as f:
  for line in f:
   a=line.decode('utf8').rstrip('\n').split('\t')
   if len(a)<19:continue
   id,name,asc,alts,lat,lon,fc,code,country,*rest=a
   if country not in eu or fc!='P' or code in ('PPLQ','PPLH','PPLW','PPLX','PPLS'):continue
   lat,lon=float(lat),float(lon)
   if country=='RU' and not (24<=lat<=82 and -32<=lon<=60):continue
   if country in ('FR','ES','PT','GB','NL','NO') and not (24<lat<82 and -32<lon<50):continue
   if italy and country!='IT':continue
   pop=int(a[14] or 0)
   if italy and pop<100 and not code.startswith('PPLA') and id not in data:continue
   aliases=[s for s in alts.split(',') if s and len(s)<55 and all(c.isascii() or ord(c)<384 for c in s)]
   # Preserve familiar Latin-script alternate names; cap atlas payload size.
   aliases=[asc] if asc!=name else []
   if pop>=50000: aliases=list(dict.fromkeys([asc]+[v for v in alts.split(',') if len(v)<38 and all(ord(c)<384 for c in v)]))[:6]
   aliases=','.join(aliases)
   canonical=city_names.get((country,name),name)
   if canonical!=name:aliases=','.join([name,aliases])
   region=region_map.get(a[10],a[10]) if country=='IT' else a[10]
   data[id]=[canonical,country,round(lat,5),round(lon,5),pop,region,aliases,a[17] or 'Europe/Rome']
cities=sorted(data.values(),key=lambda x:-x[4])
open('web/cities.json','w').write(json.dumps(cities,ensure_ascii=False,separators=(',',':')))
print(len(cities),sum(x[1]=='IT' for x in cities),len(set(x[1] for x in cities)))
print(collections.Counter((x[5] for x in cities if x[1]=='IT')).most_common())
