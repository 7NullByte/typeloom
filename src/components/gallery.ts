import { h } from "../dom.js";
import { get, set, subscribe } from "../store.js";

export function gallery(key: string, names: string[], query: (name: string) => string) {
  const tiles = names.map(name => {
    const image = h("img", { loading: "lazy", alt: "", src: `/api/type?${query(name)}` });
    const tile = h("button", { type: "button", className: "tile", onclick: () => set({ [key]: name }) }, image, h("span", { textContent: name }));
    tile.dataset.name = name;
    return tile;
  });
  const empty = h("p", { textContent: `No ${key} has that name. Try a shorter search.`, hidden: true });
  const search = h("input", { type: "search", className: "search", placeholder: `Search ${names.length} ${key}s`, ariaLabel: `Search ${key}s` });
  search.oninput = () => {
    const wanted = search.value.trim().toLowerCase();
    for (const tile of tiles) tile.hidden = !tile.dataset.name!.includes(wanted);
    empty.hidden = tiles.some(tile => !tile.hidden);
  };
  subscribe(() => tiles.forEach(tile => tile.setAttribute("aria-pressed", String(tile.dataset.name === get()[key]))));
  return h("div", {}, search, h("div", { className: "gallery" }, ...tiles), empty);
}
