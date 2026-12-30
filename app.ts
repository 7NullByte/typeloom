const CURSORS = ["bar", "block", "line", "none"];
const EFFECTS = [
  "type",
  "fade",
  "slide",
  "drop",
  "scan",
  "wave",
  "bounce",
  "blink",
  "glitch",
  "neon",
  "rainbow",
  "assemble",
  "rain",
  "domino",
  "decode",
  "split",
  "laser",
  "liquid",
  "stitch",
  "echo",
  "shimmer",
];
const FRAMES = [
  "none",
  "terminal",
  "window",
  "card",
  "glow",
  "crt",
  "hud",
  "orbit",
  "ants",
  "marquee",
  "circuit",
  "blueprint",
  "aurora",
  "equalizer",
  "film",
];
const THEMES = [
  "light",
  "dark",
  "matrix",
  "ocean",
  "sunset",
  "candy",
  "dracula",
  "nord",
  "gold",
  "lava",
  "mint",
  "rose",
  "violet",
  "paper",
];
const FONTS = [
  "Fira Code",
  "JetBrains Mono",
  "IBM Plex Mono",
  "Space Mono",
  "Source Code Pro",
  "Roboto Mono",
  "Courier Prime",
  "Ubuntu Mono",
  "VT323",
  "Press Start 2P",
];

type Kind = readonly string[] | readonly [number, number, number] | string;
type Design = Record<string, string>;

const $ = <T extends HTMLElement = HTMLInputElement>(id: string) => document.getElementById(id) as T;
const GROUPS: Record<"motion" | "paint" | "layout", Record<string, Kind>> = {
  motion: {
    duration: [200, 8000, 2000],
    pause: [0, 5000, 1000],
    cursor: CURSORS,
    repeat: ["true", "false"],
    multiline: ["false", "true"],
  },
  paint: { color: "8b5cf6,22d3ee", background: "none or 0d1117", frame: FRAMES, title: "readme.md" },
  layout: {
    font: FONTS,
    size: [8, 72, 26],
    weight: [100, 900, 500],
    width: [100, 1600, 800],
    height: "auto",
    align: ["center", "left", "right"],
  },
};
const EXAMPLES: Record<string, Design> = {
  Portfolio: {
    lines:
      "Building Digital Experiences\nBackend & System Architecture\nTurning Ideas Into Reality\nThink. Build. Improve",
    color: "a78bfa",
  },
  Terminal: {
    lines: "$ whoami\n> full stack developer\n$ npm run build\n> done in 2s",
    theme: "matrix",
    frame: "terminal",
    multiline: "true",
    align: "left",
  },
  "Neon sign": {
    lines: "OPEN FOR WORK",
    effect: "neon",
    theme: "candy",
    frame: "glow",
    font: "Press Start 2P",
  },
  Gradient: { lines: "Hello, I am NullByte", effect: "scan", color: "8b5cf6,22d3ee", size: "36" },
  Cinema: { lines: "Now showing: my projects", effect: "fade", theme: "gold", frame: "film" },
  Window: { lines: "Code. Coffee. Repeat.", effect: "bounce", theme: "dracula", frame: "window" },
};
const fields: Record<string, Kind> = Object.assign({}, ...Object.values(GROUPS));
const isList = (kind: Kind): kind is readonly string[] | readonly [number, number, number] =>
  Array.isArray(kind);
const initial = (kind: Kind | undefined) =>
  kind !== undefined && isList(kind) ? String(typeof kind[0] === "number" ? kind[2] : kind[0]) : "";
let state: Design = {},
  format = "Markdown",
  timer: ReturnType<typeof setTimeout>;

function el<K extends keyof HTMLElementTagNameMap>(
  parent: HTMLElement,
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> = {},
) {
  const node = Object.assign(document.createElement(tag), props);
  parent.append(node);
  return node;
}
const button = (parent: string, text: string, onclick: () => void) =>
  el($(parent), "button", { type: "button", textContent: text, onclick });
function toast(text: string) {
  $("toast").textContent = text;
  $("toast").classList.add("on");
  setTimeout(() => $("toast").classList.remove("on"), 1600);
}

function address(design = state) {
  const p = new URLSearchParams({
    lines: design.lines.split("\n").filter(Boolean).join(";"),
    vCenter: "true",
  });
  for (const key of ["effect", "theme", ...Object.keys(fields)]) {
    if (key !== "align" && String(design[key]) !== String(initial(fields[key]))) p.set(key, design[key]);
  }
  p.set("width", design.width);
  p.set("size", design.size);
  if (design.align === "center") p.set("center", "true");
  else if (design.align === "right") p.set("align", "right");
  return `${location.origin}/api/type?${p}`;
}
function show() {
  const url = address(),
    html = `<img src="${url.replaceAll("&", "&amp;")}" alt="Typing SVG"/>`;
  $<HTMLImageElement>("preview").src = url;
  $("code").value = ({ URL: url, HTML: html, Markdown: `![Typing SVG](${url})` } as Design)[format];
  for (const b of $("effects").children)
    b.setAttribute("aria-pressed", String(b.textContent === state.effect));
  for (const b of $("frames").children) b.setAttribute("aria-pressed", String(b.textContent === state.frame));
  for (const b of $("themes").children) b.setAttribute("aria-pressed", String(b.textContent === state.theme));
  for (const b of $("formats").children) b.setAttribute("aria-pressed", String(b.textContent === format));
}
function set(changes: Design, sync = true) {
  Object.assign(state, changes);
  if (sync)
    for (const key of ["lines", ...Object.keys(fields)]) {
      $(key).value = state[key];
      const output = $(key).nextSibling as HTMLOutputElement | null;
      if (output) output.value = state[key];
    }
  clearTimeout(timer);
  timer = setTimeout(show, 250);
}
function load(design: Design) {
  const base: Design = { lines: "Hello, world!", effect: "type", theme: "dark" };
  for (const [key, kind] of Object.entries(fields)) base[key] = initial(kind);
  state = {};
  set({ ...base, ...design });
}

for (const [group, items] of Object.entries(GROUPS))
  for (const [key, kind] of Object.entries(items)) {
    const label = el($(group), "label", { textContent: key });
    const range = isList(kind) && typeof kind[0] === "number";
    const input = label.appendChild(
      Object.assign(document.createElement(isList(kind) && !range ? "select" : "input"), { id: key }),
    ) as HTMLInputElement;
    if (range && isList(kind)) {
      Object.assign(input, { type: "range", min: String(kind[0]), max: String(kind[1]) });
      el(label, "output");
    } else if (isList(kind))
      kind.forEach((v) => (input as unknown as HTMLSelectElement).add(new Option(String(v))));
    else input.placeholder = kind;
    input.oninput = () => set({ [key]: input.value }, range);
  }
for (const name of EFFECTS) {
  const b = button("effects", name, () => set({ effect: name }, false));
  b.prepend(
    Object.assign(new Image(), {
      loading: "lazy" as const,
      src: `/api/type?lines=Hello&width=160&size=20&center=true&vCenter=true&color=a78bfa&effect=${name}`,
      alt: "",
    }),
  );
}
for (const name of FRAMES) {
  const b = button("frames", name, () => set({ frame: name }));
  b.prepend(
    Object.assign(new Image(), {
      loading: "lazy" as const,
      alt: "",
      src: `/api/type?lines=Hi&width=160&height=72&size=20&center=true&vCenter=true&color=ffc93c,5eead4&background=14163a&effect=fade&repeat=false&frame=${name}`,
    }),
  );
}
for (const name of THEMES) button("themes", name, () => set({ theme: name, color: "", background: "" }));
for (const [name, design] of Object.entries(EXAMPLES)) button("examples", name, () => load(design));

$("lines").oninput = () => set({ lines: $("lines").value }, false);
$("solid").onclick = () => set({ color: $("c1").value.slice(1) });
$("blend").onclick = () => set({ color: `${$("c1").value},${$("c2").value}`.replaceAll("#", "") });
$("import").oninput = () => {
  let p;
  try {
    p = new URL($("import").value).searchParams;
  } catch {
    return;
  }
  if (!p.get("lines")) return;
  const design: Design = {
    lines: p
      .get("lines")!
      .split(p.get("separator") || ";")
      .join("\n"),
    align: p.get("center") === "true" ? "center" : "left",
  };
  for (const key of ["effect", "theme", ...Object.keys(fields)]) if (p.get(key)) design[key] = p.get(key)!;
  if (design.font) design.font = FONTS.find((f) => f.toLowerCase() === design.font.toLowerCase()) || FONTS[0];
  load(design);
  toast("Link imported");
};

const tabs = document.querySelectorAll<HTMLButtonElement>("[data-tab]");
const openTab = (name: string) => {
  for (const t of tabs) t.setAttribute("aria-selected", String(t.dataset.tab === name));
  for (const panel of document.querySelectorAll<HTMLElement>("[data-panel]"))
    panel.hidden = panel.dataset.panel !== name;
};
for (const t of tabs) t.onclick = () => openTab(t.dataset.tab!);
for (const b of document.querySelectorAll<HTMLButtonElement>("[data-stage]"))
  b.onclick = () => ($("stage").className = b.dataset.stage!);
for (const b of $("formats").children)
  (b as HTMLElement).onclick = () => {
    format = b.textContent!;
    show();
  };
$("replay").onclick = () => {
  $<HTMLImageElement>("preview").src = "";
  requestAnimationFrame(show);
};
$("reset").onclick = () => load(EXAMPLES.Portfolio);
const any = (list: readonly string[]) => list[Math.floor(Math.random() * list.length)];
$("random").onclick = () =>
  set({ effect: any(EFFECTS), theme: any(THEMES), color: "", background: "", frame: any(FRAMES) });
const copy = () =>
  navigator.clipboard.writeText($("code").value).then(
    () => toast("Copied"),
    () => $("code").select(),
  );
$("copy").onclick = copy;
document.onkeydown = (e) => {
  if (e.ctrlKey && e.key === "Enter") copy();
};
$("save").onclick = async () => {
  const response = await fetch(address());
  if (!response.ok) return toast("Check your settings");
  const a = Object.assign(document.createElement("a"), {
    href: URL.createObjectURL(await response.blob()),
    download: "typeloom.svg",
  });
  a.click();
};

let saved: Design[] = [];
try {
  saved = JSON.parse(localStorage.getItem("typeloom") ?? "[]") || [];
} catch {}
function designs() {
  try {
    localStorage.setItem("typeloom", JSON.stringify(saved));
  } catch {}
  $("designs").replaceChildren();
  saved.forEach((design, i) => {
    const row = el($("designs"), "div");
    el(row, "img", { src: address(design), alt: design.lines });
    el(row, "button", { textContent: "Open", onclick: () => load(design) });
    el(row, "button", {
      textContent: "Delete",
      onclick: () => {
        saved.splice(i, 1);
        designs();
      },
    });
  });
}
$("keep").onclick = () => {
  saved.unshift({ ...state });
  saved = saved.slice(0, 12);
  designs();
  toast("Saved");
};

openTab("text");
load(EXAMPLES.Portfolio);
designs();

(() => {
  const canvas = $<HTMLCanvasElement>("loom"),
    g = canvas.getContext("2d")!;
  const G: Record<string, number[]> = {
    T: [31, 4, 4, 4, 4, 4, 4],
    Y: [17, 17, 10, 4, 4, 4, 4],
    P: [30, 17, 17, 30, 16, 16, 16],
    E: [31, 16, 16, 30, 16, 16, 31],
    L: [16, 16, 16, 16, 16, 16, 31],
    O: [14, 17, 17, 17, 17, 17, 14],
    M: [17, 27, 21, 21, 17, 17, 17],
  };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let mouse = -999,
    born = performance.now();
  canvas.onpointermove = (e) => (mouse = e.offsetX);
  canvas.onpointerleave = () => (mouse = -999);
  canvas.onclick = () => (born = performance.now());
  function draw(now: number) {
    const w = canvas.clientWidth,
      h = canvas.clientHeight,
      r = devicePixelRatio || 1;
    if (canvas.width !== Math.round(w * r)) {
      canvas.width = Math.round(w * r);
      canvas.height = Math.round(h * r);
    }
    g.setTransform(r, 0, 0, r, 0, 0);
    g.clearRect(0, 0, w, h);
    const bend = (x: number, y: number) => {
      const d = x - mouse;
      return (
        x +
        Math.sign(d) * Math.max(0, 40 - Math.abs(d)) * 0.45 +
        (still ? 0 : Math.sin(y / 26 + now / 700 + x / 90) * 1.6)
      );
    };
    g.strokeStyle = "#ffffff1c";
    g.lineWidth = 1;
    for (let x = 6; x < w; x += 12) {
      g.beginPath();
      for (let y = 0; y <= h; y += 8) g.lineTo(bend(x, y), y);
      g.stroke();
    }
    const cell = Math.min(w / 50, h / 11),
      left = (w - cell * 47) / 2,
      top = (h - cell * 7) / 2;
    const done = still ? 7 : (now - born) / 520;
    for (let row = 0; row < 7; row++) {
      const part = Math.max(0, Math.min(1, done - row));
      const edge = row % 2 ? 1 - part : part;
      [..."TYPELOOM"].forEach((ch, i) => {
        for (let c = 0; c < 5; c++) {
          const col = i * 6 + c,
            at = col / 46;
          if (!(G[ch][row] & (16 >> c)) || (row % 2 ? at < edge : at > edge) || !part) continue;
          const x = left + col * cell,
            y = top + row * cell;
          g.fillStyle = `hsl(${42 + col * 3 + (still ? 0 : Math.sin(now / 900 + col / 5) * 18)} 95% 64%)`;
          g.fillRect(bend(x, y), y + 1, cell - 1.5, cell - 2);
        }
      });
      if (part > 0 && part < 1) {
        g.fillStyle = "#fff";
        g.fillRect(left + edge * cell * 47 - 14, top + row * cell + cell * 0.3, 28, cell * 0.4);
      }
    }
    if (!still) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
  if (still) addEventListener("resize", () => draw(0));
})();
