import type { Design } from "./data.js";

export const DEFAULTS: Design = {
  lines: "Hello, world!", effect: "type", theme: "dark", frame: "none", font: "Fira Code", cursor: "bar",
  color: "", background: "", title: "", size: "26", weight: "500", width: "800", height: "",
  duration: "2000", pause: "1000", align: "center", repeat: "true", multiline: "false",
};

type Listener = (design: Design) => void;

const listeners: Listener[] = [];
let design: Design = { ...DEFAULTS };

export const get = () => design;
export const subscribe = (listener: Listener) => void listeners.push(listener);

function emit() {
  for (const listener of listeners) listener(design);
}

export function set(changes: Design) {
  design = { ...design, ...changes };
  emit();
}

export function load(next: Design) {
  design = { ...DEFAULTS, ...next };
  emit();
}
