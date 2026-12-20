# 2027，AI 加速 10 倍

**中文** ｜ [English](README.en.md)

一部用代码写成的 5 分钟动画短片，讲 AI 的过去、现在和未来。双击打开网页，它就自己从头放到尾。

![预览](docs/preview.webp)

画面按人类记录信息的方式一路往前走：纸、报纸、黑板、电影、海报、终端、红白机、三维动画、实时仿真，最后到 2027 年的某一天。一个红点从头贯穿到尾，同一段旋律随着时代换音色。

画面全部由代码实时生成，没有用视频素材、图片或三维模型。

## 怎么看

1. [下载压缩包](https://github.com/alexdegit/ai-10x-2027/archive/refs/heads/main.zip)，解压。
2. 双击 `index.html`（中文版）或 `en.html`（英文版），用新版 Chrome、Edge 或 Safari 打开。
3. 点一下开始，会有声音，全长 4 分 57 秒。

不用安装任何东西，不联网也能看。画面很吃显卡，建议在电脑上看。

| 按键 | 作用 |
|---|---|
| 空格 | 暂停、继续 |
| ← → | 上一幕、下一幕 |
| F | 全屏 |

## 怎么改

源码是原生 WebGL2 加少量 JavaScript，没有用框架。

| 文件 | 内容 |
|---|---|
| `src/core.js` | 引擎、转场、文字动画、时间轴 |
| `src/a.js` | 纸、报纸、黑板、电影、海报，以及片尾 |
| `src/b.js` | 终端、红白机、一百万盏灯、流体、AI 造 AI |
| `src/c.js` | 生物、细胞、金属球、地球 |
| `src/d.js` | 2027 年的某一天 |
| `src/data.js`、`src/geo.js` | 图表数据、国界轮廓 |
| `tools/en.py` | 英文版的译文。改了中文忘了改英文，构建会报错 |

构建需要 Python 3：

```bash
pip install -r requirements.txt
python tools/build.py      # 生成 index.html
python tools/build.py en   # 生成 en.html
```

截图、测帧率、录视频需要 Node.js、Chrome 和 ffmpeg：

```bash
npm install
node tools/shot.mjs build/s 1080 "ink:8,lamp:4"   # 截第 1 幕第 8 秒、灯那一幕第 4 秒
node tools/playtest.mjs                           # 真放一遍，报每一幕的帧率
node tools/record.mjs 2027.mp4                    # 逐帧录成 1080p60 视频
EN=1 node tools/record.mjs 2027_en.mp4            # 录英文版
```

每一帧只由时间决定，所以录出来的视频不会掉帧。

配乐也是代码合成的。改了某一幕的时长，要用 `tools/score.py` 重做配乐，用法写在文件开头。

## 内容来源

- 故事从 Elad Gil 在 X 上的长文[《AI 10X acceleration in 2027》](https://x.com/eladgil/status/2133665154470683001)说起，片中几张曲线图按原文配图重画，**数值是目测估读的，不能当原始数据引用**。
- 报纸那一幕的引语来自原文下的公开回复，版权归各自作者。片中出现的人名和公司名只用于说明出处，与本项目没有合作或背书关系。
- 2026 年的部分数学证明只经过机器验证，学界仍在核对，片中已注明。
- 「2027 年的某一天」是预测，不是事实。

## 许可证

代码用 [MIT 许可证](LICENSE)。内嵌的思源宋体来自 Adobe，用 [SIL 开源字体许可证](licenses/SourceHanSerif-OFL.txt)。
