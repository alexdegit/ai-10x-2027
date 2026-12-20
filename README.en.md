# 2027: AI at 10× speed

[中文](README.md) ｜ **English**

A five-minute animated short about the past, present and future of AI, written entirely in code. Open the page and it plays itself from start to finish.

![Preview](docs/preview.webp)

The film moves through the ways people have recorded things: paper, newspaper, blackboard, film, poster, terminal, 8-bit console, 3D animation, live simulation, and finally one day in 2027. A single red dot runs through all of it, and the same melody changes instruments with each era.

Every frame is generated live. There is no video footage, no images and no 3D models.

## Watch it

1. [Download the zip](https://github.com/alexdegit/ai-10x-2027/archive/refs/heads/main.zip) and unpack it.
2. Open `en.html` (English) or `index.html` (Chinese) in a recent Chrome, Edge or Safari.
3. Click to start, with sound on. It runs 4 minutes 57 seconds.

There is nothing to install and it works offline. It leans on the GPU, so a computer is better than a phone.

| Key | Action |
|---|---|
| Space | Pause or resume |
| ← → | Previous or next scene |
| F | Full screen |

## Change it

The source is plain WebGL2 and a little JavaScript, with no framework.

| File | What it holds |
|---|---|
| `src/core.js` | Engine, transitions, text animation, timeline |
| `src/a.js` | Paper, newspaper, blackboard, film, poster, and the ending |
| `src/b.js` | Terminal, 8-bit console, a million lights, fluid, AI building AI |
| `src/c.js` | Biology, cells, chrome spheres, Earth |
| `src/d.js` | One day in 2027 |
| `src/data.js`, `src/geo.js` | Chart data, country outlines |
| `tools/en.py` | The English text. The build fails if a Chinese line has no translation |

Building needs Python 3:

```bash
pip install -r requirements.txt
python tools/build.py      # writes index.html (Chinese)
python tools/build.py en   # writes en.html (English)
```

Screenshots, frame-rate tests and video recording need Node.js, Chrome and ffmpeg:

```bash
npm install
EN=1 node tools/shot.mjs build/s 1080 "ink:8,lamp:4"   # scene "ink" at 8 s, scene "lamp" at 4 s
EN=1 node tools/playtest.mjs                           # play it through and report fps per scene
EN=1 node tools/record.mjs 2027_en.mp4                 # render a 1080p60 video frame by frame
```

Each frame depends only on the time, so recordings never drop frames.

The music is synthesized in code too. If you change a scene's length, rebuild it with `tools/score.py`; the usage is at the top of the file.

## Sources

- The story starts from Elad Gil's post on X, [“AI 10X acceleration in 2027”](https://x.com/eladgil/status/2133665154470683001). Several charts are redrawn from that post, and **their values were read by eye, so do not cite them as original data**.
- The quotes in the newspaper scene are public replies to the post and belong to their authors. People and companies are named only to credit sources; none of them is affiliated with this project or endorses it.
- Some of the 2026 proofs have only been machine-checked and are still under review, as the film says.
- “One day in 2027” is a prediction, not fact.

## License

The code is under the [MIT License](LICENSE). The embedded Source Han Serif font is by Adobe, under the [SIL Open Font License](licenses/SourceHanSerif-OFL.txt).
