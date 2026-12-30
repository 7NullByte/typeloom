"use strict";
(() => {
  // src/dom.ts
  function h(tag, props = {}, ...children) {
    const node2 = document.createElement(tag);
    Object.assign(node2, props);
    node2.append(...children);
    return node2;
  }
  var button = (text2, onclick, className = "") => h("button", { type: "button", textContent: text2, className, onclick });
  var section = (title, ...children) => h("section", { className: "card" }, h("h2", { textContent: title }), ...children);

  // src/store.ts
  var DEFAULTS = {
    lines: "Hello, world!",
    effect: "type",
    theme: "dark",
    frame: "none",
    font: "Fira Code",
    cursor: "bar",
    color: "",
    background: "",
    title: "",
    size: "26",
    weight: "500",
    width: "800",
    height: "",
    duration: "2000",
    pause: "1000",
    align: "center",
    repeat: "true",
    multiline: "false"
  };
  var listeners = [];
  var design = { ...DEFAULTS };
  var get = () => design;
  var subscribe = (listener) => void listeners.push(listener);
  function emit() {
    for (const listener of listeners) listener(design);
  }
  var past = [];
  var future = [];
  var stamp = 0;
  function remember(wait) {
    if (Date.now() - stamp > wait) past = [...past.slice(-49), design];
    stamp = Date.now();
    future = [];
  }
  function set(changes) {
    remember(600);
    design = { ...design, ...changes };
    emit();
  }
  function load(next) {
    remember(0);
    design = { ...DEFAULTS, ...next };
    emit();
  }
  function move(from, to) {
    const next = from.pop();
    if (!next) return;
    to.push(design);
    design = next;
    stamp = 0;
    emit();
  }
  var undo = () => move(past, future);
  var redo = () => move(future, past);
  var forget = () => void (past = []);

  // src/components/gallery.ts
  function gallery(key, names, query) {
    const tiles = names.map((name) => {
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
    const matches = () => tiles.filter((t) => t.dataset.name.includes(search.value.trim().toLowerCase()));
    const draw = () => {
      const found = matches();
      const pages = Math.max(1, Math.ceil(found.length / SIZE));
      page = (page + pages) % pages;
      const shown = found.slice(page * SIZE, (page + 1) * SIZE);
      for (const tile of tiles) tile.hidden = !shown.includes(tile);
      label.textContent = `${page + 1} / ${pages}`;
      empty.hidden = found.length > 0;
    };
    const turn = (step) => {
      page += step;
      draw();
    };
    search.oninput = () => {
      page = 0;
      draw();
    };
    subscribe((design2) => {
      tiles.forEach((tile) => tile.setAttribute("aria-pressed", String(tile.dataset.name === design2[key])));
      if (design2[key] !== selected) {
        selected = design2[key];
        const at = matches().findIndex((t) => t.dataset.name === selected);
        if (at >= 0) page = Math.floor(at / SIZE);
      }
      draw();
    });
    const pager = h("div", { className: "pager" }, button("\u2039 Previous", () => turn(-1)), label, button("Next \u203A", () => turn(1)));
    return h("div", {}, search, h("div", { className: "gallery" }, ...tiles), empty, pager);
  }

  // src/components/controls.ts
  function slider(key, label, min, max) {
    const input = h("input", { type: "range", min: String(min), max: String(max), oninput: () => set({ [key]: input.value }) });
    const output = h("output");
    subscribe((design2) => {
      input.value = design2[key];
      output.textContent = design2[key];
    });
    return h("label", { className: "field" }, h("span", {}, label, output), input);
  }
  function select(key, label, options) {
    const input = h("select", { onchange: () => set({ [key]: input.value }) }, ...options.map((o) => h("option", { value: o, textContent: o })));
    subscribe((design2) => input.value = design2[key]);
    return h("label", { className: "field" }, label, input);
  }
  function text(key, label, placeholder, rows = 0) {
    const input = rows ? h("textarea", { rows, placeholder }) : h("input", { placeholder });
    input.oninput = () => set({ [key]: input.value });
    subscribe((design2) => {
      if (input.value !== design2[key]) input.value = design2[key];
    });
    return h("label", { className: "field" }, label, input);
  }
  function segmented(key, label, options) {
    const buttons = options.map((o) => h("button", { type: "button", textContent: o, onclick: () => set({ [key]: o }) }));
    subscribe(() => buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === get()[key]))));
    return h("div", { className: "field" }, label, h("div", { className: "segmented" }, ...buttons));
  }

  // src/components/hero.ts
  function hero(canvas) {
    const g = canvas.getContext("2d");
    const G = {
      T: [31, 4, 4, 4, 4, 4, 4],
      Y: [17, 17, 10, 4, 4, 4, 4],
      P: [30, 17, 17, 30, 16, 16, 16],
      E: [31, 16, 16, 30, 16, 16, 31],
      L: [16, 16, 16, 16, 16, 16, 31],
      O: [14, 17, 17, 17, 17, 17, 14],
      M: [17, 27, 21, 21, 17, 17, 17]
    };
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mouse = -999, born = performance.now();
    canvas.onpointermove = (e) => mouse = e.offsetX;
    canvas.onpointerleave = () => mouse = -999;
    canvas.onclick = () => born = performance.now();
    function draw(now) {
      const w = canvas.clientWidth, h2 = canvas.clientHeight, r = devicePixelRatio || 1;
      if (canvas.width !== Math.round(w * r)) {
        canvas.width = Math.round(w * r);
        canvas.height = Math.round(h2 * r);
      }
      g.setTransform(r, 0, 0, r, 0, 0);
      g.clearRect(0, 0, w, h2);
      const bend = (x, y) => {
        const d = x - mouse;
        return x + Math.sign(d) * Math.max(0, 40 - Math.abs(d)) * 0.45 + (still ? 0 : Math.sin(y / 26 + now / 700 + x / 90) * 1.6);
      };
      g.strokeStyle = "#ffffff1c";
      g.lineWidth = 1;
      for (let x = 6; x < w; x += 12) {
        g.beginPath();
        for (let y = 0; y <= h2; y += 8) g.lineTo(bend(x, y), y);
        g.stroke();
      }
      const cell = Math.min(w / 50, h2 / 11), left = (w - cell * 47) / 2, top = (h2 - cell * 7) / 2;
      const done = still ? 7 : (now - born) / 520;
      for (let row = 0; row < 7; row++) {
        const part = Math.max(0, Math.min(1, done - row));
        const edge = row % 2 ? 1 - part : part;
        [..."TYPELOOM"].forEach((ch, i) => {
          for (let c = 0; c < 5; c++) {
            const col = i * 6 + c, at = col / 46;
            if (!(G[ch][row] & 16 >> c) || (row % 2 ? at < edge : at > edge) || !part) continue;
            const x = left + col * cell, y = top + row * cell;
            g.fillStyle = `hsl(${42 + col * 3 + (still ? 0 : Math.sin(now / 900 + col / 5) * 18)} 95% 64%)`;
            g.fillRect(bend(x, y), y + 1, cell - 1.5, cell - 2);
          }
        });
        if (part > 0 && part < 1) {
          g.fillStyle = "#fff";
          g.fillRect(left + edge * cell * 47 - 14, top + row * cell + cell * 0.3, 28, cell * 0.4);
        }
      }
      if (!still) requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
    if (still) addEventListener("resize", () => draw(0));
  }

  // src/url.ts
  var ALWAYS = ["effect", "theme", "width", "size"];
  function address(design2) {
    const params = new URLSearchParams({ lines: design2.lines.split("\n").filter(Boolean).join(";"), vCenter: "true" });
    for (const key of Object.keys(DEFAULTS)) {
      if (key === "lines" || key === "align" || !design2[key]) continue;
      if (ALWAYS.includes(key) || design2[key] !== DEFAULTS[key]) params.set(key, design2[key]);
    }
    if (design2.align === "center") params.set("center", "true");
    if (design2.align === "right") params.set("align", "right");
    return `${location.origin}/api/type?${params}`;
  }
  function parse(link2) {
    let params;
    try {
      params = new URL(link2).searchParams;
    } catch {
      return null;
    }
    const lines = params.get("lines");
    if (!lines) return null;
    const design2 = {
      lines: lines.split(params.get("separator") || ";").join("\n"),
      align: params.get("center") === "true" ? "center" : params.get("align") === "right" ? "right" : "left"
    };
    for (const key of Object.keys(DEFAULTS)) {
      const value = params.get(key);
      if (value && key !== "lines" && key !== "align") design2[key] = value;
    }
    return design2;
  }

  // src/components/toast.ts
  var node = h("div", { id: "toast", role: "status" });
  var timer;
  function toast(text2) {
    if (!node.isConnected) document.body.append(node);
    node.textContent = text2;
    node.classList.add("on");
    clearTimeout(timer);
    timer = setTimeout(() => node.classList.remove("on"), 1600);
  }

  // src/components/preview.ts
  function preview() {
    const image = h("img", { alt: "Preview" });
    const stage = h("div", { className: "stage dark" }, image);
    const code = h("textarea", { rows: 4, readOnly: true, ariaLabel: "Code" });
    let format = "Markdown";
    let timer2;
    const snippet = (url) => format === "Auto theme" ? `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="${url.replaceAll("&", "&amp;")}">
  <img src="${address({ ...get(), theme: "light", color: "", background: "" }).replaceAll("&", "&amp;")}" alt="Typing SVG">
</picture>` : format === "URL" ? url : format === "HTML" ? `<img src="${url.replaceAll("&", "&amp;")}" alt="Typing SVG"/>` : `![Typing SVG](${url})`;
    const show = (design2) => {
      const url = address(design2);
      image.src = url;
      code.value = snippet(url);
      formats.forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === format)));
    };
    const formats = ["Markdown", "HTML", "URL", "Auto theme"].map((name) => button(name, () => {
      format = name;
      show(get());
    }));
    const copy = () => navigator.clipboard.writeText(code.value).then(() => toast("Copied"), () => code.select());
    const download = async () => {
      const response = await fetch(address(get())).catch(() => null);
      if (!response?.ok) return toast("Check your settings");
      h("a", { href: URL.createObjectURL(await response.blob()), download: "typeloom.svg" }).click();
    };
    subscribe((design2) => {
      clearTimeout(timer2);
      timer2 = setTimeout(show, 250, design2);
    });
    document.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") copy();
    });
    const backdrops = ["Dark", "Light"].map((name) => button(name, () => backdrop(name)));
    const backdrop = (name) => {
      stage.className = `stage ${name.toLowerCase()}`;
      backdrops.forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === name)));
    };
    backdrop("Dark");
    const tools = h(
      "div",
      { className: "row" },
      ...backdrops,
      button("Replay", () => {
        image.src = "";
        requestAnimationFrame(() => show(get()));
      })
    );
    const output = h(
      "div",
      { className: "output" },
      h("div", { className: "segmented" }, ...formats),
      code,
      h("div", { className: "row" }, button("Copy code", copy, "primary"), button("Download SVG", download)),
      h("p", { className: "hint", textContent: "Ctrl + Enter (\u2318 + Enter) copies the code." })
    );
    return h("section", { className: "preview" }, h("div", { className: "screen" }, stage, tools), output);
  }

  // src/components/saved.ts
  var KEY = "typeloom";
  function read() {
    try {
      return JSON.parse(localStorage.getItem(KEY) ?? "[]");
    } catch {
      return [];
    }
  }
  function saved() {
    let designs = read();
    const list = h("div", { className: "saved" });
    const draw = () => {
      try {
        localStorage.setItem(KEY, JSON.stringify(designs));
      } catch {
      }
      if (!designs.length) return list.replaceChildren(h("p", { className: "hint", textContent: "Nothing saved yet. Saved designs stay in this browser." }));
      list.replaceChildren(...designs.map((design2, i) => h(
        "div",
        { className: "row" },
        h("img", { src: address({ ...design2 }), alt: design2.lines }),
        button("Open", () => load(design2)),
        button("Copy", () => navigator.clipboard.writeText(address(design2)).then(() => toast("Link copied"))),
        button("Delete", () => {
          designs.splice(i, 1);
          draw();
        })
      )));
    };
    const keep = button("Save current design", () => {
      designs = [{ ...get() }, ...designs].slice(0, 12);
      draw();
      toast("Saved");
    }, "primary");
    const backup = button("Export", () => {
      const url = URL.createObjectURL(new Blob([JSON.stringify(designs, null, 2)], { type: "application/json" }));
      h("a", { href: url, download: "typeloom-designs.json" }).click();
    });
    const file = h("input", { type: "file", accept: ".json", hidden: true });
    file.onchange = async () => {
      try {
        const data = JSON.parse(await file.files[0].text());
        const valid = (d) => !!d && typeof d.lines === "string" && Object.values(d).every((v) => typeof v === "string");
        if (!Array.isArray(data) || !data.every(valid)) throw new Error();
        designs = [...data, ...designs].slice(0, 12);
        draw();
        toast("Imported (up to 12 are kept)");
      } catch {
        toast("That file has no designs");
      }
      file.value = "";
    };
    draw();
    return h("div", {}, h("div", { className: "row" }, keep, backup, button("Import", () => file.click()), file), list);
  }

  // src/components/tabs.ts
  function tabs(panels) {
    const entries = Object.entries(panels).map(([name, content]) => ({
      tab: button(name, () => open(name)),
      panel: h("div", { className: "panel" }, content),
      name
    }));
    const open = (active) => {
      for (const { tab, panel, name } of entries) {
        tab.setAttribute("aria-selected", String(name === active));
        panel.hidden = name !== active;
      }
    };
    open(entries[0].name);
    return h("div", { className: "editor" }, h("nav", {}, ...entries.map((e) => e.tab)), ...entries.map((e) => e.panel));
  }

  // src/data.ts
  var EFFECTS = ["type", "fade", "slide", "drop", "scan", "wave", "bounce", "blink", "glitch", "neon", "rainbow", "assemble", "rain", "domino", "decode", "split", "laser", "liquid", "stitch", "echo", "shimmer", "zoom", "flip", "swing", "stretch"];
  var FRAMES = ["none", "terminal", "window", "card", "glow", "crt", "hud", "orbit", "ants", "marquee", "circuit", "blueprint", "aurora", "equalizer", "film", "stars", "snow", "scanner", "spectrum", "pulse"];
  var CURSORS = ["bar", "block", "line", "none"];
  var FONTS = ["Fira Code", "JetBrains Mono", "IBM Plex Mono", "Space Mono", "Source Code Pro", "Roboto Mono", "Courier Prime", "Ubuntu Mono", "VT323", "Press Start 2P", "Inconsolata", "DM Mono", "Red Hat Mono", "Noto Sans Mono", "Overpass Mono", "Share Tech Mono", "Martian Mono", "Anonymous Pro"];
  var THEMES = { "light": ["24292f", "ffffff"], "dark": ["f0f6fc", "0d1117"], "matrix": ["39ff14", "001400"], "ocean": ["7fdbff", "07233b"], "sunset": ["ffb86b", "2b0f2e"], "candy": ["ff79c6", "1e1233"], "dracula": ["bd93f9", "282a36"], "nord": ["88c0d0", "2e3440"], "gold": ["ffd166", "1c1500"], "lava": ["ff6b6b", "2b0a0a"], "mint": ["5eead4", "06281f"], "rose": ["fda4af", "3a0d1f"], "violet": ["a78bfa", "17102e"], "paper": ["3b2f2f", "f5efe0"], "cyber": ["00f0ff", "12002b"], "forest": ["a7f3a0", "0b1f14"], "coffee": ["e7c9a9", "241710"], "ice": ["1e3a8a", "e8f4ff"], "crimson": ["ff4d6d", "1a0510"], "mono": ["d4d4d4", "111111"], "tokyo": ["7aa2f7", "1a1b26"], "gruvbox": ["fabd2f", "282828"], "monokai": ["a6e22e", "272822"], "solarized": ["2aa198", "002b36"], "sakura": ["be185d", "fff1f5"], "latte": ["8839ef", "eff1f5"], "obsidian": ["c4b5fd", "09090b"], "sand": ["78350f", "fef3c7"], "emerald": ["34d399", "022c22"], "synthwave": ["f472b6", "241b2f"] };
  var EXAMPLES = {
    Portfolio: {
      lines: "Building Digital Experiences\nBackend & System Architecture\nTurning Ideas Into Reality\nThink. Build. Improve",
      color: "a78bfa"
    },
    Terminal: {
      lines: "$ whoami\n> full stack developer\n$ npm run build\n> done in 2s",
      theme: "matrix",
      frame: "terminal",
      multiline: "true",
      align: "left"
    },
    "Neon sign": {
      lines: "OPEN FOR WORK",
      effect: "neon",
      theme: "candy",
      frame: "glow",
      font: "Press Start 2P"
    },
    Gradient: { lines: "Hello, I am NullByte", effect: "scan", color: "8b5cf6,22d3ee", size: "36" },
    Cinema: { lines: "Now showing: my projects", effect: "fade", theme: "gold", frame: "film" },
    Window: { lines: "Code. Coffee. Repeat.", effect: "bounce", theme: "dracula", frame: "window" },
    Cyberpunk: { lines: "SYSTEM ONLINE\nWelcome, visitor", effect: "glitch", theme: "cyber", frame: "hud" },
    Hacker: { lines: "Decrypting profile...\nAccess granted", effect: "decode", theme: "matrix", frame: "crt" },
    Space: { lines: "Exploring new ideas", effect: "assemble", theme: "violet", frame: "orbit" },
    Music: { lines: "Now playing: lo-fi & code", effect: "wave", theme: "sunset", frame: "equalizer" },
    Blueprint: { lines: "Designing the next thing", effect: "stitch", theme: "ocean", frame: "blueprint" },
    Winter: { lines: "Happy holidays\nSee you next year", effect: "zoom", theme: "ocean", frame: "snow" },
    Night: { lines: "Building after dark", effect: "swing", theme: "tokyo", frame: "stars" },
    Synthwave: { lines: "Retro vibes, modern code", effect: "flip", theme: "synthwave", frame: "spectrum" },
    Coffee: { lines: "Fueled by coffee\nShipping on Fridays", effect: "liquid", theme: "coffee", frame: "card" }
  };

  // src/components/themes.ts
  function themes() {
    const swatches = Object.entries(THEMES).map(([name, [ink, paper]]) => {
      const swatch = button(name, () => set({ theme: name, color: "", background: "" }), "swatch");
      swatch.style.cssText = `--fg:#${ink};--paper:#${paper}`;
      return swatch;
    });
    subscribe((design2) => swatches.forEach((s) => s.setAttribute("aria-pressed", String(s.textContent === design2.theme))));
    return h("div", { className: "swatches" }, ...swatches);
  }
  var PRESETS = {
    Aurora: "22d3ee,a78bfa,f472b6",
    Fire: "facc15,fb923c,ef4444",
    Lime: "a3e635,22c55e,14b8a6",
    Sky: "38bdf8,818cf8",
    Ocean: "06b6d4,3b82f6,6366f1",
    Sunset: "f97316,ec4899,8b5cf6",
    Mint: "6ee7b7,67e8f9",
    Berry: "e879f9,f43f5e",
    Ice: "e0f2fe,7dd3fc",
    Toxic: "d9f99d,4ade80,facc15",
    Silver: "f8fafc,94a3b8",
    Rainbow: "f87171,fbbf24,4ade80,60a5fa,c084fc",
    Candy: "f9a8d4,c4b5fd,93c5fd",
    Gold: "fde68a,f59e0b"
  };
  function presets() {
    const buttons = Object.entries(PRESETS).map(([name, colors]) => {
      const b = button(name, () => set({ color: colors }), "preset");
      b.style.backgroundImage = `linear-gradient(90deg, ${colors.split(",").map((c) => "#" + c).join()})`;
      return b;
    });
    return h("div", { className: "row" }, ...buttons);
  }
  function gradient() {
    const first = h("input", { type: "color", value: "#ffb000", ariaLabel: "First color" });
    const second = h("input", { type: "color", value: "#7fe7dc", ariaLabel: "Second color" });
    const solid = button("Solid", () => set({ color: first.value.slice(1) }));
    const blend = button("Gradient", () => set({ color: `${first.value},${second.value}`.replaceAll("#", "") }));
    return h("div", { className: "row" }, first, second, solid, blend);
  }

  // src/main.ts
  var link = h("input", { placeholder: "Paste a typing SVG link", ariaLabel: "Import link" });
  link.oninput = () => {
    const design2 = parse(link.value);
    if (!design2) return;
    load(design2);
    toast("Link imported");
  };
  var look = "width=160&size=20&center=true&vCenter=true&color=ffb000,7fe7dc";
  var count = h("p", { className: "hint" });
  subscribe((design2) => {
    const lines = design2.lines.split("\n").filter(Boolean);
    const longest = Math.max(0, ...lines.map((l) => l.length));
    count.textContent = `${lines.length}/12 lines \xB7 longest ${longest}/80 characters`;
    count.classList.toggle("over", lines.length > 12 || longest > 80);
  });
  var editor = tabs({
    Text: h(
      "div",
      {},
      text("lines", "One line of text per row", "Hello", 6),
      count,
      section("Examples", h("div", { className: "row" }, ...Object.entries(EXAMPLES).map(([name, design2]) => button(name, () => load(design2))))),
      section("Import", link)
    ),
    Effects: h(
      "div",
      {},
      gallery("effect", EFFECTS, (name) => `lines=Hello&${look}&effect=${name}`)
    ),
    Timing: h(
      "div",
      {},
      slider("duration", "Duration (ms)", 200, 8e3),
      slider("pause", "Pause (ms)", 0, 5e3),
      segmented("cursor", "Cursor", CURSORS),
      segmented("repeat", "Repeat", ["true", "false"]),
      segmented("multiline", "Keep all lines", ["false", "true"])
    ),
    Frames: h(
      "div",
      {},
      gallery("frame", FRAMES, (name) => `lines=Hi&${look}&height=72&effect=fade&repeat=false&background=17194a&frame=${name}`),
      text("title", "Window title", "readme.md")
    ),
    Colors: h(
      "div",
      {},
      themes(),
      section("Gradient presets", presets()),
      section("Your colors", gradient()),
      text("color", "Text color", "ffb000,7fe7dc"),
      text("background", "Background", "none or 17194a")
    ),
    Layout: h(
      "div",
      {},
      select("font", "Font", FONTS),
      slider("size", "Size", 8, 72),
      slider("weight", "Weight", 100, 900),
      slider("width", "Width", 100, 1600),
      text("height", "Height", "auto"),
      segmented("align", "Align", ["left", "center", "right"])
    ),
    Saved: saved()
  });
  var pick = (list) => list[Math.floor(Math.random() * list.length)];
  document.getElementById("actions").append(
    button("Surprise me", () => set({ effect: pick(EFFECTS), frame: pick(FRAMES), theme: pick(Object.keys(THEMES)), color: "", background: "" }), "primary"),
    button("Undo", undo),
    button("Redo", redo),
    button("Share", () => {
      const url = `${location.origin}${location.pathname}#${new URL(address(get())).search}`;
      navigator.clipboard.writeText(url).then(() => toast("Builder link copied"), () => toast("Copying is blocked"));
    }),
    button("Reset", () => load(EXAMPLES.Portfolio))
  );
  document.getElementById("app").append(preview(), editor);
  hero(document.getElementById("loom"));
  var LAST = "typeloom-last";
  var last = EXAMPLES.Portfolio;
  try {
    last = JSON.parse(localStorage.getItem(LAST) ?? "null") ?? last;
  } catch {
  }
  subscribe((design2) => {
    try {
      localStorage.setItem(LAST, JSON.stringify(design2));
    } catch {
    }
  });
  var shared = location.hash && parse(`${location.origin}/${location.hash.slice(1)}`);
  load(shared || last);
  if (shared) history.replaceState(null, "", location.pathname);
  forget();
  document.addEventListener("keydown", (event) => {
    const typing = event.target.matches("input, textarea");
    if (typing || !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "z") return;
    event.preventDefault();
    (event.shiftKey ? redo : undo)();
  });
})();
