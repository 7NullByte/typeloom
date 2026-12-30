import { h } from "../dom.js";
import { get, set, subscribe } from "../store.js";

export function slider(key: string, label: string, min: number, max: number) {
  const input = h("input", { type: "range", min: String(min), max: String(max), oninput: () => set({ [key]: input.value }) });
  const output = h("output");
  subscribe(design => {
    input.value = design[key];
    output.textContent = design[key];
  });
  return h("label", { className: "field" }, h("span", {}, label, output), input);
}

export function select(key: string, label: string, options: string[]) {
  const input = h("select", { onchange: () => set({ [key]: input.value }) }, ...options.map(o => h("option", { value: o, textContent: o })));
  subscribe(design => (input.value = design[key]));
  return h("label", { className: "field" }, label, input);
}

export function text(key: string, label: string, placeholder: string, rows = 0) {
  const input = rows ? h("textarea", { rows, placeholder }) : h("input", { placeholder });
  input.oninput = () => set({ [key]: input.value });
  subscribe(design => {
    if (input.value !== design[key]) input.value = design[key];
  });
  return h("label", { className: "field" }, label, input);
}

export function segmented(key: string, label: string, options: string[]) {
  const buttons = options.map(o => h("button", { type: "button", textContent: o, onclick: () => set({ [key]: o }) }));
  subscribe(() => buttons.forEach(b => b.setAttribute("aria-pressed", String(b.textContent === get()[key]))));
  return h("div", { className: "field" }, label, h("div", { className: "segmented" }, ...buttons));
}
