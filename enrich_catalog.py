import json,re,html,time,urllib.parse,concurrent.futures,collections,unicodedata
from pathlib import Path
from enrich_places import get
def norm(x):return ''.join(c for c in unicodedata.normalize('NFKD',x.lower().replace('_',' ')) if not unicodedata.combining(c)).strip()
raw=json.load(open('places-raw.json'));rows=[p for ps in raw.values() for p in ps]
file_to_keys=collections.defaultdict(list)
for row in rows:
 if row['file'].lower().endswith(('.jpg','.jpeg','.png','.webp')):file_to_keys[row['file']].append(row['id'])
food_rows=json.load(open('food-raw.json')) if Path('food-raw.json').exists() else []
typ=re.compile(r'food|dish|dessert|pasta|pastry|bread|dumpling|soup|skewer|casserole|cake|cheese|tart|sausage|cookie|biscuit|stew|sandwich|pancake',re.I)
aliases=dict(json.load(open('food-aliases.json')))
for r in food_rows:
 v=lambda k:r.get(k,{}).get('value','')
 if typ.search(v('typeLabel')):
  file=urllib.parse.unquote(v('image').split('Special:FilePath/')[-1])
  for n,a in aliases.items():
   if v('label').lower() in [n.lower(),a.lower()]:file_to_keys[file].append(n)
# Additional direct file candidates from food dish names; exact filename and image metadata are required.
manual={'Putizza':['Potica (Slovenia).jpg','Potica 1.jpg','Potica.jpg','Putizza.jpg'],'Favette triestine':['Favette triestine.jpg','Fave dei morti.jpg'],'Dobos':['Dobos torte.jpg','Dobostorta.jpg'],'Rigojancsi':['Rigo Jancsi.jpg','Rigó Jancsi.jpg'],'Sardoni impanati':['Sarde fritte.jpg'],'Patate in tecia':['Patate in tecia.jpg'],'Liptauer':['Liptauer.jpg','Liptauer spread.jpg'],'Jota triestina':['Jota 02.JPG'],'Gulasch con gnocchi di pane':['Gulasch mit Semmelknödel.jpg'],'Prosciutto cotto in crosta e kren':['Prosciutto cotto.jpg'],'Carbonara':['Spaghetti alla Carbonara.jpg'],'Maritozzo':['Maritozzo.jpg','Maritozzi.jpg'],'Risotto alla milanese':['Risotto alla milanese.jpg'],'Tiramisù':['Tiramisu.jpg'],'Arancina / arancino':['Arancini.jpg','Arancino.jpg'],'Orecchiette con cime di rapa':['Orecchiette con cime di rapa.jpg'],'Piadina':['Piadina romagnola.jpg','Piadina.jpg'],'Farinata di ceci':['Farinata di ceci.jpg','Farinata.jpg'],'Baccalà mantecato':['Baccalà mantecato.jpg'],'Sarde in saor':['Sarde in saor.jpg'],'Cicchetti':['Cicchetti.jpg'],'Trofie al pesto':['Trofie al pesto.jpg'],'Focaccia genovese':['Focaccia genovese.jpg'],'Ribollita':['Ribollita.jpg'],'Pappa al pomodoro':['Pappa al pomodoro.jpg'],'Cantucci':['Cantucci.jpg'],'Cacio e pepe':['Cacio e pepe.jpg'],'Supplì':['Supplì.jpg'],'Cannolo':['Cannoli siciliani.jpg'],'Cassata siciliana':['Cassata siciliana.jpg'],'Babà':['Babà.jpg'],'Pastiera napoletana':['Pastiera napoletana.jpg'],'Panzerotto':['Panzerotti.jpg'],'Pasticciotto':['Pasticciotto.jpg'],'Arrosticini':['Arrosticini.jpg'],'Polenta concia':['Polenta concia.jpg'],'Canederli':['Canederli.jpg'],'Kaiserschmarrn':['Kaiserschmarrn.jpg'],'Gubana':['Gubana.jpg'],'Tagliatelle al ragù':['Tagliatelle al ragù.jpg'],'Lasagne alla bolognese':['Lasagne alla bolognese.jpg'],'Tortellini in brodo':['Tortellini in brodo.jpg'],'Cotoletta alla milanese':['Cotoletta alla milanese.jpg'],'Vitello tonnato':['Vitello tonnato.jpg'],'Bagna càuda':['Bagna cauda.jpg'],'Bonèt':['Bonet.jpg'],'Gianduiotto':['Gianduiotto.jpg'],'Torrone di Cremona':['Torrone.jpg'],'Panettone':['Panettone.jpg'],'Pandoro':['Pandoro.jpg'],'Culurgionis':['Culurgiones.jpg'],'Seadas':['Seadas.jpg'],'Olive all\'ascolana':['Olive ascolane.jpg'],'Strudel di mele':['Apfelstrudel.jpg'],'Crepes':['Crêpes.jpg'],'Quiche lorraine':['Quiche Lorraine.jpg'],'Fish and chips':['Fish and chips.jpg'],'Pastel de nata':['Pastel de nata.jpg'],'Bratwurst':['Bratwurst.jpg'],'Brezel':['Brezel.jpg'],'Wiener Schnitzel':['Wiener Schnitzel.jpg'],'Moussaka':['Moussaka.jpg'],'Souvlaki':['Souvlaki.jpg'],'Rösti':['Rösti.jpg'],'Sacher':['Sachertorte.jpg'],'Tortilla de patatas':['Tortilla de patatas.jpg'],'Stroopwafel':['Stroopwafels.jpg'],'Pierogi':['Pierogi.jpg'],'Borsch':['Borsch.jpg'],'Potica':['Potica.jpg']}
for k,vs in manual.items():
 for v in vs:file_to_keys[v].append(k)
# retrieve images in bounded batches, preserving actual license and author
archive=Path('photo-enriched.json');out=json.loads(archive.read_text()) if archive.exists() else {}
def process(batch):
 try:
  d=get('https://commons.wikimedia.org/w/api.php',{'action':'query','titles':'|'.join('File:'+t for t in batch),'prop':'imageinfo','iiprop':'url|extmetadata|mime','iiurlwidth':'640','iiextmetadatafilter':'Artist|LicenseShortName|LicenseUrl','format':'json','redirects':'1'},35)
  result={}
  q=d.get('query',{});ren={norm(x['to'].removeprefix('File:')):x['from'].removeprefix('File:') for x in q.get('redirects',[])}
  m={norm(t):t for t in batch}
  for p in q.get('pages',{}).values():
   title=p.get('title','').removeprefix('File:');key=m.get(norm(title)) or m.get(norm(ren.get(norm(title),'')))
   if not key or not p.get('imageinfo'):continue
   i=p['imageinfo'][0];x=i.get('extmetadata',{});v=lambda k:html.unescape(re.sub('<[^>]*>',' ',str(x.get(k,{}).get('value','')))).strip()
   lic=v('LicenseShortName')
   if not ((lic.startswith('CC BY') and 'NC' not in lic and 'ND' not in lic) or lic.startswith('CC0') or 'Public domain' in lic):continue
   if i.get('mime') not in ('image/jpeg','image/png','image/webp'):continue
   photo=i.get('thumburl',i.get('url','')).split('?')[0];artist=v('Artist')[:180]
   if not photo or not artist and 'Public domain' not in lic:continue
   meta={'found':True,'title':title,'photo':photo,'attribution':{'artist':artist,'license':lic,'licenseUrl':v('LicenseUrl'),'fileUrl':i.get('descriptionurl')}}
   for k in file_to_keys[key]:result[k]=meta
  return result
 except Exception as e:print('photo batch',str(e),flush=True);return {}
files=[f for f,keys in file_to_keys.items() if not all(k in out for k in keys)]
# Put food candidates first, then landmarks
files.sort(key=lambda f: all(k.startswith('Q') for k in file_to_keys[f]))
batches=[files[i:i+35] for i in range(0,len(files),35)]
print('photo requests',len(batches),flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
 for fut in concurrent.futures.as_completed([pool.submit(process,b) for b in batches]):
  out.update(fut.result());archive.write_text(json.dumps(out,ensure_ascii=False));print('verified',len(out),flush=True)
