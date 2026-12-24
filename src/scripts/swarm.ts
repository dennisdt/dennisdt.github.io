// 226,481 grains, one for every call Telvana's agents have handled. Nothing is stored per grain:
// the vertex shader works out where each one stands from its number, for whichever stage on the
// page ([data-scene]) has scrolled into view, and flies it there from the stage before.
import { radius, rings } from '../data/agents';
import { calm, hand, moving, swarm } from './state';

const GRAINS = 226_481, JOBS = 2048, FACE = 512, SPARE = 160;
const SCENES = ['day', 'voice', 'face', 'gates', 'calls', 'cash', 'pupils', 'rides', 'choices', 'layers', 'tangle'];

const VERTEX = `#version 300 es
precision highp float;
precision highp int;
uniform vec4 boxes[2]; // middle and half size of the two stages, in CSS pixels
uniform ivec2 scenes;
uniform vec2 view, tilt;
uniform float dpr, blend, time, clock, pick, lit, head, opened, waves;
uniform sampler2D jobs; // row 0: every run of the day, row 1: the sample call
uniform highp usampler2D face;
out float ink;
const float TAU = 6.2831853;

vec3 rnd(int i, int k) {
  uvec3 v = uvec3(i, k, 9) * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return vec3(v) / 4294967295.;
}

// somewhere inside a round bead
vec2 bead(vec3 r) { return vec2(cos(r.z * TAU), sin(r.z * TAU)) * sqrt(r.y); }

// how much ink each of these grains needs for the area they cover together to look this solid
float even(float solid, float grains, float area) { return 1. - pow(1. - solid, area / (grains * 1.56)); }

// Every scene returns x, y, size and ink.
vec4 day(vec4 box, vec3 r, vec3 q) {
  vec4 job = texelFetch(jobs, ivec2(gl_VertexID % ${JOBS}, 0), 0); // radius, hour, bead size, ring
  bool arm = job.y < -2.5, line = job.y < 0.;
  float hour = arm ? clock : line ? (job.y < -1.5 ? 6. + 6. * r.x : 24. * r.x) : job.y;
  float since = mod(clock - hour + 12., 24.) - 12., crest = exp(-since * since * 3.);
  float after = step(0., since) * exp(-since * .7), mine = lit * step(abs(pick - job.w), .5);
  float a = hour / 24. * TAU, flat_ = min(box.w / box.z, 1.), up = sqrt(1. - flat_ * flat_);
  float far = arm ? mix(.47, 1.03, r.x) : job.x;
  vec3 p = vec3(-sin(a) * far, cos(a) * far, crest * .12 + mine * .05);
  p.xy += tilt * .05 * (p.z * 6. + .3);
  float near = 1. / (1. - (p.y * up + p.z * flat_) * .3);
  vec2 at = vec2(p.x, p.y * flat_ - p.z * up) * near * box.z;
  at += line ? (q.xy - .5) * (arm ? 1.7 : 1. + mine) : bead(r) * job.z * clamp(box.z / 280., .55, 1.6) * near * (1. + crest * .7 + mine * .3);
  float light = arm ? .9 : (line ? (job.y < -1.5 ? .45 : .13) : .36) + crest * (line ? .25 : .6) + after * (line ? .12 : .4);
  light = light * mix(.55, 1., p.y * .5 + .5) * (1. - .66 * (lit - mine)) + mine * (line ? .45 : .7);
  return vec4(box.xy + at, 1.25 * near, light);
}

vec4 voice(vec4 box, vec3 r, vec3 q) {
  float cols = floor(box.z / 3.5), col = floor(r.x * cols), t = (col + .5) / cols;
  float say = texelFetch(jobs, ivec2(t * waves, 1), 0).x, y = r.y * 2. - 1.; // above zero the agent, below the caller
  float here = head < 0. ? 0. : exp(-pow((head - t) * 34., 2.));
  float loud = abs(say) * (1. + .05 * sin(time * 2.4 + col * .9) + here * .3 * sin(time * 21. + col * 2.3));
  y = sign(y) * pow(abs(y), 1.25) * (loud * .92 + .008);
  float light = (say > 0. ? .8 : .34) * (head >= 0. && t > head ? .35 : 1.) + here * .3;
  return vec4(box.xy + vec2(((col + .5 + (q.x - .5) * .52) / cols * 2. - 1.) * box.z, y * box.w), 1.25, light);
}

vec4 portrait(vec4 box, vec3 r, vec3 q) {
  vec2 at = vec2(texelFetch(face, ivec2(gl_VertexID % ${FACE}, gl_VertexID / ${FACE}), 0).xy) / 65535. * 2. - 1.;
  vec2 drift = vec2(sin(time * .9 + q.x * TAU), cos(time * .8 + q.y * TAU)) * .7;
  // the middle of the face is nearest, so it follows the pointer furthest
  vec2 p = box.xy + at * box.zw + (r.xy - .5) + drift + tilt * box.z * .1 * max(0., 1. - dot(at, at));
  return vec4(p, 1.15, min(.5, box.z * box.z / 220000.));
}

// Four lanes: runs free, runs and tells someone, waits at a gate, stops at a wall.
vec4 gates(vec4 box, vec3 r, vec3 q) {
  int lane = gl_VertexID % 4;
  float wide = box.z * 2., gate = wide * .62, wall = wide * .3, j = floor(q.z * 26.), size = 6., light = .95, x = 0., y = 0.;
  if (r.x < .16) { // the track
    x = q.x * (lane == 3 ? wall : wide);
    light = lane == 2 && x > gate ? .16 : .5;
    y = (r.y - .5) * 1.1;
  } else if (lane > 1 && r.x < .2) { // the gate, or the wall
    x = (lane == 2 ? gate : wall) + (r.y - .5) * 3.;
    y = (q.y - .5) * 46.;
    if (lane == 2) y += sign(y) * 13. * smoothstep(0., .25, opened) * (1. - smoothstep(2.2, 2.6, opened));
  } else {
    if (lane < 2) {
      x = fract(j / 26. + time * (lane == 0 ? .05 : .042)) * (wide + 40.) - 20.;
      if (lane == 1 && q.x < .3) { y -= smoothstep(.56, .8, x / wide) * 30.; size = 3.4; }
    } else if (lane == 2) {
      float k = mod(j, 13.);
      x = j < 13. ? min(gate - 14. - k * 17., -k * 60. + opened * 420.) : gate - 14. - k * 17. + max(0., opened - k * .07) * 520.;
    } else x = wall - 14. - mod(j, 6.) * 17.;
    if (x < 0. || x > wide) light = 0.;
    vec2 b = bead(r) * size;
    x += b.x; y += b.y;
  }
  return vec4(box.xy + vec2(x - box.z, ((float(lane) + .5) / 2. - 1.) * box.w + y), 1.25, light);
}

// A week of calls by length. From Thursday on, one kind runs long.
vec4 calls(vec4 box, vec3 r, vec3 q) {
  if (q.x < .02) return vec4(box.xy + vec2(q.y * 2. - 1., 1.) * box.zw, 1.25, .5);
  vec3 h = rnd(gl_VertexID % 1300, 3), g = rnd(gl_VertexID % 1300, 4);
  float day = floor(h.x * 5.), hour = (h.y + g.x) * .5, bell = (h.z + g.y + g.z) / 3.;
  bool odd = day > 2.5 && fract(h.x * 5.) < .26;
  float length_ = odd ? .5 + .42 * bell : .05 + .95 * bell * bell;
  vec2 at = vec2((day + .1 + .8 * hour) / 5., 1. - length_) * 2. - 1.;
  float size = clamp(box.z / 130., 1.6, 4.) * (odd ? 1.25 : 1.);
  at = at * box.zw + bead(r) * size;
  at.y += odd ? sin(time * 1.5 + h.z * TAU) * 2.5 : 0.;
  return vec4(box.xy + at, 1.25, odd ? 1. : even(.42, 170., 3.14 * size * size));
}

// Cash in the bank, one column a day, until it falls through the floor.
float bank(float d) { return .8 - .0056 * d + .1 * (1. - 2. * fract(d / 14.)) + .025 * sin(d * 1.7); }
vec4 cash(vec4 box, vec3 r, vec3 q) {
  const float DAYS = 84., FLOOR = .3;
  if (q.x < .02) return vec4(box.xy + vec2(q.y * 2. - 1., 1. - FLOOR * 2.) * box.zw, 1.25, step(.5, fract(q.y * 60.)));
  float d = floor(r.x * DAYS), cell = box.z * 2. / DAYS, held = bank(d);
  float rows = floor(box.w * 2. * held / cell);
  vec2 at = vec2(d + .5, .5 + floor(q.z * rows)) * cell * vec2(1., -1.) + vec2(-box.z, box.w);
  at += bead(r) * cell * .36;
  float solid = d < 28. ? .8 : held < FLOOR ? .999 : .34;
  return vec4(box.xy + at, 1.25, even(solid, 2640. / rows, .41 * cell * cell));
}

// One strand a student, from fall to winter to spring, against the national norm.
vec4 pupils(vec4 box, vec3 r, vec3 q) {
  if (q.x < .02) return vec4(box.xy + vec2(q.y * 2. - 1., 0.) * box.zw, 1.25, step(.5, fract(q.y * 60.)));
  int n = gl_VertexID % 48;
  vec3 h = rnd(n, 5), g = rnd(n, 6);
  float fall = .06 + .5 * (h.x + h.y) * .5, winter = fall + .03 + .3 * h.z * g.y, spring = winter + .02 + .34 * g.x;
  bool dot_ = q.z < .3, low = spring < .5;
  float t = dot_ ? floor(q.z * 9.99) / 2. : r.x;
  float v = t < .5 ? mix(fall, winter, smoothstep(0., 1., t * 2.)) : mix(winter, spring, smoothstep(0., 1., t * 2. - 1.));
  vec2 at = vec2((t * 2. - 1.) * .86, 1. - 2. * v) * box.zw + (dot_ ? bead(r) * 5. : (q.xy - .5) * 1.3);
  float pulse = dot_ ? 0. : exp(-pow((fract(t - time * .09 + g.z) - .5) * 14., 2.));
  return vec4(box.xy + at, 1.25, (low ? (dot_ ? 1. : .5) : (dot_ ? .07 : .07)) + pulse * .3);
}

// A city from above: every ride follows the streets from someone's door to one of seven clinics.
vec2 corner(vec2 k) { return (k + .5 + .32 * sin(k.yx * 0. + k * 5.3)) / 7. - 1.; }
vec4 rides(vec4 box, vec3 r, vec3 q) {
  vec2 p, off = vec2(0.);
  float light = .2;
  if (q.z < .34) { // streets
    p = vec2(r.x * 2. - 1., corner(vec2(floor(q.x * 14.))).x);
    if (r.z < .5) p = p.yx;
  } else {
    int n = gl_VertexID % 80;
    vec3 h = rnd(n, 7), g = rnd(n, 8);
    vec2 to = corner(2. + floor(rnd(int(h.x * 7.), 9).xy * 10.)), from = corner(floor(h.yz * 14.)), way = abs(to - from);
    if (q.z < .42) { p = to; off = bead(vec3(r.x, r.y * .5 + .5, r.z)) * 8.; light = 1.; }
    else {
      float whole = way.x + way.y, trail = q.x < .4 ? 0. : r.x * r.x;
      float s = clamp(fract(g.x + time * .05 * (.7 + .6 * g.y)) * (whole + .5) - trail * .4, 0., whole);
      p = s < way.x ? vec2(from.x + sign(to.x - from.x) * s, from.y) : vec2(to.x, from.y + sign(to.y - from.y) * (s - way.x));
      off = q.x < .4 ? bead(r) * 4.2 : (q.xy - .5) * 2.;
      light = q.x < .4 ? 1. : .8 * (1. - r.x);
    }
  }
  light *= smoothstep(1.02, .9, length(p));
  p = mat2(.88, .47, -.47, .88) * p + tilt * .03;
  float near = 1. / (1. - p.y * .22);
  return vec4(box.xy + vec2(p.x, p.y * .66) * near * box.z + off * near, 1.25, light);
}

// Every option on the table, and every few seconds the one to take.
vec4 choices(vec4 box, vec3 r, vec3 q) {
  int leaf = gl_VertexID % 64, best = int(rnd(int(time / 6.), 12).x * 64.);
  bool dot_ = q.z < .3;
  float s = dot_ ? floor(r.x * 7.) : r.x * 6., k = min(floor(s), 5.), now = fract(time / 6.);
  if (time < .01) now = .8;
  int a = leaf >> (6 - int(k)), b = leaf >> (5 - int(k));
  float ya = (float(a) + .5) / exp2(k) * 2. - 1., yb = (float(b) + .5) / exp2(k + 1.) * 2. - 1.;
  float level = dot_ ? s : k + 1., f = s - k;
  int deep = 6 - int(level);
  bool lit = (leaf >> deep) == (best >> deep) && s < now * 14.;
  float size = 5.5 - level * .5, fade = lit ? 1. - smoothstep(.86, 1., now) : 0.;
  vec2 at = vec2(s / 3. - 1., mix(ya, yb, smoothstep(0., 1., f))) * vec2(.96, 1.) * box.zw;
  at += dot_ ? bead(q.yxy) * size * (1. + fade * .5) : (q.xy - .5) * (1.2 + fade * 1.6);
  float grains = dot_ ? 9700. / exp2(level) : 26400. / exp2(level), area = dot_ ? 3.14 * size * size : box.z / 3. * 1.3;
  return vec4(box.xy + at, 1.25, even(mix(.3, .999, fade), grains, area));
}

// A product in four floors: what people see, the agents, the services and the data.
vec4 layers(vec4 box, vec3 r, vec3 q) {
  float k = float(gl_VertexID % 4), solid = .22, size = 2.6;
  vec2 c = floor(q.xy * 15.), p = c / 7. - 1.;
  if (k < .5) solid = c.y < 2. || (c.y > 3. && c.x < 5.) || (c.y > 3. && c.y < 9. && c.x > 6.) || (c.y > 10. && c.x > 6.) ? .95 : solid;
  else if (k < 1.5) solid = min(min(length(p), length(abs(p) - .62)), 9.) < .3 ? .95 : solid;
  else if (k < 2.5) solid = mod(c.x, 7.) < .5 || mod(c.y, 7.) < .5 ? .95 : solid;
  else solid = mod(c.y, 3.) < 1.5 ? .95 : solid;
  float floor_ = k, light = even(solid, 226., 21.);
  if (q.z < .1 && k < 2.5) { // work moving between the floors
    c = floor(rnd(int(r.x * 26.) + int(k) * 40, 13).xy * 15.);
    p = c / 7. - 1.;
    float go = fract(time * .22 + rnd(int(r.x * 26.), 14).x), way = mod(c.x, 2.) < 1. ? go : 1. - go;
    floor_ = k + way; light = sin(go * 3.14); size = 3.4;
  }
  p = mat2(cos(tilt.x * .5), sin(tilt.x * .5), -sin(tilt.x * .5), cos(tilt.x * .5)) * p;
  float wide = min(box.z * .6, box.w * 1.3);
  vec2 at = vec2((p.x - p.y) * .8, (p.x + p.y) * .19) * wide + vec2(0., (floor_ - 1.5) * .53 * box.w) + bead(vec3(q.z, r.yz)) * size;
  return vec4(box.xy + at, 1.25, light);
}

// Work as we find it on the left, work as the agents run it on the right.
vec4 tangle(vec4 box, vec3 r, vec3 q) {
  int n = gl_VertexID % 24;
  vec3 h = rnd(n, 10), g = rnd(n, 11);
  bool dot_ = q.z < .3;
  float t = dot_ ? fract((floor(r.x * 9.) + h.x) / 9. + time * (.012 + .01 * h.y)) : r.x;
  float mess = 1. - smoothstep(.1, .68, t), w = time * .1;
  vec2 knot = vec2(sin(t * (16. + 14. * h.x) + h.y * TAU + w), .62 * sin(t * (13. + 15. * h.z) + g.x * TAU - w) + .36 * sin(t * (29. + 17. * g.y) + g.z * TAU + w * 2.));
  vec2 p = vec2(t * 2. - 1. + knot.x * .12 * mess, mix((float(n) + .5) / 12. - 1., knot.y, mess));
  return vec4(box.xy + p * box.zw + (dot_ ? bead(r) * 3.8 : (q.xy - .5) * 1.1), 1.25, dot_ ? .95 : .34);
}

vec4 stage(int scene, vec4 box, vec3 r, vec3 q) {
  switch (scene) {
    case 0: return day(box, r, q);
    case 1: return voice(box, r, q);
    case 2: return portrait(box, r, q);
    case 3: return gates(box, r, q);
    case 4: return calls(box, r, q);
    case 5: return cash(box, r, q);
    case 6: return pupils(box, r, q);
    case 7: return rides(box, r, q);
    case 8: return choices(box, r, q);
    case 9: return layers(box, r, q);
  }
  return tangle(box, r, q);
}

void main() {
  vec3 r = rnd(gl_VertexID, 1), q = rnd(gl_VertexID, 2);
  vec4 g = stage(scenes.x, boxes[0], r, q);
  if (blend > 0.) {
    vec4 to = stage(scenes.y, boxes[1], r, q);
    float t = smoothstep(0., 1., blend * 1.7 - q.z * .7), air = 4. * t * (1. - t), far = min(distance(g.xy, to.xy) * .4, 150.);
    g = mix(g, to, t);
    g.xy += air * far * (.2 + .8 * r.z) * vec2(sin(q.x * TAU + t * 5.), cos(q.y * TAU + t * 4.));
    g.w *= 1. - .6 * air;
  }
  gl_Position = vec4(g.xy / view * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
  gl_PointSize = g.z * dpr;
  ink = min(g.w, 1.);
}`;

const FRAGMENT = `#version 300 es
precision mediump float;
uniform vec3 color;
in float ink;
out vec4 o;
void main() { o = vec4(color, 1.) * ink; }`;

/** Every job of the day as beads, shared out so that bigger beads get more grains. */
const runs = () => {
  const rows: number[][] = [];
  rings.forEach((a, i) => {
    const hours = a.every ? Array.from({ length: 1440 / a.every }, (_, k) => (k * a.every!) / 60) : a.at ?? [];
    const size = a.at ? 8 : 1.4 + Math.min(a.every ?? 0, 60) * 0.045;
    for (const h of hours) for (let k = 0; k < (a.at ? 14 : 1); k++) rows.push([radius(i), h, size, i]);
    if (a.mornings) for (let k = 0; k < 16; k++) rows.push([radius(i), -2, 0, i]);
  });
  for (let k = 0; k < 40; k++) rows.push([0, -3, 0, -9]); // the clock's hand
  for (let k = 0; rows.length < JOBS; k++) rows.push([radius(k % rings.length), -1, 0, k % rings.length]);
  return rows.flat();
};

/** Stipples a photo: grains land where it is light, spread evenly along a back-and-forth scan. */
const stipple = async (src: string) => {
  const img = new Image();
  img.src = src;
  await img.decode();
  const S = 420, c = new OffscreenCanvas(S, S), g = c.getContext('2d')!;
  g.drawImage(img, 0, 0, S, S);
  const px = g.getImageData(0, 0, S, S).data, sum = new Float32Array(S * S);
  const at = (i: number) => { const y = Math.floor(i / S), x = i % S; return [y & 1 ? S - 1 - x : x, y]; };
  let total = 0;
  for (let i = 0; i < S * S; i++) {
    const [x, y] = at(i);
    // the red channel leaves the blue backdrop out, and the corners fade
    sum[i] = total += Math.max(0, px[(y * S + x) * 4] / 255 - 0.17) ** 1.25 * Math.min(1, Math.max(0, 1 - Math.hypot(x / S - 0.5, y / S - 0.5) * 2) * 4);
  }
  const out = new Uint16Array(FACE * Math.ceil(GRAINS / FACE) * 2);
  for (let n = 0, i = 0; n < GRAINS; n++) {
    while (sum[i] < ((n + 0.5) / GRAINS) * total) i++;
    const [x, y] = at(i);
    out[n * 2] = ((x + Math.random()) / S) * 65535;
    out[n * 2 + 1] = ((y + Math.random()) / S) * 65535;
  }
  return out;
};

export default (canvas: HTMLCanvasElement) => {
  const gl = canvas.getContext('webgl2', { antialias: false, depth: false, failIfMajorPerformanceCaveat: true, powerPreference: 'high-performance' });
  // without a shader, the pictures waiting in the noscript tag take over
  const flat = () => {
    delete canvas.dataset.live;
    document.head.insertAdjacentHTML('beforeend', document.querySelector('noscript')!.textContent!);
  };
  if (!gl) return flat();
  canvas.addEventListener('webglcontextlost', flat);
  const body = document.body, css = getComputedStyle(body);
  const stages = [...document.querySelectorAll<HTMLElement>('[data-scene]')].map((el) => ({
    el, scene: SCENES.indexOf(el.dataset.scene!), step: el.closest('article')?.querySelector('[data-step]'),
  }));
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    gl.attachShader(program, s);
  }
  gl.linkProgram(program);

  let wide = 0, tall = 0, page = 0, sharp = 2, was = 2, cut = 0, dpr = 1, faceReady = false, waves = 1, drawn = '';
  const at: Record<string, WebGLUniformLocation | null> = {};
  const mouse = { x: -9999, y: -9999, tx: 0, ty: 0 };

  const measure = () => {
    wide = canvas.clientWidth; tall = canvas.clientHeight; page = body.offsetHeight;
    dpr = Math.min(devicePixelRatio, sharp, Math.sqrt(12e6 / (wide * tall)));
    const w = Math.floor(wide * dpr), h = Math.floor(tall * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } // setting them wipes the canvas
    drawn = '';
  };

  const texture = (unit: number, w: number, h: number, inner: number, format: number, type: number, data: ArrayBufferView) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texImage2D(gl.TEXTURE_2D, 0, inner, w, h, 0, format, type, data);
  };

  let time = 0, last = 0, since = 0, frames = 0, pick = -1, lit = 0;
  const frame = (now: number) => {
    if (gl.isContextLost()) return;
    requestAnimationFrame(frame);
    const step = Math.min(now - last, 50), goes = moving();
    // coming back from another tab is not a slow frame
    if (now - last > 500 || !goes) { since = now; frames = 0; }
    last = now;
    // Machines that can't keep up get fewer pixels. If that doesn't help, it's the screen that is slow, and they get them back.
    if (++frames === 50) {
      const took = (now - since) / 50;
      if (cut > 0 && took > cut * 0.75) { sharp = was; cut = -1; measure(); }
      else if (cut >= 0 && took > 24 && dpr > 1) { cut = took; was = sharp; sharp = Math.max(1, dpr * 0.7); measure(); }
      since = now; frames = 0;
    }
    if (goes) {
      time += step / 1000;
      if (mouse.x > -999) {
        mouse.tx += (mouse.x / wide - 0.5 - mouse.tx) * 0.06;
        mouse.ty += (mouse.y / innerHeight - 0.5 - mouse.ty) * 0.06;
      }
    }
    pick = swarm.pick?.ring ?? pick;
    lit += ((swarm.pick ? 1 : 0) - lit) * (calm.matches ? 1 : 0.14);
    if (lit < 0.01) lit = 0;

    const top = scrollY, seen = innerHeight, boxes = stages.map((s) => s.el.getBoundingClientRect());
    let i = 0, blend = 0;
    stages.forEach((s, k) => {
      const b = boxes[k], before = boxes[k - 1];
      if (!before) return;
      // stages that share one spot change over as their text comes up, the others as they scroll into view
      const shared = s.step && Math.abs(b.top - before.top) + Math.abs(b.left - before.left) < 2;
      const risen = shared ? (seen * 0.8 - s.step!.getBoundingClientRect().top) / (seen * 0.45) : (seen - b.top) / Math.min(seen * 0.62, (page - b.top - top) * 0.92);
      if (risen > 0) { i = k; blend = Math.min(risen, 1); }
    });
    if (calm.matches) blend = blend > 0.45 ? 1 : 0;
    const pair = [blend < 1 && i ? i - 1 : i, i], [a, b] = pair.map((k) => stages[k]);
    const live = pair.some((k) => boxes[k].bottom > -SPARE && boxes[k].top < seen + SPARE) && (faceReady || (a.scene !== 2 && b.scene !== 2));
    const y = Math.max(0, Math.min(top - SPARE, page - tall));
    const [from, to] = pair.map((k) => { const r = boxes[k]; return [r.left + r.width / 2, r.top + r.height / 2 + top - y, r.width / 2, r.height / 2] as const; });
    const waiting = swarm.opened && now - swarm.opened < 9000 && now;
    const state = [live, y, blend, from, to, goes && time, waiting, hand(), pick, lit, swarm.head, mouse.tx, css.getPropertyValue('--grain')].join();
    if (state === drawn) return;
    drawn = state;

    canvas.style.transform = `translate3d(0,${y}px,0)`;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (!live) return;
    gl.uniform4fv(at.boxes, [...from, ...to]);
    gl.uniform2i(at.scenes, a.scene, b.scene);
    gl.uniform2f(at.view, wide, tall);
    gl.uniform2f(at.tilt, mouse.tx, mouse.ty);
    gl.uniform3fv(at.color, css.getPropertyValue('--grain').match(/[\d.]+/g)!.slice(0, 3).map((v) => +v / 255));
    const opened = swarm.opened && !calm.matches ? (now - swarm.opened) / 1000 : 60;
    for (const [k, v] of Object.entries({ dpr, blend: a === b ? 0 : blend, time, clock: hand(), pick, lit, head: swarm.head, opened, waves })) gl.uniform1f(at[k], v);
    gl.drawArrays(gl.POINTS, 0, GRAINS);
  };

  const start = () => {
    gl.useProgram(program);
    for (const n of ['boxes', 'scenes', 'view', 'tilt', 'color', 'dpr', 'blend', 'time', 'clock', 'pick', 'lit', 'head', 'opened', 'waves', 'jobs', 'face']) at[n] = gl.getUniformLocation(program, n);
    gl.uniform1i(at.face, 1);
    const loud: number[] = JSON.parse(stages.find((s) => s.el.dataset.wave)?.el.dataset.wave ?? '[0]');
    const table = new Float32Array(JOBS * 8);
    table.set(runs());
    loud.forEach((v, k) => { table[(JOBS + k) * 4] = v / 99; });
    waves = loud.length;
    texture(0, JOBS, 2, gl.RGBA32F, gl.RGBA, gl.FLOAT, table);
    texture(1, 1, 1, gl.RG16UI, gl.RG_INTEGER, gl.UNSIGNED_SHORT, new Uint16Array(2)); // until the photo is in
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    measure();
    new ResizeObserver(measure).observe(body);
    addEventListener('resize', measure);
    addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    const photo = stages.find((s) => s.scene === 2)?.el.dataset.photo;
    if (photo) stipple(photo).then((d) => { texture(1, FACE, d.length / 2 / FACE, gl.RG16UI, gl.RG_INTEGER, gl.UNSIGNED_SHORT, d); faceReady = true; });
    canvas.dataset.live = '';
    requestAnimationFrame(frame);
  };
  // Asking for the result too early would block the page until the shader has compiled.
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  const boot = () => {
    if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) return void setTimeout(boot, 60);
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) start();
    else { console.error(gl.getShaderInfoLog(gl.getAttachedShaders(program)![0]) || gl.getProgramInfoLog(program)); flat(); }
  };
  boot();
};
