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
        button("Copy", () => navigator.clipboard.writeText(address(design)).then(() => toast("Link copied"))),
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

  const backup = button("Export", () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(designs, null, 2)], { type: "application/json" }));
    h("a", { href: url, download: "typeloom-designs.json" }).click();
  });

  const file = h("input", { type: "file", accept: ".json", hidden: true });
  file.onchange = async () => {
    try {
      const data = JSON.parse(await file.files![0].text());
      const valid = (d: unknown) => !!d && typeof (d as Design).lines === "string" && Object.values(d as Design).every(v => typeof v === "string");
      if (!Array.isArray(data) || !data.every(valid)) throw new Error();
      designs = [...data, ...designs].slice(0, 12);
      draw();
      toast("Imported (up to 12 are kept)");
    } catch {
      toast("That file has no designs");
    }
    file.value = "";
  };

  draw();
  return h("div", {}, h("div", { className: "row" }, keep, backup, button("Import", () => file.click()), file), list);
}
