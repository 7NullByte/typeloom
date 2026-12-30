import type { Design } from "../data.js";
import { button, h } from "../dom.js";
import { get, subscribe } from "../store.js";
import { address } from "../url.js";
import { toast } from "./toast.js";

export function preview() {
  const image = h("img", { alt: "Preview" });
  const stage = h("div", { className: "stage dark" }, image);
  const code = h("textarea", { rows: 4, readOnly: true, ariaLabel: "Code" });
  let format = "Markdown";
  let timer: ReturnType<typeof setTimeout>;

  const snippet = (url: string) =>
    format === "URL" ? url : format === "HTML" ? `<img src="${url.replaceAll("&", "&amp;")}" alt="Typing SVG"/>` : `![Typing SVG](${url})`;

  const show = (design: Design) => {
    const url = address(design);
    image.src = url;
    code.value = snippet(url);
    formats.forEach(b => b.setAttribute("aria-pressed", String(b.textContent === format)));
  };

  const formats = ["Markdown", "HTML", "URL"].map(name => button(name, () => {
    format = name;
    show(get());
  }));

  const copy = () => navigator.clipboard.writeText(code.value).then(() => toast("Copied"), () => code.select());

  const download = async () => {
    const response = await fetch(address(get()));
    if (!response.ok) return toast("Check your settings");
    h("a", { href: URL.createObjectURL(await response.blob()), download: "typeloom.svg" }).click();
  };

  subscribe(design => {
    clearTimeout(timer);
    timer = setTimeout(show, 250, design);
  });
  document.addEventListener("keydown", event => {
    if (event.ctrlKey && event.key === "Enter") copy();
  });

  const tools = h("div", { className: "row" },
    button("Dark", () => (stage.className = "stage dark")),
    button("Light", () => (stage.className = "stage light")),
    button("Replay", () => {
      image.src = "";
      requestAnimationFrame(() => show(get()));
    }));

  const output = h("div", { className: "output" },
    h("div", { className: "segmented" }, ...formats), code,
    h("div", { className: "row" }, button("Copy code", copy, "primary"), button("Download SVG", download)));

  return h("section", { className: "preview" }, h("div", { className: "screen" }, stage, tools), output);
}
