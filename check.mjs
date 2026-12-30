import {DatabaseSync} from 'node:sqlite'
import http from 'node:http'
import worker from './dist/server/index.js'
const db=new DatabaseSync(':memory:')
const DB={prepare(sql){let stmt=db.prepare(sql),args=[];return {bind(...a){args=a;return this},run:()=>stmt.run(...args),first:()=>stmt.get(...args),all:()=>({results:stmt.all(...args)})}}}
for(let body of ['第一','  ','第二',null]){
const r=await worker.fetch(new Request('http://localhost/ideas',body?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({nick:'泡泡',body})}:{}),{DB})
console.log(r.status,await r.text())
}
new Function((await (await worker.fetch(new Request('http://localhost/'),{DB})).text()).split('<script>')[1].split('</script>')[0])
