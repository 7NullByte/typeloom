export type Design = Record<string, string>;

export const EFFECTS = ["type", "fade", "slide", "drop", "scan", "wave", "bounce", "blink", "glitch", "neon", "rainbow", "assemble", "rain", "domino", "decode", "split", "laser", "liquid", "stitch", "echo", "shimmer"];
export const FRAMES = ["none", "terminal", "window", "card", "glow", "crt", "hud", "orbit", "ants", "marquee", "circuit", "blueprint", "aurora", "equalizer", "film"];
export const CURSORS = ["bar", "block", "line", "none"];
export const FONTS = ["Fira Code", "JetBrains Mono", "IBM Plex Mono", "Space Mono", "Source Code Pro", "Roboto Mono", "Courier Prime", "Ubuntu Mono", "VT323", "Press Start 2P"];
export const THEMES: Record<string, string[]> = {"light": ["24292f", "ffffff"], "dark": ["f0f6fc", "0d1117"], "matrix": ["39ff14", "001400"], "ocean": ["7fdbff", "07233b"], "sunset": ["ffb86b", "2b0f2e"], "candy": ["ff79c6", "1e1233"], "dracula": ["bd93f9", "282a36"], "nord": ["88c0d0", "2e3440"], "gold": ["ffd166", "1c1500"], "lava": ["ff6b6b", "2b0a0a"], "mint": ["5eead4", "06281f"], "rose": ["fda4af", "3a0d1f"], "violet": ["a78bfa", "17102e"], "paper": ["3b2f2f", "f5efe0"]};

export const EXAMPLES: Record<string, Design> = {
  Portfolio: {
    lines:
      "Building Digital Experiences\nBackend & System Architecture\nTurning Ideas Into Reality\nThink. Build. Improve",
    color: "a78bfa",
  },
  Terminal: {
    lines: "$ whoami\n> full stack developer\n$ npm run build\n> done in 2s",
    theme: "matrix",
    frame: "terminal",
    multiline: "true",
    align: "left",
  },
  "Neon sign": {
    lines: "OPEN FOR WORK",
    effect: "neon",
    theme: "candy",
    frame: "glow",
    font: "Press Start 2P",
  },
  Gradient: { lines: "Hello, I am NullByte", effect: "scan", color: "8b5cf6,22d3ee", size: "36" },
  Cinema: { lines: "Now showing: my projects", effect: "fade", theme: "gold", frame: "film" },
  Window: { lines: "Code. Coffee. Repeat.", effect: "bounce", theme: "dracula", frame: "window" },
};
