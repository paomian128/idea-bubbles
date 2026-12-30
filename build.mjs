import fs from 'node:fs'
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',fs.readFileSync('worker.mjs','utf8').replace('__PAGE__',()=>JSON.stringify(fs.readFileSync('index.html','utf8'))))
fs.mkdirSync('public',{recursive:true})
fs.copyFileSync('index.html','public/index.html')
