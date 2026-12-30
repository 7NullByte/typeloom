import base64, hashlib, json, re
from functools import lru_cache
from html import escape
from urllib.parse import parse_qs, quote
from urllib.request import Request, urlopen

FONTS = {"Fira Code": .6, "JetBrains Mono": .6, "IBM Plex Mono": .6, "Space Mono": .6, "Source Code Pro": .6, "Roboto Mono": .6, "Courier Prime": .6, "Ubuntu Mono": .5, "VT323": .5, "Press Start 2P": 1.0,
         "Inconsolata": 0.5, "DM Mono": 0.6, "Red Hat Mono": 0.6, "Noto Sans Mono": 0.6, "Overpass Mono": 0.62, "Share Tech Mono": 0.55, "Martian Mono": 0.7, "Anonymous Pro": 0.55}
EFFECTS = ("type", "fade", "slide", "drop", "scan", "wave", "bounce", "blink", "glitch", "neon", "rainbow",
           "assemble", "rain", "domino", "decode", "split", "laser", "liquid", "stitch", "echo", "shimmer",
           "zoom", "flip", "swing", "stretch")
FRAMES = ("none", "terminal", "window", "card", "glow",
          "crt", "hud", "orbit", "ants", "marquee", "circuit", "blueprint", "aurora", "equalizer", "film",
          "stars", "snow", "scanner", "spectrum", "pulse")
PAD = {"crt": (14, 10), "hud": (22, 10), "orbit": (10, 6), "ants": (10, 6), "marquee": (24, 18),
       "circuit": (34, 14), "blueprint": (18, 14), "aurora": (10, 8), "equalizer": (10, 18), "film": (12, 16), "scanner": (6, 8), "pulse": (16, 12), "spectrum": (8, 6)}
SCRAMBLE = "#$%&*+<>?/=01XZ"
DISCRETE = 'calcMode="discrete"'
CURSORS = ("bar", "block", "line", "none")
NUMBERS = {"size": (24, 8, 72), "weight": (500, 100, 900), "width": (600, 100, 1600),
           "height": (None, 20, 800), "duration": (2000, 200, 20000), "pause": (1000, 0, 20000)}
CONTROL = re.compile("[\x00-\x1f\ud800-\udfff\ufffe\uffff]")
PER_LETTER = ("assemble", "rain", "domino", "decode")
THEMES = {"light": ("24292f", "ffffff"), "dark": ("f0f6fc", "0d1117"), "matrix": ("39ff14", "001400"),
          "ocean": ("7fdbff", "07233b"), "sunset": ("ffb86b", "2b0f2e"), "candy": ("ff79c6", "1e1233"),
          "dracula": ("bd93f9", "282a36"), "nord": ("88c0d0", "2e3440"), "gold": ("ffd166", "1c1500"), "lava": ("ff6b6b", "2b0a0a"),
          "mint": ("5eead4", "06281f"), "rose": ("fda4af", "3a0d1f"), "violet": ("a78bfa", "17102e"), "paper": ("3b2f2f", "f5efe0"),
          "cyber": ("00f0ff", "12002b"), "forest": ("a7f3a0", "0b1f14"), "coffee": ("e7c9a9", "241710"), "ice": ("1e3a8a", "e8f4ff"), "crimson": ("ff4d6d", "1a0510"), "mono": ("d4d4d4", "111111"),
          "tokyo": ("7aa2f7", "1a1b26"), "gruvbox": ("fabd2f", "282828"), "monokai": ("a6e22e", "272822"), "solarized": ("2aa198", "002b36"), "sakura": ("be185d", "fff1f5"), "latte": ("8839ef", "eff1f5"), "obsidian": ("c4b5fd", "09090b"), "sand": ("78350f", "fef3c7"), "emerald": ("34d399", "022c22"), "synthwave": ("f472b6", "241b2f")}

class ParamError(ValueError):
    def __init__(self, param, message):
        super().__init__(message)
        self.param = param

def number(q, key, default=None):
    fallback, low, high = NUMBERS[key]
    try:
        value = int(q.get(key) or (fallback if default is None else default))
    except ValueError:
        raise ParamError(key, f"{key} must be a number")
    if q.get(key) and not low <= value <= high:
        raise ParamError(key, f"{key} is {low} to {high}")
    return value

def pick(q, key, options, default):
    value = q.get(key) or default
    for option in options:
        if option.lower() == value.lower():
            return option
    raise ParamError(key, f"unknown {key}")

def colour(value, key="color"):
    value = value.lstrip("#")
    if not re.fullmatch(r"[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8}", value):
        raise ParamError(key, "colors are hex, like ff79c6")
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
    parts = (q.get("lines") or "Hello, world!").split(q.get("separator") or ";")
    lines = [l for l in (CONTROL.sub("", p)[:80] for p in parts) if l][:12] or [" "]
    font = pick(q, "font", FONTS, "Fira Code")
    effect, frame = pick(q, "effect", EFFECTS, "type"), pick(q, "frame", FRAMES, "none")
    theme = THEMES[pick(q, "theme", THEMES, "dark")]
    size, weight = number(q, "size"), number(q, "weight")
    width = number(q, "width")
    typing = number(q, "duration") / 1000
    pause = number(q, "pause") / 1000
    keep = q.get("multiline") == "true"
    loop = q.get("repeat") != "false"
    top = 28 if frame in ("terminal", "window") else 0
    px, py = PAD.get(frame, (0, 0))
    top += py
    row = round(size * 1.5)
    height = number(q, "height", (row * len(lines) if keep else row) + 20 + top + py)
    ink = [colour(c) for c in (q.get("color") or theme[0]).split(",")][:8]
    paint = "url(#ink)" if len(ink) > 1 else ink[0]
    background = q.get("background") or (theme[1] if frame != "none" else "none")
    cw = size * FONTS[font]

    slot = typing + pause + (0 if keep or effect != "type" else typing / 2)
    total = slot * len(lines) + (pause if keep else 0)
    repeat = 'repeatCount="indefinite"' if loop else 'fill="freeze"'

    def animate(attribute, frames, extra="", tag="animate"):
        """frames: [(second, value)] across the whole cycle."""
        if frames[0][0] > 0:
            frames = [(0, frames[0][1]), *frames]
        if frames[-1][0] < total:
            frames = [*frames, (total, frames[-1][1])]
        return (f'<{tag} attributeName="{attribute}" dur="{total:g}s" {repeat} {extra} '
                f'keyTimes="{";".join(f"{min(t / total, 1):.5f}" for t, _ in frames)}" '
                f'values="{";".join(v if isinstance(v, str) else f"{v:g}" for _, v in frames)}"/>')

    defs, body = "", ""
    for n, line in enumerate(lines):
        long = len(line) * cw
        x = (width - long) / 2 if q.get("center") == "true" else width - long - 10 - px if q.get("align") == "right" else 10 + px
        if keep:
            y = top + 10 + row * n + size
        else:
            y = top + (height - top - py) / 2 + size * .35 if q.get("vCenter") == "true" else top + 10 + size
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
                     f'{animate("width", frames, DISCRETE)}</rect></clipPath>')
            caret = pick(q, "cursor", CURSORS, "bar")
            piece = ""
            if caret != "none":
                w, h, dy = {"bar": (2, size, -size * .85), "block": (cw, size, -size * .85), "line": (cw, 3, 2)}[caret]
                until = start + slot if keep and n < len(lines) - 1 else end
                piece = (f'<g opacity="0">{animate("opacity", [(0, 0), (start, 1), (until, 0)] if start else [(0, 1), (until, 0)], DISCRETE)}'
                         f'<rect y="{y + dy:g}" width="{w:g}" height="{h:g}" fill="{ink[0]}" x="{x:g}">'
                         f'{animate("x", [(t, x + v) for t, v in frames], DISCRETE)}'
                         '<animate attributeName="opacity" values="1;0" calcMode="discrete" dur="0.9s" repeatCount="indefinite"/></rect></g>')
            body += f'<g clip-path="url(#c{n})">{text}{visible if not keep else ""}</g>{piece}'
            continue
        fade = min(typing / 2, .8)
        out = [] if keep or (not loop and n == len(lines) - 1) else [(end - fade, 1), (end, 0)]
        alpha = animate("opacity", [(0, 0), (start, 0), (start + fade, 1), *out])
        if effect in PER_LETTER + ("split", "laser", "liquid", "stitch"):  # these draw their own entrance
            alpha = animate("opacity", [(0, 0), (start, 0), (start + .05, 1), *out])

        def move(kind, begin, length, values, extra=""):
            """One-shot transform inside the cycle; values are spread evenly over length."""
            step = length / (len(values) - 1)
            return animate("transform", [(0, values[0]), *((begin + step * k, v) for k, v in enumerate(values))],
                           f'type="{kind}" {extra}', "animateTransform")

        def clip(name, inside):
            nonlocal defs
            defs += f'<clipPath id="{name}{n}">{inside}</clipPath>'
            return f'url(#{name}{n})'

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
        elif effect in PER_LETTER:
            parts = []
            for i, c in enumerate(line):
                if c == " ":
                    continue
                cx = x + i * cw
                begin, length = start + typing * .6 * i / len(line), typing * .4
                glyph = f'<text x="{cx:g}" y="{y:g}" fill="{paint}">{escape(c)}</text>'
                if effect == "assemble":  # letters fly in from scattered places
                    dx, dy = ((i * 73 + n * 29) % 97 - 48) * size / 12, ((i * 41) % 53 - 26) * size / 18
                    parts.append(f'<g>{move("translate", begin, length, [f"{dx:g} {dy:g}", f"{-dx / 12:g} {-dy / 12:g}", "0 0"])}{glyph}</g>')
                    continue
                shown = animate("opacity", [(0, 0), (begin, 1)], 'calcMode="discrete"')
                if effect == "rain":
                    drop = move("translate", begin, length, [f"0 {-size * 2}", "0 0", f"0 {-size / 4:g}", "0 0"])
                    parts.append(f'<g opacity="0">{shown}{drop}{glyph}</g>')
                elif effect == "domino":
                    turn = move("rotate", begin, length, [f"{a} {cx:g} {y:g}" for a in (-90, 12, -5, 0)])
                    parts.append(f'<g opacity="0">{shown}{turn}{glyph}</g>')
                else:  # decode: random symbols settle into the real letter
                    settle = begin + length
                    for k in range(3):
                        fake = SCRAMBLE[(i * 7 + k * 5 + n) % len(SCRAMBLE)]
                        on = animate("opacity", [(0, 0), (start + (settle - start) * k / 3, 1), (start + (settle - start) * (k + 1) / 3, 0)], 'calcMode="discrete"')
                        parts.append(f'<text x="{cx:g}" y="{y:g}" fill="{ink[-1]}" opacity="0">{escape(fake)}{on}</text>')
                    real = animate("opacity", [(0, 0), (settle, 1)], 'calcMode="discrete"')
                    parts.append(f'<g opacity="0">{real}{glyph}</g>')
            text = "".join(parts)
        elif effect == "split":  # two halves slide in from opposite sides
            halves = ""
            for name, cy, side in (("u", y - size * 1.1, -1), ("d", y - size * .35, 1)):
                url = clip(name, f'<rect x="0" y="{cy:g}" width="{width}" height="{size * .75:g}"/>')
                slide = move("translate", start, typing * .6, [f"{side * width / 2:g} 0", f"{-side * 6} 0", "0 0"])
                halves += f'<g clip-path="{url}"><g>{slide}{text}</g></g>'
            text = halves
        elif effect == "laser":  # a beam burns the line in
            wipe = animate("width", [(0, 0), (start, 0), (start + typing, long)])
            url = clip("l", f'<rect x="{x:g}" y="{y - size:g}" height="{size * 1.4:g}" width="0">{wipe}</rect>')
            beam = animate("x", [(0, x), (start, x), (start + typing, x + long)])
            on = animate("opacity", [(0, 0), (start, 1), (start + typing, 0)], 'calcMode="discrete"')
            text = (f'<g clip-path="{url}">{text}</g><rect x="{x:g}" y="{y - size * 1.1:g}" width="3" height="{size * 1.5:g}" fill="#fff" '
                    f'opacity="0" style="filter:drop-shadow(0 0 6px {ink[-1]})">{beam}{on}</rect>')
        elif effect == "liquid":  # outline fills up with a moving wave
            step = size * 2
            wave = f"M{x - step * 2:g} 0" + f"q{step / 4:g} {-size / 4:g} {step / 2:g} 0t{step / 2:g} 0" * (int(long / step) + 4)
            rise = move("translate", start, typing, [f"0 {y + size * .5:g}", f"0 {y - size * 1.2:g}"])
            url = clip("w", f'<path d="{wave}V{size * 3}H{x - step * 2:g}Z">{rise}<animate attributeName="d" dur="2s" repeatCount="indefinite" '
                            f'values="{wave}V{size * 3}H{x - step * 2:g}Z;{wave.replace(f" {-size / 4:g} ", f" {size / 4:g} ", )}V{size * 3}H{x - step * 2:g}Z;{wave}V{size * 3}H{x - step * 2:g}Z"/></path>')
            text = text.replace(f'fill="{paint}"', f'fill="none" stroke="{ink[0]}" stroke-width="1"') + f'<g clip-path="{url}">{text}</g>'
        elif effect == "stitch":  # the outline is sewn first, then filled
            sew = animate("stroke-dashoffset", [(0, size * 6), (start, size * 6), (start + typing * .8, 0)])
            flood = animate("fill-opacity", [(0, 0), (start + typing * .6, 0), (start + typing, 1)])
            text = text.replace(f'fill="{paint}"', f'fill="{paint}" fill-opacity="0" stroke="{ink[0]}" stroke-width="1" stroke-dasharray="{size * 6}"').replace("</text>", sew + flood + "</text>")
        elif effect == "echo":
            trails = "".join(f'<g opacity="{o}">{move("translate", start + delay, typing * .5, [f"{-size * 4} 0", "0 0"])}{text}</g>'
                             for o, delay in ((.15, typing * .3), (.3, typing * .2), (.5, typing * .1)))
            text = trails + f'<g>{move("translate", start, typing * .5, [f"{-size * 4} 0", "0 0"])}{text}</g>'
        elif effect == "shimmer":
            text = "".join(
                f'<text x="{x + i * cw:g}" y="{y:g}" fill="{paint}">{escape(c)}<animate attributeName="opacity" values="1;.25;1;1" '
                f'keyTimes="0;.15;.3;1" dur="2s" begin="{i * .07:g}s" repeatCount="indefinite"/></text>' for i, c in enumerate(line) if c != " ")
        elif effect in ("zoom", "flip", "stretch"):  # scale around the middle of the line
            cx, cy = x + long / 2, y - size * .35
            steps = {"zoom": ("3 3", ".9 .9", "1 1"), "flip": ("1 0", "1 1.2", "1 1"), "stretch": ("0 1", "1.15 1", "1 1")}[effect]
            text = (f'<g transform="translate({cx:g} {cy:g})"><g>{move("scale", start, typing * .6, steps)}'
                    f'<g transform="translate({-cx:g} {-cy:g})">{text}</g></g></g>')
        elif effect == "swing":
            turns = [f"{a} {x + long / 2:g} {y - size:g}" for a in (14, -10, 6, -3, 0)]
            text = f'<g>{move("rotate", start, typing, turns)}{text}</g>'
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
    back = "" if background == "none" else f'<rect width="{width}" height="{height}" rx="{0 if frame == "none" else 10}" fill="{colour(background, "background")}"/>'
    if frame in ("terminal", "window"):
        back += "".join(f'<circle cx="{18 + i * 18}" cy="15" r="5" fill="{c}"/>' for i, c in enumerate(("#ff5f56", "#ffbd2e", "#27c93f")))
    if frame == "window":
        back += (f'<text x="{width / 2:g}" y="19" text-anchor="middle" fill="#8b949e" style="font-size:12px">{escape(CONTROL.sub("", q.get("title") or "readme.md")[:40])}</text>'
                 f'<rect y="28" width="{width}" height="1" fill="#8b949e" opacity=".3"/>')
    if frame == "glow":
        back += (f'<rect x="3" y="3" width="{width - 6}" height="{height - 6}" rx="10" fill="none" stroke="{ink[-1]}" stroke-width="2" '
                 f'style="filter:drop-shadow(0 0 5px {ink[-1]})"/>')
    if frame == "card":
        back += f'<rect x="1" y="1" width="{width - 2}" height="{height - 2}" rx="10" fill="none" stroke="{ink[-1]}" stroke-width="2"/>'
    back, front = decorate(frame, back, width, height, ink)
    letters = set("".join(lines)) | (set(SCRAMBLE) if effect == "decode" else set())
    css = font_css(font, weight, "".join(sorted(letters))) if embed else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-label="{escape(". ".join(lines))}">'
            f"<style>{css}text{{font:{weight} {size}px '{font}',monospace}}</style><defs>{defs}</defs>{back}{body}{front}</svg>")

def loop_anim(attribute, values, dur, extra=""):
    return f'<animate attributeName="{attribute}" values="{values}" dur="{dur}s" repeatCount="indefinite" {extra}/>'

def decorate(frame, back, w, h, ink):
    """Animated frames: returns (behind the text, in front of the text)."""
    a, b, front = ink[0], ink[-1], ""
    def border(colour_, dash, shift, dur, thick=2):
        return (f'<rect x="3" y="3" width="{w - 6}" height="{h - 6}" rx="9" fill="none" stroke="{colour_}" stroke-width="{thick}" '
                f'pathLength="200" stroke-dasharray="{dash}">{loop_anim("stroke-dashoffset", shift, dur)}</rect>')
    if frame == "orbit":
        back += border(a, "24 76", "0;-200", 4, 3) + border(b, "6 94", "100;-100", 2.5)
    elif frame == "ants":
        back += border(b, "2 1.5", "0;-7", .8)
    elif frame == "crt":
        front = (f'<pattern id="sl" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1.5" fill="#000" opacity=".35"/></pattern>'
                 f'<rect width="{w}" height="{h}" rx="10" fill="url(#sl)"/>'
                 f'<rect width="{w}" height="10" fill="{a}" opacity=".12">{loop_anim("y", f"-10;{h}", 3)}</rect>'
                 f'<rect x="4" y="4" width="{w - 8}" height="{h - 8}" rx="16" fill="none" stroke="{b}" stroke-opacity=".5" stroke-width="3"/>')
    elif frame == "hud":
        for x, y, dx, dy in ((6, 6, 1, 1), (w - 6, 6, -1, 1), (6, h - 6, 1, -1), (w - 6, h - 6, -1, -1)):
            back += f'<path d="M{x} {y + 14 * dy}V{y}H{x + 14 * dx}" fill="none" stroke="{b}" stroke-width="2">{loop_anim("stroke-opacity", "1;.3;1", 2)}</path>'
        back += f'<circle cx="{w - 16}" cy="16" r="3" fill="#ff3b30">{loop_anim("opacity", "1;0", 1, DISCRETE)}</circle>'
    elif frame == "marquee":
        spots = [(x, y) for x in range(10, w - 5, 22) for y in (9, h - 9)] + [(x, y) for y in range(31, h - 20, 22) for x in (10, w - 10)]
        for x, y in spots:
            back += f'<circle cx="{x}" cy="{y}" r="3.5" fill="{a if (x + y) // 22 % 2 else b}">{loop_anim("opacity", "1;.15;1", .9, f"begin=\"-{(x + y) // 22 % 3 * .3:g}s\"")}</circle>'
    elif frame == "circuit":
        for n, (x, s) in enumerate(((0, 1), (w, -1))):
            for k, y in enumerate((h * .25, h * .5, h * .75)):
                d = f"M{x} {y:g}h{s * (12 + k * 5)}l{s * 6} 6h{s * 6}"
                back += (f'<path d="{d}" fill="none" stroke="{b}" stroke-opacity=".35"/>'
                         f'<path d="{d}" fill="none" stroke="{a}" stroke-width="2" pathLength="100" stroke-dasharray="20 100">{loop_anim("stroke-dashoffset", "20;-100", 1.6, f"begin=\"-{(n + k) * .4:g}s\"")}</path>')
    elif frame == "blueprint":
        back += (f'<pattern id="bp" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="{b}" stroke-opacity=".18"/></pattern>'
                 f'<rect width="{w}" height="{h}" fill="url(#bp)"/><path d="M8 {h - 7}H{w - 8}M8 {h - 11}v8M{w - 8} {h - 11}v8" stroke="{b}" fill="none"/>')
    elif frame == "aurora":
        for k, c in enumerate((a, b, a)):
            back += (f'<ellipse cx="{w * (k + 1) / 4:g}" cy="{h}" rx="{w / 5:g}" ry="{h * .6:g}" fill="{c}" opacity=".3" style="filter:blur(18px)">'
                     f'{loop_anim("cx", f"{w * .1:g};{w * (.9 - k * .2):g};{w * .1:g}", 7 + k * 3)}</ellipse>')
    elif frame == "equalizer":
        for k, x in enumerate(range(8, w - 8, 9)):
            tall = 4 + k * 7 % 11
            back += (f'<rect x="{x}" y="{h - 4}" width="5" height="4" fill="{a if k % 2 else b}" opacity=".8">'
                     f'{loop_anim("height", f"3;{tall};3", .6 + k % 5 * .13)}{loop_anim("y", f"{h - 3};{h - tall};{h - 3}", .6 + k % 5 * .13)}</rect>')
    elif frame == "film":
        for strip, y, shift in ((0, 4, 18), (h - 15, h - 11, -18)):
            holes = "".join(f'<rect x="{x}" y="{y}" width="9" height="7" rx="2" fill="{b}" opacity=".85"/>' for x in range(-18, w + 18, 18))
            back += (f'<rect y="{strip}" width="{w}" height="15" fill="#000" opacity=".55"/><g>{holes}'
                     f'<animateTransform attributeName="transform" type="translate" values="0 0;{shift} 0" dur="1.2s" repeatCount="indefinite"/></g>')
    if frame in ("stars", "snow"):
        for k in range(28):
            x, y = (k * 137 + 23) % w, (k * 59 + 11) % h
            if frame == "stars":
                back += f'<circle cx="{x}" cy="{y}" r="{1 + k % 3 * .5:g}" fill="{a if k % 2 else b}">{loop_anim("opacity", "1;.1;1", 1.2 + k % 5 * .4)}</circle>'
            else:
                delay = f'begin="-{k * .37:g}s"'
                back += f'<circle cx="{x}" r="{1.5 + k % 3 * .6:g}" fill="#fff" opacity=".6">{loop_anim("cy", f"-5;{h + 5}", 3 + k % 5, delay)}</circle>'
    elif frame == "scanner":
        back += (f'<rect x="8" y="{h - 6}" width="{w - 16}" height="2" fill="{b}" opacity=".25"/>'
                 f'<rect x="8" y="{h - 7}" width="{w / 6:g}" height="4" rx="2" fill="{a}">{loop_anim("x", f"8;{w - 8 - w / 6:g};8", 2.4)}</rect>')
    elif frame == "spectrum":
        hues = "#ff5555;#ffb86c;#50fa7b;#8be9fd;#bd93f9;#ff5555"
        back += f'<rect x="3" y="3" width="{w - 6}" height="{h - 6}" rx="9" fill="none" stroke="#ff5555" stroke-width="3">{loop_anim("stroke", hues, 6)}</rect>'
    elif frame == "pulse":
        for k in range(3):
            delay = f'begin="-{k * .8:g}s"'
            back += (f'<rect fill="none" stroke="{b}" rx="10">{loop_anim("x", "14;2", 2.4, delay)}{loop_anim("y", "12;2", 2.4, delay)}'
                     f'{loop_anim("width", f"{w - 28};{w - 4}", 2.4, delay)}{loop_anim("height", f"{h - 24};{h - 4}", 2.4, delay)}{loop_anim("stroke-opacity", ".8;0", 2.4, delay)}</rect>')
    return back, front

CACHE = "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800"
SHARED = {"Access-Control-Allow-Origin": "*", "X-Content-Type-Options": "nosniff"}

def respond(query, if_none_match="", embed=True):
    q = {k: v[0] for k, v in parse_qs(query[:3000]).items()}
    status, kind = 200, "image/svg+xml; charset=utf-8"
    try:
        body = render(query, embed)
    except ParamError as error:
        status = 400
        if q.get("format") == "json":
            kind, body = "application/json", json.dumps({"error": str(error), "param": error.param})
        else:
            body = render("lines=" + quote(f"error: {error}") + "&color=ff5555&repeat=false", embed=False)
    data = body.encode()
    etag = f'"{hashlib.sha1(data).hexdigest()}"'
    headers = {**SHARED, "Content-Type": kind, "ETag": etag, "Cache-Control": CACHE if status == 200 else "no-store",
               "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; font-src data:"}
    if q.get("download") == "true":
        headers["Content-Disposition"] = 'attachment; filename="typeloom.svg"'
    if status == 200 and if_none_match.removeprefix("W/") == etag:
        return 304, headers, b""
    return status, headers, data

def meta():
    body = json.dumps({"effects": EFFECTS, "frames": FRAMES, "themes": THEMES, "fonts": list(FONTS),
                       "cursors": CURSORS, "numbers": NUMBERS}).encode()
    return 200, {**SHARED, "Content-Type": "application/json", "Cache-Control": CACHE}, body
