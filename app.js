const $ = id => document.getElementById(id);
const EFFECTS = ["type","fade","slide","drop","scan","wave","bounce","blink","glitch","neon","rainbow"];
const THEMES = ["dark","light","matrix","ocean","sunset","candy","dracula","nord","gold","lava","mint","rose","violet","paper"];
const FONTS = ["Fira Code","JetBrains Mono","IBM Plex Mono","Space Mono","Source Code Pro","Roboto Mono","Courier Prime","Ubuntu Mono","VT323","Press Start 2P"];
// a list is a dropdown, [min, max, default] is a slider, a string is a text box
const GROUPS = {
  motion: { duration: [200, 8000, 2000], pause: [0, 5000, 1000], cursor: ["bar","block","line","none"], repeat: ["true","false"], multiline: ["false","true"] },
  paint: { color: "8b5cf6,22d3ee", background: "none or 0d1117", frame: ["none","terminal","window","card","glow"], title: "readme.md" },
  layout: { font: FONTS, size: [8, 72, 26], weight: [100, 900, 500], width: [100, 1600, 800], height: "auto", align: ["center","left","right"] },
};
const EXAMPLES = {
  Portfolio: { lines: "Building Digital Experiences\nBackend & System Architecture\nTurning Ideas Into Reality\nThink. Build. Improve", color: "a78bfa" },
  Terminal: { lines: "$ whoami\n> full stack developer\n$ npm run build\n> done in 2s", theme: "matrix", frame: "terminal", multiline: "true", align: "left" },
  "Neon sign": { lines: "OPEN FOR WORK", effect: "neon", theme: "candy", frame: "glow", font: "Press Start 2P" },
  Gradient: { lines: "Hello, I am NullByte", effect: "scan", color: "8b5cf6,22d3ee", size: "36" },
  Window: { lines: "Code. Coffee. Repeat.", effect: "bounce", theme: "dracula", frame: "window" },
};
const fields = Object.assign({}, ...Object.values(GROUPS));
const initial = kind => Array.isArray(kind) ? (typeof kind[0] === "number" ? kind[2] : kind[0]) : "";
let state = {}, format = "Markdown", timer;

function el(parent, tag, props = {}) { const node = Object.assign(document.createElement(tag), props); parent.append(node); return node; }
const button = (parent, text, onclick) => el($(parent), "button", { type: "button", textContent: text, onclick });
function toast(text) { $("toast").textContent = text; $("toast").classList.add("on"); setTimeout(() => $("toast").classList.remove("on"), 1600); }

function address(design = state) {
  const p = new URLSearchParams({ lines: design.lines.split("\n").filter(Boolean).join(";"), vCenter: "true" });
  for (const key of ["effect", "theme", ...Object.keys(fields)]) {
    if (key !== "align" && String(design[key]) !== String(initial(fields[key]))) p.set(key, design[key]);
  }
  p.set("width", design.width); p.set("size", design.size);
  if (design.align === "center") p.set("center", "true"); else if (design.align === "right") p.set("align", "right");
  return `${location.origin}/api/type?${p}`;
}
function show() {
  const url = address(), html = `<img src="${url.replaceAll("&", "&amp;")}" alt="Typing SVG"/>`;
  $("preview").src = url;
  $("code").value = { URL: url, HTML: html, Markdown: `![Typing SVG](${url})` }[format];
  for (const b of $("effects").children) b.setAttribute("aria-pressed", b.textContent === state.effect);
  for (const b of $("themes").children) b.setAttribute("aria-pressed", b.textContent === state.theme);
  for (const b of $("formats").children) b.setAttribute("aria-pressed", b.textContent === format);
}
function set(changes, sync = true) {
  Object.assign(state, changes);
  if (sync) for (const key of ["lines", ...Object.keys(fields)]) { $(key).value = state[key]; if ($(key).nextSibling) $(key).nextSibling.value = state[key]; }
  clearTimeout(timer); timer = setTimeout(show, 250);
}
function load(design) {
  const base = { lines: "Hello, world!", effect: "type", theme: "dark" };
  for (const [key, kind] of Object.entries(fields)) base[key] = initial(kind);
  state = {}; set({ ...base, ...design });
}

for (const [group, items] of Object.entries(GROUPS)) for (const [key, kind] of Object.entries(items)) {
  const label = el($(group), "label", { textContent: key });
  const range = Array.isArray(kind) && typeof kind[0] === "number";
  const input = el(label, Array.isArray(kind) && !range ? "select" : "input", { id: key });
  if (range) { Object.assign(input, { type: "range", min: kind[0], max: kind[1] }); el(label, "output"); }
  else if (Array.isArray(kind)) kind.forEach(v => input.add(new Option(v)));
  else input.placeholder = kind;
  input.oninput = () => set({ [key]: input.value }, range);
}
for (const name of EFFECTS) {
  const b = button("effects", name, () => set({ effect: name }, false));
  b.prepend(Object.assign(new Image(), { src: `/api/type?lines=Hello&width=160&size=20&center=true&vCenter=true&color=a78bfa&effect=${name}`, alt: "" }));
}
for (const name of THEMES) button("themes", name, () => set({ theme: name, color: "", background: "" }));
for (const [name, design] of Object.entries(EXAMPLES)) button("examples", name, () => load(design));

$("lines").oninput = () => set({ lines: $("lines").value }, false);
$("solid").onclick = () => set({ color: $("c1").value.slice(1) });
$("blend").onclick = () => set({ color: `${$("c1").value},${$("c2").value}`.replaceAll("#", "") });
$("import").oninput = () => {
  let p;
  try { p = new URL($("import").value).searchParams; } catch { return; }
  if (!p.get("lines")) return;
  const design = { lines: p.get("lines").split(";").join("\n"), align: p.get("center") === "true" ? "center" : "left" };
  for (const key of ["effect", "theme", ...Object.keys(fields)]) if (p.get(key)) design[key] = p.get(key);
  if (design.font) design.font = FONTS.find(f => f.toLowerCase() === design.font.toLowerCase()) || FONTS[0];
  load(design); toast("Link imported");
};

const tabs = document.querySelectorAll("[data-tab]");
const open = name => {
  for (const t of tabs) t.setAttribute("aria-selected", t.dataset.tab === name);
  for (const panel of document.querySelectorAll("[data-panel]")) panel.hidden = panel.dataset.panel !== name;
};
for (const t of tabs) t.onclick = () => open(t.dataset.tab);
for (const b of document.querySelectorAll("[data-stage]")) b.onclick = () => $("stage").className = b.dataset.stage;
for (const b of $("formats").children) b.onclick = () => { format = b.textContent; show(); };
$("replay").onclick = () => { $("preview").src = ""; requestAnimationFrame(show); };
$("reset").onclick = () => load(EXAMPLES.Portfolio);
const any = list => list[Math.floor(Math.random() * list.length)];
$("random").onclick = () => set({ effect: any(EFFECTS), theme: any(THEMES), color: "", background: "", frame: any(GROUPS.paint.frame) });
const copy = () => navigator.clipboard.writeText($("code").value).then(() => toast("Copied"), () => $("code").select());
$("copy").onclick = copy;
document.onkeydown = e => { if (e.ctrlKey && e.key === "Enter") copy(); };
$("save").onclick = async () => {
  const response = await fetch(address());
  if (!response.ok) return toast("Check your settings");
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(await response.blob()), download: "typeloom.svg" });
  a.click();
};

// saved designs stay in this browser only
let saved = [];
try { saved = JSON.parse(localStorage.getItem("typeloom")) || []; } catch {}
function designs() {
  try { localStorage.setItem("typeloom", JSON.stringify(saved)); } catch {}
  $("designs").replaceChildren();
  saved.forEach((design, i) => {
    const row = el($("designs"), "div");
    el(row, "img", { src: address(design), alt: design.lines });
    el(row, "button", { textContent: "Open", onclick: () => load(design) });
    el(row, "button", { textContent: "Delete", onclick: () => { saved.splice(i, 1); designs(); } });
  });
}
$("keep").onclick = () => { saved.unshift({ ...state }); saved = saved.slice(0, 12); designs(); toast("Saved"); };

open("text"); load(EXAMPLES.Portfolio); designs();
