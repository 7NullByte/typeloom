import { h } from "../dom.js";
import { set, subscribe, get } from "../store.js";

export function gallery(key: string, names: string[], query: (name: string) => string) {
  const tiles = names.map(name => {
    const image = h("img", { loading: "lazy", alt: "", src: `/api/type?${query(name)}` });
    const tile = h("button", { type: "button", className: "tile", onclick: () => set({ [key]: name }) }, image, name);
    tile.dataset.name = name;
    return tile;
  });
  const mark = () => tiles.forEach(tile => tile.setAttribute("aria-pressed", String(tile.dataset.name === get()[key])));
  subscribe(mark);
  return h("div", { className: "gallery" }, ...tiles);
}
