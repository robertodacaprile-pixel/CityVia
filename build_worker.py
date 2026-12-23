import gzip,base64,json,mimetypes
from pathlib import Path
mimetypes.add_type('application/manifest+json','.webmanifest')
assets={}
for f in Path('web').rglob('*'):
 if not f.is_file() or 'server' in f.parts or '.openai' in f.parts: continue
 p='/'+str(f.relative_to('web')); b=f.read_bytes(); mime=mimetypes.guess_type(f.name)[0] or 'application/octet-stream'
 assets[p]=[mime,base64.b64encode(gzip.compress(b,compresslevel=9,mtime=0)).decode()]
print('assets',len(assets))
path=Path('.openai/hosting.json')
out=Path('dist/server');out.mkdir(parents=True,exist_ok=True)
if path.is_file():
 m=json.loads(path.read_text());m.pop('static',None);meta=Path('dist/.openai');meta.mkdir(parents=True,exist_ok=True);(meta/'hosting.json').write_text(json.dumps(m,indent=2)+'\n')
code=Path('worker/api.js').read_text()+'\nconst ASSETS='+json.dumps(assets,separators=(',',':'))+';\n'+'''
export default {async fetch(req){
 const u=new URL(req.url); if(u.pathname.startsWith('/api/'))return handleApi(req);
 if(req.method!=='GET'&&req.method!=='HEAD')return new Response('Method not allowed',{status:405});
 const path=u.pathname==='/'?'/index.html':u.pathname;const asset=ASSETS[path];
 if(!asset)return new Response('Not found',{status:404});
 const headers={'Content-Type':asset[0]+(/^(text\/|application\/(json|javascript|manifest))/.test(asset[0])?'; charset=utf-8':''),'Cache-Control':path==='/sw.js'||path.endsWith('.html')||path==='/manifest.webmanifest'?'no-cache':u.searchParams.has('v')?'public, max-age=86400, immutable':'private, max-age=300','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Permissions-Policy':'geolocation=(self), camera=(), microphone=()'};
 if(req.method==='HEAD')return new Response(null,{headers});
 const bytes=Uint8Array.from(atob(asset[1]),c=>c.charCodeAt(0));
 return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')),{headers});
}};
'''
(out/'index.js').write_text(code)
print('worker bytes',len(code),'gzip bytes',len(gzip.compress(code.encode())))
