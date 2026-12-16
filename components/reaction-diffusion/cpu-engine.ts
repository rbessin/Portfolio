import type { Engine } from "./types";

/**
 * Gray-Scott on the CPU, for devices without (fast) WebGL2. Same maths as the
 * shader, run on Float32Arrays and drawn through a 2D canvas.
 */
export function createCpuEngine(canvas: HTMLCanvasElement): Engine | null {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const off = document.createElement("canvas");
  const offCtx = off.getContext("2d")!;

  let W = 0,
    H = 0;
  let a = new Float32Array(0),
    b = new Float32Array(0),
    na = new Float32Array(0),
    nb = new Float32Array(0);
  let speckle = new Uint8Array(0);
  let img: ImageData | null = null;

  return {
    setup(w, h, data) {
      W = w;
      H = h;
      a = new Float32Array(W * H);
      b = new Float32Array(W * H);
      na = new Float32Array(W * H);
      nb = new Float32Array(W * H);
      speckle = new Uint8Array(W * H).map(() => (Math.random() > 0.72 ? 1 : 0));
      for (let i = 0; i < W * H; i++) {
        a[i] = data[i * 4];
        b[i] = data[i * 4 + 1];
      }
      off.width = W;
      off.height = H;
      img = offCtx.createImageData(W, H);
    },
    step(n, brushes, feed, kill) {
      const fk = feed + kill;
      for (let s = 0; s < n; s++) {
        for (let y = 0; y < H; y++) {
          const up = ((y + 1) % H) * W,
            row = y * W,
            dn = ((y - 1 + H) % H) * W;
          for (let x = 0; x < W; x++) {
            const l = (x - 1 + W) % W,
              r = (x + 1) % W;
            const i = row + x;
            const av = a[i],
              bv = b[i];
            const la =
              -av +
              0.2 * (a[row + l] + a[row + r] + a[up + x] + a[dn + x]) +
              0.05 * (a[up + l] + a[up + r] + a[dn + l] + a[dn + r]);
            const lb =
              -bv +
              0.2 * (b[row + l] + b[row + r] + b[up + x] + b[dn + x]) +
              0.05 * (b[up + l] + b[up + r] + b[dn + l] + b[dn + r]);
            const abb = av * bv * bv;
            const A = av + la - abb + feed * (1 - av);
            const B = bv + 0.5 * lb + abb - fk * bv;
            na[i] = A < 0 ? 0 : A > 1 ? 1 : A;
            nb[i] = B < 0 ? 0 : B > 1 ? 1 : B;
          }
        }
        const br = brushes[s];
        if (br) {
          const [bx, by, rad] = br;
          const cx = bx * W,
            cy = by * H,
            rr = rad * H;
          for (
            let y = Math.max(0, Math.floor(cy - rr));
            y <= Math.min(H - 1, cy + rr);
            y++
          ) {
            for (
              let x = Math.max(0, Math.floor(cx - rr));
              x <= Math.min(W - 1, cx + rr);
              x++
            ) {
              if ((x - cx) ** 2 + (y - cy) ** 2 < rr * rr && speckle[y * W + x])
                nb[y * W + x] = 0.9;
            }
          }
        }
        [a, na] = [na, a];
        [b, nb] = [nb, b];
      }
    },
    draw(color, alpha) {
      if (!img) return;
      const px = img.data;
      const [r, g, bl] = color.map((c) => Math.round(c * 255));
      for (let y = 0; y < H; y++) {
        // The field's rows are bottom-up (GL convention); the image is top-down.
        const src = (H - 1 - y) * W;
        for (let x = 0; x < W; x++) {
          const v = b[src + x];
          const t =
            v <= 0.16
              ? 0
              : v >= 0.3
                ? 1
                : ((v - 0.16) / 0.14) ** 2 * (3 - (2 * (v - 0.16)) / 0.14);
          const o = (y * W + x) * 4;
          px[o] = r;
          px[o + 1] = g;
          px[o + 2] = bl;
          px[o + 3] = t * alpha * 255;
        }
      }
      offCtx.putImageData(img, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(off, 0, 0, canvas.width, canvas.height);
    },
    dispose() {},
  };
}

/** True when the browser has hardware-accelerated WebGL2 with float targets. */
export function hasFastWebGL2() {
  if (new URLSearchParams(window.location.search).has("rd-cpu")) return false;
  const probe = document.createElement("canvas").getContext("webgl2", {
    failIfMajorPerformanceCaveat: true,
  });
  const ok = !!probe && !!probe.getExtension("EXT_color_buffer_float");
  probe?.getExtension("WEBGL_lose_context")?.loseContext();
  return ok;
}
