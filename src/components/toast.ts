import { h } from "../dom.js";

const node = h("div", { id: "toast", role: "status" });
let timer: ReturnType<typeof setTimeout>;

export function toast(text: string) {
  if (!node.isConnected) document.body.append(node);
  node.textContent = text;
  node.classList.add("on");
  clearTimeout(timer);
  timer = setTimeout(() => node.classList.remove("on"), 1600);
}
