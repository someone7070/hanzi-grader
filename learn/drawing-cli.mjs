import {readFileSync} from 'node:fs';
import {strokeTemplate,evaluateDrawing} from './handwriting.mjs';
try {
 const q=JSON.parse(process.argv[2]||'{"command":"help"}');
 if(q.command==='help')console.log(JSON.stringify({ok:true,result:{template:'hanzi',evaluate:'hanzi, strokes (normalized [x,y] points)'}}));
 else {
 if(typeof q.hanzi!=='string'||!/^\p{Script=Han}$/u.test(q.hanzi))throw Error('Expected one Han character');
 const data=JSON.parse(readFileSync(new URL('./strokes/'+encodeURIComponent(q.hanzi)+'.json',import.meta.url)));
 const result=q.command==='template'?strokeTemplate(data):q.command==='evaluate'?evaluateDrawing(data,q.strokes):(()=>{throw Error('Unknown command')})();
 console.log(JSON.stringify({ok:true,result}));
 }
}catch(e){console.log(JSON.stringify({ok:false,error:e.message}));process.exitCode=1}
