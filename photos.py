import urllib.parse,urllib.request,json,html,re
# Known Commons file names; only verified existing free-licensed files are retained.
candidates={
'Trieste':['Trieste (28766391880).jpg','Trieste panorama.jpg'],
'Roma':['Colosseo 2020.jpg','Colosseum in Rome, Italy - April 2007.jpg'],
'Venezia':['Canal Grande Venice Italy 3.jpg','Venice Grand Canal.jpg'],
'Firenze':['Firenze-Panorama dal Piazzale Michelangelo.jpg','Florence from Piazzale Michelangelo.jpg'],
'Milano':['Duomo di Milano (1).jpg','Duomo di Milano.jpg'],
'Napoli':['Napoli.jpg','Naples and Mount Vesuvius from Castel Sant Elmo.jpg'],
'Presnitz':['Presnitz.jpg','Due presnitz.jpg'],
'Putizza':['Putizza.jpg','Potica.jpg'],
'Jota':['Jota 02.JPG'],
'Carbonara':['Spaghetti alla Carbonara.jpg','Spaghetti alla carbonara.jpg','Pasta alla Carbonara.jpg'],
'Pizza napoletana':['Pizza Margherita.jpg','Pizza Napoletana.jpg'],
'Sfogliatella':['Sfogliatella.jpg','Sfogliatelle.jpg'],
'Cannolo':['Cannoli siciliani.jpg','Cannolo siciliano.jpg'],
'Panettone':['Panettone.jpg'],
'Strudel di mele':['Apfelstrudel.jpg','Apple strudel.jpg'],
'Sacher':['Sachertorte.jpg'],
'Gubana':['Gubana.jpg'],
'Pinza triestina':['Pinza triestina.jpg'],
'Frico':['Frico.jpg'],
'Tiramisù':['Tiramisu.jpg'],
'Tagliatelle al ragù':['Tagliatelle al ragù.jpg','Tagliatelle al ragù bolognese.jpg'],
'Castello di Miramare':['Castello di Miramare.jpg','Miramare Castle.jpg'],
'Piazza Unità d\'Italia':['Piazza Unità d’Italia.jpg','Piazza Unità d’Italia Trieste.jpg'],
'Castello di San Giusto':['Castello di San Giusto.jpg','Trieste castello san giusto.jpg']
}
mapping={f'File:{n}':k for k,ns in candidates.items() for n in ns}
def strip(s):return html.unescape(re.sub('<[^>]*>',' ',str(s or ''))).strip()
out={}
titles=list(mapping)
for j in range(0,len(titles),20):
 q={'action':'query','titles':'|'.join(titles[j:j+20]),'prop':'imageinfo','iiprop':'url|extmetadata|mime','iiurlwidth':800,'iiextmetadatafilter':'Artist|LicenseShortName|LicenseUrl|ImageDescription|Credit','format':'json','redirects':'1'}
 try:
  r=urllib.request.urlopen(urllib.request.Request('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(q),headers={'User-Agent':'CityVia/1.1 (+https://cityvia.roberto-dacaprile.chatgpt.site/)'}),timeout=22);d=json.load(r)
  redirect={x['to']:x['from'] for x in d.get('query',{}).get('redirects',[])}
  for p in d.get('query',{}).get('pages',{}).values():
   title=p.get('title',''); key=mapping.get(title) or mapping.get(redirect.get(title,''))
   if not p.get('imageinfo') or not key or key in out:continue
   i=p['imageinfo'][0];x=i.get('extmetadata',{});val=lambda k:strip(x.get(k,{}).get('value')); lic=val('LicenseShortName')
   if not (lic.startswith('CC BY') and 'NC' not in lic and 'ND' not in lic or lic.startswith('CC0') or 'Public domain' in lic):continue
   if i.get('mime') not in ('image/jpeg','image/png','image/webp'):continue
   out[key]={'found':True,'title':title.removeprefix('File:'),'photo':i.get('thumburl',i.get('url')),'attribution':{'artist':val('Artist')[:180],'license':lic,'licenseUrl':val('LicenseUrl'),'fileUrl':i.get('descriptionurl'),'credit':val('Credit')[:180]}}
 except Exception as e: print('error',e)
print('Verified',len(out),list(out))
open('web/photos.json','w').write(json.dumps(out,ensure_ascii=False,separators=(',',':')))
