// 逐帧录成视频（1080p60，不掉帧）：node tools/record.mjs 输出.mp4 [并行数=3] [起秒 止秒]；EN=1 录英文版
// 画面只由时间决定，所以按幕切成几段同时录，再无损拼接并配上 build/score.m4a
import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';import {spawn} from 'node:child_process';import {once} from 'node:events';import fs from 'node:fs';
const R=fileURLToPath(new URL('..',import.meta.url)),{chromium}=createRequire(import.meta.url)('playwright');
const [,,out,nw='3',A='0',Z]=process.argv,FPS=60,N=+nw;if(!out)throw Error('用法：node tools/record.mjs 输出.mp4 [并行数] [起秒 止秒]');
const url='file://'+encodeURI(R+(process.env.EN?'en.html':'index.html'))+'?s=1080';
const tmp=fs.mkdtempSync(R+'build/rec_');let errs=0;
const open=async()=>{const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--mute-audio']}),p=await b.newPage({viewport:{width:1920,height:1080}});
  p.on('pageerror',e=>{errs++;console.log('[err]',e.message.slice(0,200))});await p.goto(url);await p.waitForFunction(()=>window.__ready,null,{timeout:60000});
  await p.addStyleTag({content:'#cover,#bar,#seek{display:none!important}*{cursor:none!important}'});return{b,p}};
const run=(args,opt)=>{const f=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y',...args],{stdio:['pipe','inherit','inherit'],...opt});const done=once(f,'close').then(([c])=>{if(c)throw Error('ffmpeg 退出码 '+c)});return{f,done}};
const first=await open(),{starts,tot}=await first.p.evaluate(()=>({starts:app.SC.map(s=>s.t0),tot:app.TOT}));
const a=Math.round(+A*FPS),z=Math.min(Math.floor(tot*FPS),Z?Math.round(+Z*FPS):1e9);
// 任务：每幕一段，空闲的浏览器领下一段
const cuts=[...new Set([a,...starts.map(s=>Math.round(s*FPS)).filter(x=>x>a&&x<z),z])],jobs=cuts.slice(0,-1).map((s,i)=>({i,s,e:cuts[i+1]}));
const queue=[...jobs].sort((x,y)=>(y.e-y.s)-(x.e-x.s)),t0=Date.now();let n=0;
const work=async w=>{const cdp=await w.p.context().newCDPSession(w.p);for(let j;j=queue.shift();){
  const {f,done}=run(['-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-vf','scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','medium','-crf','18','-maxrate','12M','-bufsize','24M','-g',FPS*2,'-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',`${tmp}/${String(j.i).padStart(2,'0')}.mp4`].map(String));
  for(let k=j.s;k<j.e;k++){await w.p.evaluate(T=>app.frame(T),k/FPS);const {data}=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:96,optimizeForSpeed:true});if(!f.stdin.write(Buffer.from(data,'base64')))await once(f.stdin,'drain');if(++n%600==0)console.log(`${n}/${z-a} 帧，${(n/(Date.now()-t0)*1000).toFixed(1)} 帧/秒`)}
  f.stdin.end();await done}await w.b.close()};
const ws=[first];while(ws.length<Math.min(N,jobs.length))ws.push(await open());await Promise.all(ws.map(work));
fs.writeFileSync(tmp+'/list.txt',jobs.map(j=>`file '${String(j.i).padStart(2,'0')}.mp4'`).join('\n'));
await run(['-f','concat','-safe','0','-i',tmp+'/list.txt','-ss',a/FPS,'-i',R+'build/score.m4a','-map','0:v','-map','1:a','-c','copy','-t',(z-a)/FPS,'-movflags','+faststart',out].map(String)).done;
fs.rmSync(tmp,{recursive:true});console.log(`完成 ${out}：${z-a} 帧，报错 ${errs}，用时 ${((Date.now()-t0)/60000).toFixed(1)} 分钟`);
