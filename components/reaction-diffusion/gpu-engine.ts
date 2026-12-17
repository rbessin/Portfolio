import type { Engine } from "./types";

/** Gray-Scott on the GPU: ping-pong float textures, one draw call per step. */

const VERT = `#version 300 es
in vec2 p;
out vec2 uv;
void main() { uv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

const SIM = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 o;
uniform sampler2D s;
uniform vec2 px;
uniform vec3 brush;
uniform float aspect;
uniform vec2 fk;
float hash(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  vec2 c = texture(s, uv).rg;
  vec2 l = -c
    + 0.2 * (texture(s, uv + vec2(px.x, 0.0)).rg + texture(s, uv - vec2(px.x, 0.0)).rg
           + texture(s, uv + vec2(0.0, px.y)).rg + texture(s, uv - vec2(0.0, px.y)).rg)
    + 0.05 * (texture(s, uv + px).rg + texture(s, uv - px).rg
            + texture(s, uv + vec2(px.x, -px.y)).rg + texture(s, uv + vec2(-px.x, px.y)).rg);
  float a = c.r, b = c.g, abb = a * b * b;
  float na = a + (1.0 * l.r - abb + fk.x * (1.0 - a));
  float nb = b + (0.5 * l.g + abb - (fk.x + fk.y) * b);
  if (brush.z > 0.0) {
    vec2 d = uv - brush.xy;
    d.x *= aspect;
    // Sprinkle seeds rather than painting a solid blob, so existing
    // patterns aren't wiped out and new ones sprout from the speckles.
    if (length(d) < brush.z && hash(floor(uv / px)) > 0.72) nb = 0.9;
  }
  o = vec4(clamp(na, 0.0, 1.0), clamp(nb, 0.0, 1.0), 0.0, 1.0);
}`;

const SHOW = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 o;
uniform sampler2D s;
uniform vec3 col;
uniform float alpha;
void main() {
  float b = texture(s, uv).g;
  float t = smoothstep(0.16, 0.3, b) * alpha;
  o = vec4(col * t, t);
}`;

function makeProgram(gl: WebGL2RenderingContext, fs: string) {
  const prog = gl.createProgram()!;
  for (const [type, src] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, fs],
  ] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(sh) ?? "shader error");
    }
    gl.attachShader(prog, sh);
  }
  gl.bindAttribLocation(prog, 0, "p");
  gl.linkProgram(prog);
  return prog;
}

export function createGpuEngine(canvas: HTMLCanvasElement): Engine | null {
  const gl = canvas.getContext("webgl2", {
    premultipliedAlpha: true,
    alpha: true,
    antialias: false,
  });
  if (!gl || !gl.getExtension("EXT_color_buffer_float")) return null;

  let sim: WebGLProgram, show: WebGLProgram;
  try {
    sim = makeProgram(gl, SIM);
    show = makeProgram(gl, SHOW);
  } catch {
    return null;
  }

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const U = {
    s: gl.getUniformLocation(sim, "s"),
    px: gl.getUniformLocation(sim, "px"),
    brush: gl.getUniformLocation(sim, "brush"),
    aspect: gl.getUniformLocation(sim, "aspect"),
    fk: gl.getUniformLocation(sim, "fk"),
    ss: gl.getUniformLocation(show, "s"),
    col: gl.getUniformLocation(show, "col"),
    alpha: gl.getUniformLocation(show, "alpha"),
  };

  let W = 0,
    H = 0,
    cur = 0;
  let textures: WebGLTexture[] = [];
  let fbos: WebGLFramebuffer[] = [];

  return {
    setup(w, h, data) {
      W = w;
      H = h;
      textures.forEach((t) => gl.deleteTexture(t));
      fbos.forEach((f) => gl.deleteFramebuffer(f));
      textures = [0, 1].map(() => {
        const t = gl.createTexture()!;
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA16F,
          W,
          H,
          0,
          gl.RGBA,
          gl.FLOAT,
          data,
        );
        return t;
      });
      fbos = textures.map((t) => {
        const f = gl.createFramebuffer()!;
        gl.bindFramebuffer(gl.FRAMEBUFFER, f);
        gl.framebufferTexture2D(
          gl.FRAMEBUFFER,
          gl.COLOR_ATTACHMENT0,
          gl.TEXTURE_2D,
          t,
          0,
        );
        return f;
      });
      cur = 0;
    },
    step(n, brushes, feed, kill) {
      gl.useProgram(sim);
      gl.viewport(0, 0, W, H);
      gl.uniform1i(U.s, 0);
      gl.uniform2f(U.px, 1 / W, 1 / H);
      gl.uniform1f(U.aspect, W / H);
      gl.uniform2f(U.fk, feed, kill);
      gl.activeTexture(gl.TEXTURE0);
      for (let i = 0; i < n; i++) {
        const b = brushes[i];
        gl.uniform3f(U.brush, b ? b[0] : 0, b ? b[1] : 0, b ? b[2] : 0);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbos[1 - cur]);
        gl.bindTexture(gl.TEXTURE_2D, textures[cur]);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        cur = 1 - cur;
      }
    },
    draw(color, alpha) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(show);
      gl.uniform1i(U.ss, 0);
      gl.uniform3f(U.col, color[0], color[1], color[2]);
      gl.uniform1f(U.alpha, alpha);
      gl.bindTexture(gl.TEXTURE_2D, textures[cur]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    dispose() {
      // Don't lose the context: React may reuse this canvas (Strict Mode).
      textures.forEach((t) => gl.deleteTexture(t));
    },
  };
}
