<div align="center">

<img src="docs/banner.svg" alt="Typeloom: animated text for your README"/>

**[Open the builder](https://typeloom.vercel.app)** · [Effects](#effects) · [Parameters](#parameters)

<img src="https://sigilry.vercel.app/api/badge?preset=javascript&style=icon&width=48&height=48" width="48" height="48" alt="JavaScript"/>
<img src="https://sigilry.vercel.app/api/badge?preset=typescript&style=icon&width=48&height=48" width="48" height="48" alt="TypeScript"/>
<img src="https://sigilry.vercel.app/api/badge?preset=python&style=icon&width=48&height=48" width="48" height="48" alt="Python"/>
<img src="https://sigilry.vercel.app/api/badge?preset=lua&style=icon&width=48&height=48" width="48" height="48" alt="Lua"/>
<img src="https://sigilry.vercel.app/api/badge?preset=rust&style=icon&width=48&height=48" width="48" height="48" alt="Rust"/>
<img src="https://sigilry.vercel.app/api/badge?preset=html&style=icon&width=48&height=48" width="48" height="48" alt="HTML5"/>
<img src="https://sigilry.vercel.app/api/badge?preset=css&style=icon&width=48&height=48" width="48" height="48" alt="CSS3"/>
<img src="https://sigilry.vercel.app/api/badge?preset=node&style=icon&width=48&height=48" width="48" height="48" alt="Node.js"/>
<img src="https://sigilry.vercel.app/api/badge?preset=oracle&style=icon&width=48&height=48" width="48" height="48" alt="Oracle"/>
<img src="https://sigilry.vercel.app/api/badge?preset=ovh&style=icon&width=48&height=48" width="48" height="48" alt="OVH"/>
<img src="https://sigilry.vercel.app/api/badge?preset=git&style=icon&width=48&height=48" width="48" height="48" alt="Git"/>
<img src="https://sigilry.vercel.app/api/badge?preset=github&style=icon&width=48&height=48" width="48" height="48" alt="GitHub"/>
<img src="https://sigilry.vercel.app/api/badge?preset=figma&style=icon&width=48&height=48" width="48" height="48" alt="Figma"/>
<img src="https://sigilry.vercel.app/api/badge?preset=adobecc&style=icon&width=48&height=48" width="48" height="48" alt="AdobeCC"/>
<img src="https://sigilry.vercel.app/api/badge?preset=illustrator&style=icon&width=48&height=48" width="48" height="48" alt="Illustrator"/>
<img src="https://sigilry.vercel.app/api/badge?preset=indesign&style=icon&width=48&height=48" width="48" height="48" alt="InDesign"/>
<img src="https://sigilry.vercel.app/api/badge?preset=photoshop&style=icon&width=48&height=48" width="48" height="48" alt="Photoshop"/>

</div>

## Quick start

```markdown
![Typing SVG](https://typeloom.vercel.app/api/type?lines=Hello;World&center=true&width=600&color=8b5cf6)
```

## Effects

<table>
<tr><td align="center"><img src="docs/type.svg" width="260" alt="type"/><br/><code>type</code></td><td align="center"><img src="docs/fade.svg" width="260" alt="fade"/><br/><code>fade</code></td><td align="center"><img src="docs/slide.svg" width="260" alt="slide"/><br/><code>slide</code></td></tr>
<tr><td align="center"><img src="docs/drop.svg" width="260" alt="drop"/><br/><code>drop</code></td><td align="center"><img src="docs/scan.svg" width="260" alt="scan"/><br/><code>scan</code></td><td align="center"><img src="docs/wave.svg" width="260" alt="wave"/><br/><code>wave</code></td></tr>
<tr><td align="center"><img src="docs/glitch.svg" width="260" alt="glitch"/><br/><code>glitch</code></td><td align="center"><img src="docs/neon.svg" width="260" alt="neon"/><br/><code>neon</code></td><td align="center"><img src="docs/rainbow.svg" width="260" alt="rainbow"/><br/><code>rainbow</code></td></tr>
</table>

## Frames

<div align="center">

<img src="docs/frame-terminal.svg" width="400" alt="terminal frame"/>
<img src="docs/frame-window.svg" width="400" alt="window frame"/>
<img src="docs/frame-card.svg" width="400" alt="card frame"/>
<img src="docs/frame-glow.svg" width="400" alt="glow frame"/>

</div>

## Parameters

| Name | Value |
|---|---|
| `lines` | texts separated by `;` (up to 12) |
| `effect` | type, fade, slide, drop, scan, wave, glitch, neon, rainbow |
| `frame` | none, terminal, window, card, glow |
| `theme` | dark, light, matrix, ocean, sunset, candy, dracula, nord, gold, lava, mint, rose, violet, paper |
| `color` | hex; several separated by commas make a gradient |
| `background` | hex or none |
| `font` | Fira Code, JetBrains Mono, IBM Plex Mono, Space Mono, Source Code Pro, Roboto Mono, Courier Prime, Ubuntu Mono, VT323, Press Start 2P |
| `size`, `weight`, `width`, `height` | numbers |
| `duration`, `pause` | milliseconds |
| `title` | text on the `window` frame |
| `cursor` | bar, block, line, none |
| `multiline`, `center`, `vCenter`, `repeat` | true or false |

## Run it

```bash
python tools/serve.py   # http://localhost:8000
python -m unittest
```

Deploy: import the repo on Vercel, no settings needed.

Badges by [Sigilry](https://github.com/7NullByte/sigilry). Code license: MIT. Logos belong to their owners.
