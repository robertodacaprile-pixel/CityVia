import urllib.request,urllib.parse,json,time,re,html,os,concurrent.futures,collections
from pathlib import Path
UA='CityVia/1.2 editorial (cityvia.roberto-dacaprile.chatgpt.site)'
CITIES=dict(x.split('=') for x in '''Trieste=Q546 Roma=Q220 Venezia=Q641 Firenze=Q2044 Milano=Q490 Napoli=Q2634 Bologna=Q1891 Genova=Q1449 Torino=Q495 Palermo=Q2656 Bari=Q3519 Aosta=Q3367 Trento=Q3376 Perugia=Q3437 Ancona=Q3415 L'Aquila=Q3476 Campobasso=Q3497 Potenza=Q3543 Catanzaro=Q3883 Cagliari=Q1897 Verona=Q2028 Cremona=Q6231 Udine=Q2790 Gorizia=Q6596 Pordenone=Q6606 Bergamo=Q628 Brescia=Q6221 Padova=Q617 Bolzano=Q6526 Ravenna=Q13364 Siena=Q2751 Pisa=Q13375 Lucca=Q13373 Matera=Q13616 Lecce=Q13386 Messina=Q13666 Catania=Q1903 Siracusa=Q13670 Salerno=Q1083 Taranto=Q13498 Taormina=Q199952 Sorrento=Q72672 Paris=Q90 Barcelona=Q1492 Ljubljana=Q437 Praha=Q1085 Wien=Q1741 London=Q84 Berlin=Q64 Madrid=Q2807 Stockholm=Q1754 Zagreb=Q1435 Reykjavík=Q1764 Budapest=Q1781 Amsterdam=Q727 Bruxelles=Q239 Lisboa=Q597 Athens=Q1524 Warszawa=Q270 København=Q1748 Helsinki=Q1757 Dublin=Q1761 Marseille=Q23482 Valletta=Q23800 Graz=Q13298 Salzburg=Q34713 München=Q1726 Rijeka=Q1647 Split=Q1663'''.split())
def get(base,params,timeout=45):
 req=urllib.request.Request(base+'?'+urllib.parse.urlencode(params),headers={'User-Agent':UA,'Accept':'application/json'})
 with urllib.request.urlopen(req,timeout=timeout) as f:return json.load(f)
allowed=re.compile(r'church|basilica|cathedral|synagogue|mosque|abbey|monastery|chapel|temple|castle|fortress|fortification|palace|museum|gallery|archaeological site|historic site|monument|memorial|obelisk|fountain|lighthouse|square|theatre|theater|opera house|amphitheat|botanical garden|urban park|public park|city gate|arch|bridge|tourist attraction|villa|library',re.I)
exclude=re.compile(r'destroyed|former church|secularized|municipality|railway|station|district|painting|sculpture|film|bus stop|lost |demolished|ruined|type of|organization|network',re.I)
priority=re.compile(r'cathedral|major basilica|castle|museum|palace|archaeological site|fortress|opera house|amphitheat|monument|square|lighthouse|synagogue|mosque|tourist attraction',re.I)
def city_job(pair):
 name,qid=pair
 q=f'''SELECT ?item (SAMPLE(?lab) AS ?label) (SAMPLE(?image) AS ?photo) (SAMPLE(?coord) AS ?point) (SAMPLE(?description) AS ?summary) (GROUP_CONCAT(DISTINCT ?typeLabel;separator=" / ") AS ?types) (SAMPLE(?date) AS ?inception) (SAMPLE(?site) AS ?website) WHERE {{
 ?item wdt:P131 wd:{qid}; wdt:P625 ?coord; wdt:P18 ?image; wdt:P31 ?type.
 ?item rdfs:label ?lab . FILTER(LANG(?lab)="it" || LANG(?lab)="en")
 ?type rdfs:label ?typeLabel . FILTER(LANG(?typeLabel)="en") 
 OPTIONAL {{?item schema:description ?description . FILTER(LANG(?description)="it")}}
 OPTIONAL {{?item wdt:P571 ?date}}
 OPTIONAL {{?item wdt:P856 ?site}}
 }} GROUP BY ?item LIMIT 2500'''
 try:
  result=get('https://query.wikidata.org/sparql',{'query':q,'format':'json'},50)['results']['bindings']
  entries=[]
  for r in result:
   v=lambda k:r.get(k,{}).get('value','')
   types=v('types');label=v('label');point=re.search(r'Point\(([\d.\-]+) ([\d.\-]+)\)',v('point'))
   if not label or not point or not allowed.search(types) or exclude.search(types):continue
   if 'en'!=r['label'].get('xml:lang') and 'it'!=r['label'].get('xml:lang'):continue
   x={'id':v('item').rsplit('/',1)[-1],'name':label,'lat':float(point.group(2)),'lon':float(point.group(1)),'type':types[:170],'summary':v('summary'),'file':urllib.parse.unquote(v('photo').split('Special:FilePath/')[-1]),'year':v('inception')[:10],'website':v('website')}
   entries.append(x)
  entries.sort(key=lambda x:(not bool(priority.search(x['type'])),not bool(x['summary']),len(x['name']),x['id']))
  if name=='Trieste': limit=55
  elif name in ['Roma','Venezia','Milano','Firenze','Napoli','Paris','London','Berlin','Barcelona']:limit=45
  else:limit=20
  print(name,len(entries),'->',min(len(entries),limit),flush=True)
  return name,entries[:limit]
 except Exception as e: print(name,'ERROR',str(e),flush=True);return name,[]
def main():
 cache=Path('places-raw.json');ans=json.loads(cache.read_text()) if cache.exists() else {}
 # serial per group, three concurrent independent bounded queries
 with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
  futures=[pool.submit(city_job,c) for c in CITIES.items() if not ans.get(c[0])]
  for f in concurrent.futures.as_completed(futures):
   name,rows=f.result();ans[name]=rows;cache.write_text(json.dumps(ans,ensure_ascii=False))
 print('TOTAL',sum(map(len,ans.values())),flush=True)
if __name__=='__main__': main()
