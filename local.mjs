import {DatabaseSync} from 'node:sqlite'
import http from 'node:http'
import worker from './dist/server/index.js'
const db=new DatabaseSync('ideas.sqlite')
const DB={prepare(sql){let stmt=db.prepare(sql),args=[];return {bind(...a){args=a;return this},run:()=>stmt.run(...args),first:()=>stmt.get(...args),all:()=>({results:stmt.all(...args)})}}}
http.createServer(async(req,res)=>{try{
let out=await worker.fetch(new Request('http://localhost'+req.url,{headers:req.headers,method:req.method,...(req.method==='POST'?{body:req,duplex:'half'}:{})}),{DB})
res.writeHead(out.status,Object.fromEntries(out.headers));res.end(await out.text())
}catch{res.writeHead(500);res.end()}}).listen(Number(process.argv.includes('--port')?process.argv[process.argv.indexOf('--port')+1]:process.env.PORT||3000))
