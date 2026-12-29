<div align="center">

<img src="docs/banner.svg" alt="Typeloom: animated text for your README"/>

<<<<<<< HEAD
**[Open the builder](https://typeloom.vercel.app)** · [Effects](#effects) · [Parameters](#parameters)
=======
**[Open the builder](https://typeloom-eight.vercel.app/)** · [Effects](#effects) · [Parameters](#parameters)
>>>>>>> eecdd9be1c0e3c459212636251dfd5f23ad5bb23

</div>

## ![Languages](docs/title-languages.svg)

![Python](docs/lang-python.svg) ![JavaScript](docs/lang-javascript.svg) ![HTML](docs/lang-html.svg) ![CSS](docs/lang-css.svg)

<a id="quick-start"></a>

## ![Quick start](docs/title-quick-start.svg)

```markdown
![Typing SVG](https://typeloom-eight.vercel.app/api/type?lines=Hello;World&center=true&width=600&color=8b5cf6)
```

<a id="effects"></a>

## ![Effects](docs/title-effects.svg)

<table>
<tr><td align="center"><img src="docs/type.svg" width="260" alt="type"/><br/><code>type</code></td><td align="center"><img src="docs/fade.svg" width="260" alt="fade"/><br/><code>fade</code></td><td align="center"><img src="docs/slide.svg" width="260" alt="slide"/><br/><code>slide</code></td></tr>
<tr><td align="center"><img src="docs/drop.svg" width="260" alt="drop"/><br/><code>drop</code></td><td align="center"><img src="docs/scan.svg" width="260" alt="scan"/><br/><code>scan</code></td><td align="center"><img src="docs/wave.svg" width="260" alt="wave"/><br/><code>wave</code></td></tr>
<tr><td align="center"><img src="docs/glitch.svg" width="260" alt="glitch"/><br/><code>glitch</code></td><td align="center"><img src="docs/neon.svg" width="260" alt="neon"/><br/><code>neon</code></td><td align="center"><img src="docs/rainbow.svg" width="260" alt="rainbow"/><br/><code>rainbow</code></td></tr>
<tr><td align="center"><img src="docs/bounce.svg" width="260" alt="bounce"/><br/><code>bounce</code></td><td align="center"><img src="docs/blink.svg" width="260" alt="blink"/><br/><code>blink</code></td></tr>
</table>

<a id="frames"></a>

## ![Frames](docs/title-frames.svg)

<div align="center">

<img src="docs/frame-terminal.svg" width="400" alt="terminal frame"/>
<img src="docs/frame-window.svg" width="400" alt="window frame"/>
<img src="docs/frame-card.svg" width="400" alt="card frame"/>
<img src="docs/frame-glow.svg" width="400" alt="glow frame"/>

</div>

<a id="parameters"></a>

## ![Parameters](docs/title-parameters.svg)

| Name | Value |
|---|---|
| `lines` | texts separated by `;` (up to 12) |
| `effect` | type, fade, slide, drop, scan, wave, bounce, blink, glitch, neon, rainbow |
| `frame` | none, terminal, window, card, glow |
| `theme` | dark, light, matrix, ocean, sunset, candy, dracula, nord, gold, lava, mint, rose, violet, paper |
| `color` | hex; several separated by commas make a gradient |
| `background` | hex or none |
| `font` | Fira Code, JetBrains Mono, IBM Plex Mono, Space Mono, Source Code Pro, Roboto Mono, Courier Prime, Ubuntu Mono, VT323, Press Start 2P |
| `size`, `weight`, `width`, `height` | numbers |
| `duration`, `pause` | milliseconds |
| `title` | text on the `window` frame |
| `align` | right (use `center=true` for the middle) |
| `cursor` | bar, block, line, none |
| `multiline`, `center`, `vCenter`, `repeat` | true or false |

<a id="run-it"></a>

## ![Run it](docs/title-run-it.svg)

```bash
python tools/serve.py   # http://localhost:8000
python -m unittest
```

Deploy: import the repo on Vercel, no settings needed.

Language badges made with [Sigilry](https://github.com/7NullByte/sigilry). Code license: MIT. Logos belong to their owners.
