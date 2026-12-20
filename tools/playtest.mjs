// 真实播放一遍：点击 → 自动放完，统计每幕帧率
import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const R=fileURLToPath(new URL('..',import.meta.url)),{chromium}=createRequire(import.meta.url)('playwright');
const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--mute-audio']});const p=await b.newPage({viewport:{width:1920,height:1080}});let err=0;
p.on('pageerror',e=>{err++;console.log('[err]',e.message.slice(0,200))});p.on('console',m=>m.type()=='error'&&(err++,console.log('[con]',m.text().slice(0,200))));
const t0=Date.now();await p.goto('file://'+encodeURI(R+(process.env.EN?'en.html':'index.html')));await p.waitForSelector('body.ready',{timeout:60000});console.log('加载',((Date.now()-t0)/1000).toFixed(1),'秒');
await p.evaluate(()=>{const f=app.frame;window.L=[];app.frame=f;let last=0;const o=document.querySelector('#au');const tick=n=>{L.push([o.currentTime,n-last]);last=n;requestAnimationFrame(tick)};requestAnimationFrame(tick)});
// 可选参数：起点秒 终点秒，只放一段
const [A,Z]=process.argv.slice(2).map(Number);await p.click('#go');if(Z)await p.evaluate(a=>{const s=document.querySelector('#seek'),e=new MouseEvent('click',{clientX:s.getBoundingClientRect().left+a/app.TOT*s.clientWidth});s.dispatchEvent(e);L.length=0},A);
await p.waitForFunction(Z=>{const T=document.querySelector('#au').currentTime,n=performance.now();window.S??={T,n};if(T!=S.T)S={T,n};return document.body.classList.contains('end')||n-S.n>4000||(Z&&T>Z)},Z||0,{timeout:300000,polling:500});
console.log(await p.evaluate(()=>document.body.classList.contains('end')?'已自动放完':'停在 '+document.querySelector('#au').currentTime.toFixed(1)+' 秒（只放一段时正常，否则是卡住）'));
console.log(await p.evaluate(()=>app.SC.map((s,i)=>{const e=i<app.SC.length-1?app.SC[i+1].t0:app.TOT,r=L.filter(x=>x[0]>s.t0&&x[0]<e).map(x=>x[1]).sort((a,b)=>a-b);if(!r.length)return s.id+' 未放';return s.id+' '+(1000*r.length/r.reduce((a,b)=>a+b,0)).toFixed(0)+'fps 最慢1% '+r[Math.floor(r.length*.99)].toFixed(0)+'ms'}).join('\n')));
if(Z)console.log('逐秒帧率',await p.evaluate(()=>{const c={};for(const x of L){const k=Math.floor(x[0]);c[k]=(c[k]||0)+1}return Object.entries(c).map(e=>e.join(':')).join(' ')}));
console.log('画布',await p.evaluate(()=>document.querySelector('#c').width+'x'+document.querySelector('#c').height),'报错',err);await b.close();
