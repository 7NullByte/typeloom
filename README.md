<div align="center">

<img src="docs/banner.svg" alt="Typeloom: animated text for your README"/>

**[Open the builder](https://typeloom-eight.vercel.app)** · [Quick start](#quick-start) · [Effects](#effects) · [Frames](#frames) · [Themes](#themes) · [Parameters](#parameters) · [API](#api)

![Python](docs/lang-python.svg) ![TypeScript](docs/lang-typescript.svg) ![HTML](docs/lang-html.svg) ![CSS](docs/lang-css.svg)

</div>

Animated SVG text for any README: **25 effects, 19 animated frames, 30 themes, 18 fonts**. Build it in the browser or write the link by hand. Nothing to install and no JavaScript in your README.

<a id="quick-start"></a>

## ![Quick start](docs/title-quick-start.svg)

Paste one line into your README:

```markdown
![Typing SVG](https://typeloom-eight.vercel.app/api/type?lines=Hello;World&center=true&width=600&color=8b5cf6)
```

Then mix and match:

| Goal | Add to the link |
|---|---|
| Another effect and frame | `&effect=assemble&frame=orbit` |
| A ready-made look | `&theme=matrix&frame=terminal` |
| A gradient | `&color=8b5cf6,22d3ee` |
| All lines stay on screen | `&multiline=true` |
| Play once and stop | `&repeat=false` |

Use `%2B` for `+`, `%23` for `#` and `%26` for `&` inside your text.

## Recipes

**Profile header**

![Profile header](https://typeloom-eight.vercel.app/api/type?lines=Hi+there;I+build+things&effect=type&size=32&center=true&color=8b5cf6,22d3ee)

```markdown
![Typing SVG](https://typeloom-eight.vercel.app/api/type?lines=Hi+there;I+build+things&effect=type&size=32&center=true&color=8b5cf6,22d3ee)
```

**Terminal**

![Terminal](https://typeloom-eight.vercel.app/api/type?lines=%24+whoami;%3E+developer&frame=terminal&theme=matrix&multiline=true)

```markdown
![Typing SVG](https://typeloom-eight.vercel.app/api/type?lines=%24+whoami;%3E+developer&frame=terminal&theme=matrix&multiline=true)
```

**Neon sign**

![Neon sign](https://typeloom-eight.vercel.app/api/type?lines=OPEN+FOR+WORK&effect=neon&frame=glow&theme=synthwave&center=true)

```markdown
![Typing SVG](https://typeloom-eight.vercel.app/api/type?lines=OPEN+FOR+WORK&effect=neon&frame=glow&theme=synthwave&center=true)
```

**Starry night**

![Starry night](https://typeloom-eight.vercel.app/api/type?lines=Building+after+dark&effect=swing&frame=stars&theme=tokyo&center=true)

```markdown
![Typing SVG](https://typeloom-eight.vercel.app/api/type?lines=Building+after+dark&effect=swing&frame=stars&theme=tokyo&center=true)
```

## What the builder does

- **Live preview** on a dark or light backdrop, with replay.
- **Galleries** of effects and frames with search, plus gradient presets and ready examples.
- **Undo and redo**, "Surprise me" and automatic restore of your last design.
- **Share** a builder link, **import** an existing typing SVG link.
- **Copy** as Markdown, HTML, URL or a `<picture>` that follows GitHub's theme, or **download** the SVG.
- **Saved designs** stay in your browser and can be exported as JSON.

<a id="effects"></a>

## ![Effects](docs/title-effects.svg)

25 effects. Pick one with `effect=`.

<table>
<tr><td align="center"><img src="docs/type.svg" width="260" alt="type"/><br/><code>type</code><br/><sub>typed and erased</sub></td><td align="center"><img src="docs/fade.svg" width="260" alt="fade"/><br/><code>fade</code><br/><sub>soft fade in</sub></td><td align="center"><img src="docs/slide.svg" width="260" alt="slide"/><br/><code>slide</code><br/><sub>rises into place</sub></td></tr>
<tr><td align="center"><img src="docs/drop.svg" width="260" alt="drop"/><br/><code>drop</code><br/><sub>falls into place</sub></td><td align="center"><img src="docs/scan.svg" width="260" alt="scan"/><br/><code>scan</code><br/><sub>revealed left to right</sub></td><td align="center"><img src="docs/wave.svg" width="260" alt="wave"/><br/><code>wave</code><br/><sub>letters ride a wave</sub></td></tr>
<tr><td align="center"><img src="docs/bounce.svg" width="260" alt="bounce"/><br/><code>bounce</code><br/><sub>hops</sub></td><td align="center"><img src="docs/blink.svg" width="260" alt="blink"/><br/><code>blink</code><br/><sub>blinks</sub></td><td align="center"><img src="docs/glitch.svg" width="260" alt="glitch"/><br/><code>glitch</code><br/><sub>red and cyan tearing</sub></td></tr>
<tr><td align="center"><img src="docs/neon.svg" width="260" alt="neon"/><br/><code>neon</code><br/><sub>flickering sign</sub></td><td align="center"><img src="docs/rainbow.svg" width="260" alt="rainbow"/><br/><code>rainbow</code><br/><sub>cycling colors</sub></td><td align="center"><img src="docs/assemble.svg" width="260" alt="assemble"/><br/><code>assemble</code><br/><sub>letters fly together</sub></td></tr>
<tr><td align="center"><img src="docs/rain.svg" width="260" alt="rain"/><br/><code>rain</code><br/><sub>letters fall and bounce</sub></td><td align="center"><img src="docs/domino.svg" width="260" alt="domino"/><br/><code>domino</code><br/><sub>letters stand up in turn</sub></td><td align="center"><img src="docs/decode.svg" width="260" alt="decode"/><br/><code>decode</code><br/><sub>symbols resolve into text</sub></td></tr>
<tr><td align="center"><img src="docs/split.svg" width="260" alt="split"/><br/><code>split</code><br/><sub>two halves meet</sub></td><td align="center"><img src="docs/laser.svg" width="260" alt="laser"/><br/><code>laser</code><br/><sub>a beam burns it in</sub></td><td align="center"><img src="docs/liquid.svg" width="260" alt="liquid"/><br/><code>liquid</code><br/><sub>fills with a moving wave</sub></td></tr>
<tr><td align="center"><img src="docs/stitch.svg" width="260" alt="stitch"/><br/><code>stitch</code><br/><sub>outline sewn, then filled</sub></td><td align="center"><img src="docs/echo.svg" width="260" alt="echo"/><br/><code>echo</code><br/><sub>trails behind</sub></td><td align="center"><img src="docs/shimmer.svg" width="260" alt="shimmer"/><br/><code>shimmer</code><br/><sub>glint runs across</sub></td></tr>
<tr><td align="center"><img src="docs/zoom.svg" width="260" alt="zoom"/><br/><code>zoom</code><br/><sub>rushes in from close up</sub></td><td align="center"><img src="docs/flip.svg" width="260" alt="flip"/><br/><code>flip</code><br/><sub>unfolds vertically</sub></td><td align="center"><img src="docs/swing.svg" width="260" alt="swing"/><br/><code>swing</code><br/><sub>swings like a hanging sign</sub></td></tr>
<tr><td align="center"><img src="docs/stretch.svg" width="260" alt="stretch"/><br/><code>stretch</code><br/><sub>springs out sideways</sub></td></tr>
</table>

<a id="frames"></a>

## ![Frames](docs/title-frames.svg)

19 frames. Pick one with `frame=`. The default is `none`.

<table>
<tr><td align="center"><img src="docs/frame-terminal.svg" width="390" alt="terminal"/><br/><code>terminal</code><br/><sub>window dots</sub></td><td align="center"><img src="docs/frame-window.svg" width="390" alt="window"/><br/><code>window</code><br/><sub>title bar</sub></td></tr>
<tr><td align="center"><img src="docs/frame-card.svg" width="390" alt="card"/><br/><code>card</code><br/><sub>thin border</sub></td><td align="center"><img src="docs/frame-glow.svg" width="390" alt="glow"/><br/><code>glow</code><br/><sub>glowing border</sub></td></tr>
<tr><td align="center"><img src="docs/frame-crt.svg" width="390" alt="crt"/><br/><code>crt</code><br/><sub>scanlines</sub></td><td align="center"><img src="docs/frame-hud.svg" width="390" alt="hud"/><br/><code>hud</code><br/><sub>corner brackets and record dot</sub></td></tr>
<tr><td align="center"><img src="docs/frame-orbit.svg" width="390" alt="orbit"/><br/><code>orbit</code><br/><sub>comets circle the edge</sub></td><td align="center"><img src="docs/frame-ants.svg" width="390" alt="ants"/><br/><code>ants</code><br/><sub>marching dashes</sub></td></tr>
<tr><td align="center"><img src="docs/frame-marquee.svg" width="390" alt="marquee"/><br/><code>marquee</code><br/><sub>theater bulbs</sub></td><td align="center"><img src="docs/frame-circuit.svg" width="390" alt="circuit"/><br/><code>circuit</code><br/><sub>pulses on traces</sub></td></tr>
<tr><td align="center"><img src="docs/frame-blueprint.svg" width="390" alt="blueprint"/><br/><code>blueprint</code><br/><sub>grid and dimension line</sub></td><td align="center"><img src="docs/frame-aurora.svg" width="390" alt="aurora"/><br/><code>aurora</code><br/><sub>drifting lights</sub></td></tr>
<tr><td align="center"><img src="docs/frame-equalizer.svg" width="390" alt="equalizer"/><br/><code>equalizer</code><br/><sub>dancing bars</sub></td><td align="center"><img src="docs/frame-film.svg" width="390" alt="film"/><br/><code>film</code><br/><sub>rolling film strip</sub></td></tr>
<tr><td align="center"><img src="docs/frame-stars.svg" width="390" alt="stars"/><br/><code>stars</code><br/><sub>twinkling stars</sub></td><td align="center"><img src="docs/frame-snow.svg" width="390" alt="snow"/><br/><code>snow</code><br/><sub>falling snow</sub></td></tr>
<tr><td align="center"><img src="docs/frame-scanner.svg" width="390" alt="scanner"/><br/><code>scanner</code><br/><sub>a light sweeps the bottom</sub></td><td align="center"><img src="docs/frame-spectrum.svg" width="390" alt="spectrum"/><br/><code>spectrum</code><br/><sub>color-cycling border</sub></td></tr>
<tr><td align="center"><img src="docs/frame-pulse.svg" width="390" alt="pulse"/><br/><code>pulse</code><br/><sub>expanding rings</sub></td></tr>
</table>

<a id="themes"></a>

## Themes

30 themes. Pick one with `theme=`.

<img src="docs/themes.svg" width="900" alt="All themes"/>

<a id="parameters"></a>

## ![Parameters](docs/title-parameters.svg)

| Name | Default | Value |
|---|---|---|
| `lines` | `Hello, world!` | up to 12 texts, 80 characters each |
| `separator` | `;` | what splits `lines` |
| `effect` | `type` | see [Effects](#effects) |
| `frame` | `none` | see [Frames](#frames) |
| `theme` | `dark` | dark, light, matrix, ocean, sunset, candy, dracula, nord, gold, lava, mint, rose, violet, paper, cyber, forest, coffee, ice, crimson, mono, tokyo, gruvbox, monokai, solarized, sakura, latte, obsidian, sand, emerald, synthwave |
| `color` | from theme | hex; up to 8 separated by commas make a gradient |
| `background` | from theme with a frame, else `none` | hex or `none` |
| `font` | `Fira Code` | Fira Code, JetBrains Mono, IBM Plex Mono, Space Mono, Source Code Pro, Roboto Mono, Courier Prime, Ubuntu Mono, VT323, Press Start 2P, Inconsolata, DM Mono, Red Hat Mono, Noto Sans Mono, Overpass Mono, Share Tech Mono, Martian Mono, Anonymous Pro |
| `size` | `24` | 8 to 72 |
| `weight` | `500` | 100 to 900 |
| `width` | `600` | 100 to 1600 |
| `height` | automatic | 20 to 800 |
| `duration` | `2000` | 200 to 20000 ms |
| `pause` | `1000` | 0 to 20000 ms |
| `cursor` | `bar` | bar, block, line, none (`type` effect only) |
| `title` | `readme.md` | text on the `window` frame |
| `align` | left | `right` |
| `center`, `vCenter`, `multiline` | `false` | `true` or `false` |
| `repeat` | `true` | `true` or `false` |
| `download` | `false` | `true` saves the SVG as a file |
| `format` | SVG | `json` returns errors as JSON |

## FAQ

**The image does not change after I edit the link.** GitHub and the CDN cache images, so wait a while or change any parameter.

**My `#`, `+` or `&` disappears.** Encode it as `%23`, `%2B` or `%26`.

**Can I use it outside GitHub?** Yes, anywhere that shows an SVG image.

<a id="api"></a>

## ![API](docs/title-api.svg)

| Endpoint | Returns |
|---|---|
| `GET /api/type` | the animated SVG |
| `HEAD /api/type` | headers only |
| `GET /api/meta` | JSON with every effect, frame, theme, font and limit |

- Responses carry an `ETag`, so an unchanged image answers `304`.
- CORS is open, so you can `fetch` the SVG from any site.
- Bad input returns `400` with the error drawn as an image, or as JSON:

```bash
curl "https://typeloom-eight.vercel.app/api/type?size=999&format=json"
```

```json
{ "error": "size is 8 to 72", "param": "size" }
```

<a id="run-it"></a>

## ![Run it](docs/title-run-it.svg)

The API and renderer are Python (standard library only). The builder is `index.html` with TypeScript components.

```bash
python tools/serve.py        # http://localhost:8000
python -m unittest discover
python tools/make_docs.py    # rebuild the README images
```

After a push to `main`, GitHub Actions rebuilds `dist/app.js` and commits it. To build it locally (needs Node):

```bash
npm install
npm run compile
```

```text
index.html   builder page
src/         builder components in TypeScript
dist/        compiled builder
style.css    styles
loom.py      renderer
api/         Vercel functions
tools/       local server and README images
tests/       tests
```

Deploy: import the repo on Vercel, no settings needed.

Language badges made with [Sigilry](https://github.com/7NullByte/sigilry). Code license: MIT. Logos belong to their owners.
