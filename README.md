# Typeloom

<img src="https://sigilry.vercel.app/api/badge?preset=python&style=icon&height=40" height="40" alt="python"/>
<img src="https://sigilry.vercel.app/api/badge?preset=javascript&style=icon&height=40" height="40" alt="javascript"/>
<img src="https://sigilry.vercel.app/api/badge?preset=html&style=icon&height=40" height="40" alt="html"/>
<img src="https://sigilry.vercel.app/api/badge?preset=css&style=icon&height=40" height="40" alt="css"/>
<img src="https://sigilry.vercel.app/api/badge?preset=git&style=icon&height=40" height="40" alt="git"/>
<img src="https://sigilry.vercel.app/api/badge?preset=github&style=icon&height=40" height="40" alt="github"/>
<img src="https://sigilry.vercel.app/api/badge?preset=vercel&style=icon&height=40" height="40" alt="vercel"/>

Animated text for your README. One link, pure SVG, plain Python.

![Typeloom](docs/type.svg)

```html
<img src="https://typeloom.vercel.app/api/type?lines=Hello;World&center=true&width=600" alt="Typing SVG"/>
```

## Examples

### type

![type](docs/type.svg)

### fade

![fade](docs/fade.svg)

### slide

![slide](docs/slide.svg)

### drop

![drop](docs/drop.svg)

### scan

![scan](docs/scan.svg)

### wave

![wave](docs/wave.svg)

### glitch

![glitch](docs/glitch.svg)

### neon

![neon](docs/neon.svg)

### rainbow

![rainbow](docs/rainbow.svg)

### terminal

![terminal](docs/terminal.svg)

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

Badges come from [Sigilry](https://github.com/7NullByte/sigilry).

## Run it

```bash
python tools/serve.py
python -m unittest
```

Deploy: import the repo on Vercel, no settings needed. License: MIT.
