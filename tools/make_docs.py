from pathlib import Path
DOCS = Path(__file__).resolve().parent.parent / "docs"
GLYPHS = {'A': [14, 17, 17, 31, 17, 17, 17], 'B': [30, 17, 17, 30, 17, 17, 30], 'C': [14, 17, 16, 16, 16, 17, 14], 'D': [30, 17, 17, 17, 17, 17, 30], 'E': [31, 16, 16, 30, 16, 16, 31], 'F': [31, 16, 16, 30, 16, 16, 16], 'G': [14, 17, 16, 23, 17, 17, 15], 'H': [17, 17, 17, 31, 17, 17, 17], 'I': [14, 4, 4, 4, 4, 4, 14], 'J': [7, 2, 2, 2, 2, 18, 12], 'K': [17, 18, 20, 24, 20, 18, 17], 'L': [16, 16, 16, 16, 16, 16, 31], 'M': [17, 27, 21, 21, 17, 17, 17], 'N': [17, 25, 21, 19, 17, 17, 17], 'O': [14, 17, 17, 17, 17, 17, 14], 'P': [30, 17, 17, 30, 16, 16, 16], 'Q': [14, 17, 17, 17, 21, 18, 13], 'R': [30, 17, 17, 30, 20, 18, 17], 'S': [15, 16, 16, 14, 1, 1, 30], 'T': [31, 4, 4, 4, 4, 4, 4], 'U': [17, 17, 17, 17, 17, 17, 14], 'V': [17, 17, 17, 17, 17, 10, 4], 'W': [17, 17, 17, 21, 21, 21, 10], 'X': [17, 17, 10, 4, 10, 17, 17], 'Y': [17, 17, 10, 4, 4, 4, 4], 'Z': [31, 1, 2, 4, 8, 16, 31]}

def word(x, y, text, size, fill):
    d = "".join(f"M{x + (i * 6 + c) * size} {y + r * size}h{size}v{size}h-{size}z"
                for i, ch in enumerate(text.upper()) if ch != " "
                for r, bits in enumerate(GLYPHS[ch]) for c in range(5) if bits & (16 >> c))
    return f'<path fill="{fill}" shape-rendering="crispEdges" d="{d}"/>'

def art(name, w, h, body):
    (DOCS / f"{name}.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">'
        f'<rect width="{w}" height="{h}" rx="12" fill="#0c1020"/>{body}</svg>', encoding="utf-8", newline="\n")

grid = "".join(f'<path d="M{x} 0V240"/>' for x in range(30, 900, 30)) + "".join(f'<path d="M0 {y}H900"/>' for y in range(30, 240, 30))
cursor = ('<rect x="695" y="62" width="14" height="70" fill="#ffc93c">'
          '<animate attributeName="opacity" values="1;0" calcMode="discrete" dur="1s" repeatCount="indefinite"/></rect>')
art("banner", 900, 240, f'<g stroke="#1b2142">{grid}</g>' + word(215, 62, "TYPELOOM", 10, "#ffc93c") + cursor
    + word(245, 170, "ANIMATED TEXT FOR YOUR README", 2, "#eef1f7"))
for title in ("Languages", "Quick start", "Effects", "Frames", "Parameters", "API", "Run it"):
    art("title-" + title.lower().replace(" ", "-"), 900, 52, word(20, 12, title, 4, "#ffc93c"))

import sys
sys.path.insert(0, str(DOCS.parent))
from loom import EFFECTS, FRAMES, render

def preview(name, query):
    (DOCS / f"{name}.svg").write_text(render(query, embed=False), encoding="utf-8", newline="\n")

for e in EFFECTS:
    preview(e, f"lines=Typeloom&effect={e}&width=260&height=64&size=28&center=true&vCenter=true&color=ffc93c,5eead4&background=14163a&pause=1500")
for f in FRAMES[1:]:
    preview(f"frame-{f}", f"lines=frame+{f}&frame={f}&width=400&height=100&size=22&center=true&vCenter=true&color=ffc93c,5eead4&background=14163a")

from loom import THEMES
chips = "".join(f'<g transform="translate({12 + i % 5 * 176} {12 + i // 5 * 48})"><rect width="168" height="40" rx="8" fill="#{paper}" stroke="#2b3050"/>'
                f'<text x="84" y="25" text-anchor="middle" font-family="monospace" font-size="14" fill="#{ink}">{name}</text></g>'
                for i, (name, (ink, paper)) in enumerate(THEMES.items()))
art("themes", 900, 16 + (len(THEMES) + 4) // 5 * 48, chips)
