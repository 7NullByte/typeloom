import { THEMES } from "../data.js";
import { button, h } from "../dom.js";
import { set, subscribe } from "../store.js";

export function themes() {
  const swatches = Object.entries(THEMES).map(([name, [ink, paper]]) => {
    const swatch = button(name, () => set({ theme: name, color: "", background: "" }), "swatch");
    swatch.style.cssText = `--ink:#${ink};--paper:#${paper}`;
    return swatch;
  });
  subscribe(design => swatches.forEach(s => s.setAttribute("aria-pressed", String(s.textContent === design.theme))));
  return h("div", { className: "swatches" }, ...swatches);
}

export function gradient() {
  const first = h("input", { type: "color", value: "#c6f432", ariaLabel: "First color" });
  const second = h("input", { type: "color", value: "#38e1ff", ariaLabel: "Second color" });
  const solid = button("Solid", () => set({ color: first.value.slice(1) }));
  const blend = button("Gradient", () => set({ color: `${first.value},${second.value}`.replaceAll("#", "") }));
  return h("div", { className: "row" }, first, second, solid, blend);
}
