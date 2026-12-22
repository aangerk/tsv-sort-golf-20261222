import{readFileSync as r}from'fs'
let a=(r(0)+'').split`\n`,k=s=>(s.split`\t`[1]||'').replace(/\d+/g,m=>m.padStart(999,0))
a.at(-1)||a.pop()
a.length&&console.log(a.sort((x,y)=>k(x)<k(y)?-1:k(x)>k(y)).join`\n`)
