"""拼成单文件：python build.py（中文版）｜python build.py en（英文版）。没有配乐文件时自动跳过"""
import re,base64,pathlib,subprocess,sys
EN='en' in sys.argv[1:]
if EN:import en
R=pathlib.Path(__file__).resolve().parent.parent;S=R/'src'
data=re.sub(r'export const','const',(S/'data.js').read_text());data=data[:data.index('// 每页')]
J=lambda f:en.js(f,(S/f).read_text()) if EN and f!='geo.js' else (S/f).read_text()
PAGE=(S/'index.html').read_text()
if EN:PAGE=en.html(PAGE)
js=''.join(['(()=>{',J('core.js'),data]+[J(f) for f in('geo.js','a.js','b.js','c.js','d.js')]+['window.app={frame,SC,get TOT(){return TOT}};boot().then(()=>{document.body.classList.add("ready");ui();}).catch(e=>console.error(e.message));})()'])
chars=''.join(sorted(set(js+PAGE)));(R/'build/chars.txt').write_text(chars)
src=R/'fonts';css=''
for w in(500,900):
    o=R/f'build/shs{w}.woff2';subprocess.run([sys.executable,'-m','fontTools.subset',str(en.western_quotes(src/f'SourceHanSerifSC-{w}.woff2',R/'build') if EN else src/f'SourceHanSerifSC-{w}.woff2'),f'--text-file={R/"build/chars.txt"}','--flavor=woff2',f'--output-file={o}'],check=True)
    css+=f'@font-face{{font-family:SHS;font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode(o.read_bytes()).decode()})}}'
a=R/'build/score.m4a';au='data:audio/mp4;base64,'+base64.b64encode(a.read_bytes()).decode() if a.exists() else ''
h=PAGE.replace('/*FONT*/',css).replace('/*AUDIO*/',au).replace('/*JS*/',js.replace('</script','<\\/script'))
out=R/('en.html' if EN else 'index.html');out.write_text(h);print(out,round(len(h)/1e6,2),'MB')
