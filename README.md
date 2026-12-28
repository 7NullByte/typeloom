# Typeloom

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

### wave

![wave](docs/wave.svg)

### glitch

![glitch](docs/glitch.svg)

### terminal

![terminal](docs/terminal.svg)

## Parameters

| Name | Value |
|---|---|
| `lines` | texts separated by `;` (up to 12) |
| `effect` | type, fade, slide, wave, glitch |
| `frame` | none, terminal, card |
| `theme` | dark, light, matrix, ocean, sunset, candy |
| `color` | hex; several separated by commas make a gradient |
| `background` | hex or none |
| `font` | Fira Code, JetBrains Mono, IBM Plex Mono, Space Mono, VT323, Press Start 2P |
| `size`, `weight`, `width`, `height` | numbers |
| `duration`, `pause` | milliseconds |
| `cursor` | bar, block, line, none |
| `multiline`, `center`, `vCenter`, `repeat` | true or false |

## Run it

```bash
python tools/serve.py
python -m unittest
```

Deploy: import the repo on Vercel, no settings needed. License: MIT.
