import json,concurrent.futures,collections,time
from pathlib import Path
from enrich_places import get
raw=json.load(open('places-raw.json'));ids=list(dict.fromkeys(p['id'] for ps in raw.values() for p in ps))
food=Path('food-raw.json')
if food.exists(): ids+=list(dict.fromkeys(r['item']['value'].split('/')[-1] for r in json.loads(food.read_text())))
p=Path('labels-enriched.json');out=json.loads(p.read_text()) if p.exists() else {}
langs=['it','en','de','es','fr']
def job(batch):
 try:
  r=get('https://www.wikidata.org/w/api.php',{'action':'wbgetentities','ids':'|'.join(batch),'props':'labels|descriptions','languages':'|'.join(langs),'format':'json'},35)
  return {k:[[x['labels'].get(l,{}).get('value','') for l in langs],[x['descriptions'].get(l,{}).get('value','') for l in langs]] for k,x in r.get('entities',{}).items() if 'labels' in x and 'descriptions' in x}
 except Exception as e:print('labels',str(e),flush=True);return {}
ids=[i for i in ids if i not in out]
with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
 for f in concurrent.futures.as_completed([pool.submit(job,ids[i:i+40]) for i in range(0,len(ids),40)]):
  out.update(f.result());p.write_text(json.dumps(out,ensure_ascii=False));print(len(out),flush=True)
