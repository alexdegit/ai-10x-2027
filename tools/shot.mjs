// node tools/shot.mjs 输出前缀 高度 "id:秒,id:秒" 或 "T:全局秒"
import {createRequire} from 'node:module';import path from 'node:path';import {fileURLToPath} from 'node:url';
const R=fileURLToPath(new URL('..',import.meta.url)),{chromium}=createRequire(import.meta.url)('playwright');
const [,,pre,h='540',list]=process.argv;const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']});const H=+h,p=await b.newPage({viewport:{width:Math.round(H*16/9),height:H}});
p.on('pageerror',e=>console.log('[err]',e.message.slice(0,300)));p.on('console',m=>['error','warning'].includes(m.type())&&console.log('[con]',m.text().slice(0,900)));
await p.goto('file://'+encodeURI(R+(process.env.EN?'en.html':'index.html'))+'?s='+H);await p.waitForFunction(()=>window.__ready,null,{timeout:40000}).catch(()=>console.log('未就绪'));
await p.addStyleTag({content:'#cover{display:none!important}'});if(list=='info')console.log(await p.evaluate(()=>app.SC.map(s=>s.id+' '+s.t0.toFixed(2)).join(' | ')+' 总 '+app.TOT));
else{let n=0;for(const it of list.split(',')){const [id,t]=it.split(':');await p.evaluate(([id,t])=>{const T=id=='T'?+t:app.SC.find(s=>s.id==id).t0+ +t;app.frame(T)},[id,t]);await p.screenshot({path:`${pre}${String(n++).padStart(2,'0')}.jpg`,type:'jpeg',quality:82})}}
console.log('gl',await p.evaluate(()=>document.querySelector('#c').getContext('webgl2').getError()));await b.close();
