export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: object = {}, ...children: (Node | string)[]): HTMLElementTagNameMap[K] {
  const node: HTMLElementTagNameMap[K] = document.createElement(tag);
  Object.assign(node, props);
  node.append(...children);
  return node;
}

export const button = (text: string, onclick: () => void, className = "") =>
  h("button", { type: "button", textContent: text, className, onclick });

export const section = (title: string, ...children: Node[]) => h("section", { className: "card" }, h("h2", { textContent: title }), ...children);
