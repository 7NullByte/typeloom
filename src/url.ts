import type { Design } from "./data.js";
import { DEFAULTS } from "./store.js";

const ALWAYS = ["effect", "theme", "width", "size"];

export function address(design: Design) {
  const params = new URLSearchParams({ lines: design.lines.split("\n").filter(Boolean).join(";"), vCenter: "true" });
  for (const key of Object.keys(DEFAULTS)) {
    if (key === "lines" || key === "align" || !design[key]) continue;
    if (ALWAYS.includes(key) || design[key] !== DEFAULTS[key]) params.set(key, design[key]);
  }
  if (design.align === "center") params.set("center", "true");
  if (design.align === "right") params.set("align", "right");
  return `${location.origin}/api/type?${params}`;
}

export function parse(link: string): Design | null {
  let params: URLSearchParams;
  try {
    params = new URL(link).searchParams;
  } catch {
    return null;
  }
  const lines = params.get("lines");
  if (!lines) return null;
  const design: Design = {
    lines: lines.split(params.get("separator") || ";").join("\n"),
    align: params.get("center") === "true" ? "center" : params.get("align") === "right" ? "right" : "left",
  };
  for (const key of Object.keys(DEFAULTS)) {
    const value = params.get(key);
    if (value && key !== "lines" && key !== "align") design[key] = value;
  }
  return design;
}
