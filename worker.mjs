const page=__PAGE__;
export default {async fetch(req,{DB}){
const url=new URL(req.url)
if(url.pathname==='/')return new Response(page,{headers:{'content-type':'text/html;charset=utf-8'}})
if(url.pathname!='/ideas')return new Response(null,{status:404})
await DB.prepare('CREATE TABLE IF NOT EXISTS ideas(id INTEGER PRIMARY KEY, nick TEXT, body TEXT, posted INTEGER)').run()
if(req.method==='POST'){
 if(!req.headers.get('content-type')?.startsWith('application/json')||Number(req.headers.get('content-length'))>8000)return new Response(null,{status:400})
 const data=await req.json().catch(()=>null)
 const nick=typeof data?.nick==='string'&&data.nick.trim(), body=typeof data?.body==='string'&&data.body.trim()
 if(!nick||!body||nick.length>16||body.length>500||/[\r\n]/.test(nick))return new Response(null,{status:400})
 return Response.json(await DB.prepare('INSERT INTO ideas(nick,body,posted) VALUES(?,?,?) RETURNING *').bind(nick,body,Date.now()).first())
}
const after=Number(url.searchParams.get('after'))||0
return Response.json((await DB.prepare('SELECT * FROM ideas WHERE id>? ORDER BY id LIMIT 100').bind(after).all()).results,{headers:{'cache-control':'no-store'}})
}}
