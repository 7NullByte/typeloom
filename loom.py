"""Typeloom: query parameters in, animated SVG out. Standard library only."""
import base64, re
from functools import lru_cache
from html import escape
from urllib.parse import parse_qs, quote
from urllib.request import Request, urlopen

# name: width of one character as a share of the font size (all monospace, so typing stays exact)
FONTS = {"Fira Code": .6, "JetBrains Mono": .6, "IBM Plex Mono": .6, "Space Mono": .6, "Source Code Pro": .6, "Roboto Mono": .6, "Courier Prime": .6, "Ubuntu Mono": .5, "VT323": .5, "Press Start 2P": 1.0}
EFFECTS = ("type", "fade", "slide", "drop", "scan", "wave", "bounce", "blink", "glitch", "neon", "rainbow")
FRAMES = ("none", "terminal", "window", "card", "glow")
THEMES = {"light": ("24292f", "ffffff"), "dark": ("f0f6fc", "0d1117"), "matrix": ("39ff14", "001400"),
          "ocean": ("7fdbff", "07233b"), "sunset": ("ffb86b", "2b0f2e"), "candy": ("ff79c6", "1e1233"),
          "dracula": ("bd93f9", "282a36"), "nord": ("88c0d0", "2e3440"), "gold": ("ffd166", "1c1500"), "lava": ("ff6b6b", "2b0a0a"),
          "mint": ("5eead4", "06281f"), "rose": ("fda4af", "3a0d1f"), "violet": ("a78bfa", "17102e"), "paper": ("3b2f2f", "f5efe0")}

def number(q, key, default, low, high):
    try:
        value = int(q.get(key) or default)
    except ValueError:
        raise ValueError(f"{key} must be a number")
    if not low <= value <= high:
        raise ValueError(f"{key} is {low} to {high}")
    return value

def pick(q, key, options, default):
    value = q.get(key) or default
    if value not in options:
        raise ValueError(f"unknown {key}")
    return value

def colour(value):
    value = value.lstrip("#")
    if not re.fullmatch(r"[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8}", value):
        raise ValueError("colors are hex, like ff79c6")
    return "#" + value

@lru_cache(maxsize=64)
def font_css(font, weight, text):
    """Embed only the letters in use: GitHub blocks fonts loaded from outside an image."""
    try:
        url = f"https://fonts.googleapis.com/css2?family={quote(font)}:wght@{weight}&text={quote(text)}"
        css = urlopen(Request(url, headers={"User-Agent": "Mozilla/5.0 Chrome/120"}), timeout=4).read().decode()
        src = re.search(r"url\((https://fonts\.gstatic\.com/[^)]+)\)", css).group(1)
        data = base64.b64encode(urlopen(src, timeout=4).read()).decode()
        return f"@font-face{{font-family:'{font}';src:url(data:font/woff2;base64,{data})}}"
    except (OSError, AttributeError):
        return ""  # falls back to the system monospace

def render(query, embed=True):
    q = {k: v[0] for k, v in parse_qs(query[:3000]).items()}
    lines = [l[:80] for l in (q.get("lines") or "Hello, world!").split(";") if l][:12] or [" "]
    font = pick(q, "font", FONTS, "Fira Code")
    effect, frame = pick(q, "effect", EFFECTS, "type"), pick(q, "frame", FRAMES, "none")
    theme = THEMES[pick(q, "theme", THEMES, "dark")]
    size, weight = number(q, "size", 24, 8, 72), number(q, "weight", 500, 100, 900)
    width = number(q, "width", 600, 100, 1600)
    typing = number(q, "duration", 2000, 200, 20000) / 1000
    pause = number(q, "pause", 1000, 0, 20000) / 1000
    keep = q.get("multiline") == "true"
    loop = q.get("repeat") != "false"
    top = 28 if frame in ("terminal", "window") else 0
    row = round(size * 1.5)
    height = number(q, "height", (row * len(lines) if keep else row) + 20 + top, 20, 800)
    ink = [colour(c) for c in (q.get("color") or theme[0]).split(",")][:8]
    paint = "url(#ink)" if len(ink) > 1 else ink[0]
    background = q.get("background") or (theme[1] if frame != "none" else "none")
    cw = size * FONTS[font]

    slot = typing + pause + (0 if keep or effect != "type" else typing / 2)
    total = slot * len(lines) + (pause if keep else 0)
    repeat = 'repeatCount="indefinite"' if loop else 'fill="freeze"'

    def animate(attribute, frames, extra=""):
        """frames: [(second, value)] across the whole cycle."""
        if frames[0][0] > 0:
            frames = [(0, frames[0][1]), *frames]
        if frames[-1][0] < total:
            frames = [*frames, (total, frames[-1][1])]
        return (f'<animate attributeName="{attribute}" dur="{total:g}s" {repeat} {extra} '
                f'keyTimes="{";".join(f"{min(t / total, 1):.5f}" for t, _ in frames)}" '
                f'values="{";".join(f"{v:g}" for _, v in frames)}"/>')

    defs, body = "", ""
    for n, line in enumerate(lines):
        long = len(line) * cw
        x = (width - long) / 2 if q.get("center") == "true" else width - long - 10 if q.get("align") == "right" else 10
        if keep:
            y = top + 10 + row * n + size
        else:
            y = top + (height - top) / 2 + size * .35 if q.get("vCenter") == "true" else top + 10 + size
        start = slot * n
        end = total if keep or (not loop and n == len(lines) - 1) else start + slot
        text = (f'<text x="{x:g}" y="{y:g}" textLength="{long:g}" lengthAdjust="spacingAndGlyphs" '
                f'fill="{paint}" xml:space="preserve">{escape(line)}</text>')
        visible = animate("opacity", [(0, 0), (start, 1), (end, 0)] if start else [(0, 1), (end, 0)], 'calcMode="discrete"')
        if effect == "type":
            steps = len(line)
            frames = [(start + typing * i / steps, i * cw) for i in range(steps + 1)]
            if not keep and (loop or n < len(lines) - 1):
                frames += [(end - typing / 2 + typing / 2 * i / steps, (steps - i) * cw) for i in range(steps + 1)]
            defs += (f'<clipPath id="c{n}"><rect x="{x:g}" y="{y - size:g}" height="{size * 1.4:g}" width="0">'
                     f'{animate("width", frames, chr(99) + "alcMode=" + chr(34) + "discrete" + chr(34))}</rect></clipPath>')
            caret = q.get("cursor") or "bar"
            piece = ""
            if caret != "none":
                w, h, dy = {"bar": (2, size, -size * .85), "block": (cw, size, -size * .85), "line": (cw, 3, 2)}.get(caret, (2, size, -size * .85))
                until = start + slot if keep and n < len(lines) - 1 else end
                piece = (f'<g opacity="0">{animate("opacity", [(0, 0), (start, 1), (until, 0)] if start else [(0, 1), (until, 0)], chr(99) + "alcMode=" + chr(34) + "discrete" + chr(34))}'
                         f'<rect y="{y + dy:g}" width="{w:g}" height="{h:g}" fill="{ink[0]}" x="{x:g}">'
                         f'{animate("x", [(t, x + v) for t, v in frames], chr(99) + "alcMode=" + chr(34) + "discrete" + chr(34))}'
                         '<animate attributeName="opacity" values="1;0" calcMode="discrete" dur="0.9s" repeatCount="indefinite"/></rect></g>')
            body += f'<g clip-path="url(#c{n})">{text}{visible if not keep else ""}</g>{piece}'
            continue
        fade = min(typing / 2, .8)
        out = [] if keep else [(end - fade, 1), (end, 0)]
        alpha = animate("opacity", [(0, 0), (start, 0), (start + fade, 1), *out])
        if effect == "slide":
            text = text.replace("</text>", animate("y", [(0, y + size), (start, y + size), (start + fade, y)]) + "</text>")
        elif effect == "drop":
            text = text.replace("</text>", animate("y", [(0, y - size), (start, y - size), (start + fade, y)]) + "</text>")
        elif effect == "scan":
            defs += (f'<clipPath id="c{n}"><rect x="{x:g}" y="{y - size:g}" height="{size * 1.4:g}" width="0">'
                     f'{animate("width", [(0, 0), (start, 0), (start + typing, long)])}</rect></clipPath>')
            text = f'<g clip-path="url(#c{n})">{text}</g>'
        elif effect == "neon":
            text = (f'<g style="filter:drop-shadow(0 0 4px {ink[0]}) drop-shadow(0 0 10px {ink[-1]})">{text}'
                    '<animate attributeName="opacity" values="1;.55;1;1;.8;1" dur="2.4s" repeatCount="indefinite"/></g>')
        elif effect == "rainbow":
            text = text.replace("</text>", '<animate attributeName="fill" values="#ff5555;#ffb86c;#f1fa8c;#50fa7b;#8be9fd;#bd93f9;#ff5555" '
                                'dur="5s" repeatCount="indefinite"/></text>')
        elif effect == "bounce":
            text = (f'<g>{text}<animateTransform attributeName="transform" type="translate" values="0 0;0 {-size / 3:g};0 0;0 {-size / 9:g};0 0" '
                    'dur="1.4s" repeatCount="indefinite"/></g>')
        elif effect == "blink":
            text = f'<g>{text}<animate attributeName="opacity" values="1;0" calcMode="discrete" dur="0.8s" repeatCount="indefinite"/></g>'
        elif effect == "wave":
            text = "".join(
                f'<text x="{x + i * cw:g}" y="{y:g}" fill="{paint}">{escape(c)}<animate attributeName="y" values="{y:g};{y - size / 4:g};{y:g}" '
                f'dur="1.2s" begin="-{(len(line) - i) * .08:g}s" repeatCount="indefinite"/></text>' for i, c in enumerate(line) if c != " ")
        elif effect == "glitch":
            ghost = "".join(
                f'<g opacity=".7">{text.replace(paint, c)}<animateTransform attributeName="transform" type="translate" '
                f'values="0 0;{d} 0;0 0;0 0;{-d} 1;0 0" calcMode="discrete" dur="1.4s" repeatCount="indefinite"/></g>'
                for c, d in (("#ff004c", -3), ("#00e5ff", 3)))
            text = ghost + text
        body += f'<g opacity="0">{alpha}{text}</g>'

    if len(ink) > 1:
        stops = "".join(f'<stop offset="{i / (len(ink) - 1):g}" stop-color="{c}"/>' for i, c in enumerate(ink))
        defs += f'<linearGradient id="ink" gradientUnits="userSpaceOnUse" x1="0" x2="{width}">{stops}</linearGradient>'
    back = "" if background == "none" else f'<rect width="{width}" height="{height}" rx="{0 if frame == "none" else 10}" fill="{colour(background)}"/>'
    if frame in ("terminal", "window"):
        back += "".join(f'<circle cx="{18 + i * 18}" cy="15" r="5" fill="{c}"/>' for i, c in enumerate(("#ff5f56", "#ffbd2e", "#27c93f")))
    if frame == "window":
        back += (f'<text x="{width / 2:g}" y="19" text-anchor="middle" fill="#8b949e" style="font-size:12px">{escape((q.get("title") or "readme.md")[:40])}</text>'
                 f'<rect y="28" width="{width}" height="1" fill="#8b949e" opacity=".3"/>')
    if frame == "glow":
        back += (f'<rect x="3" y="3" width="{width - 6}" height="{height - 6}" rx="10" fill="none" stroke="{ink[-1]}" stroke-width="2" '
                 f'style="filter:drop-shadow(0 0 5px {ink[-1]})"/>')
    if frame == "card":
        back += f'<rect x="1" y="1" width="{width - 2}" height="{height - 2}" rx="10" fill="none" stroke="{ink[-1]}" stroke-width="2"/>'
    css = font_css(font, weight, "".join(sorted(set("".join(lines))))) if embed else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-label="{escape(". ".join(lines))}">'
            f"<style>{css}text{{font:{weight} {size}px '{font}',monospace}}</style><defs>{defs}</defs>{back}{body}</svg>")

def respond(query):
    try:
        return 200, render(query)
    except ValueError as error:
        return 400, render("lines=" + quote(f"error: {error}") + "&color=ff5555&repeat=false", embed=False)
