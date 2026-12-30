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

let past: Design[] = [];
let future: Design[] = [];
let stamp = 0;

// changes made in quick succession (typing, dragging) count as one undo step
function remember(wait: number) {
  if (Date.now() - stamp > wait) past = [...past.slice(-49), design];
  stamp = Date.now();
  future = [];
}

export function set(changes: Design) {
  remember(600);
  design = { ...design, ...changes };
  emit();
}

export function load(next: Design) {
  remember(0);
  design = { ...DEFAULTS, ...next };
  emit();
}

function move(from: Design[], to: Design[]) {
  const next = from.pop();
  if (!next) return;
  to.push(design);
  design = next;
  stamp = 0;
  emit();
}
export const undo = () => move(past, future);
export const redo = () => move(future, past);
export const forget = () => void (past = []);
