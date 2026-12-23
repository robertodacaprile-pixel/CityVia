import http from 'node:http';import worker from './dist/server/index.js';
const port=Number(process.argv[process.argv.indexOf('--port')+1]||process.env.PORT||5173);
http.createServer(async(req,res)=>{try{let r=await worker.fetch(new Request('http://localhost:'+port+req.url,{method:req.method}));res.writeHead(r.status,Object.fromEntries(r.headers));if(r.body)for await(let c of r.body)res.write(c);res.end()}catch(e){res.writeHead(500);res.end(String(e))}}).listen(port,'0.0.0.0',()=>console.log('CityVia preview '+port))
