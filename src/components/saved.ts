import type { Design } from "../data.js";
import { button, h } from "../dom.js";
import { get, load } from "../store.js";
import { address } from "../url.js";
import { toast } from "./toast.js";

const KEY = "typeloom";

function read(): Design[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function saved() {
  let designs = read();
  const list = h("div", { className: "saved" });

  const draw = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(designs));
    } catch {}
    if (!designs.length) return list.replaceChildren(h("p", { className: "hint", textContent: "Nothing saved yet. Saved designs stay in this browser." }));
    list.replaceChildren(...designs.map((design, i) =>
      h("div", { className: "row" },
        h("img", { src: address({ ...design }), alt: design.lines }),
        button("Open", () => load(design)),
        button("Delete", () => {
          designs.splice(i, 1);
          draw();
        }))));
  };

  const keep = button("Save current design", () => {
    designs = [{ ...get() }, ...designs].slice(0, 12);
    draw();
    toast("Saved");
  }, "primary");

  draw();
  return h("div", {}, keep, list);
}
