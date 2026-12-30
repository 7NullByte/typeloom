export type Design = Record<string, string>;

export const EFFECTS = ["type", "fade", "slide", "drop", "scan", "wave", "bounce", "blink", "glitch", "neon", "rainbow", "assemble", "rain", "domino", "decode", "split", "laser", "liquid", "stitch", "echo", "shimmer", "zoom", "flip", "swing", "stretch"];
export const FRAMES = ["none", "terminal", "window", "card", "glow", "crt", "hud", "orbit", "ants", "marquee", "circuit", "blueprint", "aurora", "equalizer", "film", "stars", "snow", "scanner", "spectrum", "pulse"];
export const CURSORS = ["bar", "block", "line", "none"];
export const FONTS = ["Fira Code", "JetBrains Mono", "IBM Plex Mono", "Space Mono", "Source Code Pro", "Roboto Mono", "Courier Prime", "Ubuntu Mono", "VT323", "Press Start 2P", "Inconsolata", "DM Mono", "Red Hat Mono", "Noto Sans Mono", "Overpass Mono", "Share Tech Mono", "Martian Mono", "Anonymous Pro"];
export const THEMES: Record<string, string[]> = {"light": ["24292f", "ffffff"], "dark": ["f0f6fc", "0d1117"], "matrix": ["39ff14", "001400"], "ocean": ["7fdbff", "07233b"], "sunset": ["ffb86b", "2b0f2e"], "candy": ["ff79c6", "1e1233"], "dracula": ["bd93f9", "282a36"], "nord": ["88c0d0", "2e3440"], "gold": ["ffd166", "1c1500"], "lava": ["ff6b6b", "2b0a0a"], "mint": ["5eead4", "06281f"], "rose": ["fda4af", "3a0d1f"], "violet": ["a78bfa", "17102e"], "paper": ["3b2f2f", "f5efe0"], "cyber": ["00f0ff", "12002b"], "forest": ["a7f3a0", "0b1f14"], "coffee": ["e7c9a9", "241710"], "ice": ["1e3a8a", "e8f4ff"], "crimson": ["ff4d6d", "1a0510"], "mono": ["d4d4d4", "111111"], "tokyo": ["7aa2f7", "1a1b26"], "gruvbox": ["fabd2f", "282828"], "monokai": ["a6e22e", "272822"], "solarized": ["2aa198", "002b36"], "sakura": ["be185d", "fff1f5"], "latte": ["8839ef", "eff1f5"], "obsidian": ["c4b5fd", "09090b"], "sand": ["78350f", "fef3c7"], "emerald": ["34d399", "022c22"], "synthwave": ["f472b6", "241b2f"]};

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
  Cyberpunk: { lines: "SYSTEM ONLINE\nWelcome, visitor", effect: "glitch", theme: "cyber", frame: "hud" },
  Hacker: { lines: "Decrypting profile...\nAccess granted", effect: "decode", theme: "matrix", frame: "crt" },
  Space: { lines: "Exploring new ideas", effect: "assemble", theme: "violet", frame: "orbit" },
  Music: { lines: "Now playing: lo-fi & code", effect: "wave", theme: "sunset", frame: "equalizer" },
  Blueprint: { lines: "Designing the next thing", effect: "stitch", theme: "ocean", frame: "blueprint" },
  Winter: { lines: "Happy holidays\nSee you next year", effect: "zoom", theme: "ocean", frame: "snow" },
  Night: { lines: "Building after dark", effect: "swing", theme: "tokyo", frame: "stars" },
  Synthwave: { lines: "Retro vibes, modern code", effect: "flip", theme: "synthwave", frame: "spectrum" },
  Coffee: { lines: "Fueled by coffee\nShipping on Fridays", effect: "liquid", theme: "coffee", frame: "card" },
};
