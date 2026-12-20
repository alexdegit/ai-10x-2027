// ① 纸墨（开场与结尾共用）
const INK=`uniform sampler2D m;uniform float E;
float ridge(float x,float s,float h){return h*(fb(vec2(x*1.6+s,s))*.75+ns(vec2(x*6.+s,s*2.))*.12);}
void main(){vec2 p=vec2(v.x*1.778,v.y);vec3 c=vec3(.953,.925,.862);c*=.965+.05*fb(p*3.)+.035*(ns(p*vec2(240.,18.))-.5)+.03*(ns(p*vec2(20.,260.))-.5);c-=.10*S(.5,1.05,length(v-.5)*1.25);
 vec2 D=vec2(.8*1.778,.735);float tt=t;
 // 山：一层层晕开
 float g=S(2.2,7.5,tt);for(int i=0;i<5;i++){float f=float(i),s=3.+f*7.3;float y=ridge(p.x+tt*.012*(f+1.),s,.46-f*.055)-.035-.03*f;float edge=S(.006,-.004,v.y-y-(fb(p*26.)-.5)*.012);float fade=exp(-max(y-v.y,0.)*(9.-f));float on=S(0.,.35,g*1.5-f*.2-abs(p.x-1.42)*.28+(fb(p*4.+f)-.5)*.5);
  float w=edge*fade*on*(.22+.12*f)*(.65+.6*fb(p*vec2(7.,3.)+f));c=mix(c,vec3(.13,.14,.17),clamp(w,0.,.92));}
 c=mix(c,vec3(.95,.925,.87),.55*S(.2,.02,v.y)*fb(p*2.+tt*.05)*g);
 // 大字：墨从落点洇开
 float d=length(p-D);float n=fb(p*5.)*.5+fb(p*22.)*.16;float fr=(tt-1.25)*.95;float wet=S(0.,.22,fr-d*.62-n*.55);vec2 q=v+(vec2(fb(p*34.),fb(p*34.+9.))-.5)*.0045;float a=texture(m,q).r*(1.-E);float hal=textureLod(m,q,4.6).r*(1.-E);
 float dry=S(0.,1.6,fr-d*.62-n*.55-.3);float ink=S(.42-.2*wet,.6,a+(fb(p*60.)-.5)*.25)*wet;float tone=.74+.26*fb(p*vec2(6.,9.)+3.)+.25*(1.-S(.35,.95,hal));
 c=mix(c,vec3(.30,.31,.34),hal*wet*(1.-dry*.45)*.34);c=mix(c,vec3(.055,.05,.055),ink*clamp(tone,.5,.98));
 // 朱砂：落下、砸开、成日
 float fall=S(.15,1.2,tt);fall*=fall;float yy=mix(1.15,D.y,fall);float hit=step(1.2,tt)*(tt-1.2);float rad=tt<1.2?.016:.016+.074*(1.-exp(-hit*3.2));rad*=1.+(1.-exp(-hit*2.))*.05*(fb(vec2(atan(p.y-yy,p.x-D.x)*3.,2.))-.5)*2.;vec2 e=p-vec2(D.x,yy);e.y*=tt<1.2?.72:1.;
 float rr=length(e)+(fb(p*30.)-.5)*.008;float sun=S(rad+.003,rad-.005,rr);c=mix(c,vec3(.80,.17,.09)*(.86+.2*fb(p*14.))*(1.-.22*S(rad*.75,rad,rr)),sun*.96);
 float ring=hit*.5;c=mix(c,vec3(.80,.17,.09),.5*S(.012,0.,abs(rr-.09-ring*.35)-.001)*exp(-hit*3.)*step(1.2,tt));for(int i=0;i<14;i++){float f=float(i);float an=f*2.4+h1(f),l=.1+.17*h1(f+9.);vec2 sp=D+vec2(cos(an),sin(an))*l*(1.-exp(-hit*7.));c=mix(c,vec3(.78,.16,.08),S(.0015,-.001,length(p-sp)-.0015-.0055*h1(f+3.))*step(1.2,tt)*.9);}
 o=vec4(c,1.);}`;
{let p,m;const mk=async()=>{if(p)return;p=prog(INK);const g=cvs(1920,1080);g.fillStyle='#000';g.fillRect(0,0,1920,1080);g.fillStyle='#fff';g.font='900 640px SHS';g.textAlign='center';g.fillText('2027',800,640);m=upl(null,g)};
scene({id:'ink',dur:12,ec:'k',era:'公元 105 年　纸',cls:'ink serif vis',anim:'ink',init:mk,render:(t,f)=>draw(p,f,{t,m,E:0}),text:[
 {h:'AI 加速 {10 倍}',x:7,y:67,at:4.2,css:'font-size:7.4cqw',sp:.13,du:1.1},{h:'故事，从推特上一篇爆火的文章说起',x:7.3,y:83.6,at:5.6,c:'s mid',du:.9,sp:.03},{h:'Elad Gil《AI 10X acceleration in 2027》',x:7.1,y:88.8,at:7.1,c:'s',du:.9,sp:.02}]});
var END=()=>scene({id:'end',dur:13,kind:'dot',tr:2.4,ec:'k',era:'2027 年　你在哪里',cls:'ink serif vis',anim:'ink',init:mk,render:(t,f)=>draw(p,f,{t:t+.6,m,E:1}),text:[
 {h:'现在，正是对未来乐观的好时候',x:9,y:22,at:3,css:'font-size:3.1cqw',c:'mid',sp:.07,du:1,out:99},{h:'你，活在{哪一年}？',x:8.6,y:33,at:5.8,css:'font-size:8.4cqw',sp:.16,du:1.2,out:99}]});}

// ② 报纸
{let p,a,b;const PW=2600,PH=1800;
const wrap=(g,s,x,y,w,lh,max=99)=>{let l='',n=0;for(const c of s){if(g.measureText(l+c).width>w&&!'，。、》'.includes(c)){g.fillText(l,x,y);y+=lh;l='';if(++n>=max)return y}l+=c}g.fillText(l,x,y);return y+lh};
const words=(g,s,x,y,w,lh)=>{let l='';for(const c of s.split(' ')){if(g.measureText(l+c).width>w){g.fillText(l,x,y);y+=lh;l=''}l+=c+' '}g.fillText(l,x,y);return y+lh};
const base=()=>{const g=cvs(PW,PH);g.fillStyle='#e9e1cf';g.fillRect(0,0,PW,PH);g.fillStyle=g.strokeStyle='#1b1815';return g};
const rule=(g,y,h=4,x=100,w=PW-200)=>g.fillRect(x,y,w,h);
const quote=(g,x,y,w,q,z,n,fs=56)=>{g.fillStyle='#1b1815';g.font=`900 ${fs}px Georgia,SHS,serif`;y=words(g,q,x,y,w,fs*1.12);g.font='500 34px SHS';g.fillStyle='#4a443c';g.fillText(z,x,y+2);g.fillStyle='#b5301b';g.font='900 34px SHS';while(g.measureText(n).width>w-14)g.font=`900 ${parseInt(g.font.split(' ')[1])-1}px SHS`;g.fillText(n,x,y+52)};
scene({id:'news',dur:24.5,kind:'halftone',tr:1.5,era:'1605 年　报纸',init(){
 let g=base();g.textAlign='center';g.font='900 190px SHS';g.fillText('加 速 日 报',PW/2,230);rule(g,270,8);rule(g,284,2);g.font='500 34px SHS';g.fillText('2026 年 12 月 20 日　　发出两天，三千六百多万次浏览　　十五万人收藏',PW/2,332);rule(g,356,2);
 g.font='900 296px Georgia,SHS,serif';g.fillText('“Sounds',PW/2-250,640);g.fillText('about right.”',PW/2+130,900);g.font='900 54px SHS';g.fillStyle='#b5301b';g.fillText('马斯克：听起来，差不多就是这样',PW/2,990);g.fillStyle='#1b1815';rule(g,1030,3);g.textAlign='left';
 const c=(i)=>100+i*610;quote(g,c(0),1110,560,'“One of the best 2027 summaries i have seen”','我看过最好的 2027 总结之一','Eric Schmidt，谷歌前 CEO');quote(g,c(0),1420,560,'“Nailed it.”','说到点子上了','Alexis Ohanian，Reddit 联合创始人');
 quote(g,c(1),1110,560,'“Every educator should read this.”','每位教育工作者都该读一读','李飞飞，斯坦福大学教授');quote(g,c(1),1420,560,'“Good read on what’s coming in AI…”','想知道 AI 往哪走，值得一读','Brian Armstrong，Coinbase CEO');
 quote(g,c(2),1110,560,'“…a knack for predicting the future.”','他很会预测未来','Aravind Srinivas，Perplexity CEO');g.fillStyle='#1b1815';g.fillRect(c(2),1400,540,3);g.font='900 40px SHS';g.fillText('本报讯',c(2),1462);g.font='500 31px SHS';g.fillStyle='#332e28';wrap(g,'12 月 17 日，硅谷投资人 Elad Gil 发出长文《AI 10X acceleration in 2027》，列出他认为明年会发生的事。',c(2),1512,540,46);
 // 网点照片：一条起飞的曲线
 g.save();g.translate(c(3),1070);g.fillStyle='#d9cfb9';g.fillRect(0,0,570,640);g.fillStyle='#1b1815';for(let y=0;y<640;y+=11)for(let x=0;x<570;x+=11){const u=x/570,w=1-y/640,cu=.08+.86*Math.pow(u,5),sun=Math.hypot(u-.74,(w-.74)*1.12);let k=w<cu?.95:.18+.4*(1-w);if(sun<.15)k=0;g.beginPath();g.arc(x+6,y+6,k*6.6,0,7);g.fill()}g.fillStyle='#b5301b';g.globalCompositeOperation='multiply';g.beginPath();g.arc(.74*570,.26*640,88,0,7);g.fill();g.restore();
 for(let i=1;i<4;i++)g.fillRect(c(i)-27,1060,2,660);a=upl(null,g);
 g=base();g.textAlign='left';g.font='900 250px SHS';g.fillText('也有人摇头',100,360);rule(g,430,8);rule(g,446,2);const d=i=>100+i*1230;
 quote(g,d(0),620,1130,'“Nobody sane wants this. Nobody voted for it.”','正常人不想要这个，也没人投票同意过','Geoffrey Miller，进化心理学家',96);quote(g,d(1),620,1130,'“Jobs displacement wo a safety net prompts civil unrest”','丢了工作又没有保障，会引发动荡','John Treadway，读者评论',96);
 rule(g,1110,2);quote(g,d(0),1270,1130,'“EVERYONE outside that bubble [is] losing all patience”','硅谷圈外的人，正在失去全部耐心','Jon Stokes，Ars Technica 联合创始人',84);quote(g,d(1),1270,1130,'“AI first companies dominating a sector remains tiny”','靠 AI 称霸一个行业的公司，名单依然很短','Tom Goodwin，商业作家',84);b=upl(null,g);
 p=prog(`uniform sampler2D a,b;uniform vec4 K;uniform vec3 L;uniform float F;
 void main(){vec2 s=(v-.5)*vec2(1.778,1.);s*=rot(L.z);vec3 rd=normalize(vec3(s,1.5));rd.yz*=rot(-L.x);rd.xy*=rot(0.);rd.xz*=rot(L.y);vec3 c0=vec3(0,0,-K.z);c0.yz*=rot(-L.x);c0.xz*=rot(L.y);c0.xy+=K.xy;
  float tt=-c0.z/rd.z;vec3 h=c0+rd*tt;vec2 q=h.xy;float wr=(fb(q*1.3)-.5);tt-=wr*.03/rd.z;q=(c0+rd*tt).xy;vec2 hw=vec2(1.444,1.);
  // 桌面
  vec2 w=q*vec2(1.,6.);vec3 tb=mix(vec3(.10,.055,.03),vec3(.22,.125,.07),fb(w*2.+fb(q*4.)*1.5));tb*=.75+.25*ns(q*vec2(4.,160.));float sh=length(max(abs(q-vec2(.03,-.04))-hw+.05,0.));tb*=1.-.8*exp(-sh*9.);vec3 c=tb;
  vec2 u=(q/hw)*.5+.5;float x=u.x;vec3 k=vec3(x,0.,1.);if(F>0.){float fx=x+(u.y-.5)*.14*sin(F*3.14);k=curl(fx,1.,mix(1.1,-.45,F),.09);}
  bool in_=abs(q.y)<hw.y&&x>0.&&x<1.;vec3 pc;float al=0.;if(abs(q.y)<hw.y&&k.x>0.&&k.x<1.){if(k.y<0.){if(in_){pc=texture(b,u).rgb*k.z;al=1.;}}else if(k.y<.5){pc=texture(a,vec2(k.x,u.y)).rgb*k.z;al=1.;}else{pc=vec3(.80,.76,.67)*k.z;al=1.;}}else if(F>0.&&in_){pc=texture(b,u).rgb;al=1.;}
  if(al>0.){float cr=exp(-abs(q.y-.02)*60.)*.13+exp(-abs(q.x)*70.)*.08;pc*=1.-cr+.35*(fb(q*1.3+.06)-fb(q*1.3))*3.;pc*=.95+.1*ns(q*vec2(300.,300.));c=pc;}
  float l=1.25-.55*length(q-K.xy-vec2(-.35,.4))/max(K.z,.6);c*=clamp(l,.25,1.3);c=c*mix(vec3(1.),vec3(1.06,.98,.86),.8);
  c=mix(c,vec3(dot(c,vec3(.33))),.1);c*=1.-.35*S(.4,1.,length(v-.5)*1.3);o=vec4(c,1.);}`)},
 render(t,f){const k=[[0,0,0,3.3,-.15,.1,-.02],[2.6,0,.45,2.5,-.5,.2,-.05],[4,.0,.2,1.75,-.34,-.12,.035],[6.1,.02,.16,1.62,-.3,-.1,.03],[7.3,-.68,-.52,1.3,-.14,.06,-.012],[11.3,-.64,-.53,1.27,-.14,.03,-.006],[12.4,.62,-.52,1.3,-.14,-.04,.006],[15.2,.66,-.53,1.27,-.14,-.06,.012],[16.3,0,.0,2.62,-.16,.05,0],[17.8,0,-.03,2.72,-.06,.03,-.008],[24.6,0,-.04,2.62,-.04,-.02,.005]];
  let i=0;while(i<k.length-2&&t>k[i+1][0])i++;const A=k[i],B=k[i+1],q=ss(A[0],B[0],t),z=A.map((x,j)=>mix(x,B[j],q));draw(p,f,{t,a,b,K:[z[1],z[2],z[3],0],L:[z[4],z[5],z[6]],F:ss(15.7,17.3,t)})}})}

let XT;
// ③ 黑板 → 科幻塔楼：25 年的难题，和 2026 这一年
{let pb,pt,gb,mb,gt,mt;const D=SERIES[0];
// 2000–2025 年被解决的难题（* = 大字）。年份取公布或确认的年份
const L=`2000 埃尔德什–格雷厄姆问题|2001 谷山–志村猜想*|2001 n! 猜想|2002 卡塔兰猜想|2002 强完美图猜想|2002 双泡猜想|2002 素数判定有快速算法|2003 庞加莱猜想*|2003 几何化猜想|2003 凯姆尼茨猜想|2003 永田猜想|2004 格林–陶定理*|2004 有限单群分类|2004 斯坦利–威尔夫猜想|2004 驯服猜想|2005 拉克斯猜想|2006 尼伦伯格–特雷夫猜想|2007 道路着色问题|2007 西洋跳棋必和|2008 塞尔模性猜想*|2008 朗兰兹基本引理|2009 克维尔不变量问题|2009 曲面子群猜想|2010 相异距离问题*|2010 赫希猜想|2010 魔方最多 20 步|2011 布洛赫–加藤猜想|2011 佐藤–泰特猜想|2011 汉娜·诺伊曼猜想|2011 埃伦普赖斯猜想|2012 虚哈肯猜想|2012 威尔莫尔猜想|2012 劳森猜想|2012 数独至少 17 个数|2013 素数间隔有界*|2013 弱哥德巴赫猜想|2013 卡迪森–辛格问题|2013 三角剖分猜想|2014 高斯相关不等式|2014 开普勒猜想机器验证|2015 埃尔德什差异问题|2015 维诺格拉多夫中值|2015 伴影月光猜想|2015 罗塔猜想|2016 八维球堆积*|2016 二十四维球堆积|2016 帽子集问题|2016 布尔勾股数问题|2017 五边形铺砖分类|2017 第五舒尔数|2018 球面 g 猜想|2018 埃尔德什和集猜想|2019 灵敏度猜想*|2019 达芬–谢弗猜想|2019 海德涅米猜想|2019 三立方和：42|2020 康威结问题|2020 康纳斯嵌入问题|2020 林格尔猜想|2020 凯勒猜想|2021 安德烈–奥尔特猜想|2021 EFL 图着色猜想|2021 单位猜想|2022 卡恩–卡莱猜想|2022 本原集猜想|2023 爱因斯坦铺砖*|2023 第九戴德金数|2023 望远镜猜想|2023 米尔诺猜想|2024 几何朗兰兹猜想*|2024 第五个忙碌海狸|2024 移动沙发问题|2024 床铺猜想|2025 三维挂谷猜想*|2025 沟畑–竹内猜想`.split('|').map(s=>({y:+s.slice(0,4),n:s.slice(5).replace('*',''),s:s.endsWith('*')}));
// 排版：小字两列，大字独占一行
let yy=0,col=0;L.forEach(e=>{if(e.s){if(col){yy+=44;col=0}e.py=yy+62;e.px=0;yy+=92}else{e.py=yy+32;e.px=col*300;if(col)yy+=44;col^=1}});const LH=yy;
const BT=[2.6,13.2],cnt=y=>{const x=-.42+(y-2000)/27*1.92;let j=0;while(j<D.length-2&&x>D[j+1][0])j++;const a=D[j],b=D[j+1];return((a[1]+(b[1]-a[1])*clamp((x-a[0])/(b[0]-a[0])))+.66)/1.4*345};
const X=y=>880+(y-2000)/27*920,Y=n=>960-n/112*690;
const yearAt=t=>2000+25.6*Math.pow(clamp((t-BT[0])/(BT[1]-BT[0])),.94);
// 2026：日期、题名、一句话、分量、停留秒数
const M=[['1 月','埃尔德什 728 号难题','第一道几乎由 AI 独立解开的',0,1.15],['5 月 20 日','单位距离猜想','悬了 80 年，被 AI 推翻',1,1.5],['7 月 19 日','雅可比猜想','悬了 87 年，三维以上被推翻',1,1.5],['8 月 1 日','非 sofic 群','1999 年的悬案，AI 造出了例子',0,1.1],['8 月 5 日','森多夫猜想','陶哲轩核对了 AI 的证明',0,1.15],['8 月 12 日','668 阶哈达玛矩阵','几十年没人找到的一张数表',0,1.15],['9 月 8 日','纳维–斯托克斯方程','千禧难题。有外力的情形已有机器证明，学界仍在核对',2,2.6],['11 月 20 日','黎曼猜想','悬了 167 年。机器验证已通过，等待同行评审',2,3.3],['12 月 7 日','abc 猜想','机器证明已提交，还在核对',1,1.4]];
const T1=14.1,YM=[2026.04,2026.38,2026.55,2026.6,2026.64,2026.7,2026.76,2026.89,2026.94];let acc=T1;M.forEach(m=>{m.a=acc;acc+=m[4];m.b=acc});const T2=acc;
const pos=t=>{if(t<T1)return-1.6+1.6*ss(T1-1.6,T1,t);for(let i=0;i<M.length;i++){const m=M[i];if(t<m.b){const mv=.42;return i+(i<M.length-1?ss(m.b-mv,m.b,t):0)+.0}}return M.length-1};
const FAR='克鲁泽猜想,迪克斯米耶猜想,不变子空间问题,费尔普斯–罗德里格斯猜想,埃尔德什 146 号,埃尔德什 180 号,埃尔德什 183 号,迪尼茨–加格–戈曼斯猜想,海尔–拉马纳坦–托皮瓦拉猜想,卡约洛–费罗尼–霍斯特'.split(',');
scene({id:'math',dur:T2+8,kind:'page',tr:1.5,ec:'top',era:'1801 年　黑板',init(){gb=cvs(1920,1080);mb=upl(null,gb);gt=cvs(1920,1080);mt=upl(null,gt);
 pb=prog(`uniform sampler2D m,n;uniform float G;void main(){vec2 sh=vec2(sin(t*40.),cos(t*37.))*.002*G*(1.-G)*4.;vec2 q=v+sh;vec2 p=vec2(q.x*1.778,q.y);
  // 碎成发光的格子，从红点处散开
  vec2 N=vec2(80.,45.),id=floor(q*N),f=fract(q*N)-.5;float h=h2(id+3.),d0=length((id/N-vec2(.93,.75))*vec2(1.778,1.));float e=G*2.6-d0*.95-h*.55;float go=S(0.,.5,e);vec4 B=texture(n,v);
  if(go>=1.){o=B;return;}
  float bt=.94;vec3 c;if(q.y<bt){c=vec3(.075,.135,.115)*(.8+.5*fb(p*2.5))+.05*fb(p*vec2(2.,14.)*rot(.4));c*=1.-.6*exp(-(bt-.02-q.y)*26.);}else c=vec3(.10,.06,.04);if(abs(q.y-bt)<.02){float y=(q.y-bt)/.02;c=vec3(.42,.25,.12)*(.7+.4*fb(vec2(p.x*40.,y)))*(1.-.5*abs(y+.3));}
  vec4 s=texture(m,q);float gr=S(.30,.62,fb(p*vec2(170.,210.))+.17);c=mix(c,s.rgb/max(s.a,.01),clamp(s.a*(.40+.72*gr),0.,.96));c*=1.-.5*S(.45,1.05,length(v-.5)*1.3);
  float sz=.5*(1.-go);float in_=step(max(abs(f.x),abs(f.y)),sz+.001);vec3 hot=mix(vec3(1.,.45,.2),vec3(.5,.75,1.),h);c=mix(c,hot*(1.+h),S(.02,.5,go));c=mix(B.rgb,c,in_*(1.-S(.75,1.,go)));c+=hot*exp(-abs(e)*9.)*.5*step(.001,G);o=vec4(min(c,1.),1.);}`);
 // 夜里的数据塔楼，镜头一直上升
 pt=prog(`uniform sampler2D m;uniform float Y,V,F,Z;void main(){vec2 s=(v-.5)*vec2(1.778,1.);s*=1.+Z*.6;vec3 c=mix(vec3(.010,.006,.030),vec3(.10,.022,.13),S(.5,-.7,s.y))+vec3(.30,.10,.05)*S(-.1,-.75,s.y)*.5;c+=vec3(.05,.10,.22)*pow(fb(s*1.6+vec2(0.,Y*.05)),2.);
  for(int i=0;i<7;i++){float f=float(i),k=mix(5.2,.85,f/6.);float sp=1./k;vec2 q=vec2(s.x*k+f*7.3,s.y*k+Y*(.35+1.5*f/6.));float w=1.15,ci=floor(q.x/w),r=h1(ci*3.1+f*17.);float gap=step(.42+.05*f,r);vec2 u=vec2(fract(q.x/w),q.y);float ed=S(.04,.06,u.x)*S(.96,.94,u.x);if(f>4.5&&abs(s.x+.28)<.36)gap=0.;if(f>3.5&&s.x>-.2&&s.x<.62)gap*=.0;if(gap*ed<.5)continue;
   vec2 wn=vec2(u.x*14.,q.y*9.);vec2 wi=floor(wn),wf=fract(wn)-.5;float on=step(.60,h2(wi+ci*31.+f*9.))*(.35+.65*step(.3,fract(h2(wi+ci)*7.+t*.15)));float win=S(.40,.30,abs(wf.x))*S(.34,.22,abs(wf.y))*on;vec3 k1=mix(vec3(.25,.62,1.),vec3(1.,.30,.55),h1(ci+f*3.));k1=mix(k1,vec3(1.,.72,.30),step(.72,h1(ci*7.+f)));
   float fog=f/6.;vec3 body=mix(c*.75,vec3(.012,.010,.030),fog*.9);float rib=S(.03,.0,abs(u.x-.5))*.8+S(.016,.0,abs(u.x-.06))+S(.016,.0,abs(u.x-.94));float blur=exp(-V*2.2);body+=k1*win*(.10+.75*fog)*blur+k1*on*.10*(1.-blur)*(.3+fog);body+=k1*rib*(.12+.45*fog)*(.6+.4*sin(q.y*1.3-t*3.+ci));float band=S(.04,0.,abs(fract(q.y*.21+r)-.5));body+=k1*band*.5*fog;c=body;}
  // 上升气流
  for(int i=0;i<3;i++){float f=float(i);vec2 q=vec2(s.x*(26.+f*13.),s.y*(1.4+f*.5)+Y*(2.4+f)+h1(floor(s.x*(26.+f*13.))+f*5.)*9.);float r=h2(vec2(floor(q.x),floor(q.y)+f*40.));c+=vec3(.75,.85,1.)*step(.955,r)*S(.5,.0,abs(fract(q.x)-.5))*S(0.,.5,fract(q.y))*S(1.,.6,fract(q.y))*(.10+.7*min(V,1.));}
  c*=1.-.55*Z;c*=1.-.45*S(-.35,-.1,s.x)*S(1.2,.5,s.x)*S(.42,.1,abs(s.y))*(1.-Z);c+=vec3(1.,.62,.25)*F*(.10+.5*exp(-length(s-vec2(-.297,-.02))*2.6));
  vec4 T=texture(m,v);c=c*(1.-T.a*.82)+T.rgb*T.rgb*1.35;o=vec4(c,1.);}`)},
 render(t,f){const G=ss(BT[1]+.1,BT[1]+2.3,t),grow=clamp((t-BT[0])/(BT[1]-BT[0]));
  if(G<1){const c=gb;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,1920,1080);const W_='#eee9dc',YE='#ffd75e',RE='#ff5a3c';c.lineCap=c.lineJoin='round';c.textAlign='left';
   c.fillStyle=W_;c.globalAlpha=ss(1.1,1.7,t);c.font='900 84px SHS';c.fillText('数学，先撞上了拐点',96,188);c.globalAlpha=ss(1.8,2.4,t);c.font='500 46px SHS';c.fillText('过去 25 年，人类解开约 110 道难题',100,268);c.globalAlpha=1;
   // 滚动名单
   const y=yearAt(t);let i=0;while(i<L.length-1&&L[i+1].y<=y)i++;const fr=clamp(y-L[i].y);let a=L.findIndex(e=>e.y==L[i].y);const b=i,head=mix(L[a].py,(L[b+1]||L[b]).py,fr);const off=Math.max(0,head-520);
   c.save();c.beginPath();c.rect(90,300,720,740);c.clip();for(const e of L){const Yp=330+e.py-off;if(Yp<270||Yp>1080||e.py>head+30)continue;const al=ss(300,380,Yp)*clamp((head+30-e.py)/30);c.globalAlpha=al;if(e.s){c.fillStyle=YE;c.font='900 58px SHS';c.fillText(e.n,100,Yp);c.globalAlpha=al*.8;c.font='500 30px SHS';c.fillText(e.y,100+c.measureText('').width+e.n.length*60,Yp)}else{c.fillStyle=W_;c.globalAlpha=al*.72;c.font='500 27px SHS';c.fillText(e.n,100+e.px,Yp)}}c.restore();
   // 曲线
   c.globalAlpha=ss(1.6,2.4,t);c.strokeStyle=c.fillStyle=W_;c.lineWidth=4;c.beginPath();c.moveTo(864,300);c.lineTo(864,976);c.lineTo(1830,976);c.stroke();c.font='500 30px SHS';c.textAlign='center';[2000,2005,2010,2015,2020,2025].forEach(n=>{c.fillText(n,X(n),1022)});c.globalAlpha=1;
   if(t>BT[0]){c.lineWidth=9;c.beginPath();for(let q=2000;q<=y+.001;q+=.1)c[q==2000?'moveTo':'lineTo'](X(q),Y(cnt(q)));c.lineTo(X(y),Y(cnt(y)));c.stroke();
    const below=new Set([2001,2003,2004,2008,2024,2025]);for(const e of L)if(e.s&&y>e.y+.35){const k=eo((y-e.y-.35)/.9),px=X(e.y+.35),py=Y(cnt(e.y+.35)),B=below.has(e.y);c.globalAlpha=k;c.fillStyle=YE;c.beginPath();c.arc(px,py,9,0,7);c.fill();c.strokeStyle=YE;c.lineWidth=2.5;const dx=B?46:-34,dy=B?(e.y>=2024?(e.y==2024?120:66):26):-30;c.beginPath();c.moveTo(px,py);c.lineTo(px+dx*k,py+dy*k);c.stroke();c.textAlign=B?'left':'right';c.font='900 32px SHS';let tx=px+dx+(B?8:-8);if(e.y>=2024){c.textAlign='right';tx=1850;c.fillText(e.n,tx,py+dy+38)}else c.fillText(e.n,tx,py+dy+10)}
    c.globalAlpha=1;const px=X(y),py=Y(cnt(y));c.fillStyle=RE;c.beginPath();c.arc(px,py-ss(BT[1]-.1,BT[1]+1.1,t)*600,20+3*Math.sin(t*9),0,7);c.fill();c.font='900 46px SHS';c.textAlign='center';c.globalAlpha=1-ss(BT[1],BT[1]+.4,t);c.fillText(Math.floor(y)+' 年',px,py-42);c.textAlign='left';c.fillText(Math.round(cnt(y))+' 道',px+34,py+14);c.globalAlpha=1}
   upl(mb,gb)}
  if(t>BT[1]-.1){const c=gt,P_=pos(t),V=Math.abs(pos(t+.03)-pos(t-.03))/.06,Z=ss(T2,T2+1.6,t),S_=470,bx=640,fy=560;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,1920,1080);let F=0;M.forEach(m=>{if(m[3])F=Math.max(F,(m[3]==2?1:.4)*Math.exp(-Math.max(0,t-m.a)*1.8)*(t>m.a-.05))});
   if(Z<1){const A=1-ss(0,.3,Z);c.globalAlpha=A;
    c.textAlign='left';FAR.forEach((n,i)=>{const u=((i*.173+P_*.36)%1.25)-.12;let cl=ss(190,290,u*1080);M.forEach((m,j)=>{cl*=ss(95,190,Math.abs(u*1080-12-(fy-(j-P_)*S_)-(m[2]?30:0)))});c.globalAlpha=A*.30*Math.sin(clamp(u)*3.14)*cl;c.fillStyle='#9fc4ff';c.font='500 30px SHS';c.fillText(n,i%2?1290+(i*97)%210:90+(i*53)%120,u*1080)});
    // 光柱与红点
    c.globalAlpha=A;const gr=c.createLinearGradient(0,fy,0,1080);gr.addColorStop(0,'#fff3cf');gr.addColorStop(1,'#ff9a3c');c.fillStyle=gr;c.fillRect(bx-5,fy,10,600);c.globalAlpha=A*.25;c.fillRect(bx-16,fy,32,600);c.globalAlpha=A;
    M.forEach((m,i)=>{const d=i-P_,yv=fy-d*S_,big=m[3]==2;if(yv<-160||yv>1250)return;const foc=1-clamp(Math.abs(d)*1.25),al=A*(d>0?1-ss(.25,.85,d):mix(1,.30,ss(0,.8,-d))*(1-ss(1,1.3,-d))),sc=mix(.72,1,ss(0,1,foc));const on=clamp((t-m.a+.25)/.35);c.save();c.translate(bx,yv);c.scale(sc,sc);c.globalAlpha=al;
     c.strokeStyle=c.fillStyle=m[3]?'#ffc850':'#cfe2ff';c.lineWidth=3;c.beginPath();c.moveTo(-46,0);c.lineTo(46,0);c.stroke();c.beginPath();c.arc(0,0,13,0,7);c.fill();if(m[3]&&t>m.a-.1)for(let k=0;k<(big?3:1);k++){const q=t-m.a-k*.22;if(q>0&&q<1.6){c.globalAlpha=al*(1-q/1.6);c.lineWidth=5*(1-q/1.6)+1;c.beginPath();c.arc(0,0,q*(big?620:330),0,7);c.stroke()}}c.globalAlpha=al;
     c.textAlign='right';c.font=`900 ${big?66:56}px SHS`;c.fillStyle='#fff';c.fillText(m[0],-70,big?22:20);c.textAlign='left';const fs=big?(i==7?196:128):m[3]?112:86;const pop=1+(m[3]?.35:.1)*Math.pow(1-on,3);c.save();c.translate(74,fs*.36);c.scale(pop,pop);c.font=`900 ${fs}px SHS`;c.fillStyle=m[3]?'#ffd166':'#eaf2ff';c.fillText(m[1],0,0);c.restore();c.globalAlpha=al*clamp((t-m.a-.1)/.4)*(d>-.5);c.font='500 38px SHS';c.fillStyle='#e8ecff';c.fillText(m[2],80,fs*.36+68);c.restore()});
    c.globalAlpha=A;c.fillStyle='#ff4a2c';c.beginPath();c.arc(bx,fy-ss(0,1,0)*0,24+3*Math.sin(t*9),0,7);c.fill();
    // 计数
    const i=Math.max(0,Math.min(M.length-1,Math.floor(P_))),n=P_<0?110+(cnt(YM[0])-110)*clamp(1+P_/1.6):mix(cnt(YM[i]),cnt(YM[Math.min(i+1,M.length-1)]),P_-i);c.textAlign='left';c.globalAlpha=A*ss(T1-.9,T1-.2,t);c.fillStyle='#fff';c.font='900 64px SHS';c.fillText('2026 年，这一年',90,130);c.textAlign='right';c.font='500 34px SHS';c.fillText('累计解开约',1700-190,130);c.font='900 120px SHS';c.fillStyle='#ffd166';c.fillText(Math.round(n),1735,150);c.font='500 34px SHS';c.fillStyle='#fff';c.fillText('道',1790,130)}
   if(Z>0){ // 拉远：看整条曲线
    const k=ss(.32,1,Z),cx=y=>170+(y-2000)/27*1560,cy=n=>930-n/345*800;c.globalAlpha=k;c.strokeStyle='#e9eefc';c.lineWidth=7;c.lineCap=c.lineJoin='round';c.beginPath();for(let q=2000;q<=2025.6;q+=.1)c[q==2000?'moveTo':'lineTo'](cx(q),cy(cnt(q)));c.stroke();const up=ss(T2+.5,T2+2,t),yE=2025.6+1.4*up;const g2=c.createLinearGradient(0,cy(110),0,cy(331));g2.addColorStop(0,'#ff9a3c');g2.addColorStop(1,'#fff0b8');c.strokeStyle=g2;c.lineWidth=12;c.beginPath();for(let q=2025.6;q<=yE+.001;q+=.02)c[q==2025.6?'moveTo':'lineTo'](cx(q),cy(cnt(q)));c.stroke();c.fillStyle='#ff4a2c';c.beginPath();c.arc(cx(yE),cy(cnt(yE)),22,0,7);c.fill();
    c.fillStyle='#cdd8f5';c.textAlign='center';c.font='500 30px SHS';[2000,2005,2010,2015,2020,2025].forEach(n=>c.fillText(n,cx(n),990));c.textAlign='right';c.font='900 32px SHS';c.fillStyle='#ffd166';[[1,0],[2,0],[6,0],[7,1]].forEach(([i])=>{const yy=YM[i],a=clamp((yE-yy)*9);c.globalAlpha=k*a;c.fillText(M[i][1],cx(yy)-30,cy(cnt(yy))+(i==7?-12:i==6?16:10))});
    c.textAlign='left';c.fillStyle='#fff';const ln=(x,y,sz,at,col,str)=>{const k=eo((t-T2-at)/.55);if(k<=0)return;c.globalAlpha=clamp((t-T2-at)*5);c.save();c.translate(x,y);const z=1+.35*(1-k);c.scale(z,z);c.fillStyle=col;c.font=`900 ${sz}px SHS`;c.fillText(str,0,0);c.restore()};ln(170,176,58,.8,'#fff','过去 25 年，全人类解开约 110 道难题');ln(166,308,112,2.1,'#ffd166','2026 一年，约 220 道');ln(170,412,74,3.9,'#fff','一年，抵得上过去 50 年');c.globalAlpha=.75*ss(T2+2.6,T2+3.2,t);c.fillStyle='#fff';c.font='500 21px SHS';c.fillText('维基百科著名难题＋埃尔德什难题（2025 年 9 月起计入），图表引自 Elad Gil，数值为估读。2026 年部分证明只经过机器验证，仍在核对。',170,1044)}
   c.globalAlpha=1;upl(mt,gt);const YY=P_*1.5+t*.16+ss(T2,T2+2,t)*.6;if(G<1){draw(pt,HDR,{t,m:mt,Y:YY,V:Math.min(2,V*.8),F,Z});post(XT||(XT=fbo(W,H)),.55,t);draw(pb,f,{t,m:mb,n:XT,G})}else{draw(pt,HDR,{t,m:mt,Y:YY,V:Math.min(2,V*.8),F,Z});post(f,.55,t)}}
  else draw(pb,f,{t,m:mb,n:mb,G:0});
  const er=t>BT[1]+1.2?'2026 年　这一年':'1801 年　黑板';if(this.era!=er){this.era=er;this.ec=t>BT[1]+1.2?'':'top';cur=-1}}})}

// ④ 默片 → 通电上色 → 无人工厂
{let p,X2,XO;// ④ 下半场：公司的金字塔。命令一层层往下传 → 每个单元自己点亮 → 拆开、组队、再重排
const ORG_F=`flat in float w;in vec3 n,p;in vec2 q;in float e,hz,dm;uniform vec3 ro;uniform vec3 Bg;void main(){vec3 rd=normalize(p-ro),N=normalize(n);if(dot(N,rd)>0.)N=-N;vec3 r=reflect(rd,N);float m=max(abs(q.x),abs(q.y)),ed=S(.80,.96,m),fr=pow(1.-max(dot(N,-rd),0.),4.);
 vec3 env=vec3(.50,.62,.80)*S(.45,.95,r.y)*.9+vec3(.35,.45,.60)*S(.06,.0,abs(r.y-.12))*.5+vec3(.9,.38,.15)*S(.2,1.,-r.y)*.25;vec3 c=vec3(.020,.022,.028)*(1.+1.4*max(N.y,0.))+env*(.10+.75*fr)+vec3(.10,.12,.16)*ed*.35;
 vec3 hot=mix(vec3(1.,.20,.035),vec3(1.,.66,.30),clamp(w*.8+e*.25,0.,1.));c+=hot*e*(.16+.35*(1.-m)*(1.-m)+1.35*ed);c=mix(Bg,c*dm,exp(-hz));o=vec4(c,1.);}`;
const ORG_V=`#version 300 es
precision highp float;precision highp int;layout(location=0) in vec4 h;layout(location=1) in vec4 a;layout(location=2) in vec4 b;uniform vec4 CT[13];uniform vec3 ro,ru,rv,rw;uniform float U,SX,Mi,M;flat out float w;out vec3 n,p;out vec2 q;out float e,hz,dm;
#define S(x,y,z) smoothstep(x,y,z)
mat2 R2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 kn(float f){float r=2.+cos(3.*f);return 6.1*vec3(r*cos(2.*f),r*sin(2.*f),-1.25*sin(3.*f));}
mat3 fr(vec3 T){vec3 s=normalize(cross(T,vec3(.13,.21,.97)));return mat3(T,s,cross(T,s));}
void main(){int f=gl_VertexID/6,k=gl_VertexID%6,ax=f/2;float sg=float(f%2)*2.-1.;q=vec2(k==1||k==2||k==4?1.:-1.,k==2||k==4||k==5?1.:-1.);vec3 v0=ax==0?vec3(sg,q):ax==1?vec3(q.y,sg,q.x):vec3(q,sg),N=ax==0?vec3(sg,0,0):ax==1?vec3(0,sg,0):vec3(0,0,sg);w=h.w;dm=1.;vec3 P;mat3 B;vec3 sz;
 if(M>.5){ // 任务：在各个小队之间穿行的光
  vec3 A=CT[int(h.x)].xyz,C=CT[int(h.y)].xyz,D=(A+C)*.5+vec3(a.xyz)*7.;float t=fract(U*(.22+.2*w)+w*17.);t=t*t*(3.-2.*t);P=mix(mix(A,D,t),mix(D,C,t),t);vec3 T=normalize(mix(D-A,C-D,t)+1e-4);B=fr(T);sz=vec3(.75,.05,.05)*S(5.9,7.2,U-w)*(1.-S(9.4,10.4,U+w*.5))*S(0.,.12,t)*S(1.,.88,t);e=2.6;}
 else{float w2=fract(w*7.13),w3=fract(w*31.7);float k1=S(0.,1.,(U-4.5-w*1.5-(10.5-h.y)*.028)/2.1),k2=S(0.,1.,(U-9.5-w2*1.3)/2.3);
  // 小队：球、环、方阵、双螺旋，各自转着
  int c=int(a.w);mat3 G=mat3(1.);float g=U*(.35+.12*float(c%3))*(c%2==0?1.:-1.)+float(c);G[0].xz=R2(g)*G[0].xz;G[1].xz=R2(g)*G[1].xz;G[2].xz=R2(g)*G[2].xz;mat3 G2=mat3(1.);float g2=.5*sin(float(c)*2.1);G2[0].xy=R2(g2)*G2[0].xy;G2[1].xy=R2(g2)*G2[1].xy;G=G2*G;vec3 p1=CT[c].xyz+G*a.xyz*(1.+.05*sin(U*2.+float(c)));
  // 最后的形态：一条没有顶、没有底、一直在流动的环
  float fi=(b.x+U*.010)*6.28318;vec3 K=kn(fi),T=normalize(kn(fi+.01)-K);mat3 F=fr(T);float an=b.y+U*.25;vec3 p2=K+(F[1]*cos(an)+F[2]*sin(an))*b.z;
  float t1=k1*(1.-k1)*4.,t2=k2*(1.-k2)*4.;P=mix(h.xyz,p1,k1);P=mix(P,p2,k2);vec3 s3=vec3(sin(P.y*.21+w*9.+U*.6),sin(P.z*.19+w2*9.+U*.5),sin(P.x*.2+w3*9.-U*.55));P+=s3*(t1*4.2+t2*3.4);
  B=mat3(mix(mix(vec3(1,0,0),G[0],k1),F[0],k2),mix(mix(vec3(0,1,0),G[1],k1),F[1],k2),vec3(0));B[0]=normalize(B[0]+1e-3);B[1]=normalize(B[1]-B[0]*dot(B[0],B[1])+1e-3);B[2]=cross(B[0],B[1]);float tu=(t1+t2)*(1.5+3.*w);vec3 y0=B[0];B[0]=B[0]*cos(tu)+B[1]*sin(tu);B[1]=B[1]*cos(tu)-y0*sin(tu);
  sz=vec3(mix(mix(.41,.30,k1),.30,k2));
  // 醒来之前：只等顶上的命令；醒来之后：各闪各的
  float wk=S(0.,.45,U-2.9-w*1.6),yp=11.5-25.*fract(U/2.5+.12);float cmd=exp(-abs(h.y-yp)*(h.y>yp?.55:2.6))*1.05*(1.-wk);P.y-=cmd*.10;float fl=exp(-max(U-2.9-w*1.6,0.)*3.)*wk;float bl=pow(.5+.5*sin(U*(1.1+2.4*w2)+w3*60.),9.);e=cmd+wk*(.17+1.15*bl)+fl*1.9;e+=k2*(.55*pow(.5+.5*sin(b.x*6.28318*7.-U*2.6),5.));e*=1.-.35*(t1+t2)*w3;}
 vec3 X=P+B*(v0*sz);N=B*N;if(Mi>.5){X.y=-22.3-X.y;N.y=-N.y;dm=.30*S(-24.,-11.,X.y);}n=N;p=X;vec3 d=X-ro;float x=dot(d,ru),y=dot(d,rv),z=dot(d,rw);hz=pow(max(z-14.,0.)*.0125,2.)*1.2;const float FL=1.3,A=.6,Z=220.;gl_Position=vec4((x*FL+SX*z)*2./1.778,y*FL*2.,(z*(Z+A)-2.*Z*A)/(Z-A),z);if(M<.5&&Mi<.5)hz+=S(-7.,-13.,X.y)*.5*(1.-S(5.,7.,U));}`;
const WAVE=`uniform sampler2D a,b;uniform float k;void main(){vec2 q=(v-vec2(.5,.52))*vec2(1.778,1.);float l=length(q)+(fb(q*5.+t)-.5)*.06,r=k*k*1.35,e=l-r;vec4 A=texture(a,v-normalize(q+1e-4)*exp(-abs(e)*9.)*.07*step(0.,e)),B=texture(b,v+normalize(q+1e-4)*exp(-abs(e)*9.)*.05);o=mix(B,A,S(0.,.015,e));o.rgb+=(vec3(1.,.85,.6)*exp(-abs(e)*34.)*1.5+vec3(1.,.3,.08)*exp(-abs(e)*9.)*.8)*step(.001,k);o.a=1.;}`;
const ORG_B=`uniform float U,SX;uniform vec3 Bg;void main(){vec2 s=(v-.5)*vec2(1.778,1.)-vec2(SX,0.);float l=length(s*vec2(.8,1.)-vec2(0.,.04));float k=S(3.,6.5,U);vec3 c=Bg+mix(vec3(.075,.095,.130),vec3(.170,.052,.018),k)*exp(-l*l*5.)*(1.+.25*sin(t*.5))+vec3(.02,.02,.03)*fb(s*3.+t*.04);vec2 g=v*vec2(1.778,1.)*90.;g.y-=t*(.5+k);float h=h2(floor(g));c+=mix(vec3(.5,.6,.8),vec3(1.,.45,.15),k)*step(.985,h)*S(.12,.0,length(fract(g)-.5))*(.25+.5*k);o=vec4(c,1.);}`;
const org={init(){this.b=prog(ORG_B);this.p=prog(ORG_F,ORG_V);this.w=prog(WAVE);this.sc=prog(`uniform float k;void main(){vec2 q=(v-vec2(.20,.27))/vec2(.42,.27);o=vec4(vec3(1.-k*exp(-dot(q,q)*dot(q,q)*.8)),1.);}`);let sd=11;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},A=[],L=22;
  const ct=this.ct=[];const cp=[[0,1,0],[13,6,-5],[-12,7,3],[8,-7,6],[-9,-6,-6],[22,-1,4],[-21,-1,-2],[3,11,8],[-3,-12,3],[16,-10,-7],[-17,11,-8],[19,12,6],[-16,-11,9]];cp.forEach((c,i)=>ct.push(...c,i));
  for(let k=0;k<L;k++)for(let i=-k;i<=k;i++)for(let j=-k;j<=k;j++){const w=rn();let c=Math.floor(rn()*15);if(c>12)c=0;const ty=c%4,R=c?3.1+(c%3)*.6:4.6,u=rn(),v=rn()*6.28318;let x,y,z;
   if(ty==0){const cy=2*u-1,sy=Math.sqrt(1-cy*cy);x=R*sy*Math.cos(v);y=R*cy;z=R*sy*Math.sin(v)}else if(ty==1){const f=u*6.28318,r=R+.95*Math.cos(v);x=r*Math.cos(f);y=.95*Math.sin(v);z=r*Math.sin(f)}else if(ty==2){const m=8,s=.82,f=()=>Math.floor(rn()*m);x=(f()-m/2+.5)*s;y=(f()-m/2+.5)*s;z=(f()-m/2+.5)*s}else{const f=u*18,o=rn()<.5?0:Math.PI;x=2.1*Math.cos(f+o)+(rn()-.5)*.9;z=2.1*Math.sin(f+o)+(rn()-.5)*.9;y=(u-.5)*10}
   A.push(i,10.5-k,j,w,x,y,z,c,rn(),rn()*6.28318,2.25+.55*rn()*rn(),0)}
  this.n=A.length/12;for(let i=0;i<2200;i++){const c=Math.floor(rn()*13);let d=Math.floor(rn()*13);if(d==c)d=(c+1)%13;A.push(c,d,0,rn(),rn()-.5,rn()-.5,rn()-.5,0,0,0,0,0)}this.m=2200;
  const mk=off=>{const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,this.vb);for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,48,off*48+i*16);gl.vertexAttribDivisor(i,1)}gl.bindVertexArray(null);return v};this.vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(A),gl.STATIC_DRAW);this.v1=mk(0);this.v2=mk(this.n);
  // 四倍抗锯齿的画布，带深度
  const ms=this.ms={fb:gl.createFramebuffer(),w:W,h:H},rb=(f,at)=>{const r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,4,f,W,H);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,at,gl.RENDERBUFFER,r)};gl.bindFramebuffer(gl.FRAMEBUFFER,ms.fb);rb(gl.RGBA16F,gl.COLOR_ATTACHMENT0);rb(gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!=gl.FRAMEBUFFER_COMPLETE)console.error('org fbo')},
 draw(t,u){const a=ss(3.6,8.5,u),b=ss(9.3,12.5,u),an=mix(mix(-1.02+u*.035,-1.9+(u-6)*.05,a),-1.62+(u-12)*.035,b),D=mix(mix(45-u*.9,37,a),45,b),y=mix(mix(-6.5,5,a),3,b),ro=[Math.cos(an)*D,y,Math.sin(an)*D],ta=[0,mix(-1.6,0,a),0],nz=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},cr=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]];const rw=nz(ta.map((x,i)=>x-ro[i])),ru=nz(cr([0,1,0],rw)),rv=cr(rw,ru),SX=mix(.17,.22,b),Bg=[mix(.010,.013,a),mix(.013,.007,a),mix(.020,.007,a)],ms=this.ms;
  draw(this.b,ms,{t,U:u,SX,Bg});gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);const o={t,U:u,ro,ru,rv,rw,SX,Bg,R:[W,H]};gl.useProgram(this.p.p);gl.uniform4fv(U(this.p,'CT'),this.ct);const P=(M,Mi,v,n)=>{gl.bindVertexArray(v);set(this.p,{...o,M,Mi});gl.drawArraysInstanced(gl.TRIANGLES,0,36,n)};P(0,0,this.v1,this.n);if(u<6.6)P(0,1,this.v1,this.n);if(u>5.8&&u<10.6)P(1,0,this.v2,this.m);gl.bindVertexArray(null);gl.disable(gl.DEPTH_TEST);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,ms.fb);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,HDR.fb);gl.blitFramebuffer(0,0,W,H,0,0,W,H,gl.COLOR_BUFFER_BIT,gl.NEAREST);gl.enable(gl.BLEND);gl.blendFunc(gl.ZERO,gl.SRC_COLOR);draw(this.sc,HDR,{k:.86*Math.max(ss(1,2,u)*(1-ss(4.6,5.2,u)),ss(5.1,5.8,u)*(1-ss(9.3,9.9,u)),ss(10.1,10.8,u))});gl.disable(gl.BLEND)}};
const W0=8.2,W1=1.5;scene({id:'film',dur:24.6,kind:'erase',tr:1.5,era:'1895 年　电影',cls:'film serif',anim:'line',init(){p=prog(`uniform float E,J,WV;
 float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}float cy(vec2 p,float w,float r,float h){vec2 d=abs(vec2(length(p),w))-vec2(r,h);return min(max(d.x,d.y),0.)+length(max(d,0.));}
 float M;void u(inout float d,float e,float m){if(e<d){d=e;M=m;}}
 float map(vec3 p){M=0.;float d=p.y;float z=p.z,c=floor(z/2.6+.5);vec3 q=p;q.z=z-c*2.6;float s=sign(p.x);q.x=abs(p.x);float e=S(0.,1.,E*1.6-h1(c)*.5);
  u(d,4.6-q.x,1.);u(d,5.4-p.y,2.);u(d,bx(q-vec3(3.6,2.7,0),vec3(.14,2.7,.14),.02),3.);u(d,bx(vec3(p.x,p.y-4.7,q.z),vec3(4.6,.16,.1),.02),3.);
  float mx=mix(2.15,1.55,e);vec3 m=q-vec3(mx,0,0);u(d,bx(m-vec3(0,.55,0),vec3(.52,.55,.62),.05),4.);u(d,bx(m-vec3(.12,1.25,.1),vec3(.26,.2,.34),.05),5.);float wx=m.x+.66;vec2 wp=vec2(m.y-.95,m.z);float a=t*(3.+e*4.);wp*=rot(a*s);float r=length(wp);float wh=cy(wp,wx,.56,.06);wh=max(wh,-cy(wp,wx,.44,.1));u(d,wh,6.);wp=abs(wp);u(d,max(max(min(wp.x,wp.y)-.035,r-.5),abs(wx)-.035),6.);u(d,cy(wp,wx,.1,.1),6.);
  float up=e*3.5;if(e<.98){u(d,cy(vec2(q.x-1.49,p.y-3.7-up),0.,.07,9.),7.);u(d,cy(vec2(q.x-1.49,p.y-3.7-up)*1.,q.z,.05,.05),7.);
   u(d,cy(vec2(p.y-3.7-up,q.z),q.x-1.49,.36,.08),6.);float bl=1.-e;float by=clamp(p.y,.95,3.7);float wz=mix(.55,.35,(by-.95)/2.75);float be=bx(vec3(q.x-1.49,p.y-2.32,abs(q.z)-wz),vec3(.055*bl,1.37,.012*bl),.0);u(d,be+e*.4,8.);}
  if(e>.02){u(d,bx(vec3(q.x-.62,p.y-.012,0.),vec3(.035*e,.014,9.),.0),9.);u(d,bx(vec3(q.x-.85,p.y-.012,q.z),vec3(.24,.014,.03*e),.0),9.);u(d,length(vec3(p.x,p.y-4.1+(1.-e)*1.3,q.z))-.16*e,10.);}
  return d;}
 vec3 nor(vec3 p){vec2 e=vec2(.002,-.002);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
 float shd(vec3 p,vec3 l){float r=1.,s=.08;for(int i=0;i<18;i++){float h=map(p+l*s);r=min(r,9.*h/s);s+=clamp(h,.06,.5);if(r<.02||s>7.)break;}return clamp(r,0.,1.);}
 void main(){if(WV>0.&&length((v-vec2(.5,.52))*vec2(1.778,1.))<WV-.16){o=vec4(0,0,0,1);return;}vec2 s=(v-.5)*vec2(1.778,1.);s+=J*vec2(h1(floor(t*16.))-.5,h1(floor(t*16.)+7.)-.5)*.006;vec3 ro=vec3(.35*sin(t*.25),1.75+.5*S(0.,9.,t),t*.75),ta=ro+vec3(-.25*sin(t*.2),-.16,1.);vec3 w=normalize(ta-ro),uu=normalize(cross(vec3(0,1,0),w)),vv=cross(w,uu);vec3 rd=normalize(s.x*uu+s.y*vv+1.05*w);
  float d=0.,m=0.;for(int i=0;i<96;i++){float h=map(ro+rd*d);if(h<.0015*d){m=M+.5;break;}d+=h*.85;if(d>26.)break;}if(d<26.&&m<.5){map(ro+rd*d);m=M+.5;}
  vec3 p=ro+rd*d;int id=int(m);vec3 c=vec3(0);float gl=0.;vec3 L=normalize(vec3(-.75,.62,-.18));
  if(d<26.){map(p);id=int(M+.5);vec3 n=nor(p);vec3 al=vec3(.5);if(id==0)al=mix(vec3(.20,.17,.15),vec3(.42,.36,.30),step(.04,abs(fract(p.x*1.6)-.5)*2.)*(.7+.5*fb(p.xz*vec2(9.,1.))));else if(id==1)al=mix(vec3(.45,.42,.38),vec3(.10,.42,.44),E);else if(id==2)al=vec3(.25);else if(id==3)al=mix(vec3(.3),vec3(.10,.22,.26),E);else if(id==4)al=mix(vec3(.28),vec3(.93,.36,.12),E);else if(id==5)al=mix(vec3(.4),vec3(.97,.75,.22),E);else if(id==6)al=mix(vec3(.2),vec3(.10,.20,.34),E);else if(id==7)al=vec3(.55);else if(id==8)al=mix(vec3(.42),vec3(.15),step(.5,fract(p.y*2.5-t*2.5)));
   float win=0.;if(id==1){vec2 q=vec2(mod(p.z,2.6)-1.3,p.y-2.8);vec2 b=abs(q)-vec2(.75,1.25);win=S(.02,-.02,max(b.x,b.y));vec2 g=abs(fract(q*vec2(2.66,2.))-.5);win*=step(max(g.x,g.y),.45);}
   float df=max(dot(n,L),0.),ao=clamp(map(p+n*.25)/.25,0.,1.);float ss_=df>0.?shd(p+n*.01,L):0.;c=al*(vec3(1.9,1.75,1.5)*df*ss_+(.22+.3*max(n.y,0.)+.18*abs(n.x))*(.3+.7*ao));c+=pow(max(dot(reflect(rd,n),L),0.),24.)*ss_*.5*step(3.5,m);
   vec3 gc=mix(vec3(.8),vec3(1.,.72,.25),E);float lz=abs(mod(p.z+1.3,2.6)-1.3);c+=al*gc*E*2.2/(1.+pow(length(vec3(p.x,p.y-4.1,lz)),2.))*max(.2,n.y*.5+.5);c+=al*gc*E*.55*exp(-abs(abs(p.x)-.62)*5.)*exp(-p.y*2.5);c+=win*mix(vec3(2.1),vec3(1.5,1.75,1.9),E);
   if(id==9)c=gc*(1.6+2.6*pow(.5+.5*sin(p.z*3.-t*11.),6.));if(id==10)c=vec3(1.,.9,.65)*4.*E;}
  float sh=0.;for(int i=0;i<10;i++){float q=min(d,14.)*(float(i)+h2(gl_FragCoord.xy+t))/10.;vec3 x=ro+rd*q;x-=L*-1.*0.;vec3 y=x+L*((4.6-(-x.x)*-1.)/.9);float wz=mod(x.z-(x.x+4.6)*.24,2.6)-1.3,wy=x.y+(x.x+4.6)*.8;sh+=S(.8,.6,abs(wz))*S(1.5,1.2,abs(wy-2.9));}c+=sh*.026*mix(vec3(1.),vec3(1.,.86,.62),E);
  c=mix(c,mix(vec3(.34),vec3(.42,.40,.36),E),1.-exp(-d*d*.0022));c=aces(c*.95);
  float g=dot(c,vec3(.35,.5,.15));float fl=1.+.10*(h1(floor(t*16.))-.5)*J;vec3 bw=vec3(S(.02,.92,g))*vec3(1.03,1.,.93)*fl;float gr=h2(gl_FragCoord.xy*.7+floor(t*16.)*13.)-.5;bw+=gr*.13;float sx=h1(floor(t*8.));bw+=.35*S(.0012,0.,abs(v.x-sx))*step(.55,h1(floor(t*8.)+3.));vec2 ds=vec2(h1(floor(t*16.)+1.),h1(floor(t*16.)+2.));bw-=.5*S(.012,.006,length((v-ds)*vec2(1.778,1.))*(.7+fb(v*30.)));bw*=1.-.75*S(.42,.95,length((v-.5)*vec2(1.25,1.))*1.5);
  float fr=.5-.5*.79*1.0;float bar=S(.0,.004,v.x-.125)*S(.0,.004,.875-v.x);bw*=mix(1.,bar,J);
  // 颜色从灯下漫开
  float sp=E*2.6-length((v-vec2(.5,.72))*vec2(1.5,1.))*1.2+(fb(v*7.)-.5)*.4;float k=S(0.,.35,sp)*step(.001,E);c=mix(bw,c*1.06,k);c+=vec3(1.,.75,.35)*exp(-abs(sp-.1)*9.)*.5*step(.001,E)*step(E,.98);o=vec4(c,1.);}`);org.init()},
 render(t,f){const u=t-W0,wv=u>=0&&u<W1;if(u<W1){const e=ss(6,7.6,t),q=Math.floor(t*16)/16;XO=XO||fbo(Math.round(W*.7),Math.round(H*.7));draw(p,XO,{t:e>0?t:q,E:e,J:1-ss(6,6.8,t),WV:wv?Math.pow(u/W1,2)*1.35+1e-3:-1});if(!wv)draw(TP.cut,f,{b:XO,a:XO,P:1})}
  if(u>=0){org.draw(t,u);if(wv){post(X2||(X2=fbo(W,H)),.6,t);draw(org.w,f,{a:XO,b:X2,k:u/W1,t})}else post(f,.6,t)}
  const er=u>.8?'2026 年　公司':'1895 年　电影';if(this.era!=er){this.era=er;cur=-1}},text:[
 {h:'蒸汽时代，机器围着一根轴转',x:50,y:74,at:1.8,out:5.5,c:'c',css:'font-size:4.1cqw',a:'fade',sp:.05},{h:'通了电，每台机器有了自己的动力',x:50,y:74,at:6.2,out:8.3,c:'c',css:'font-size:4.1cqw',a:'fade',sp:.02,du:.4},
 {h:'今天的公司，还像一座塔',x:6,y:68,at:8.9,out:11.3,css:'font-size:5.4cqw',sp:.025},{h:'命令从塔尖一层层传下来',x:6.2,y:82.5,at:9.3,out:11.3,c:'m',sp:.02},{h:'现在的电线，是 {AI}',x:6,y:70,at:11.6,out:13.4,css:'font-size:7.2cqw',c:'hot'},
 {h:'每个单元',x:6,y:60,at:13.6,out:17.6,css:'font-size:4.6cqw'},{h:'都能自己{做决定}',x:6,y:70,at:14.1,out:17.6,css:'font-size:7.2cqw',c:'hot'},
 {h:'轮到{公司}重排了',x:6,y:68,at:18.6,css:'font-size:7.2cqw',c:'hot'},{h:'任务来了就聚，做完就散',x:6.2,y:85.5,at:20,c:'m'}]})}

// ⑤ 瑞士海报：同样一堆金币（年收入 10 亿美元），时间被红墙一段段挤掉，金币越堆越高
{let p,g,m,cp,va,ms,dl;const N=[['Databricks',111,2013,0],['OpenAI',93,2015,6.2],['Cognition',64,2021,7.9],['Perplexity',52,2022,9.3],['Anthropic',47,2021,10.4],['Cursor',46,2022,11.3]];
const X0=100,PX=13.6,FL=930,AR=600*46*PX,F0=1.9,FD=3.2,NC=2600,SEG=22;
const months=t=>{let w=111;for(let i=1;i<6;i++){const k=clamp((t-N[i][3]+.4)/.4);w=mix(w,N[i][1],k*k*k)}return w},last=t=>{let i=0;while(i<5&&t>=N[i+1][3])i++;return i};
const COIN_V=`#version 300 es
precision highp float;precision highp int;uniform float t,WX,HT,HIT,Lm;out vec3 n;out vec2 q;out float fc,ly,wx,hh;
mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0,-s,c,0,0,0,1);}
void main(){int sg=gl_VertexID/12,j=gl_VertexID%12;float a0=float(sg)/${SEG}.*6.28318,a1=float(sg+1)/${SEG}.*6.28318;vec2 A=vec2(cos(a0),sin(a0)),B=vec2(cos(a1),sin(a1));const float RD=19.,TH=3.2;vec3 V,N;fc=0.;
 if(j<3){V=j==0?vec3(0,0,TH):vec3((j==1?A:B)*RD,TH);N=vec3(0,0,1);fc=1.;}else if(j<6){V=j==3?vec3(0,0,-TH):vec3((j==4?B:A)*RD,-TH);N=vec3(0,0,-1);fc=1.;}else{int k=j-6;bool b=k==1||k==2||k==4;bool u=k==2||k==4||k==5;V=vec3((b?B:A)*RD,u?TH:-TH);N=vec3(b?B:A,0);}q=V.xy/RD;
 float i=float(gl_InstanceID),w=fract(sin(i*12.9898)*43758.5453),w2=fract(sin(i*78.233)*24634.634),w3=fract(sin(i*39.425)*9631.17);float u=fract(.5+i*.7548776662),y=fract(.5+i*.5698402910);ly=float(gl_InstanceID%5);
 float tl=${F0.toFixed(1)}+(u*.94+y*.04+w*.02)*${FD.toFixed(1)},dt=max(tl-t,0.),af=max(t-tl,0.);vec3 P=vec3(${X0}.+20.+u*(WX-40.),20.+y*(HT-40.),ly*15.);P.y+=1500.*dt+2600.*dt*dt+26.*exp(-af*7.)*abs(sin(af*16.))*step(tl,t);
 float tp=S_(.62,1.,y),vy=(380.+900.*w2)*tp*Lm,hp=max(vy*HIT-1500.*HIT*HIT,0.);P.y+=hp;P.x+=(w3-.55)*hp*.5;P.z+=hp*.05;
 mat3 M=rz(w*6.28+hp*.01)*rx((w2-.5)*1.15+dt*9.*(w+.4)+hp*.035)*ry((w3-.5)*1.15+dt*5.*w2);vec3 X=P+M*V;n=M*N;wx=X.x;hh=hp+dt*100.;gl_Position=vec4(X.x/960.-1.,(X.y+${1080-FL}.)/540.-1.,-X.z/400.,1.);if(dt>.9)gl_Position=vec4(9.);}`.replace('S_(','smoothstep(');
const COIN_F=`uniform sampler2D d;in vec3 n;in vec2 q;in float fc,ly,wx,hh;void main(){vec3 N=normalize(n);if(N.z<0.)N=-N;float l=length(q);vec3 B=N;if(fc>.5){float rg=S(.74,.78,l)*S(.96,.90,l);B=normalize(N+vec3(q/max(l,.01),0.)*(S(.70,.76,l)-S(.80,.86,l))*-.55);}
 vec3 r=reflect(vec3(0,0,-1),B);float e=.30+.55*S(-.5,.75,r.y+.25*r.x)+1.15*S(.16,.0,abs(r.y*.8+r.x*.6-.42))+.35*S(.10,.0,abs(r.y-r.x*.5+.35));vec3 c=mix(vec3(.46,.23,.015),vec3(1.,.70,.13),clamp(e,0.,1.));c=mix(c,vec3(1.,.95,.72),clamp(e-1.,0.,1.));
 if(fc>.5){float s=texture(d,q*vec2(n.z<0.?-.5:.5,.5)+.5).a;c*=1.-.55*s*S(.8,.6,l);}else c*=.72+.28*step(.5,fract(atan(q.y,q.x)*9.));c*=mix(.42+.145*ly,1.,S(0.,60.,hh));c+=vec3(1.,.85,.5)*exp(-pow((wx-mod(t*620.,3200.)+400.)/70.,2.))*.35;o=vec4(c,1.);}`;
scene({id:'poster',dur:18.5,kind:'burn',tr:1.6,ec:'k',era:'1957 年　海报',init(){g=cvs(1920,1080);m=upl(null,g);const s=cvs(128,128);s.fillStyle='#000';s.font=`800 104px ${SANS}`;s.textAlign='center';s.fillText('$',64,101);dl=upl(null,s);va=gl.createVertexArray();cp=prog(COIN_F,COIN_V);
  ms={fb:gl.createFramebuffer(),w:W,h:H};gl.bindFramebuffer(gl.FRAMEBUFFER,ms.fb);for(const[f,a]of[[gl.RGBA8,gl.COLOR_ATTACHMENT0],[gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT]]){const r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,4,f,W,H);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,a,gl.RENDERBUFFER,r)}
  p=prog(`uniform sampler2D m;uniform float Sk;void main(){vec2 q=v+(vec2(ns(v*500.),ns(v*500.+9.))-.5)*.0006+vec2(Sk,0.);vec3 c=texture(m,q).rgb;vec2 p=v*R;float g=fb(p*.35)*.6+h2(p)*.4;c*=.93+.12*g;float gold=S(.35,.6,c.r-c.b)*S(.5,.6,c.g);c=mix(c,vec3(.95,.92,.85),S(.71,.78,ns(p*.9)*.5+fb(p*.02)*.62)*.32*(1.-gold));c*=1.-.14*S(.5,1.,length(v-.5)*1.3);o=vec4(c,1.);}`)},
 render(t,f){const c=g,M=months(t),i=last(t),hit=i?t-N[i][3]:9,WX=M*PX,bo=i?26*Math.exp(-hit*5)*Math.sin(hit*20):0,HT=AR/WX+bo,SX=t<5.1?1990:mix(1990,X0+111*PX,eo((t-5.1)/.5))-(111-M)*PX,fi=clamp((t-F0)/FD);
  c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#f1e8d6';c.fillRect(0,0,1920,1080);c.textAlign='left';c.lineJoin='round';
  const tt=(s,x,y,sz,at,col='#111',w=800)=>{const k=eo((t-at)/.6);if(k<=0)return;c.save();c.font=`${w} ${sz}px ${SANS}`;c.beginPath();c.rect(0,y-sz*1.02,1920,sz*1.28);c.clip();c.lineWidth=sz*.022;c.fillStyle=c.strokeStyle=col;const yy=y+(1-k)*sz*1.3;c.fillText(s,x,yy);c.strokeText(s,x,yy);c.restore()};
  tt('年收入从 0 到',98,122,54,.6);const z=1+.5*Math.pow(1-clamp((t-.95)/.45),3);if(t>.95){c.save();c.translate(94,250);c.scale(z,z);c.globalAlpha=clamp((t-.95)*6);c.font=`900 124px ${SANS}`;c.lineWidth=6;c.fillStyle=c.strokeStyle='#8a5200';c.fillText('10 亿美元',5,6);c.strokeText('10 亿美元',5,6);c.fillStyle=c.strokeStyle='#f3b515';c.lineWidth=3;c.fillText('10 亿美元',0,0);c.strokeText('10 亿美元',0,0);c.restore()}
  // 时间尺
  const a=ss(1.2,1.8,t);c.globalAlpha=a;c.fillStyle='#111';c.fillRect(X0,FL,1820,5);for(let k=0;k<=111;k++){const y=k%12==0;c.fillRect(X0+k*PX-1,FL,y?4:2,y?24:11)}c.font=`600 25px ${SANS}`;c.textAlign='center';for(let k=1;k<=9;k++)c.fillText(k+' 年',X0+k*12*PX,FL+54);c.textAlign='left';c.globalAlpha=1;
  if(fi>.05){c.fillStyle='#6d4204';c.fillRect(X0+8,FL-HT+16,(WX-16)*Math.max(0,fi*1.04-.04),HT-16)}
  // 大字：谁，多少个月
  const big=(x,k,n,sz,col,s=1,al=1)=>{c.save();c.globalAlpha=al;c.fillStyle=col;c.font=`800 66px ${SANS}`;c.fillText(N[k][0],x,170);c.translate(x-sz*.03,190+sz*.80);c.scale(s,s);c.font=`900 ${sz}px ${SANS}`;c.fillText(n,0,0);const w=c.measureText(n).width;c.font=`800 70px ${SANS}`;c.fillText('个月',w+18,0);c.restore();c.save();c.globalAlpha=al*.9;c.fillStyle=col;c.font=`600 34px ${SANS}`;c.fillText(N[k][2]+' 年成立',x+2,190+sz*.80+62);c.restore()};
  if(t<6.2)big(930,0,String(Math.round(111*fi)),300,'#111',1,ss(F0-.2,F0+.2,t)*(1-ss(5.75,6,t)));
  // 红墙：每往左压一步，就是省下来的时间
  if(SX<1920){c.fillStyle='#e4311f';c.fillRect(SX,0,1920-SX,1080);c.fillStyle='#8f1508';c.fillRect(SX,0,7,1080);
   if(i){const sz=clamp((1920-SX)*.42,225,390);c.save();c.beginPath();c.rect(SX,0,1920,1080);c.clip();big(SX+58,i,String(N[i][1]),sz,'#fff',1+.28*Math.exp(-hit*9),clamp(hit*12));
    for(let k=0;k<i;k++){const e=X0+N[k][1]*PX,y=914-k*28,q=eo((t-N[k+1][3])/.5);c.globalAlpha=.9*q;c.fillStyle='#fff';c.fillRect(SX+10,y-1,e-SX-10,2.5);c.fillRect(e-2,y-8,3.5,17);c.font=`600 22px ${SANS}`;c.fillText(N[k][0]+'　'+N[k][1],e+12,y+8)}c.restore()}}
  if(t>12.3){const x=X0+46*PX+58;tt('同样 10 亿美元，时间砍掉近六成',x,684,73,12.5,'#fff');tt('钱是全社会的选票，票投得越来越快',x,762,52,13.9,'#ffe2a8',700)}
  c.fillStyle='#111';c.globalAlpha=.75*ss(3,3.6,t);c.font=`400 19px ${SANS}`;c.fillText('图表引自 Elad Gil，月数为估读。',98,1022);c.fillText('Cognition 自其收购的 Windsurf 成立算起。',98,1050);c.globalAlpha=1;
  upl(m,g);draw(p,ms,{t,m,Sk:i?.004*Math.exp(-hit*9)*Math.sin(hit*70):0});gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);gl.bindVertexArray(va);set(cp,{t,WX,HT,HIT:i?hit:9,Lm:i?[0,.75,1.15,.9,.6,.8][i]:0,d:dl});gl.drawArraysInstanced(gl.TRIANGLES,0,SEG*12,NC);gl.bindVertexArray(null);gl.disable(gl.DEPTH_TEST);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,ms.fb);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,f.fb);gl.blitFramebuffer(0,0,W,H,0,0,W,H,gl.COLOR_BUFFER_BIT,gl.NEAREST)}})}
