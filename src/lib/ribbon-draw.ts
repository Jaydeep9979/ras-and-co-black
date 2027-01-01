/**
 * The moving background: one ribbon of metal that changes shape as the page is read.
 * Every shape is a line through space. The ribbon is swept along it, so any shape can flow into any other.
 * Plain WebGL, no library. This file only draws; ribbon.ts tells it what the page is doing.
 */
type V3 = [number, number, number];
/** A line from t = 0 to 1, and the ribbon's two half-widths. Equal widths make a round tube. */
type Shape = { at: (t: number) => V3; a: number; b: number; tilt: V3; closed?: 1 };

const N = 220, SIDES = 18, TAU = Math.PI * 2;
const { sin, cos, PI, min, max, sqrt, exp } = Math;
/** Much faster than Math.hypot, and this runs thousands of times a frame */
const hypot = (x: number, y: number, z = 0) => sqrt(x * x + y * y + z * z);
const COS = Array.from({ length: SIDES + 1 }, (_, j) => cos((j / SIDES) * TAU)), SIN = COS.map((_, j) => sin((j / SIDES) * TAU));

/** Smooth line through points. */
function through(points: V3[]) {
  return (t: number): V3 => {
    const f = t * (points.length - 1), i = min(points.length - 2, Math.floor(f)), u = f - i;
    const [p, q, r, s] = [points[max(0, i - 1)], points[i], points[i + 1], points[min(points.length - 1, i + 2)]];
    return [0, 1, 2].map((k) => 0.5 * (2 * q[k] + (r[k] - p[k]) * u + (2 * p[k] - 5 * q[k] + 4 * r[k] - s[k]) * u * u + (3 * q[k] - p[k] - 3 * r[k] + s[k]) * u ** 3)) as V3;
  };
}

const shapes: Record<string, Shape> = {
  // The "&" from the firm's name, in one stroke
  amp: {
    at: through([[1.02, -1.02, -0.3], [0.62, -0.55, -0.32], [0.14, 0.02, -0.3], [-0.3, 0.52, -0.2], [-0.43, 0.86, -0.06], [-0.2, 1.15, 0.05], [0.17, 1.13, 0.14], [0.35, 0.84, 0.22], [0.16, 0.48, 0.28], [-0.28, 0.17, 0.28], [-0.7, -0.2, 0.22], [-0.82, -0.63, 0.14], [-0.55, -1, 0.1], [-0.08, -1.08, 0.14], [0.36, -0.84, 0.24], [0.68, -0.4, 0.32], [0.82, 0.08, 0.34]]),
    a: 0.2, b: 0.13, tilt: [-0.25, 0.5, 0.05],
  },
  // A long loose wave
  wave: { at: (t) => [(t - 0.5) * 4.4, sin(t * TAU * 1.35) * 0.55, cos(t * TAU * 1.1) * 0.7], a: 0.46, b: 0.035, tilt: [0.35, -0.3, 0.2] },
  ring: { at: (t) => [cos(t * TAU) * 1.5, sin(t * TAU) * 1.5, sin(t * 2 * TAU) * 0.25], a: 0.09, b: 0.09, tilt: [1.05, 0.2, 0], closed: 1 },
  // Two sides, one line
  "income-tax-gst": { at: (t) => { const u = t * TAU, d = 1 + sin(u) ** 2; return [(1.55 * cos(u)) / d, (1.75 * sin(u) * cos(u)) / d, sin(u) * 0.36]; }, a: 0.19, b: 0.19, tilt: [-0.35, 0.4, 0.1], closed: 1 },
  // A notice, unrolled
  "tax-litigation": { at: (t) => { const r = 0.16 + t * 0.62, u = t * TAU * 2.1; return t < 0.72 ? [cos(u) * r - 0.5, sin(u) * r + 0.1, 0] : (() => { const q = 0.72, k = (t - q) / (1 - q), R = 0.16 + q * 0.62, U = q * TAU * 2.1; const x = cos(U) * R - 0.5, y = sin(U) * R + 0.1; return [x + k * 1.95, y + k * 0.1 - sin(k * PI) * 0.16, 0] as V3; })(); }, a: 0.62, b: 0.022, tilt: [0.45, 0.85, 0.1] },
  // Looked at from every side
  audit: { at: (t) => { const p = 0.1 + t * (PI - 0.2), u = t * TAU * 6; return [sin(p) * cos(u) * 1.12, cos(p) * 1.12, sin(p) * sin(u) * 1.12]; }, a: 0.07, b: 0.07, tilt: [0.5, 0, 0.4] },
  // Two parties, tied together
  "transaction-advisory": { at: (t) => { const u = t * TAU * 2, r = 0.92 + 0.36 * cos(2.5 * u); return [r * cos(u), r * sin(u), 0.42 * sin(2.5 * u)]; }, a: 0.14, b: 0.14, tilt: [-0.5, 0.35, 0], closed: 1 },
  // A spring, going up
  startups: { at: (t) => { const u = t * TAU * 4.2, r = 0.3 + 0.62 * (1 - t) ** 0.8; return [cos(u) * r, t * 2.5 - 1.25, sin(u) * r]; }, a: 0.11, b: 0.11, tilt: [0.3, 0, -0.2] },
  // Ups and downs along the way
  "mutual-funds": { at: (t) => [(t - 0.5) * 3, (t - 0.5) * 1.35 + sin(t * TAU * 2.6) * 0.3 * (1 - t * 0.35), cos(t * TAU * 1.3) * 0.35], a: 0.34, b: 0.04, tilt: [0.25, -0.35, 0] },
};

const VERT = `attribute vec3 p;attribute vec3 n;uniform mat3 R;uniform vec3 at;uniform vec2 view;uniform float s;varying vec3 N,P;
void main(){vec3 q=R*p*s+at;N=R*n;P=vec3(q.xy,q.z);float w=6.-q.z;gl_Position=vec4(q.xy*6./view,(-q.z/8.)*w,w);}`;
const FRAG = `precision highp float;varying vec3 N,P;uniform float time,light;uniform vec2 mouse;
// A soft rectangular lamp, seen in the metal
float lamp(vec3 r,vec3 d,vec2 size,float soft,float roll){d=normalize(d);vec3 x=normalize(cross(vec3(0.,1.,.01),d)),y=cross(d,x);float c=cos(roll),s=sin(roll),k=dot(r,d);if(k<.02)return 0.;
vec2 q=vec2(dot(r,x),dot(r,y))/k;q=abs(mat2(c,s,-s,c)*q);vec2 e=1.-smoothstep(size-soft,size+soft,q);return e.x*e.y;}
void main(){vec3 n=normalize(N),v=normalize(vec3(0.,0.,6.)-P);if(dot(n,v)<0.)n=-n;vec3 r=reflect(-v,n);float a=time*.16;
vec3 c=vec3(.004,.008,.022);
c+=vec3(.50,.62,1.)*lamp(r,vec3(-1.3+mouse.x*.9+sin(a)*.6,.95+mouse.y*.5,.35),vec2(.34,1.5),.3,.5+a*.5)*1.0;
c+=vec3(.16,.30,1.)*lamp(r,vec3(1.5,.3+cos(a*1.3)*.7,-.25),vec2(.5,1.3),.5,-.4)*.95;
c+=vec3(.05,.13,.62)*lamp(r,vec3(sin(a*.8)*1.2,-1.1,.5),vec2(1.5,.5),.7,0.)*.8;
c+=vec3(.8,.87,1.)*lamp(r,vec3(.35+mouse.x*.6,1.5,.15+sin(a*.7)*.3),vec2(1.1,.09),.09,.15)*.75;
float f=pow(1.-max(dot(n,v),0.),4.);c+=vec3(.16,.27,.8)*f*.55;
c+=vec3(.012,.03,.11)*(.5+.5*dot(n,normalize(vec3(-.5,.8,.4))));
c*=mix(.22,1.,smoothstep(-1.7,1.1,P.z))*light;
c=c/(1.+c*.35);c=pow(c,vec3(.62));
// Behind text, highlights stay deep blue so that the words are always readable
float l=dot(pow(c,vec3(2.2)),vec3(.2126,.7152,.0722))+1e-5,top=mix(.062,1.,smoothstep(.85,1.,light));c*=pow(top*(1.-exp(-l/top))/l,.4545);
float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+time)*43758.5453);c+=(g-.5)*.022*min(1.,light*2.)*smoothstep(0.,.1,c.b);
gl_FragColor=vec4(c,1.);}`;

export type Scene = { shape: string; x: number; y: number; size: number; light: number; /** 0 on the landing area, 1 below it, where the ribbon should barely move */ calm: number; /** x, y and size describe a space on the page, and are used exactly */ inStage?: boolean };
/** What the page is doing. `play` is false when the motion is paused or not wanted. */
export type Page = { scene: Scene; w: number; h: number; ratio: number; scroll: number; mx: number; my: number; play: boolean; visible: boolean };

export function createRibbon(canvas: HTMLCanvasElement | OffscreenCanvas, page: Page, ready: (fast: boolean) => void) {
  const options = { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: "low-power" } as const;
  const fast = (canvas as HTMLCanvasElement).getContext("webgl", { ...options, failIfMajorPerformanceCaveat: true }) as WebGLRenderingContext | null;
  // Without a graphics chip the ribbon still changes shape on scroll, but rests in between unless asked to play
  const gl = fast ?? ((canvas as HTMLCanvasElement).getContext("webgl", options) as WebGLRenderingContext | null);
  if (!gl) return;
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const u = Object.fromEntries(["R", "at", "view", "s", "time", "light", "mouse"].map((k) => [k, gl.getUniformLocation(program, k)]));

  // Each point of the surface is a position and a normal
  const data = new Float32Array(N * (SIDES + 1) * 6);
  const index = new Uint16Array((N - 1) * SIDES * 6);
  for (let i = 0, k = 0; i < N - 1; i++) for (let j = 0; j < SIDES; j++) {
    const a = i * (SIDES + 1) + j, b = a + SIDES + 1;
    index.set([a, b, a + 1, a + 1, b, b + 1], k);
    k += 6;
  }
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
  ["p", "n"].forEach((name, i) => {
    const at = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 3, gl.FLOAT, false, 24, i * 12);
  });

  const lines = Object.fromEntries(Object.entries(shapes).map(([name, shape]) => [name, Array.from({ length: N }, (_, i) => shape.at(i / (N - 1)))]));
  let started = false, raf = 0, last = 0, time = 0, w = 1, h = 1, turn = 0, scrolled = page.scroll;
  const mouse = { x: 0, y: 0 };
  const first = page.scene;
  const line = lines[first.shape].map((p) => [...p] as V3);
  const now = { a: shapes[first.shape].a, b: shapes[first.shape].b, x: first.x, y: first.y, size: first.size, light: 0, calm: 0, closed: shapes[first.shape].closed ?? 0, tilt: [...shapes[first.shape].tilt] as V3 };

  function sweep() {
    // Carry a frame along the line without twisting, and lay an oval across it at every step
    let nx = 0, ny = 0, nz = 1, o = 0, length = 0;
    for (let i = 1; i < N; i++) length += hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1], line[i][2] - line[i - 1][2]);
    // Open ends are rounded off over a stretch as long as the ribbon is wide. Loops have no ends.
    const tip = max(4, min(40, (now.a * N) / (length || 1)));
    const loop = now.closed > 0.9, own = 1 - now.closed;
    for (let i = 0; i < N; i++) {
      // The first and last points of a loop are the same place, so they share neighbours
      const p = line[i], q = line[i ? i - 1 : loop ? N - 2 : 0], r = line[i < N - 1 ? i + 1 : loop ? 1 : N - 1];
      let tx = r[0] - q[0], ty = r[1] - q[1], tz = r[2] - q[2];
      const tl = hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
      const d = nx * tx + ny * ty + nz * tz;
      nx -= d * tx; ny -= d * ty; nz -= d * tz;
      const nl = hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
      const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx;
      const end = min(i, N - 1 - i) / tip, open = end < 1 ? sqrt(max(0, 1 - (1 - end) ** 2)) : 1, cap = open + (1 - open) * now.closed;
      const t = (i / (N - 1)) * TAU, breathe = 1 + sin(t * 2 - time * 1.1) * 0.06;
      const a = now.a * cap * breathe, b = now.b * (0.3 + 0.7 * cap) * cap;
      // Ripples that travel along the ribbon
      const lift = sin(t - time * 0.9) * 0.035;
      for (let j = 0; j <= SIDES; j++) {
        const c = COS[j], s = SIN[j];
        data[o++] = p[0] + nx * c * a + bx * s * b + nx * lift * own;
        data[o++] = p[1] + ny * c * a + by * s * b + lift;
        data[o++] = p[2] + nz * c * a + bz * s * b + nz * lift * own;
        const ca = c * b, sb = s * a, m = hypot(ca, sb) || 1;
        data[o++] = (nx * ca + bx * sb) / m;
        data[o++] = (ny * ca + by * sb) / m;
        data[o++] = (nz * ca + bz * sb) / m;
      }
    }
  }

  function draw(dt: number) {
    const scene = page.scene, name = scene.shape, shape = shapes[name];
    const k = !page.play ? 1 : 1 - exp(-dt * (2.4 - 1.1 * scene.calm));
    now.calm += (scene.calm - now.calm) * k;
    const lively = 1 - now.calm, swing = 0.18 + 0.82 * lively;
    const goal = lines[name];
    for (let i = 0; i < N; i++) for (let c = 0; c < 3; c++) line[i][c] += (goal[i][c] - line[i][c]) * k;
    for (const key of ["a", "b"] as const) now[key] += (shape[key] - now[key]) * k;
    const narrow = w < h, vy = 1.75, vx = (vy * w) / h;
    const goalAt = scene.inStage
      ? { x: scene.x * vx, y: scene.y * vy, size: scene.size * vy * 2, light: scene.light }
      : narrow
        ? { x: scene.x * vx * 0.35, y: (scene.y + 0.18) * vy, size: scene.size * max(0.62, min(1, vx * 0.95)), light: min(scene.light, 0.84) }
        : { x: scene.x * vx, y: scene.y * vy, size: scene.size, light: scene.light };
    for (const key of ["x", "y", "size"] as const) now[key] += (goalAt[key] - now[key]) * (started ? k : 1);
    started = true;
    // Dims quickly, brightens slowly
    now.light += (goalAt.light - now.light) * (goalAt.light < now.light ? min(1, k * 3) : k);
    now.closed += ((shape.closed ?? 0) - now.closed) * k;
    shape.tilt.forEach((v, i) => { now.tilt[i] += (v - now.tilt[i]) * k; });
    mouse.x += (page.mx - mouse.x) * min(1, dt * 3);
    mouse.y += (page.my - mouse.y) * min(1, dt * 3);
    // Scrolling turns the ribbon too
    turn += (page.scroll - scrolled) * 0.0011 * lively;
    scrolled = page.scroll;
    turn *= exp(-dt * 0.9);

    sweep();
    gl!.bufferSubData(gl!.ARRAY_BUFFER, 0, data);
    const ax = now.tilt[0] + sin(time * 0.31) * 0.16 * swing - mouse.y * 0.22 * lively;
    const ay = now.tilt[1] + sin(time * 0.23) * 0.42 * swing + mouse.x * 0.38 * lively + turn;
    const az = now.tilt[2] + sin(time * 0.19) * 0.08 * swing;
    const [cx, sx, cy, sy, cz, sz] = [cos(ax), sin(ax), cos(ay), sin(ay), cos(az), sin(az)];
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.clearColor(0, 0, 0, 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
    gl!.uniformMatrix3fv(u.R, false, [cz * cy, sz * cy, -sy, cz * sy * sx - sz * cx, sz * sy * sx + cz * cx, cy * sx, cz * sy * cx + sz * sx, sz * sy * cx - cz * sx, cy * cx]);
    const scrolledAway = (min(page.scroll, h * 1.2) / h) * 2 * vy * lively;
    gl!.uniform3f(u.at, now.x, now.y + scrolledAway, 0);
    gl!.uniform2f(u.view, vx, vy);
    gl!.uniform1f(u.s, now.size);
    gl!.uniform1f(u.time, time);
    gl!.uniform1f(u.light, now.light);
    gl!.uniform2f(u.mouse, mouse.x * lively, -mouse.y * lively);
    gl!.drawElements(gl!.TRIANGLES, index.length, gl!.UNSIGNED_SHORT, 0);
  }

  // Sharpness steps down on devices that cannot keep up
  let sharp = 1.5, slow = 0, counted = 0;
  function resize() {
    const ratio = min(page.ratio, sharp);
    w = page.w; h = page.h;
    canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio);
  }
  function frame(t: number) {
    raf = 0;
    const gap = t - last, dt = min(0.05, gap / 1000 || 0.016);
    last = t;
    if (page.play && gap < 250 && sharp > 0.75) {
      slow += gap;
      if (++counted === 40) { if (slow / 40 > 21) { sharp = max(0.75, min(sharp, page.ratio) - 0.25); resize(); } slow = counted = 0; }
    }
    if (page.play) time += dt * (1 - 0.55 * now.calm);
    draw(dt);
    if (page.play && page.visible) raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (!raf && page.visible) raf = requestAnimationFrame(frame); };
  resize();
  ready(!!fast);
  wake();
  return (change: Partial<Page>) => {
    Object.assign(page, change);
    if (change.w) resize();
    wake();
  };
}
