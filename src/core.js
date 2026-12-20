// 播放引擎：WebGL2 场景 + 转场着色器 + DOM 文字。一切由时间 T 决定，可任意跳转、可逐帧录制。
const $=s=>document.querySelector(s),cv=$('#c'),gl=cv.getContext('webgl2',{antialias:false,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
if(!gl)document.body.innerHTML='<p style="color:#fff;padding:40px">这个浏览器不支持 WebGL2，请换新版 Chrome / Edge / Safari。</p>';
gl.getExtension('EXT_color_buffer_float');gl.getExtension('OES_texture_float_linear');const ANI=gl.getExtension('EXT_texture_filter_anisotropic');
const EN=0;const Q=new URLSearchParams(location.search);let W=1920,H=1080;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-clamp(x),4);
const GL=`#version 300 es
precision highp float;precision highp int;precision highp sampler2DArray;out vec4 o;in vec2 v;uniform float t,P;uniform vec2 R;
#define S(a,b,x) smoothstep(a,b,x)
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0,1);return mix(mix(mix(h3(i),h3(i+e.yxx),f.x),mix(h3(i+e.xyx),h3(i+e.yyx),f.x),f.y),mix(mix(h3(i+e.xxy),h3(i+e.yxy),f.x),mix(h3(i+e.xyy),h3(i+1.),f.x),f.y),f.z);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float f3(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n3(p);p=p*2.03+1.7;a*=.5;}return s;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 aces(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
// 翻页：x 为横向坐标，w 页宽，c 卷轴位置，r 半径。返回 (采样x, 面:0正 1背 -1露出下页, 明暗)
vec3 curl(float x,float w,float c,float r){float d=x-c;if(d>r)return vec3(x,-1.,1.-.55*exp(-(d-r)*9.));
 if(d>0.){float a=asin(d/r),x2=c+r*(3.14159-a),x1=c+r*a;if(x2<=w)return vec3(x2,1.,.62+.38*cos(a*1.2));if(x1<=w)return vec3(x1,0.,.55+.45*cos(a));return vec3(x,-1.,.5);}
 float x2=c+r*3.14159-d;return x2<=w?vec3(x2,1.,1.):vec3(x,0.,1.-.3*exp(d*6.));}
`;
const VS=`#version 300 es
out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}`;
function sh(ty,s){const x=gl.createShader(ty);gl.shaderSource(x,s);gl.compileShader(x);return x}
function prog(fs,vs=VS){const p=gl.createProgram(),a=sh(gl.VERTEX_SHADER,vs),b=sh(gl.FRAGMENT_SHADER,fs.startsWith('#version')?fs:GL+fs);gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS)){const e=gl.getShaderInfoLog(a)+gl.getShaderInfoLog(b)+gl.getProgramInfoLog(p);console.error('shader: '+e.slice(0,600)+'\n@ '+fs.slice(0,120));if(!Q.get('s'))throw Error('shader')}
 return{p,u:{}}}
const U=(p,n)=>p.u[n]!==undefined?p.u[n]:(p.u[n]=gl.getUniformLocation(p.p,n));
function set(p,o){gl.useProgram(p.p);let k=0;for(const n in o){const v=o[n],l=U(p,n);if(v&&v.tex){gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(v.arr?gl.TEXTURE_2D_ARRAY:gl.TEXTURE_2D,v.tex);gl.uniform1i(l,k++)}else if(typeof v=='number')gl.uniform1f(l,v);else if(v.length==2)gl.uniform2fv(l,v);else if(v.length==3)gl.uniform3fv(l,v);else if(v.length==4)gl.uniform4fv(l,v)}}
function to(f){gl.bindFramebuffer(gl.FRAMEBUFFER,f?f.fb:null);gl.viewport(0,0,f?f.w:cv.width,f?f.h:cv.height)}
function draw(p,f,o){to(f);set(p,{R:[f?f.w:cv.width,f?f.h:cv.height],...o});gl.drawArrays(gl.TRIANGLES,0,3)}
const FMT={u8:[gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE],f16:[gl.RGBA16F,gl.RGBA,gl.HALF_FLOAT],f32:[gl.RGBA32F,gl.RGBA,gl.FLOAT]};
function fbo(w,h,f='u8',mip=0,near=0){const x={w,h,tex:gl.createTexture(),fb:gl.createFramebuffer()};gl.bindTexture(gl.TEXTURE_2D,x.tex);const L=mip?Math.floor(Math.log2(Math.max(w,h)))+1:1;gl.texStorage2D(gl.TEXTURE_2D,L,FMT[f][0],w,h);
 const F=near?gl.NEAREST:gl.LINEAR;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:F);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,F);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.bindFramebuffer(gl.FRAMEBUFFER,x.fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,x.tex,0);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);return x}
const mips=f=>{gl.bindTexture(gl.TEXTURE_2D,f.tex);gl.generateMipmap(gl.TEXTURE_2D)};
function cvs(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.textBaseline='alphabetic';return g}
// 画布 → 纹理；v 朝上
function upl(x,g,near){if(!x)x={tex:gl.createTexture()};gl.bindTexture(gl.TEXTURE_2D,x.tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,g.canvas);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
 if(near!=1)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,near==1?gl.NEAREST:gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,near==1?gl.NEAREST:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(ANI&&near!=1)gl.texParameterf(gl.TEXTURE_2D,ANI.TEXTURE_MAX_ANISOTROPY_EXT,8);return x}
const SERIF='"SHS",serif',SANS='"Helvetica Neue",Arial,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif',MONO='Menlo,Consolas,"PingFang SC","Microsoft YaHei",monospace';
// HDR 场景共用：用 mip 做辉光，再色调映射
let HDR,postP;const post=(out,k=.6,t=0)=>{mips(HDR);draw(postP,out,{a:HDR,k,t})};

const SC=[];const scene=s=>SC.push(s);
// —— 转场（a=上一幕 b=下一幕 P=0..1）——
const TR={
 halftone:`vec2 c=DOT;vec2 q=v-c;float z=mix(1.,22.,P*P*P);vec4 A=texture(a,c+q/z);float n=mix(26.,150.,P);vec2 g=v*vec2(n*1.778,n);g*=rot(.3);vec2 f=fract(g)-.5;vec4 B=texture(b,v);float r=S(.25,1.,P)*1.1*(.7+.6*dot(B.rgb,vec3(.33)));float m=S(r+.06,r-.06,length(f));o=mix(A,B,max(m,S(.85,1.,P)));`,
 page:`float e=P*P*(3.-2.*P);vec2 q=v;q.x+=(v.y-.5)*.16*sin(P*3.14);vec3 k=curl(q.x,1.,mix(1.1,-.5,e),.12);vec4 A=texture(a,vec2(k.x,v.y));if(k.y<0.)o=texture(b,v)*k.z;else if(k.y<.5)o=A*k.z;else o=vec4(mix(vec3(.86,.83,.76),A.rgb,.12)*k.z,1.);`,
 erase:`float n=5.,y=v.y*n+(fb(v*vec2(3.,9.))-.5)*.5;float r=clamp(floor(n-y),0.,n-1.);float x=mod(r,2.)<.5?v.x:1.-v.x;float p=P*1.12*(n+.4)-r;float d=p-x-(fb(v*vec2(4.,40.))-.5)*.35;float m=S(0.,.06,d);vec4 A=texture(a,v),B=texture(b,v);float dust=exp(-abs(d)*9.)*fb(v*vec2(30.,90.))*1.1;o=mix(A,B,m)+vec4(vec3(.9)*dust*(1.-P*.5),0.);`,
 burn:`vec2 q=(v-vec2(.56,.5))*vec2(1.778,1.);float d=length(q)*.62+(fb(v*vec2(9.,5.))-.5)*.75+(fb(v*38.)-.5)*.12;float p=P*1.75-.32;float e=p-d;vec4 A=texture(a,v+(fb(v*6.)-.5)*.06*S(-.4,0.,e)),B=texture(b,v);vec3 c=A.rgb*S(0.,-.16,e);c+=vec3(1.6,.55,.08)*exp(-abs(e+.015)*42.)*2.2+vec3(.6,.14,.02)*exp(-abs(e+.06)*14.);o=vec4(mix(c,B.rgb,S(0.,.03,e)),1.);`,
 tv:`vec2 q=v-.5;if(P<.5){float k=P*2.;float sy=mix(1.,.004,S(0.,.6,k)),sx=mix(1.,.004,S(.55,1.,k));vec2 u=q/vec2(sx,sy)+.5;vec4 A=texture(a,clamp(u,0.,1.));float in_=step(abs(u.x-.5),.5)*step(abs(u.y-.5),.5);o=A*in_+vec4(1.)*in_*S(.2,.7,k);o+=vec4(.7,1.,.8,1.)*exp(-length(q*vec2(1.778,1.)/vec2(sx+.01,sy+.01))*2.)*S(.4,.8,k)*.8;}else{float k=P*2.-1.;float sy=mix(.004,1.,S(.25,1.,k)),sx=mix(.004,1.,S(0.,.35,k));vec2 u=q/vec2(sx,sy)+.5;float in_=step(abs(u.x-.5),.5)*step(abs(u.y-.5),.5);o=(texture(b,clamp(u,0.,1.))+vec4(.5,1.,.7,0.)*S(.8,.2,k))*in_;}`,
 snow:`float k=sin(P*3.14159);vec2 u=v;float f=floor(t*30.);u.y=fract(u.y+k*k*3.*(P<.5?-P:1.-P));u.x+=(h2(vec2(floor(v.y*90.),f))-.5)*.16*k;vec4 A=P<.5?texture(a,u):texture(b,u);float n=h2(floor(v*vec2(480.,270.))+f*7.);float g=S(.35,1.,k);o=mix(A,vec4(vec3(n*.9),1.),g);o.rgb*=1.-.35*S(.02,0.,abs(fract(v.y*1.-P*3.)-.5)-.04);`,
 refine:`float n=mix(34.,540.,pow(P,2.6));vec2 g=vec2(n*1.778,n),c=(floor(v*g)+.5)/g;float h=h2(floor(v*g));vec4 A=texture(a,c),B=texture(b,P>.97?v:c);float m=S(h*.55+.05,h*.55+.2,P);o=mix(A,B,m);o.rgb*=1.+.5*sin(m*3.14);`,
 cut:`o=texture(b,v);`,
 dive:`float e=P*P*(3.-2.*P);vec2 q=v-vec2(.56,.5);vec4 A=vec4(0),B=vec4(0);for(int i=0;i<12;i++){float j=float(i)/12.;A+=texture(a,vec2(.56,.5)+q/(1.+e*(5.+2.*j)));B+=texture(b,.5+(v-.5)*(1.6-.6*e+.18*j*(1.-e)));}float l=length(q*vec2(1.778,1.)),m=S(.0,.25,e*1.5-l-.12);o=mix(A,B,m)/12.;o.rgb+=vec3(1.,.8,.35)*exp(-abs(e*1.5-l-.2)*14.)*.5*(1.-P);`,
 iris:`vec2 q=(v-.5)*vec2(1.778,1.);float l=length(q);if(P<.5){float r=mix(1.15,.0,S(0.,1.,P*2.));vec4 A=texture(a,.5+(v-.5)*(1.-.25*P));o=A*S(r,r-.02,l);}else{float k=P*2.-1.,r=mix(0.,1.2,S(0.,1.,k));vec4 B=textureLod(b,v,5.*(1.-k));o=B*S(r,r-.03,l)+vec4(.4,.8,1.,0.)*exp(-abs(l-r)*40.)*.4*(1.-k);}`,
 rush:`vec2 q=v-.5;vec4 A=vec4(0),B=vec4(0);for(int i=0;i<20;i++){float k=1.-float(i)/20.*.5*sin(P*3.14);A+=texture(a,.5+q*k*(1.-P*.5));B+=texture(b,.5+q*k);}float m=S(.4,.75,P);o=mix(A,B,m)/20.+vec4(vec3(.5)*pow(sin(P*3.14),3.),0.);`,
 melt:`float n=fb(v*vec2(5.,3.)+t*.2),m=S(0.,.22,P*1.25-n*.62-.5*(1.-v.y)*.8+.02);vec2 d=vec2(fb(v*7.)-.5,n-.2)*.45;vec4 A=texture(a,v+d*P),B=texture(b,v-d*(1.-P)*.6);o=mix(A,B,m);o.rgb+=.35*m*(1.-m)*4.*(.5+.5*cos(vec3(0.,2.,4.)+n*16.));`,
 ring:`vec2 q=(v-.5)*vec2(1.778,1.);float d=length(q),r=P*1.5,e=d-r+(fb(vec2(atan(q.y,q.x)*2.,t))-.5)*.1;vec4 A=texture(a,v+normalize(q+1e-4)*exp(-abs(e)*12.)*-.06),B=texture(b,v);o=mix(B,A,S(0.,.04,e));o.rgb+=vec3(.6,.8,1.)*exp(-abs(e)*26.)*(1.-P);`,
 // 金属球滚成地球：两幕的球每一刻都在同一个位置、同一个大小
 roll:`float e=P*P*(3.-2.*P);vec3 b_=mix(vec3(0.,0.,.3633),vec3(.40,-.02,.405),e);vec2 q=(v-.5)*vec2(1.778,1.)-b_.xy;float l=length(q),d=max(l-b_.z,0.);vec4 A=texture(a,v),B=texture(b,v);vec2 u=rot(1.04*(1.-e))*q/b_.z;float n=fb(u*2.2+7.),m=S(0.,.62,P*1.95-.42-n*.75-.12*u.x);vec3 ball=mix(A.rgb,B.rgb,m)+vec3(.25,.55,1.)*m*(1.-m)*.5;float k=S(0.,1.,P*(1.22+.95*exp(-d*4.5))-.14);vec3 bg=mix(A.rgb*mix(vec3(1.),vec3(.22,.12,.55),k),B.rgb,k);o=vec4(mix(bg,ball,S(.0018,-.0018,l-b_.z)),1.);`,
 // 黑暗里只剩一个红点：它飞到结尾红日的位置，纸从它身后铺开
 dot:`vec2 q=(v-.5)*vec2(1.778,1.);float e=S(0.,.62,P);vec2 c=vec2(.5334,.235)*e,w=q-c;float l=length(w),r=mix(.016,.0895,S(.1,.66,P));float R0=2.4*pow(max(P-.06,0.),2.1)+r*.9,n=(fb(w/max(l,.001)*2.2+l*3.+9.)-.5)*.14*S(0.,.5,P),k=S(.02,-.02,l-R0-n);vec4 A=texture(a,v),B=texture(b,v);vec3 bk=A.rgb*S(.25,.0,P);o=vec4(mix(bk,B.rgb,k)+vec3(1.,.25,.08)*exp(-max(l-R0-n,0.)*14.)*.5*(1.-k)*(1.-P),1.);float rr=l+(fb((q+vec2(.889,.5))*30.)-.5)*.008*e;o.rgb=mix(o.rgb,vec3(.80,.17,.09)*.96,S(r+.003,r-.004,rr)*S(.80,.64,P));`,
 sun:`vec4 A=texture(a,v),B=texture(b,v);vec2 q=(v-vec2(.93,.6))*vec2(1.778,1.);float g=S(0.,.6,P)*3.2/(.25+length(q)*1.4);vec3 c=A.rgb*(1.+g*2.)+vec3(1.,.93,.82)*g*g*.6;o=vec4(mix(min(c,1.),B.rgb,S(.5,1.,P)),1.);`};
const TP={};let FA,FB,clock=0,cur=-1;
// —— 文字 ——
const stage=$('#stage');
function mkText(s,i){s.els=(s.text||[]).map(d=>{const e=document.createElement('div');e.className='tx '+(d.c||'')+' '+(s.cls||'');e.style.cssText=`left:${d.x}%;top:${d.y}%;${d.css||''}`;const chars=[];
  d.h.split('\n').forEach((ln,li)=>{const L=document.createElement('div');L.className='ln';ln.split(/(\{[^}]*\})/).forEach(seg=>{let hi=seg[0]=='{';if(hi)seg=seg.slice(1,-1);const par=hi?document.createElement('em'):L;if(hi)L.append(par);(d.a=='line'?[seg]:seg.match(/[\x21-\x7e“”’·–]+|\s+|[^\x21-\x7e\s]/g)||[]).forEach(c=>{const b=document.createElement('b'),n=document.createElement('i');n.textContent=c.replace(/ /g,'\u00a0');b.append(n);par.append(b);chars.push(n)})});e.append(L)});
  e.style.visibility='hidden';stage.append(e);
  if(EN){const W0=stage.clientWidth,m=(d.w||(/\bc\b/.test(d.c||'')?90:95-d.x))/100*W0,w=e.offsetWidth;if(w>m)e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)/W0*100*m/w+'cqw'} // 英文更长，超宽就缩小
  return{d,e,chars,on:null}})}
const AN={rise:k=>`transform:translateY(${(1-eo(k))*115}%) rotate(${(1-eo(k))*7}deg)`,ink:k=>`opacity:${ss(0,1,k)};filter:blur(${(1-eo(k))*.22}em);transform:scale(${1+.18*(1-eo(k))})`,type:k=>`opacity:${k>.02?1:0}`,slam:k=>`opacity:${k>0?1:0};transform:scale(${1+2.2*Math.pow(1-clamp(k*1.6),3)})`,fade:k=>`opacity:${ss(0,1,k)}`,line:k=>`opacity:${ss(0,1,k)};transform:translateY(${(1-eo(k))*40}%)`,split:k=>`transform:translateX(${(1-eo(k))*-110}%)`};
function doText(s,t,on){for(const x of s.els){const d=x.d,out=d.out??(s.dur-(s.trOut||0)-.05),vis=on&&t>=d.at&&t<out+.45;if(x.on!==vis){x.e.style.visibility=vis?'visible':'hidden';x.on=vis}if(!vis)continue;
  const a=d.a||s.anim||'rise',sp=d.sp??(a=='type'?.055:.035),du=d.du??(a=='type'?.05:.7);x.chars.forEach((n,i)=>n.style.cssText=AN[a](clamp((t-d.at-i*sp)/du)));const q=clamp((t-out)/.4);x.e.style.opacity=1-q;if(d.f)d.f(x.e,t)}}
// —— 时间轴 ——
let TOT=0;
function layout(){let T=0;SC.forEach((s,i)=>{s.tr=i?s.tr||1:0;if(i)SC[i-1].trOut=s.tr;s.t0=i?T-s.tr:0;T=s.t0+s.dur});TOT=T}
function frame(T){T=clamp(T,0,TOT-1e-3);let i=SC.length-1;while(i&&T<SC[i].t0)i--;const s=SC[i],t=T-s.t0,p=i&&t<s.tr?t/s.tr:1;
 if(p<1){const a=SC[i-1],ta=T-a.t0;if(s.kind!='cut'){a.render(ta,FA);s.render(t,FB)}else s.render(t,FB,a);
  const w=s.kind=='cut'?TP.cut:TP[s.kind];draw(w,null,{a:FA,b:FB,P:p,t:T});doText(a,ta,true);SC.forEach((q,j)=>j!=i&&j!=i-1&&q.vis&&doText(q,0,false))}
 else{s.render(t,FB);draw(TP.cut,null,{a:FB,b:FB,P:1,t:T})}
 SC.forEach((q,j)=>{const on=j==i||(p<1&&j==i-1);if(!on&&q.vis)doText(q,0,false);q.vis=on});doText(s,t,true);
 if(cur!=i){cur=i;$('#era').textContent=s.era||'';$('#era').className=s.ec||''}$('#era').style.opacity=ss(.6,1.4,t)*(1-ss(s.dur-1.6,s.dur-1,t));$('#bar').style.width=T/TOT*100+'%'}
async function boot(){await Promise.all([document.fonts.load('900 40px SHS','年'),document.fonts.load('500 40px SHS','年')]).catch(()=>{});
 const s=Q.get('s');H=s?+s:Math.min(1080,Math.max(540,Math.round(innerHeight*Math.min(devicePixelRatio,1.5)/2)*2));W=Math.round(H*16/9/2)*2;cv.width=W;cv.height=H;
 FA=fbo(W,H,'u8',1);FB=fbo(W,H,'u8',1);HDR=fbo(W,H,'f16',1);
 postP=prog(`uniform sampler2D a;uniform float k;void main(){vec3 c=texture(a,v).rgb,g=vec3(0);for(int i=2;i<8;i++){float l=float(i);vec2 j=exp2(l)/R*.5;g+=(textureLod(a,v+j*vec2(1,1),l).rgb+textureLod(a,v+j*vec2(-1,1),l).rgb+textureLod(a,v+j*vec2(1,-1),l).rgb+textureLod(a,v-j,l).rgb)*.25/6.;}c=aces(c+g*k);c+=(h2(gl_FragCoord.xy+fract(t)*99.)-.5)/160.;o=vec4(c,1.);}`);
 layout();for(const s of SC)if(s.kind||s==SC[0])TP[s.kind]||=prog(`uniform sampler2D a,b;void main(){${(TR[s.kind]||TR.cut).replace('DOT','vec2(.8,.735)')}o.a=1.;}`);TP.cut||=prog(`uniform sampler2D a,b;void main(){${TR.cut}o.a=1.;}`);
 for(let i=0;i<SC.length;i++){const s=SC[i];mkText(s,i);await s.init?.();$('#load i').style.width=(i+1)/SC.length*100+'%';await new Promise(r=>setTimeout(r))}
 frame(0);window.__ready=true}
// —— 播放控制 ——
const au=$('#au');let playing=false,base=0,ts=0;
const now=()=>playing?(au.duration&&!au.paused&&!au.ended?au.currentTime:base+(performance.now()-ts)/1000):base;
let smooth=0,lastP=0;
function loop(){if(!playing)return;const p=performance.now();let T=now();const pred=smooth+(p-lastP)/1000;lastP=p;smooth=Math.abs(pred-T)>.12?T:pred+(T-pred)*.06;frame(smooth);if(smooth>=TOT-.05){pause();document.body.classList.add('end');return}requestAnimationFrame(loop)}
function play(){if(playing)return;if(base>=TOT-.1)base=0;document.body.classList.remove('end');playing=true;ts=lastP=performance.now();smooth=base;au.currentTime=base;au.play().catch(()=>{});document.body.classList.add('on');loop()}
function pause(){base=now();playing=false;au.pause()}
function seek(T){const p=playing;if(p)pause();base=clamp(T,0,TOT-.05);frame(base);if(p)play()}
function ui(){let h;const poke=()=>{document.body.classList.remove('idle');clearTimeout(h);h=setTimeout(()=>document.body.classList.add('idle'),1800)};addEventListener('mousemove',poke);
 $('#go').onclick=e=>{e.stopPropagation();document.body.classList.add('on');play()};stage.onclick=()=>document.body.classList.contains('on')&&(playing?pause():play());
 $('#seek').onclick=e=>{e.stopPropagation();seek(e.offsetX/$('#seek').clientWidth*TOT)};
 addEventListener('keydown',e=>{const go=d=>{const T=now();let i=SC.findLastIndex(s=>s.t0+s.tr*.5<=T+.01);i=clamp(i+d,0,SC.length-1);seek(i?SC[i].t0+SC[i].tr:0)};
  if(e.key==' '){e.preventDefault();playing?pause():play()}else if(e.key=='ArrowRight'||e.key=='PageDown')go(1);else if(e.key=='ArrowLeft'||e.key=='PageUp')go(-1);else if(e.key=='f')document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();else if(e.key=='Home')seek(0)})}
