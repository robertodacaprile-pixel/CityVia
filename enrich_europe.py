"""Additional European heritage, low-volume city queries, ranked by sitelinks (CC0)."""
from enrich_places import get,allowed,exclude,priority
import json,re,urllib.parse,time,concurrent.futures
from pathlib import Path
CITIES=dict(x.split('=') for x in '''Oslo=Q585 Zürich=Q72 Bern=Q70 Genève=Q71 Luxembourg=Q1842 Vilnius=Q216 Riga=Q1773 Tallinn=Q1770 București=Q19660 Sofia=Q472 Belgrade=Q3711 Sarajevo=Q11194 Skopje=Q384 Podgorica=Q23564 Tirana=Q19689 Pristina=Q25270 Nicosia=Q3856 Chișinău=Q21197 Kyiv=Q1899 Edinburgh=Q23436 Glasgow=Q4093 Belfast=Q10686 Lyon=Q456 Nice=Q33959 Bordeaux=Q1479 Strasbourg=Q6602 Sevilla=Q8717 Valencia=Q8818 Granada=Q8810 Málaga=Q8851 Córdoba=Q5818 Porto=Q36433 Brugge=Q12994 Gent=Q1296 Antwerpen=Q1116 Rotterdam=Q34370 Kraków=Q31487 Gdańsk=Q1792 Wrocław=Q1799 Bratislava=Q1780 Brno=Q14960 Český_Krumlov=Q188082 Dubrovnik=Q1722 Zadar=Q3370 Pula=Q4656 Rovinj=Q5316 Bled=Q202852 Piran=Q1382 Innsbruck=Q1735 Hamburg=Q1055 Köln=Q365 Frankfurt_am_Main=Q1794 Dresden=Q1731 Leipzig=Q2079 Nürnberg=Q2090 Istanbul=Q406 Moscow=Q649 Saint_Petersburg=Q656 Minsk=Q2280 Monaco=Q235 Vaduz=Q1844 Andorra_la_Vella=Q1863 Tbilisi=Q994 Yerevan=Q1953 Baku=Q9248 København=Q504125 Amsterdam=Q9899'''.split())
def job(kv):
 name,qid=kv; name=name.replace('_',' ')
 q=f'''SELECT ?item (SAMPLE(?lab) AS ?label) (SAMPLE(?image) AS ?photo) (SAMPLE(?coord) AS ?point) (SAMPLE(?description) AS ?summary) (GROUP_CONCAT(DISTINCT ?typeLabel;separator=" / ") AS ?types) (SAMPLE(?date) AS ?inception) (SAMPLE(?site) AS ?website) (MAX(?links) AS ?pop) WHERE {{
 ?item wdt:P131 wd:{qid}; wdt:P625 ?coord; wdt:P18 ?image; wdt:P31 ?type; wikibase:sitelinks ?links.
 ?item rdfs:label ?lab . FILTER(LANG(?lab)="it" || LANG(?lab)="en")
 ?type rdfs:label ?typeLabel . FILTER(LANG(?typeLabel)="en") 
 OPTIONAL {{?item schema:description ?description . FILTER(LANG(?description)="it")}}
 OPTIONAL {{?item wdt:P571 ?date}}
 OPTIONAL {{?item wdt:P856 ?site}}
 }} GROUP BY ?item ORDER BY DESC(?pop) LIMIT 1200'''
 try:
  result=get('https://query.wikidata.org/sparql',{'query':q,'format':'json'},50)['results']['bindings']
  entries=[]
  for r in result:
   v=lambda k:r.get(k,{}).get('value','')
   types=v('types');label=v('label');point=re.search(r'Point\(([\d.\-]+) ([\d.\-]+)\)',v('point'))
   if not label or not point or not allowed.search(types) or exclude.search(types):continue
   x={'id':v('item').rsplit('/',1)[-1],'name':label,'lat':float(point.group(2)),'lon':float(point.group(1)),'type':types[:170],'summary':v('summary'),'file':urllib.parse.unquote(v('photo').split('Special:FilePath/')[-1]),'year':v('inception')[:10],'website':v('website')}
   entries.append(x)
  print(name,len(entries),'->',min(len(entries),25),flush=True)
  return name,entries[:25]
 except Exception as e: print(name,'ERROR',str(e),flush=True);return name,[]
if __name__=='__main__':
 p=Path('places-europe-raw.json');ans=json.loads(p.read_text()) if p.exists() else {}
 with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
  for f in concurrent.futures.as_completed([pool.submit(job,kv) for kv in CITIES.items() if not ans.get(kv[0].replace('_',' '))]):
   name,rows=f.result();ans[name]=rows;p.write_text(json.dumps(ans,ensure_ascii=False))
 print('TOTAL',len(ans),sum(map(len,ans.values())),flush=True)
