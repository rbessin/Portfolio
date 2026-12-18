export function parseColor(value: string): [number, number, number] {
  const c = document.createElement("canvas");
  c.width = c.height = 1;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const d = ctx.getImageData(0, 0, 1, 1).data;
  return [d[0] / 255, d[1] / 255, d[2] / 255];
}

/** Initial field: all A, with B along the outlines of `seedFrom` text (or random specks). */
export function buildSeed(
  canvas: HTMLCanvasElement,
  W: number,
  H: number,
  seedFrom?: string,
) {
  const data = new Float32Array(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    data[i * 4] = 1;
    data[i * 4 + 3] = 1;
  }
  const off = document.createElement("canvas");
  off.width = W;
  off.height = H;
  const ctx = off.getContext("2d")!;
  ctx.fillStyle = "#fff";
  const box = canvas.getBoundingClientRect();
  const sx = W / box.width;

  if (seedFrom) {
    document.querySelectorAll<HTMLElement>(seedFrom).forEach((el) => {
      const cs = getComputedStyle(el);
      const range = document.createRange();
      range.selectNodeContents(el);
      const r = range.getBoundingClientRect();
      ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${parseFloat(cs.fontSize) * sx}px ${cs.fontFamily}`;
      ctx.textBaseline = "alphabetic";
      ctx.letterSpacing = `${(parseFloat(cs.letterSpacing) || 0) * sx}px`;
      const text = el.textContent ?? "";
      // A text range's rect is the font's content area, so the baseline
      // sits one font-ascent below its top.
      const ascent = ctx.measureText(text).fontBoundingBoxAscent;
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = Math.max(1, 1.5 * sx);
      ctx.strokeText(
        text,
        (r.left - box.left) * sx,
        (r.top - box.top) * sx + ascent,
      );
    });
  } else {
    for (let i = 0; i < 14; i++) {
      const s = 2 + Math.random() * 4;
      ctx.fillRect(Math.random() * W, Math.random() * H, s, s);
    }
  }

  const img = ctx.getImageData(0, 0, W, H).data;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (img[(y * W + x) * 4 + 3] > 90)
        data[((H - 1 - y) * W + x) * 4 + 1] = 1;
    }
  }
  return data;
}
