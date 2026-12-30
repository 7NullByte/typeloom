import { THEMES } from "../data.js";
import { button, h } from "../dom.js";
import { set, subscribe } from "../store.js";

export function themes() {
  const swatches = Object.entries(THEMES).map(([name, [ink, paper]]) => {
    const swatch = button(name, () => set({ theme: name, color: "", background: "" }), "swatch");
    swatch.style.cssText = `--fg:#${ink};--paper:#${paper}`;
    return swatch;
  });
  subscribe(design => swatches.forEach(s => s.setAttribute("aria-pressed", String(s.textContent === design.theme))));
  return h("div", { className: "swatches" }, ...swatches);
}

const PRESETS: Record<string, string> = {
  Aurora: "22d3ee,a78bfa,f472b6", Fire: "facc15,fb923c,ef4444", Lime: "a3e635,22c55e,14b8a6",
  Sky: "38bdf8,818cf8",
  Ocean: "06b6d4,3b82f6,6366f1", Sunset: "f97316,ec4899,8b5cf6", Mint: "6ee7b7,67e8f9", Berry: "e879f9,f43f5e",
  Ice: "e0f2fe,7dd3fc", Toxic: "d9f99d,4ade80,facc15", Silver: "f8fafc,94a3b8", Rainbow: "f87171,fbbf24,4ade80,60a5fa,c084fc", Candy: "f9a8d4,c4b5fd,93c5fd", Gold: "fde68a,f59e0b",
};

export function presets() {
  const buttons = Object.entries(PRESETS).map(([name, colors]) => {
    const b = button(name, () => set({ color: colors }), "preset");
    b.style.backgroundImage = `linear-gradient(90deg, ${colors.split(",").map(c => "#" + c).join()})`;
    return b;
  });
  return h("div", { className: "row" }, ...buttons);
}

export function gradient() {
  const first = h("input", { type: "color", value: "#ffb000", ariaLabel: "First color" });
  const second = h("input", { type: "color", value: "#7fe7dc", ariaLabel: "Second color" });
  const solid = button("Solid", () => set({ color: first.value.slice(1) }));
  const blend = button("Gradient", () => set({ color: `${first.value},${second.value}`.replaceAll("#", "") }));
  return h("div", { className: "row" }, first, second, solid, blend);
}
