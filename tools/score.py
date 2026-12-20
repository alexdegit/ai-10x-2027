"""配乐：同一动机穿过各时代的音色。python score.py "id t0 | id t0 | ... 总 T" """
import sys,re,subprocess,pathlib,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
R=pathlib.Path(__file__).resolve().parent.parent;s=sys.argv[1];T0={a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',s.split('总')[0])};TOT=float(re.search(r'总 ([\d.]+)',s)[1])
SR=44100;N=int((TOT+.5)*SR);dry=np.zeros((2,N));wet=np.zeros((2,N));rng=np.random.default_rng(5);t_=lambda d:np.arange(int(d*SR))/SR
fl=lambda x,f,k='low',o=2:sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
F=lambda m:440*2**((m-69)/12)
def put(x,t,g=1.,pan=0.,w=.25):
    i=int(t*SR);n=min(x.shape[-1],N-i)
    if i<0 or n<=0:return
    L,Rr=np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4);y=np.atleast_2d(x)[:,:n]*g;y=np.vstack([y[0]*L,y[-1]*Rr])*1.3;dry[:,i:i+n]+=y*(1-w*.5);wet[:,i:i+n]+=y*w
env=lambda x,a,r:np.minimum(1,x/a)*np.minimum(1,np.maximum(0,(x[-1]-x)/r))
def pluck(m,d=3,br=.5):   # 拨弦
    f=F(m);x=t_(d);p=int(SR/f);b=fl(rng.uniform(-1,1,p),2500+5000*br);y=np.zeros(len(x));y[:p]=b;a=.4985 if f<300 else .4965
    for i in range(p,len(x),p):
        e=min(p,len(x)-i);q=y[i-p:i-p+e];y[i:i+e]=a*(q+np.r_[y[i-p-1] if i>p else 0,q[:-1]])
    return y*np.minimum(1,(x[-1]-x)/.3)*1.2
piano=lambda m,d=1.6,b=1.:(lambda x:sum(np.sin(2*np.pi*F(m)*k*np.sqrt(1+.0004*k*k)*x)*np.exp(-x*(1.6+.9*k))/k**(1.5/b) for k in range(1,9))*env(x,.003,.1)*.6)(t_(d))
def sq(m,d,du=.5,v=0):x=t_(d);p=F(m)*x+v*np.sin(2*np.pi*6*x)*.02;return np.where(p%1<du,1.,-1.)*env(x,.002,.01)*.3
def tri(m,d):x=t_(d);return (2*np.abs(2*((F(m)*x)%1)-1)-1)*env(x,.002,.02)*.6
def saw(m,d,cut=2500,a=.02,r=.1,det=.006):
    x=t_(d);y=np.array([sum(2*((F(m)*(1+q*det*(1+.3*c))*x+rng.random())%1)-1 for q in(-1,-.4,.3,1)) for c in(0,1)])/4;return fl(y,cut)*env(x,a,r)
def strg(m,d,a=1.2,r=1.5,c=1800):return saw(m,d,c,a,r,.004)*(1+.08*np.sin(2*np.pi*5*t_(d)))
vibe=lambda m,d=2.:(lambda x:(np.sin(2*np.pi*F(m)*x)*np.exp(-x*2)+.35*np.sin(2*np.pi*F(m)*4*x)*np.exp(-x*7)+.1*np.sin(2*np.pi*F(m)*10*x)*np.exp(-x*16))*(1+.25*np.sin(2*np.pi*5.5*x))*env(x,.002,.2)*.7)(t_(d))
bell=lambda m,d=3.:(lambda x:np.sin(2*np.pi*F(m)*x+2.2*np.exp(-x*3)*np.sin(2*np.pi*F(m)*3.5*x))*np.exp(-x*1.8)*env(x,.002,.2)*.5)(t_(d))
kick=lambda p=48,d=.45:(lambda x:np.sin(2*np.pi*np.cumsum(p+120*np.exp(-x*38))/SR)*np.exp(-x*8))(t_(d))
hat=lambda d=.06,f=7000:(lambda x:fl(rng.normal(size=len(x)),f,'high')*np.exp(-x*(4/d))*.5)(t_(d))
snr=lambda d=.2:(lambda x:(fl(rng.normal(size=len(x)),1500,'high')*.6+np.sin(2*np.pi*190*x)*.6)*np.exp(-x*20))(t_(d))
def boom(d=3.,p=36):x=t_(d);return (np.sin(2*np.pi*np.cumsum(p+90*np.exp(-x*9))/SR)*np.exp(-x*1.7)+fl(rng.normal(size=len(x)),400)*np.exp(-x*5)*.7)
def whoosh(d,pk=.6,lo=300,hi=5000):
    x=t_(d);n=rng.normal(size=len(x));e=np.where(x<d*pk,(x/(d*pk))**2.2,np.maximum(0,1-(x-d*pk)/(d*(1-pk)))**1.6);return (fl(n,[lo,hi*.35],'band')*(1-e)+fl(n,[lo*3,hi],'band')*e)*e*.8
def ris(d,a=50,b=86):x=t_(d);m=a+(b-a)*(x/d)**2;return fl(np.sin(2*np.pi*np.cumsum(F(m))/SR)+.5*np.sign(np.sin(2*np.pi*np.cumsum(F(m+.1))/SR)),4000)*(x/d)**2*np.minimum(1,(d-x)/.03)*.4
M=[62,69,67,65,69,72,74,69];M2=[70,69,67,65,67,64,62,62]   # 动机
CH=[[50,57,62,65],[46,53,58,62],[53,57,60,65],[48,55,60,64]]
o=lambda k,d=0:T0[k]+d
# ① 古琴
z=o('ink');x=t_(1.15);put(np.sin(2*np.pi*np.cumsum(900*np.exp(-x*1.2))/SR)*(x/1.15)**3*.12,z+.05);put(boom(3.5,42),z+1.2,.75,w=.6);put(pluck(38,5,.4),z+1.2,.9,w=.6)
for i,(a,b) in enumerate(zip(M,[2.2,3.0,3.5,4.2,5.0,5.8,6.6,7.6])):put(pluck(a,3.5,.4),z+b,.62,.15*(-1)**i,.6)
put(pluck(50,4,.3),z+4.2,.5,w=.6);put(pluck(45,4,.3),z+6.6,.5,w=.6);put(whoosh(1.5,.55),z+10.3,.45)
for m,d in((74,8.7),(69,9.5)):put(pluck(m,3.5,.4),z+d,.55,.1,.6)
# ② 报纸：印刷机节奏 + 低音弦
z=o('news',.8);b=60/104
for i in range(int(22.6/b*2)):
    q=z+i*b/2;put(fl(snr(.09),3000,'high'),q,.30 if i%2 else .16,.4);i%4==0 and put(kick(60,.25),q,.5);i%8==6 and put(hat(.14,4000),q,.5,-.4)
    if i%2==0 and i//2<39:put(pluck((M+M2+M)[i//2%24]-12,1.,.9),q,.55,-.2,.3)
for k in range(5):put(strg(CH[k%4][0]-12,5,.3,.8,700),z+k*8*b,.28);put(strg(CH[k%4][1],5,.4,.8,900),z+k*8*b,.16)
put(kick(44,.9),o('news',3),.8);put(whoosh(1.5,.5,600,8000),o('news',15.6),.5);put(whoosh(1.4,.5,600,8000),o('math',0),.5)
# ③ 黑板：粉笔与钢琴；碎开之后进入塔楼，每道难题一次撞击
z=o('math',1.2);b=60/112
for i in range(44):
    put(piano((M+M2)[i%16]+12*((i//16)%2),1.4),z+i*b/2+.2,.45,.2,.35);i%4==0 and put(piano(CH[(i//8)%4][0],2.2),z+i*b/2+.2,.5,-.2,.3)
for i in range(132):put(fl(rng.normal(size=int(.035*SR)),[2500,7000],'band')*np.hanning(int(.035*SR)),o('math',2.6+i*.08),.20*rng.random(),.1,.1)
put(ris(2.6,50,86),o('math',10.8),.45,w=.4);put(boom(3.2,34),o('math',13.35),1.,w=.5)
for i in range(26):put(bell(86-(i*5)%24,.8),o('math',13.4+i*.06),.10,np.sin(i*2.),.7)
MS=[14.1,15.25,16.75,18.25,19.35,20.5,21.65,24.25,27.55];BIG={1:.5,2:.5,6:.9,7:1.2,8:.6};b=60/124
for i in range(int(15.4/b*4)):
    q=o('math',14.0)+i*b/4;u=i/(15.4/b*4);put(fl(saw([50,57,62,65,69,74][(i*5)%6]+(12 if i%4==3 else 0),.2,900+4500*u,.005,.1),9000),q,.26+.10*u,.6*np.sin(i*.9),.35);i%4==0 and put(kick(48,.3),q,.45+.35*u,w=.05);i%4==2 and put(hat(.05),q,.25,.3)
for k in range(4):put(saw(CH[k][0]-12,3.9,380,.05,.3),o('math',14.0)+k*3.87,.6);put(strg(CH[k][2],3.9,.6,.8,1600),o('math',14.0)+k*3.87,.22,w=.6)
for i,q in enumerate(MS):
    put(whoosh(.5,.8,500,7000),o('math',q-.42),.30);put(bell(74+[0,3,5,0,2,3,7,12,8][i],2.2),o('math',q),.30,w=.6)
    if i in BIG:
        put(boom(3,36),o('math',q),.7*BIG[i],w=.5)
        for m in((50,57,62,69,74) if i!=7 else (38,50,57,62,66,69,74,78,81)):put(saw(m,1.4+1.6*(i==7),3000,.01,1.),o('math',q),.16*BIG[i],(m-62)/20,.6)
put(ris(1.7,50,86),o('math',28.9),.5,w=.4);put(boom(3.5,34),o('math',30.65),1.,w=.6)
for m in(50,57,62,66,69,74,78):put(piano(m,3.2,1.3),o('math',30.65),.42,w=.5);put(strg(m,3.6,.1,1.6,2600),o('math',30.65),.18,w=.6)
for d,c,g_ in((2.1,(38,50,57,62,66,69,74),1.),(3.9,(43,55,59,62,67,74),.8)):
    put(boom(3,36),o('math',28.95+d),.8*g_,w=.5)
    for m in c:put(piano(m,3,1.3),o('math',28.95+d),.40*g_,w=.5);put(strg(m,3.,.1,1.4,2600),o('math',28.95+d),.16*g_,w=.6)
# ④ 默片：走音钢琴 + 放映机；通电后铜管大和弦
z=o('film',.9);b=60/132;L=5.3;tmp=np.zeros(int((L+2)*SR))
for i in range(int(L/b*2)):
    m=(M+M2)[i%16]+12 if i%4!=3 else (M+M2)[i%16]+7;y=piano(m,.6,1.4)*.6;k=int(i*b/2*SR);tmp[k:k+len(y)]+=y
    l=CH[(i//8)%4];y=(piano(l[0]-(0 if i%4==0 else -0),.4,1.2) if i%4==0 else sum(piano(q+12,.3) for q in l[1:])*.45 if i%4==2 else np.zeros(9))*.7;tmp[k:k+len(y)]+=y
x=np.arange(len(tmp));tmp=np.interp(x+SR*.0011*np.sin(2*np.pi*1.1*x/SR),x,tmp);put(fl(fl(tmp,3200),300,'high'),z,.9,w=.15)
for i in range(int(6*16)):put(hat(.02,3000),o('film',.5+i/16),.22,w=.05)
put(fl(rng.normal(size=int(1*SR)),3000,'high')*np.exp(-t_(1)*4)*(np.sin(2*np.pi*50*t_(1))>0),o('film',6.1),.5);put(boom(3,40),o('film',6.25),1.)
for k,q in enumerate([0]):
    for j,m in enumerate(CH[q]):put(saw(m+12,2.2,3200,.05,.5),o('film',6.4+k*2.1),.30,(j-1.5)*.4,.35)
    put(saw(CH[q][0]-12,2.1,500,.02,.3),o('film',6.4+k*2.1),.6)
for i in range(7):put(kick(50,.3),o('film',6.4+i*.2625*1) if i%2==0 else 0,.5 if i%2==0 else 0);put(hat(.05),o('film',6.4+i*.2625),.22,.3)
# 公司的塔：命令一层层往下 → 单元各自点亮 → 拆开组队 → 重排成环
put(ris(1.1,50,80),o('film',7.2),.4,w=.4);put(boom(3.5,33),o('film',8.25),1.1,w=.5);put(strg(26,5.2,.3,1.5,500),o('film',8.3),.6,w=.4);put(strg(38,5.2,.3,1.5,700),o('film',8.3),.4,w=.5)
for k in(0,1):
    for i in range(9):put(saw(74-[0,3,5,9,12,15,17,21,24][i],.3,1500-120*i,.005,.15),o('film',8.5+k*2.4+i*.2),.26*(1-.5*k),0,.5)
for i in range(60):q=11.1+1.9*rng.random()**.8;put(bell([74,77,81,84,86,89,93][i%7],.9),o('film',q),.10,1.6*rng.random()-.8,.7)
z=o('film',11.1);b=60/126
for i in range(int(8.9/b*4)):
    q=z+i*b/4;u=i/(8.9/b*4);put(fl(saw(38+[0,0,12,0,7,0,10,12][i%8]-(4 if (i//32)%2 else 0),.14,500+3000*u,.003,.05),5000),q,.28+.25*u,w=.1);u>.18 and i%4==0 and put(kick(46,.35),q,.75,w=.05);u>.18 and i%4==2 and put(hat(.05),q,.35,.3);u>.4 and i%8==4 and put(snr(.14),q,.4,w=.2)
    if u>.2:put(sq((M+M2)[(i//2)%16]+24,.07,.25),q,.08+.07*u,.7*np.sin(i*.5),.5)
put(whoosh(2.6,.5,300,7000),o('film',12.8),.5,w=.5);put(whoosh(2.8,.5,300,7000),o('film',17.6),.5,w=.5);put(ris(2.4,50,86),o('film',17.6),.4,w=.5);put(boom(3.5,36),o('film',20),1.,w=.5)
for k,q in enumerate([0,2]):
    for j,m in enumerate(CH[q]):put(saw(m+12,2.6,3400,.02,.6,.009),o('film',20+k*2.3),.24,(j-1.5)*.5,.45)
    put(saw(CH[q][0]-12,2.3,500,.02,.3),o('film',20+k*2.3),.6)
for i in range(18):put(bell([74,77,81,86,89,93][(i*5)%6],1.2),o('film',20.1+i*.238),.13,np.sin(i*1.3),.6)
x=t_(1.8);put(fl(rng.normal(size=len(x)),[500,6000],'band')*(.4+.6*(fl(rng.normal(size=len(x)),30)*40).clip(0,1))*env(x,.5,.7),o('poster',-.1),.45)
# ⑤ 海报：低音贝斯 + 响指 + 颤音琴
z=o('poster',1.35);b=60/126
put(kick(50,.8),o('poster',.5),1.);W=[38,41,43,44,45,43,41,40,34,38,41,43,36,40,43,36,38,41,45,43]
for i in range(36):
    q=z+i*b
    if q>o('poster',17):break
    put(pluck(W[i%20],.6,.3),q,1.05,w=.08);put(fl(hat(.2,5000),9000),q,.28,.3);put(hat(.05,8000),q+b*.66,.3,.3);i%2 and put(fl(snr(.08),[1800,5000],'band'),q,.9,-.3,.3)
    for j,d in((0,0),(1,.66)):
        if (i*2+j)%5!=4:put(vibe((M+M2)[(i*2+j)%16]+12,1.),q+b*d,.30,.25,.3)
for i in range(70):put(bell(91+[0,3,5,8,10,12][(i*5)%6],.35),o('poster',1.9+3.2*i/70),.07,-.8+1.6*i/70,.35)   # 金币一枚枚落下
put(whoosh(.7,.8),o('poster',5.),.4)
for j,d in enumerate((6.2,7.9,9.3,10.4,11.3)):   # 红墙每压一步
    put(whoosh(.5,.92,300,6000),o('poster',d-.46),.5);put(boom(1.8,44+3*j),o('poster',d),.8,w=.3);put(snr(.25),o('poster',d),.5,w=.4)
    for k in range(14):put(bell(88+[0,4,7,12,16,19][k%6]+j,.6),o('poster',d+.04+k*.04),.12,np.sin(k*2.),.4)
for d,c in((12.5,(50,57,62,66,69,74)),(13.9,(55,59,62,67,71,74))):
    for m in c:put(strg(m,3.,.05,1.6,2800),o('poster',d),.15,(m-62)/16,.6);put(vibe(m+12,2),o('poster',d),.16,(m-62)/16,.5)
x=t_(.5);put(np.sin(2*np.pi*np.cumsum(3000*np.exp(-x*9)+60)/SR)*np.exp(-x*5),o('term',.1),.35)
# ⑥ 终端：锯齿低音脉冲 + 警报
z=o('term',1.3);b=60/128
for i in range(int(8/b*4)):
    q=z+i*b/4;hot=q>o('term',5.4);put(fl(sq(38 if (i//16)%2==0 else 34,.1,.5),900 if not hot else 2600),q,.55,w=.1);i%4==0 and put(kick(48,.3),q,.75 if hot else .4);hot and i%8==4 and put(snr(),q,.5);i%2==0 and put(sq((M+M2)[i//2%16]+12,.07,.25),q,.16,.4*(-1)**(i//2),.4)
for i in range(60):i*.05<2.7 and put(sq(96,.012),o('term',1.3+i*.05),.07,w=0)
for i in range(5):put(sq(81 if i%2 else 74,.28,.5),o('term',5.5+i*.3),.2,w=.4)
put(boom(2,40),o('term',5.4),.8)
x=t_(1.1);put(fl(rng.normal(size=len(x)),1200,'high')*env(x,.08,.2),o('game',.05),.22)
# ⑦ 红白机
z=o('game',1.15);b=60/150
for i in range(int(9.4/b*2)):
    q=z+i*b/2;put(sq((M+M2)[i%16]+12,b*.42,.25,1),q,.5,-.15,.06);put(sq((M+M2)[i%16]+(19 if i%4<2 else 16),b*.2,.5),q+b*.25,.16,.35,.06);put(tri(CH[(i//8)%4][0]-(0 if i%2 else 12),b*.45),q,.62,w=0)
    put(hat(.03,6000),q,.22,w=0);i%4==2 and put(fl(snr(.09),2500,'high'),q,.45,w=0)
for i in range(14):put(sq(60+i*3,.05),o('game',2.2+i*.12),.14,.5,0)
for i in range(22):put(sq(79,.018),o('game',4.9+i/15),.10,w=0);put(sq(79,.018),o('game',6.9+i/15),.10,w=0)
for i in range(20):put(sq(50+i*2,.07,.5),o('lamp',i*.07),.13*(1-i/30),w=.5)
# ⑧ 灯海：弦乐 + 竖琴 + 合唱感
z=o('lamp',1.2);pr=[[38,50,57,62,65],[34,46,58,62,65],[41,53,57,60,69],[36,48,55,64,67]];b=1.02
for k in range(4):
    for j,m in enumerate(pr[k]):put(strg(m,5.4,1.3,1.6,900+500*k),z+k*4*b,.24+.05*k,(j-2)*.35,.6)
for i in range(32):
    m=(M+M2)[i//2%16]+12;i%2==0 and put(pluck(m,2.4,.6),z+i*b/2,.40,.3*(-1)**(i//2),.6);put(bell(pr[min(3,i//8)][1+i%4]+24,1.8),z+i*b/2+.06,.10+.004*i,(i%5-2)*.4,.7)
put(boom(4,33),o('lamp',5.5),.8,w=.6);put(ris(3.6,50,74),o('lamp',9.2),.22,w=.7);put(boom(5,36),o('lamp',12.8),.9,w=.7)
for m in(62,69,74,78,81):put(strg(m,4.6,.25,2.2,3800),o('lamp',12.8),.26,(m-72)/14,.8)
# ⑨ 流体
z=o('fluid',.3);b=60/96
for i in range(int(11/b*4)):
    q=z+i*b/4;put(fl(saw([50,57,62,65,69,72,74,77][(i*3)%8]+(12 if i%3==0 else 0),.35,700+3000*i/75,.01,.25),9000),q,.34,.7*np.sin(i*.7),.55)
for k,q in enumerate([0,1,2]):
    for m in CH[q]:put(strg(m,4.4,1,1.2,1200),z+k*3.75,.22,w=.5)
    put(saw(CH[q][0]-12,3.9,220,.2,.6),z+k*3.75,.9)
for i,m in enumerate(M):put(bell(m+12,2),z+2.5+i*b*1.5,.26,w=.6)
# ⑩ 倒带 → 指数加速
x=t_(3);put(whoosh(3,.5,300,9000),o('rec'),.7);put(fl(np.sin(2*np.pi*np.cumsum(300+900*np.sin(np.pi*x/3)**2+200*np.sin(2*np.pi*9*x))/SR),2500)*np.sin(np.pi*x/3)*.16,o('rec'))
voices=[lambda m:pluck(m,.8),lambda m:piano(m,.5),lambda m:vibe(m+12,.5),lambda m:sq(m+12,.12,.25),lambda m:saw(m+12,.16,5000,.005,.05)];i=0;q=3.4
while q<10.2:
    u=(q-3.4)/6.8;put(voices[min(4,int(u*5.2))](M[i%8]+int(u*12)),o('rec',q),.55,.5*(-1)**i,.25);i%2==0 and put(kick(48,.25),o('rec',q),.35+.5*u);i+=1;q+=.40*(1-u)**1.3+.045
put(ris(6.6,38,86),o('rec',3.6),.75,w=.4);put(boom(3.5,38),o('bio',.35),.8,w=.6)
# ⑪ 生物：木琴 + 气声
z=o('bio',1.1);b=60/108
for i in range(int(8.7/b*3)):
    q=z+i*b/3;c=CH[(i//12)%4];put(vibe([c[1],c[2],c[3],c[2]+12,c[3]+12][(i*2)%5]+12,.6)*np.exp(-t_(.6)*6),q,.36,.6*np.sin(i),.4);i%3==0 and put(pluck((M+M2)[i//3%16]+12,1.,.8),q,.35,w=.5);i%6==0 and put(kick(52,.25),q,.4)
for k in range(2):
    for m in CH[k*2]:put(strg(m+12,5,.6,1.2,1500),z+k*4.4,.15,w=.6)
# ⑪乙 会读字的珠串：一格一格读，读不通，再打开
z=o('rna');TG=[1.5,2.3,3.1,3.9,4.9,11.2,12,12.8,13.6];b=60/112
for j,q in enumerate(TG):
    for k in range(3):put(vibe([74,77,81,79,82,74,77,81,86][j]+[0,-5,-9][k],.6),z+q+k*.07,.34,-.4+.4*k,.35)
    put(kick(70,.18),z+q,.5)
for k in range(2):put(sq(50,.2,.5),z+5.05+k*.28,.30,w=.2);put(sq(51,.2,.5),z+5.05+k*.28,.30,w=.2)
put(whoosh(.9,.8),z+5.6,.35);put(boom(2.6,40),z+6.3,.6,w=.5)
for m in(50,57,62,66,69,74,78):put(strg(m,5,.1,2.,2400),z+6.3,.18,(m-62)/20,.6)
for i in range(36):put(vibe([62,66,69,74,78,81][(i*5)%6]+12,.6)*np.exp(-t_(.6)*5),z+6.5+i*b/4*1.02,.22,.6*np.sin(i),.5)
for k in range(2):put(pluck([38,34][k],3,.6),z+1.5+k*1.6,.7,w=.3)
# ⑪丙 显微镜：很静，四声钟对应四个亮起的细胞
z=o('cell')
for k in range(4):
    for m in CH[k][1:]:put(strg(m+(12 if k>1 else 0),4.6,1.4,1.6,900+500*k),z+.8+k*3.3,.24,(m-60)/15,.7)
    put(strg(CH[k][0]-12,4.4,1.,1.4,420),z+.8+k*3.3,.5,w=.3)
for i in range(44):put(bell(86+[0,3,7,10,12][(i*3)%5],.5),z+1.7+4.4*(i/44)**.7,.07,np.sin(i*1.7),.8)
for i in range(4):put(bell([74,78,81,86][i],3),z+6.15+i*.22,.42,(i-1.5)*.4,.7)
put(boom(3.5,36),z+8.9,.9,w=.6)
for m in(50,57,62,66,69,74):put(strg(m,4.6,.1,2.,2800),z+8.9,.22,(m-62)/16,.7)
# ⑫ 合成器流行 + 侧链
z=o('chrome',1);b=60/128
for k in range(6):
    c=CH[k%4];d=4*b;x=t_(d);du=.25+.75*np.minimum(1,(x%b)/(b*.7))
    for j,m in enumerate(c+[c[3]+12]):put(saw(m+12,d,3800+600*k,.01,.05,.01)*du,z+k*d,.26,(j-2)*.4,.3)
    put(saw(c[0]-12,d,420,.01,.05)*du,z+k*d,.85)
    for i in range(4):
        if z+k*d+i*b<o('chrome',10.5):put(kick(50),z+k*d+i*b,.9,w=.05);put(hat(.07),z+k*d+i*b+b/2,.4,.2);i%2 and put(snr(),z+k*d+i*b,.5,w=.2)
    for i in range(8):put(sq((M+M2)[(k*8+i)%16]+24,.11,.3),z+k*d+i*b/2,.17,.3,.5)
put(boom(3,36),o('chrome',10.6),.9,w=.5);
# 金属球滚成地球：低弦托住，铃声从左滚到右
for m in(26,38,45,50,57,62):put(strg(m,6.4,1.2,2.2,1300),o('chrome',12.),.22,(m-45)/30,.7)
put(whoosh(3.4,.5,120,2200),o('chrome',13.6),.55,w=.5)
for i in range(22):put(bell([62,69,74,77,81,86][(i*5)%6],2.),o('chrome',13.8+2.9*i/22),.13,-.6+1.4*i/22,.7)
T0['earth']+=2.0  # 与 c.js 的 SH 一致
# ⑬ 星球：全管弦
z=o('earth',.5);pr=[[26,38,50,57,62,65],[34,46,53,58,62,70],[29,41,53,57,60,69],[31,43,55,59,62,74]]
for k in range(7):
    for j,m in enumerate(pr[k%4]):put(strg(m,4.8,.9,1.4,900+600*k),z+k*3.45,.22+.035*k,(j-2.5)*.3,.6)
for i,m in enumerate(M+M2):put(strg(m+12,2.3,.3,.8,3000),z+2+i*1.38,.24,w=.6);put(bell(m+24,2.5),z+2+i*1.38,.15,w=.7)
for d in(3.5,10.2,18.2):put(boom(3,36),o('earth',d),.75,w=.5)
for d in(7.9,15.3):put(whoosh(2.4,.6,200,7000),o('earth',d),.45,w=.5)
for i in range(3):put(bell(86+i*4,2.5),o('earth',19.6+i*.7),.22,(i-1)*.5,.6)
# 红点散开：琶音越铺越密，铃声点亮全球
z=o('earth',24.6);b=60/120
put(whoosh(2.6,.4,200,7000),z,.45,w=.5);put(boom(3.5,34),z+1,.9,w=.5)
for k,c in enumerate((CH[0],CH[2],CH[3],[50,57,62,66])):
    for j,m in enumerate(c):put(strg(m,3.2,.5,1.2,1500+500*k),z+.2+k*2.1,.26,(j-1.5)*.4,.6)
    put(saw(c[0]-12,2.2,420,.05,.3),z+.2+k*2.1,.6)
for i in range(int(8/b*4)):
    u=i/(8/b*4);c=(CH[0],CH[2],CH[3],[50,57,62,66])[min(3,int(u*4))];put(bell(c[(i*3)%4]+24+12*(i%5==0),1.1),z+.4+i*b/4,.07+.10*u,np.sin(i*1.9),.6)
for m,d in zip([62,69,74,78],[2.0,2.7,3.4,4.1]):put(piano(m,3,1.2),z+d,.5,w=.5)
put(whoosh(3.4,.75,150,9000),o('day',-1.6),.6,w=.4);put(boom(3,38),o('day',1.3),.6,w=.5)
# ⑭ 2027 年的某一天：同一段旋律，一天里换着乐器
z=o('day');DC=[[50,57,62,66],[47,54,62,66],[43,55,59,62],[45,57,61,64]]   # D Bm G A，全片第一次是大调
MJ=[62,69,67,66,69,71,74,69,66,67,69,71,69,66,64,62];b=60/96
for k in range(11):
    c=DC[k%4];q=z+1.3+k*4*b
    if k>9:break
    for j,m in enumerate(c):put(strg(m,3.2,.7,1.1,1100),q,.15,(j-1.5)*.4,.6)
    put(pluck(c[0]-12,2.4,.35),q,.75,w=.2);put(pluck(c[0]-5,1.6,.35),q+2*b,.5,w=.2)
for i in range(38):
    q=1.3+i*b;m=MJ[i%16]+12
    if q<8.4:put(piano(m,2,.9),z+q,.42,.15,.5);i%2 and put(bell(m+12,1.2),z+q+b/2,.10,.5,.7)                     # 清晨：钢琴
    elif q<12.6:put(vibe(m,1.2),z+q,.34,.2,.4);put(sq(m+12,.06,.25),z+q+b/2,.12,-.4,.4);put(kick(52,.25),z+q,.5);put(hat(.04),z+q+b/2,.25,.3)   # 开公司
    elif q<16.8:put(saw(m,.5,2600,.02,.2),z+q,.22,0,.5);put(hat(.05),z+q+b/2,.22,.3);i%2==0 and put(kick(50,.3),z+q,.5)   # 出门
    elif q<21.8:put(pluck(m-12,2.4,.4),z+q,.6,-.1,.5);i%2 and put(vibe(m,1.6),z+q+b/2,.16,.4,.6)                        # 傍晚：拨弦
    elif q<25.4:i%2==0 and put(bell(m-12,2.6),z+q,.22,-.3,.8)                                                            # 深夜
for i in range(5):put(bell(86+[0,2,4,7,12][i],.8),z+3.9+i*.62,.22,.5,.5)            # 五件活一件件打勾
for i in range(48):put(sq(84+[0,2,4,7,9][i%5],.03),z+8.95+i*.028,.06,np.sin(i),.4)
for i in range(60):rng.random()<.7 and put(fl(rng.normal(size=int(.012*SR)),2500,'high'),z+9+i*.058,.18,.4,.1)
put(whoosh(2.2,.75,120,1400),z+12.5,.6,-.2,.3);put(whoosh(1.5,.3,120,1600),z+16.3,.45,-.5,.3)
for k in range(2):
    for d in(.10,.55,1.02,1.5):put(whoosh(.35,.5,900,6000),z+17.1+1.95*k+d,.26,-.2,.3)
for i,(d,p) in enumerate(((22.6,38),(23.1,41),(23.9,45),(24.8,50))):
    put(boom(1.6,34+4*i),z+d,.4+.12*i,w=.5)
    for k in range(6+6*i):put(bell(p+36+[0,4,7,12,16,19][k%6],.7),z+d+.2+k*.07,.09,-.5+.1*k,.6)
# 日夜飞转：一天一拍，越转越快，一直推到静止
i=0;q=26.2
while q<32.5:
    u=(q-26.2)/6.3;put(voices[min(4,int(u*5.2))](MJ[i%8]+int(u*12)),z+q,.45,.6*(-1)**i,.3);i%2==0 and put(kick(48,.22),z+q,.35+.45*u,w=.05);i+=1;q+=.36*(1-u)**1.2+.05
for k,c in enumerate((DC[1],DC[2],DC[3])):
    for j,m in enumerate(c+[c[3]+12]):put(saw(m+12,2.3,1400+1300*k,.1,.2,.009),z+26.2+k*2.1,.13+.06*k,(j-2)*.4,.5)
    put(saw(c[0]-12,2.2,420,.05,.2),z+26.2+k*2.1,.5+.1*k)
put(ris(6.2,38,86),z+26.4,.55,w=.4);put(whoosh(1.9,.85,200,9000),z+32.,.7,w=.4);put(boom(5,30),z+33.7,1.2,w=.7);put(bell(74,4),z+33.8,.30,w=.9)
for m in(38,50,57,62,66,69,74):put(strg(m,4,.05,3,3500),o('end',.9),.26,(m-60)/20,.7)
# ⑭ 回到一根弦（转大调）
for m,d in zip([62,69,67,66,69,74],[3.1,3.9,4.5,5.3,6.1,7.2]):put(pluck(m,4,.4),o('end',d),.6,w=.65)
put(pluck(38,5,.35),o('end',7.2),.8,w=.6);put(pluck(50,5,.35),o('end',9.4),.5,w=.6)
# 混响与母带
ir=rng.normal(size=(2,int(2.8*SR)))*np.exp(-t_(2.8)*2.6);ir=np.array([fl(fl(c,5500),180,'high') for c in ir]);ir/=np.sqrt((ir**2).sum(1,keepdims=True))
mix=dry+np.array([fftconvolve(wet[c],ir[c])[:N] for c in(0,1)])*.85;mix=np.array([fl(c,28,'high') for c in mix])
# 逐段响度找平，避免一幕响一幕轻
w=int(2*SR);rm=np.sqrt(np.convolve((mix**2).mean(0),np.ones(w)/w,'same')+1e-6);g=np.clip((.16/rm)**.6,.4,2.2);e=np.arange(N)/SR;g*=1-.35*(e<T0['news'])-.25*(e>T0['end']+4);g=fl(g-g[0],.8,o=1)+g[0];mix*=g
mix=np.tanh(mix*1.25/np.percentile(np.abs(mix),99.7)*.9)*.9;mix[:,-int(1.5*SR):]*=np.linspace(1,0,int(1.5*SR));wavfile.write(R/'build/score.wav',SR,(mix.T*32000).astype(np.int16))
subprocess.run(['ffmpeg','-y','-v','error','-i',R/'build/score.wav','-af','loudnorm=I=-15:TP=-1.2:LRA=9','-ar','44100','-c:a','aac','-b:a','128k',R/'build/score.m4a'],check=True);print('总长',N/SR)
