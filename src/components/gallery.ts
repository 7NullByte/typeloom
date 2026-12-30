import { button, h } from "../dom.js";
import { get, set, subscribe } from "../store.js";

export function gallery(key: string, names: string[], query: (name: string) => string) {
  const tiles = names.map(name => {
    const image = h("img", { loading: "lazy", alt: "", src: `/api/type?${query(name)}` });
    const tile = h("button", { type: "button", className: "tile", onclick: () => set({ [key]: name }) }, image, h("span", { textContent: name }));
    tile.dataset.name = name;
    return tile;
  });
  const SIZE = 9;
  const empty = h("p", { className: "hint", textContent: `No ${key} has that name. Try a shorter search.`, hidden: true });
  const search = h("input", { type: "search", className: "search", placeholder: `Search ${names.length} ${key}s`, ariaLabel: `Search ${key}s` });
  const label = h("span", { className: "hint" });
  let page = 0;
  let selected = "";

  const matches = () => tiles.filter(t => t.dataset.name!.includes(search.value.trim().toLowerCase()));
  const draw = () => {
    const found = matches();
    const pages = Math.max(1, Math.ceil(found.length / SIZE));
    page = (page + pages) % pages;
    const shown = found.slice(page * SIZE, (page + 1) * SIZE);
    for (const tile of tiles) tile.hidden = !shown.includes(tile);
    label.textContent = `${page + 1} / ${pages}`;
    empty.hidden = found.length > 0;
  };
  const turn = (step: number) => {
    page += step;
    draw();
  };
  search.oninput = () => {
    page = 0;
    draw();
  };
  subscribe(design => {
    tiles.forEach(tile => tile.setAttribute("aria-pressed", String(tile.dataset.name === design[key])));
    // jump to the page of a newly chosen item (Surprise me, Undo, examples)
    if (design[key] !== selected) {
      selected = design[key];
      const at = matches().findIndex(t => t.dataset.name === selected);
      if (at >= 0) page = Math.floor(at / SIZE);
    }
    draw();
  });
  const pager = h("div", { className: "pager" }, button("‹ Previous", () => turn(-1)), label, button("Next ›", () => turn(1)));
  return h("div", {}, search, h("div", { className: "gallery" }, ...tiles), empty, pager);
}
