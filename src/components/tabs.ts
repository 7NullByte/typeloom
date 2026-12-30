import { button, h } from "../dom.js";

export function tabs(panels: Record<string, Node>) {
  const entries = Object.entries(panels).map(([name, content]) => ({
    tab: button(name, () => open(name)),
    panel: h("div", { className: "panel" }, content),
    name,
  }));
  const open = (active: string) => {
    for (const { tab, panel, name } of entries) {
      tab.setAttribute("aria-selected", String(name === active));
      panel.hidden = name !== active;
    }
  };
  open(entries[0].name);
  return h("div", { className: "editor card" }, h("nav", {}, ...entries.map(e => e.tab)), ...entries.map(e => e.panel));
}
