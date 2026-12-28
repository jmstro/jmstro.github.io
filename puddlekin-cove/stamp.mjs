// Gives sw.js a new cache key made from the files it saves. Run after any change.
import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const at=p=>new URL(p,import.meta.url),sw=readFileSync(at('sw.js'),'utf-8')
const files=JSON.parse(/files=(\[.*\])/.exec(sw)[1]),h=createHash('sha256')
for(const f of files)if(f!=='./')h.update(f).update(readFileSync(at(f)))
h.update(sw.replace(/puddlekin-[0-9a-f]+/,''))
writeFileSync(at('sw.js'),sw.replace(/puddlekin-[0-9a-f]+/,'puddlekin-'+h.digest('hex').slice(0,14)))
