// 单帧耗时：node tools/bench.mjs "film:4,film:16"（毫秒，1080p，中位数）
import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const R=fileURLToPath(new URL('..',import.meta.url)),{chromium}=createRequire(import.meta.url)('playwright');
const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('[err]',e.message.slice(0,300)));await p.goto('file://'+encodeURI(R+'index.html')+'?s=1080');await p.waitForFunction(()=>window.__ready,null,{timeout:40000});
for(const it of process.argv[2].split(',')){const [id,t]=it.split(':');console.log(it,await p.evaluate(([id,t])=>{const g=document.querySelector('#c').getContext('webgl2'),px=new Uint8Array(4),T=app.SC.find(s=>s.id==id).t0+ +t,a=[];for(let i=0;i<12;i++){const n=performance.now();app.frame(T+i/60);g.bindFramebuffer(g.FRAMEBUFFER,null);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);a.push(performance.now()-n)}return a.slice(2).sort((x,y)=>x-y)[5].toFixed(1)},[id,t]))}
await b.close();
