import json,urllib.parse,urllib.request,re,html,sys,time
from pathlib import Path
from enrich_places import get
rows=json.load(open('food-aliases.json'))
found=[];data=Path('food-raw.json')
for i in range(0,len(rows),20):
 sub=rows[i:i+20]
 labels=sorted(set(x for r in sub for x in r))
 q='SELECT ?item ?label ?image ?typeLabel WHERE {VALUES ?label {'+' '.join(json.dumps(s,ensure_ascii=False)+'@'+lang for s in labels for lang in ['it','en'])+'} ?item rdfs:label ?label; wdt:P18 ?image; wdt:P31 ?t. ?t rdfs:label ?typeLabel. FILTER(LANG(?typeLabel)="en")}'
 try:
  raw=get('https://query.wikidata.org/sparql',{'query':q,'format':'json'},35)['results']['bindings']
  found.extend(raw);data.write_text(json.dumps(found,ensure_ascii=False))
  print('batch',i,len(raw),flush=True)
 except Exception as e: print('batch',i,e,flush=True)
 time.sleep(2)
