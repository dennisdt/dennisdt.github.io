// A live water channel. The heading and copy sit in the stream as porous bodies, a rake
// of dye ports runs along the top edge, and the pointer is a dye probe.
//
// Velocity: semi-Lagrangian advection plus a Jacobi pressure projection on a coarse grid.
// Dye: no pigment is smeared. Each cell remembers how far sideways its water has drifted
// since it entered the channel, and how long ago that was. The picture is drawn from those
// two numbers, so it stays sharp at any resolution.

const VERT = `#version 300 es
out vec2 uv;
void main() {
  uv = vec2(gl_VertexID << 1 & 2, gl_VertexID & 2);
  gl_Position = vec4(uv * 2. - 1., 0., 1.);
}`;

const HEAD = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 uv;
out vec4 o;
uniform sampler2D U, P, D, M;
uniform vec2 S, h, ptr, push;
uniform float dt, V, T, pitch, probe, radius;
uniform vec3 ink, dyeA, dyeB, dyeC;
`;

// an undisturbed stream, as if the bodies had just been lowered in
const REST = `
void main() { o = V < 0. ? vec4(0, V, 0, 1) : vec4(0, (1. - uv.y) * S.y / V, 0, 0); }`;

const ADVECT = `
void main() {
  vec2 mid = uv - .5 * dt * texture(U, uv).xy / S;
  vec2 u = texture(U, uv - dt * texture(U, mid).xy / S).xy;
  // the pointer adds a divergence-free vortex pair, so the push stays local
  vec2 r = (uv - ptr) * S;
  float q = 1. / (radius * radius);
  u += dt * 7. * exp(-dot(r, r) * q) * (push + 2. * q * (push.x * r.y - push.y * r.x) * vec2(-r.y, r.x));
  if (uv.y > 1. - 2. * h.y) u = vec2(0, -V);
  if (uv.x < h.x || uv.x > 1. - h.x) u.x = 0.;
  o = vec4(u * exp(-14. * dt * texture(M, uv).a), 0, 1);
}`;

const DIVERGE = `
void main() {
  float l = texture(U, uv - vec2(h.x, 0)).x, r = texture(U, uv + vec2(h.x, 0)).x;
  float b = texture(U, uv - vec2(0, h.y)).y, t = texture(U, uv + vec2(0, h.y)).y;
  o = vec4(.5 * (r - l + t - b), 0, 0, 1);
}`;

// closed at the sides and inlet, open at the bottom
const AT = `
float at(float x, float y) { vec2 p = uv + h * vec2(x, y); return p.y < 0. ? 0. : texture(P, p).r; }`;

const JACOBI = AT + `
void main() { o = vec4((at(1., 0.) + at(-1., 0.) + at(0., 1.) + at(0., -1.) - texture(D, uv).r) * .25, 0, 0, 1); }`;

const PROJECT = AT + `
void main() { o = vec4(texture(U, uv).xy - .5 * vec2(at(1., 0.) - at(-1., 0.), at(0., 1.) - at(0., -1.)), 0, 1); }`;

// r: sideways drift in px, g: age in s, b and a: dye from the probe
const CARRY = `
void main() {
  vec2 mid = uv - .5 * dt * texture(U, uv).xy / S;
  vec2 back = uv - dt * texture(U, mid).xy / S;
  vec4 d = texture(D, back) + vec4((back.x - uv.x) * S.x, dt, 0, 0);
  if (uv.y > 1. - h.y) d = vec4(0);
  float drop = smoothstep(1.3, .7, length((uv - ptr) * S) / (radius * .2));
  if (probe > 0.) d.b = max(d.b, drop);
  if (probe < 0.) d.a = max(d.a, drop);
  o = d;
}`;

const DRAW = `
float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
vec4 cubic(vec2 p) {
  vec2 n = vec2(textureSize(D, 0));
  p = p * n - .5;
  vec2 f = fract(p); p -= f;
  vec2 a = 1. - f, w0 = a * a * a / 6., w1 = (4. - 6. * f * f + 3. * f * f * f) / 6., w3 = f * f * f / 6., w2 = 1. - w0 - w1 - w3;
  vec2 g0 = w0 + w1, g1 = w2 + w3, h0 = (p - .5 + w1 / g0) / n, h1 = (p + 1.5 + w3 / g1) / n;
  return g0.y * (g0.x * texture(D, h0) + g1.x * texture(D, vec2(h1.x, h0.y)))
       + g1.y * (g0.x * texture(D, vec2(h0.x, h1.y)) + g1.x * texture(D, h1));
}
float wave(float t) { float i = floor(t); t -= i; return mix(hash(i), hash(i + 1.), t * t * (3. - 2. * t)); }
// dye bleeding from every sixth port, swelling and tapering with time
vec4 dye(float k, float s, float w) {
  float n = floor(k / 6. + .5), pick = hash(n + .3), size = 2.9 * smoothstep(.46, .95, wave(s * .3 + hash(n) * 90.));
  vec3 c = pick < .44 ? dyeC : pick < .86 ? dyeA : dyeB;
  return vec4(c, 1) * clamp((size - abs(k - n * 6.)) / w + .5, 0., 1.) * step(.03, size);
}
vec4 over(vec4 a, vec4 b) { return a + b * (1. - a.a); }
void main() {
  vec4 d = cubic(uv);
  float k = (uv.x * S.x + d.r) / pitch, w = max(fwidth(k), 1e-4);
  float e = floor(k + .5), px = abs(k - e) / w, fade = smoothstep(32., 18., d.g);
  vec4 c = dye(k, T - d.g, w) * fade;
  vec2 q = d.ba, qw = max(fwidth(q), .004);
  q = smoothstep(.5 - qw, .5 + qw, q);
  c = over(vec4(dyeB, 1) * q.y, c);
  c = over(vec4(dyeA, 1) * q.x, c);
  float heavy = step(.88, hash(e + .5));
  float line = mix(smoothstep(1.1 + heavy, .1 + heavy, px), .35, smoothstep(.3, .9, w));
  o = over(vec4(ink, 1) * line * (.38 + .5 * heavy) * fade, c);
}`;

type Target = { tex: WebGLTexture; fbo: WebGLFramebuffer; w: number; h: number };
const UNIFORMS = ['U', 'P', 'D', 'M', 'S', 'h', 'ptr', 'push', 'dt', 'V', 'T', 'pitch', 'probe', 'radius', 'ink', 'dyeA', 'dyeB', 'dyeC'];
const PALETTE = { ink: '--ink', dyeA: '--cobalt', dyeB: '--glow', dyeC: '--sky' };
const SPEED = 50, RADIUS = 46, STEP = 1 / 60;
const clamp = (v: number, m = 420) => Math.max(-m, Math.min(m, v));

export default function flow(tank: HTMLElement) {
  const canvas = tank.querySelector('canvas')!;
  const button = tank.querySelector('button')!;
  // Software rendering is refused here: a machine without a GPU keeps the still water drawn in CSS.
  const gl = canvas.getContext('webgl2', { antialias: false, depth: false, failIfMajorPerformanceCaveat: true })!;
  if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) return;

  const program = (src: string) => {
    const p = gl.createProgram()!;
    for (const [type, code] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, HEAD + src]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, code);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    return { p, at: {} as Record<string, WebGLUniformLocation | null> };
  };
  const programs = [REST, ADVECT, DIVERGE, JACOBI, PROJECT, CARRY, DRAW].map(program);
  const [rest, advect, diverge, jacobi, project, carry, draw] = programs;

  const texture = () => {
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    return tex;
  };
  const target = (w: number, h: number): Target => {
    const tex = texture(), fbo = gl.createFramebuffer()!;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    return { tex, fbo, w, h };
  };

  const mask = texture();
  const ptr = { x: -999, y: -999, vx: 0, vy: 0, dye: 0, side: 1 };
  let W = 0, H = 0, T = 0, pitch = 16, scale = 1;
  let u: Target[] = [], p: Target[] = [], d: Target[] = [], div: Target;
  let colors: Record<string, number[]> = {};

  const run = (prog: typeof rest, out: Target | null, tex: Partial<Record<'U' | 'P' | 'D', Target>>, num: Record<string, number | number[]> = {}) => {
    gl.useProgram(prog.p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, out?.fbo ?? null);
    gl.viewport(0, 0, out?.w ?? canvas.width, out?.h ?? canvas.height);
    [tex.U, tex.P, tex.D, { tex: mask }].forEach((t, i) => {
      if (!t) return;
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, t.tex);
      gl.uniform1i(prog.at['UPDM'[i]], i);
    });
    const all = { S: [W, H], h: [1 / u[0].w, 1 / u[0].h], ...num };
    for (const [n, v] of Object.entries(all)) {
      const at = prog.at[n];
      if (typeof v === 'number') gl.uniform1f(at, v);
      else if (v.length === 2) gl.uniform2fv(at, v);
      else gl.uniform3fv(at, v);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  // Rasterise every [data-body] into the drag mask: real glyphs for the heading, boxes for the rest.
  const raster = (w: number, h: number) => {
    const c = document.createElement('canvas'), x = c.getContext('2d')!, o = tank.getBoundingClientRect();
    c.width = w; c.height = h;
    x.scale(w / W, h / H);
    tank.querySelectorAll<HTMLElement>('[data-body]').forEach((el) => {
      const cs = getComputedStyle(el), text = el.firstChild, b = el.getBoundingClientRect();
      if (el.dataset.body !== 'glyphs' || !(text instanceof Text)) {
        x.beginPath();
        x.roundRect(b.left - o.left, b.top - o.top, b.width, b.height, parseFloat(cs.borderRadius) || 0);
        return x.fill();
      }
      const r = document.createRange();
      x.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      [...text.data].forEach((ch, i) => {
        r.setStart(text, i);
        r.setEnd(text, i + 1);
        const g = r.getBoundingClientRect();
        x.fillText(ch, g.left - o.left, g.top - o.top + x.measureText(ch).fontBoundingBoxAscent);
      });
    });
    gl.bindTexture(gl.TEXTURE_2D, mask);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  };

  const fill = () => {
    W = tank.clientWidth; H = tank.clientHeight;
    pitch = parseFloat(getComputedStyle(tank).getPropertyValue('--pitch'));
    const ratio = scale * Math.min(devicePixelRatio, Math.sqrt(5.6e6 / (W * H)));
    canvas.width = Math.round(W * ratio);
    canvas.height = Math.round(H * ratio);
    const cell = Math.max(W < 700 ? 2.2 : 3.6, Math.sqrt(W * H / 1.1e5)) / scale;
    const w = Math.round(W / cell), h = Math.round(H / cell);
    [...u, ...p, ...d, div].forEach((t) => { if (t) { gl.deleteTexture(t.tex); gl.deleteFramebuffer(t.fbo); } });
    [u, p] = [0, 1].map(() => [target(w, h), target(w, h)]);
    d = [target(w * 2, h * 2), target(w * 2, h * 2)];
    div = target(w, h);
    raster(w * 2, h * 2);
    run(rest, u[0], {}, { V: -SPEED });
    run(rest, d[0], {}, { V: SPEED });
    T = 6;
  };

  const step = () => {
    const at = { ptr: [ptr.x / W, 1 - ptr.y / H], radius: RADIUS, dt: STEP };
    T += STEP;
    run(advect, u[1], { U: u[0] }, { ...at, push: [ptr.vx, -ptr.vy], V: SPEED }); u.reverse();
    run(diverge, div, { U: u[0] });
    for (let i = 0; i < 28; i++) { run(jacobi, p[1], { P: p[0], D: div }); p.reverse(); }
    run(project, u[1], { U: u[0], P: p[0] }); u.reverse();
    run(carry, d[1], { U: u[0], D: d[0] }, { ...at, probe: ptr.dye }); d.reverse();
    ptr.vx *= .86; ptr.vy *= .86;
  };

  const palette = () => {
    const swatch = tank.appendChild(document.createElement('i'));
    colors = Object.fromEntries(Object.entries(PALETTE).map(([n, v]) => {
      swatch.style.color = `var(${v})`;
      return [n, getComputedStyle(swatch).color.match(/[\d.]+/g)!.slice(0, 3).map((c) => +c / 255)];
    }));
    swatch.remove();
  };
  const paint = () => { palette(); run(draw, null, { D: d[0] }, { T, pitch, ...colors }); };

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0, last = 0, bank = 0, frames = 0, since = 0, seen = true, paused = still.matches;

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    // coming back from another tab is not a slow frame
    if (now - last > 500) { since = now; frames = 0; }
    bank = Math.min(bank + (now - last) / 1000, STEP * 2);
    last = now;
    if (bank < STEP * .98) return;
    for (; bank >= STEP * .98; bank -= STEP) step();
    paint();
    // Too slow: halve the resolution once, then settle for a still frame.
    frames++;
    if (now - since < 2500) return;
    const fps = frames / (now - since) * 1000;
    frames = 0; since = now;
    if (fps < 26) { if (scale === 1) { scale = .55; fill(); } else { paused = true; sync(); } }
  };
  const sync = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    button.textContent = paused ? 'Play' : 'Pause';
    button.ariaLabel = `${button.textContent} the water`;
    if (seen && !paused) {
      last = since = performance.now();
      frames = 0;
      raf = requestAnimationFrame(loop);
    }
  };

  const start = () => {
    fill();
    // With reduced motion, run ahead and show one developed frame.
    if (paused) for (let i = 0; i < 420; i++) step();
    paint();
    tank.dataset.live = '';
    sync();
  };

  tank.addEventListener('pointermove', (e) => {
    const o = tank.getBoundingClientRect(), x = e.clientX - o.left, y = e.clientY - o.top;
    if (ptr.dye) { ptr.vx = clamp(ptr.vx + (x - ptr.x) * 8); ptr.vy = clamp(ptr.vy + (y - ptr.y) * 8); }
    ptr.dye = ptr.side; ptr.x = x; ptr.y = y;
  });
  tank.addEventListener('pointerleave', () => { ptr.dye = 0; ptr.side *= -1; });
  tank.addEventListener('pointerdown', () => { ptr.side *= -1; });
  button.addEventListener('click', () => { paused = !paused; sync(); });
  canvas.addEventListener('webglcontextlost', () => { paused = true; sync(); delete tank.dataset.live; });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (tank.dataset.live === '') sync(); }).observe(tank);
  // A lamp change repaints a paused tank for as long as the colours are in transition.
  document.addEventListener('transitionrun', (e) => {
    if (e.target !== document.documentElement || raf) return;
    const until = performance.now() + 700, tint = () => { paint(); if (performance.now() < until && !raf) requestAnimationFrame(tint); };
    tint();
  }, { once: false });
  let size = 0;
  new ResizeObserver(() => {
    if (tank.dataset.live !== '' || (tank.clientWidth === W && tank.clientHeight === H)) return;
    clearTimeout(size);
    size = window.setTimeout(start, 200);
  }).observe(tank);

  // Shaders compile in the background. Asking for a uniform before they finish would block the page.
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  const boot = () => {
    if (parallel && !programs.every(({ p }) => gl.getProgramParameter(p, parallel.COMPLETION_STATUS_KHR))) return void setTimeout(boot, 60);
    for (const { p, at } of programs) for (const n of UNIFORMS) at[n] = gl.getUniformLocation(p, n);
    start();
  };
  document.fonts.ready.then(boot);
  if (import.meta.env.DEV) Object.assign(window, { __flow: { step, paint, halt: () => { paused = true; sync(); }, time: () => T, check: () => programs.map(({ p }) => gl.getProgramInfoLog(p)).join('') } });
}
