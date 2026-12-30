export function hero(canvas: HTMLCanvasElement) {
  const g = canvas.getContext("2d")!;
  const G: Record<string, number[]> = {
    T: [31, 4, 4, 4, 4, 4, 4],
    Y: [17, 17, 10, 4, 4, 4, 4],
    P: [30, 17, 17, 30, 16, 16, 16],
    E: [31, 16, 16, 30, 16, 16, 31],
    L: [16, 16, 16, 16, 16, 16, 31],
    O: [14, 17, 17, 17, 17, 17, 14],
    M: [17, 27, 21, 21, 17, 17, 17],
  };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let mouse = -999,
    born = performance.now();
  canvas.onpointermove = (e) => (mouse = e.offsetX);
  canvas.onpointerleave = () => (mouse = -999);
  canvas.onclick = () => (born = performance.now());
  function draw(now: number) {
    const w = canvas.clientWidth,
      h = canvas.clientHeight,
      r = devicePixelRatio || 1;
    if (canvas.width !== Math.round(w * r)) {
      canvas.width = Math.round(w * r);
      canvas.height = Math.round(h * r);
    }
    g.setTransform(r, 0, 0, r, 0, 0);
    g.clearRect(0, 0, w, h);
    const bend = (x: number, y: number) => {
      const d = x - mouse;
      return (
        x +
        Math.sign(d) * Math.max(0, 40 - Math.abs(d)) * 0.45 +
        (still ? 0 : Math.sin(y / 26 + now / 700 + x / 90) * 1.6)
      );
    };
    g.strokeStyle = "#ffffff1c";
    g.lineWidth = 1;
    for (let x = 6; x < w; x += 12) {
      g.beginPath();
      for (let y = 0; y <= h; y += 8) g.lineTo(bend(x, y), y);
      g.stroke();
    }
    const cell = Math.min(w / 50, h / 11),
      left = (w - cell * 47) / 2,
      top = (h - cell * 7) / 2;
    const done = still ? 7 : (now - born) / 520;
    for (let row = 0; row < 7; row++) {
      const part = Math.max(0, Math.min(1, done - row));
      const edge = row % 2 ? 1 - part : part;
      [..."TYPELOOM"].forEach((ch, i) => {
        for (let c = 0; c < 5; c++) {
          const col = i * 6 + c,
            at = col / 46;
          if (!(G[ch][row] & (16 >> c)) || (row % 2 ? at < edge : at > edge) || !part) continue;
          const x = left + col * cell,
            y = top + row * cell;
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
