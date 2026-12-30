import { gallery } from "./components/gallery.js";
import { segmented, select, slider, text } from "./components/controls.js";
import { hero } from "./components/hero.js";
import { preview } from "./components/preview.js";
import { saved } from "./components/saved.js";
import { tabs } from "./components/tabs.js";
import { gradient, presets, themes } from "./components/themes.js";
import { toast } from "./components/toast.js";
import { CURSORS, EFFECTS, EXAMPLES, FONTS, FRAMES, THEMES } from "./data.js";
import { button, h, section } from "./dom.js";
import { forget, get, load, redo, set, subscribe, undo } from "./store.js";
import { address, parse } from "./url.js";

const link = h("input", { placeholder: "Paste a typing SVG link", ariaLabel: "Import link" });
link.oninput = () => {
  const design = parse(link.value);
  if (!design) return;
  load(design);
  toast("Link imported");
};

const look = "width=160&size=20&center=true&vCenter=true&color=ffb000,7fe7dc";

// loom.py keeps at most 12 lines of 80 characters
const count = h("p", { className: "hint" });
subscribe(design => {
  const lines = design.lines.split("\n").filter(Boolean);
  const longest = Math.max(0, ...lines.map(l => l.length));
  count.textContent = `${lines.length}/12 lines · longest ${longest}/80 characters`;
  count.classList.toggle("over", lines.length > 12 || longest > 80);
});

const editor = tabs({
  Text: h("div", {},
    text("lines", "One line of text per row", "Hello", 6),
    count,
    section("Examples", h("div", { className: "row" }, ...Object.entries(EXAMPLES).map(([name, design]) => button(name, () => load(design))))),
    section("Import", link)),
  Effects: h("div", {},
    gallery("effect", EFFECTS, name => `lines=Hello&${look}&effect=${name}`)),
  Timing: h("div", {},
    slider("duration", "Duration (ms)", 200, 8000),
    slider("pause", "Pause (ms)", 0, 5000),
    segmented("cursor", "Cursor", CURSORS),
    segmented("repeat", "Repeat", ["true", "false"]),
    segmented("multiline", "Keep all lines", ["false", "true"])),
  Frames: h("div", {},
    gallery("frame", FRAMES, name => `lines=Hi&${look}&height=72&effect=fade&repeat=false&background=17194a&frame=${name}`),
    text("title", "Window title", "readme.md")),
  Colors: h("div", {}, themes(), section("Gradient presets", presets()), section("Your colors", gradient()),
    text("color", "Text color", "ffb000,7fe7dc"), text("background", "Background", "none or 17194a")),
  Layout: h("div", {},
    select("font", "Font", FONTS),
    slider("size", "Size", 8, 72),
    slider("weight", "Weight", 100, 900),
    slider("width", "Width", 100, 1600),
    text("height", "Height", "auto"),
    segmented("align", "Align", ["left", "center", "right"])),
  Saved: saved(),
});

const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];

document.getElementById("actions")!.append(
  button("Surprise me", () => set({ effect: pick(EFFECTS), frame: pick(FRAMES), theme: pick(Object.keys(THEMES)), color: "", background: "" }), "primary"),
  button("Undo", undo),
  button("Redo", redo),
  button("Share", () => {
    const url = `${location.origin}${location.pathname}#${new URL(address(get())).search}`;
    navigator.clipboard.writeText(url).then(() => toast("Builder link copied"), () => toast("Copying is blocked"));
  }),
  button("Reset", () => load(EXAMPLES.Portfolio)));
document.getElementById("app")!.append(preview(), editor);
hero(document.getElementById("loom") as HTMLCanvasElement);

// restore the last design after a reload
const LAST = "typeloom-last";
let last = EXAMPLES.Portfolio;
try {
  last = JSON.parse(localStorage.getItem(LAST) ?? "null") ?? last;
} catch {}
subscribe(design => {
  try {
    localStorage.setItem(LAST, JSON.stringify(design));
  } catch {}
});
const shared = location.hash && parse(`${location.origin}/${location.hash.slice(1)}`);
load(shared || last);
if (shared) history.replaceState(null, "", location.pathname);
forget();

document.addEventListener("keydown", event => {
  const typing = (event.target as Element).matches("input, textarea");
  if (typing || !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "z") return;
  event.preventDefault();
  (event.shiftKey ? redo : undo)();
});
