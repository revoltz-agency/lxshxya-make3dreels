import * as T from "../../../references/source/node_modules/three/build/three.module.js";
import { drawChar, setLook } from "../../../references/source/src/draw";
import { EXPLORER } from "../../../references/source/src/chars";
import {
  createParticleEmitter,
  createPostPipeline,
  getExpressionPose,
  loadHdriEnv,
  loadNormalizedAsset,
  loadPbrSet,
  pbrMaterial,
} from "../../assets/lib/index";
import timing from "./timing.json";

setLook("locked");

const W = 720;
const H = 1280;
const FPS = 30;
const PI = Math.PI;
const sin = Math.sin;
const cos = Math.cos;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const smooth = (x: number) => {
  const c = clamp(x);
  return c * c * (3 - 2 * c);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
const easeInOut = smooth;
const easeBack = (x: number) => {
  const c = clamp(x);
  const s = 1.70158;
  const c3 = c - 1;
  return 1 + (s + 1) * c3 * c3 * c3 + s * c3 * c3;
};
const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

interface WordTok {
  w: string;
  s: number;
  e: number;
  line: string;
}
interface Shot {
  id: string;
  start: number;
  end: number;
}
interface Beat {
  tokens: { text: string; hl: boolean }[];
  s: number;
  e: number;
}

const SHOTS = (timing as any).shots as Shot[];
const TOTAL_DUR = (timing as any).duration as number;
const RAW_WORDS = (timing as any).words as WordTok[];
const SHOT: Record<string, Shot> = {};
SHOTS.forEach((s) => (SHOT[s.id] = s));
const SID = SHOTS.map((s) => s.id);

const CLEAN = (w: string) =>
  w.toUpperCase().replace(/^["'\u201c\u201d\u2018\u2019]+|[.,!?;:"'\u201c\u201d\u2018\u2019]+$/g, "").trim();

const HL = new Set([
  "DO", "NOT", "OPEN", "DEEPEST", "HOLE", "EVEREST", "TALL",
  "22", "YEARS", "12", "KILOMETRES", "350", "DEGREES", "HEAT",
  "ROCK", "PLASTIC", "DRILL", "BROKE", "SEALED", "FOREVER",
  "WOULD", "COMMENT", "PACK", "SETUP",
]);

function buildBeats(raw: WordTok[]): Beat[] {
  // 1) split each line into <=4-word chunks, breaking at punctuation when sensible
  const chunks: WordTok[][] = [];
  let i = 0;
  while (i < raw.length) {
    const line = raw[i].line;
    const lineTok: WordTok[] = [];
    while (i < raw.length && raw[i].line === line) {
      lineTok.push(raw[i]);
      i++;
    }
    let pos = 0;
    while (pos < lineTok.length) {
      let take = 0;
      while (take < 4 && pos + take < lineTok.length) {
        const tok = lineTok[pos + take];
        take++;
        const rem = lineTok.length - (pos + take);
        const punct = /[.?!,]$/.test(tok.w);
        if (punct) {
          if (rem === 0) break;
          if (rem === 1 && take < 4 && !/[.?!]$/.test(tok.w)) continue;
          if (take >= 2) break;
        }
        if (take === 4) break;
      }
      chunks.push(lineTok.slice(pos, pos + take));
      pos += take;
    }
  }
  // 2) repair 1-word chunks by borrowing from a neighbour
  for (let k = 0; k < chunks.length; k++) {
    const c = chunks[k];
    const sameAsNext = k + 1 < chunks.length && chunks[k + 1].length && chunks[k + 1][0].line === c[0].line;
    const sameAsPrev = k - 1 >= 0 && chunks[k - 1].length && chunks[k - 1][0].line === c[0].line;
    if (c.length === 1) {
      if (sameAsPrev && chunks[k - 1].length > 2) {
        c.unshift(chunks[k - 1].pop()!);
      } else if (sameAsNext && chunks[k + 1].length > 2) {
        c.push(chunks[k + 1].shift()!);
      } else if (sameAsPrev) {
        chunks[k - 1].push(...c);
        chunks[k] = [];
      } else if (sameAsNext) {
        chunks[k + 1].unshift(...c);
        chunks[k] = [];
      }
    }
  }
  const beats: Beat[] = [];
  for (const ch of chunks) {
    if (!ch.length) continue;
    const tokens = ch
      .map((x) => {
        const up = CLEAN(x.w);
        return { text: up, hl: HL.has(up) };
      })
      .filter((t) => t.text.length > 0);
    if (tokens.length) beats.push({ tokens, s: ch[0].s, e: ch[ch.length - 1].e });
  }
  // final guard: never more than 4 words on screen
  const out: Beat[] = [];
  for (const b of beats) {
    if (b.tokens.length <= 4) out.push(b);
    else {
      out.push({ tokens: b.tokens.slice(0, 3), s: b.s, e: (b.s + b.e) / 2 });
      out.push({ tokens: b.tokens.slice(3), s: (b.s + b.e) / 2, e: b.e });
    }
  }
  return out;
}

const BEATS = buildBeats(RAW_WORDS);

function wordTime(word: string, line?: string): number {
  const u = word.toUpperCase();
  for (const w of RAW_WORDS) {
    if (CLEAN(w.w) === u && (!line || w.line === line)) return w.s;
  }
  return -1;
}

// ---------------------------------------------------------------- renderer --
const glCanvas = document.createElement("canvas");
glCanvas.width = W;
glCanvas.height = H;
const renderer = new T.WebGLRenderer({
  canvas: glCanvas,
  antialias: true,
  preserveDrawingBuffer: true,
  powerPreference: "high-performance",
});
renderer.setSize(W, H, false);
renderer.setPixelRatio(1);
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = T.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;

const outCanvas = document.createElement("canvas");
outCanvas.width = W;
outCanvas.height = H;
outCanvas.style.width = "360px";
outCanvas.style.height = "640px";
(document.querySelector("main") ?? document.body).appendChild(outCanvas);
const ctx = outCanvas.getContext("2d")!;

// Dedicated offscreen canvas isolates drawChar's clip/multiply internals
const charCanvas = document.createElement("canvas");
charCanvas.width = 320;
charCanvas.height = 480;
const charCtx = charCanvas.getContext("2d")!;

function drawExplorer(sx: number, sy: number, scale: number, pose: Record<string, unknown>, flip = 1) {
  charCtx.clearRect(0, 0, charCanvas.width, charCanvas.height);
  charCtx.save();
  charCtx.translate(32, 32);
  drawChar(charCtx, { ...(EXPLORER as any), ...pose } as any);
  charCtx.restore();
  // soft shadow halo behind the character to seat it in the frame
  const hg = ctx.createRadialGradient(sx, sy - 150 * scale, 20, sx, sy - 150 * scale, 240 * scale);
  hg.addColorStop(0, "rgba(4,6,10,0.34)");
  hg.addColorStop(1, "rgba(4,6,10,0)");
  ctx.fillStyle = hg;
  ctx.fillRect(sx - 260 * scale, sy - 420 * scale, 520 * scale, 520 * scale);
  ctx.save();
  ctx.translate(sx, sy);
  ctx.scale(scale * flip, scale);
  ctx.drawImage(charCanvas, -160, -505);
  ctx.restore();
}

function projectScreen(cam: T.PerspectiveCamera, x: number, y: number, z: number) {
  const p = new T.Vector3(x, y, z).project(cam);
  return {
    x: (p.x + 1) * W * 0.5,
    y: (1 - p.y) * H * 0.5,
    ok: p.z >= -1 && p.z <= 1,
  };
}

// --------------------------------------------------------------- geometry ---
function mk(parent: any, geo: any, mat: any, x = 0, y = 0, z = 0, shadow = true) {
  const m = new T.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = shadow;
  m.receiveShadow = shadow;
  if (parent) parent.add(m);
  return m;
}
function boxM(parent: any, w: number, h: number, d: number, mat: any, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) {
  const m = mk(parent, new T.BoxGeometry(w, h, d), mat, x, y, z);
  m.rotation.set(rx, ry, rz);
  return m;
}
function cylM(parent: any, rt: number, rb: number, h: number, seg: number, mat: any, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) {
  const m = mk(parent, new T.CylinderGeometry(rt, rb, h, seg), mat, x, y, z);
  m.rotation.set(rx, ry, rz);
  return m;
}
function sphM(parent: any, r: number, mat: any, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) {
  const m = mk(parent, new T.SphereGeometry(r, 18, 12), mat, x, y, z);
  m.scale.set(sx, sy, sz);
  return m;
}
function torusM(parent: any, r: number, tube: number, mat: any, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, arc = PI * 2, radial = 10, tubular = 48) {
  const m = mk(parent, new T.TorusGeometry(r, tube, radial, tubular, arc), mat, x, y, z);
  m.rotation.set(rx, ry, rz);
  return m;
}
function strut(parent: any, a: T.Vector3, b: T.Vector3, radius: number, mat: any, seg = 8) {
  const va = new T.Vector3(...(a as any));
  const vb = new T.Vector3(...(b as any));
  const dir = vb.clone().sub(va);
  const len = dir.length();
  const m = mk(parent, new T.CylinderGeometry(radius, radius, len, seg), mat, (va.x + vb.x) / 2, (va.y + vb.y) / 2, (va.z + vb.z) / 2);
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize());
  return m;
}
function placeModel(parent: any, model: any, x: number, y: number, z: number, scale: number, ry = 0, rx = 0, rz = 0) {
  const c = model.clone(true);
  c.position.set(x, y, z);
  c.scale.setScalar(scale);
  c.rotation.set(rx, ry, rz);
  parent.add(c);
  return c;
}

function makeSnow(count: number, box: [number, number, number], center: [number, number, number], size = 0.085, color = 0xffffff, opacity = 0.85) {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    seeds[i * 3] = hash(i * 3.1 + 1);
    seeds[i * 3 + 1] = hash(i * 7.7 + 2);
    seeds[i * 3 + 2] = hash(i * 11.3 + 3);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.BufferAttribute(positions, 3));
  // round soft sprite
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(32, 32, 1, 32, 32, 30);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.5, "rgba(255,255,255,0.65)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  const tex = new T.CanvasTexture(c);
  const mat = new T.PointsMaterial({ map: tex, color, size, transparent: true, opacity, depthWrite: false, blending: T.NormalBlending, sizeAttenuation: true });
  const pts = new T.Points(geo, mat);
  pts.frustumCulled = false;
  const update = (t: number, drift = 1.0) => {
    const pos = geo.attributes.position as T.BufferAttribute;
    for (let i = 0; i < count; i++) {
      const sx = seeds[i * 3];
      const sy = seeds[i * 3 + 1];
      const sz = seeds[i * 3 + 2];
      const fall = (sy + t * (0.055 + 0.035 * sx)) % 1;
      const x = center[0] + (sx - 0.5) * box[0] + sin(t * 0.7 + i) * 0.25 * drift;
      const y = center[1] + box[1] * (0.5 - fall);
      const z = center[2] + (sz - 0.5) * box[2] + cos(t * 0.5 + i * 1.7) * 0.2 * drift;
      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
  };
  return { points: pts, update };
}

// --------------------------------------------------------------- textures ---
function makeSignTexture(title: string, sub: string, accent = "#f5c542") {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const g = c.getContext("2d")!;
  g.fillStyle = "#22262a";
  g.fillRect(0, 0, 1024, 512);
  // worn metal streaks
  for (let i = 0; i < 160; i++) {
    g.fillStyle = `rgba(${150 + Math.floor(hash(i) * 60)},${140 + Math.floor(hash(i + 9) * 50)},${125 + Math.floor(hash(i + 3) * 40)},${0.04 + hash(i + 5) * 0.08})`;
    g.fillRect(hash(i * 2.1) * 1024, hash(i * 3.3) * 512, 30 + hash(i * 5) * 180, 2 + hash(i * 7) * 6);
  }
  g.strokeStyle = accent;
  g.lineWidth = 16;
  g.strokeRect(26, 26, 972, 460);
  g.fillStyle = accent;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = "900 160px Impact, 'Arial Black', sans-serif";
  g.fillText(title, 512, 205);
  g.fillStyle = "#f3ede2";
  g.font = "900 86px Impact, 'Arial Black', sans-serif";
  g.fillText(sub, 512, 378);
  // rivets
  for (const [x, y] of [[64, 64], [960, 64], [64, 448], [960, 448]]) {
    g.fillStyle = "#0f1114";
    g.beginPath();
    g.arc(x, y, 15, 0, PI * 2);
    g.fill();
    g.fillStyle = "#8f979f";
    g.beginPath();
    g.arc(x - 3, y - 3, 7, 0, PI * 2);
    g.fill();
  }
  // rust blotches
  for (let i = 0; i < 26; i++) {
    const gr = g.createRadialGradient(hash(i * 1.3) * 1024, hash(i * 2.7) * 512, 2, hash(i * 1.3) * 1024, hash(i * 2.7) * 512, 40 + hash(i + 4) * 80);
    gr.addColorStop(0, "rgba(110,55,25,0.32)");
    gr.addColorStop(1, "rgba(110,55,25,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 1024, 512);
  }
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeLavaTexture(seed = 1) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const g = c.getContext("2d")!;
  g.fillStyle = "#120b08";
  g.fillRect(0, 0, 512, 512);
  // dark basalt mottling
  for (let i = 0; i < 1400; i++) {
    const v = 14 + Math.floor(hash(i + seed) * 38);
    g.fillStyle = `rgba(${v + 16},${v + 6},${v},0.55)`;
    const s = 4 + hash(i * 2.3 + seed) * 24;
    g.fillRect(hash(i * 1.7 + seed) * 512, hash(i * 2.9 + seed) * 512, s, s * 0.6);
  }
  // branching lava cracks
  const drawCrack = (x: number, y: number, ang: number, len: number, width: number, depth: number) => {
    g.strokeStyle = `rgba(${255},${80 + Math.floor(hash(x + y) * 70)},20,${0.65 + Math.min(0.3, width * 0.08)})`;
    g.lineWidth = width;
    g.lineCap = "round";
    g.shadowColor = "rgba(255,90,10,0.95)";
    g.shadowBlur = 12;
    g.beginPath();
    g.moveTo(x, y);
    let px = x, py = y, a = ang;
    const segs = Math.max(3, Math.floor(len / 22));
    for (let k = 0; k < segs; k++) {
      a += (hash(px * 0.13 + py * 0.07 + k + seed) - 0.5) * 0.95;
      px += Math.cos(a) * 22;
      py += Math.sin(a) * 22;
      g.lineTo(px, py);
      if (depth > 0 && hash(k * 3.1 + px) > 0.55) {
        drawCrack(px, py, a + (hash(k + py) > 0.5 ? 1 : -1) * (0.6 + hash(k) * 0.5), len * 0.42, width * 0.62, depth - 1);
        g.strokeStyle = `rgba(255,${85 + Math.floor(hash(x + y) * 60)},22,0.9)`;
        g.lineWidth = width;
        g.beginPath();
        g.moveTo(px, py);
      }
    }
    g.stroke();
  };
  for (let i = 0; i < 11; i++) {
    const x = hash(i * 3.7 + seed) * 512;
    const y = hash(i * 5.3 + seed) * 512;
    drawCrack(x, y, hash(i * 7.9 + seed) * PI * 2, 170 + hash(i + 1) * 150, 4.5 + hash(i + 2) * 3.5, 2);
  }
  g.shadowBlur = 0;
  const tex = new T.CanvasTexture(c);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeStripeTexture(colA = "#e8b62a", colB = "#181a1d") {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 64;
  const g = c.getContext("2d")!;
  g.fillStyle = colA;
  g.fillRect(0, 0, 256, 64);
  g.fillStyle = colB;
  for (let x = -64; x < 320; x += 64) {
    g.beginPath();
    g.moveTo(x, 64);
    g.lineTo(x + 32, 0);
    g.lineTo(x + 64, 0);
    g.lineTo(x + 32, 64);
    g.closePath();
    g.fill();
  }
  // wear
  for (let i = 0; i < 90; i++) {
    g.fillStyle = `rgba(70,50,35,${0.08 + hash(i) * 0.2})`;
    g.fillRect(hash(i * 2.1) * 256, hash(i * 4.3) * 64, 3 + hash(i * 7) * 14, 2 + hash(i * 9) * 5);
  }
  const tex = new T.CanvasTexture(c);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
}

function makeGlowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,244,214,1)");
  gr.addColorStop(0.22, "rgba(255,176,84,0.85)");
  gr.addColorStop(0.55, "rgba(255,106,30,0.32)");
  gr.addColorStop(1, "rgba(255,80,10,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
}

// --------------------------------------------------------- shared refs ------
let scene: T.Scene;
let cam: T.PerspectiveCamera;
let composer: any;
let bloomPass: any;
const G: Record<string, any> = {};

// materials populated in init
const M: Record<string, any> = {};

function makeDerrick(height: number, baseHalf: number, topHalf: number, mat: any, levels = 7, radius = 0.085) {
  const g = new T.Group();
  const corner = (k: number, y: number) => {
    const f = y / height;
    const h = lerp(baseHalf, topHalf, f);
    const sx = k === 0 || k === 3 ? -1 : 1;
    const sz = k < 2 ? -1 : 1;
    return new T.Vector3(sx * h, y, sz * h);
  };
  for (let k = 0; k < 4; k++) {
    strut(g, corner(k, 0), corner(k, height), radius * 1.35, mat, 8);
  }
  for (let l = 0; l <= levels; l++) {
    const y = (l / levels) * height;
    for (let k = 0; k < 4; k++) {
      const k2 = (k + 1) % 4;
      strut(g, corner(k, y), corner(k2, y), radius * 0.8, mat, 6);
      if (l < levels) {
        const y2 = ((l + 1) / levels) * height;
        // alternate diagonal bracing
        if ((l + k) % 2 === 0) strut(g, corner(k, y), corner(k2, y2), radius * 0.7, mat, 6);
        else strut(g, corner(k2, y), corner(k, y2), radius * 0.7, mat, 6);
      }
    }
  }
  // crown platform + sheave
  const top = new T.Group();
  top.position.y = height;
  g.add(top);
  boxM(top, topHalf * 3.0, 0.18, topHalf * 3.0, mat, 0, 0, 0);
  cylM(top, 0.55, 0.55, 0.22, 20, mat, 0, 0.55, 0, 0, 0, PI / 2);
  boxM(top, topHalf * 2.1, 0.12, topHalf * 2.1, M.ironDark, 0, 1.15, 0);
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    strut(top, new T.Vector3(dx * topHalf * 1.3, 0, dz * topHalf * 1.3), new T.Vector3(dx * topHalf * 0.6, 1.15, dz * topHalf * 0.6), radius * 0.8, mat, 6);
  }
  return g;
}

// ------------------------------------------------------------ SURFACE set ---
function buildSurface() {
  const g = new T.Group();
  const steamPuffs: any[] = [];

  // Snow ground
  const ground = mk(g, new T.CircleGeometry(46, 64), M.snow, 0, 0, 0, false);
  ground.rotation.x = -PI / 2;
  ground.receiveShadow = true;
  ground.castShadow = false;

  // Drifts around the pad
  const drifts: [number, number, number, number, number, number][] = [
    [-4.7, 0.22, 2.1, 2.3, 0.5, 1.5],
    [4.6, 0.2, 2.6, 2.2, 0.46, 1.5],
    [-3.0, 0.15, 4.2, 1.4, 0.32, 1.0],
    [3.3, 0.16, 4.3, 1.5, 0.34, 1.05],
    [0.2, 0.12, -2.9, 3.5, 0.32, 1.1],
    [-6.0, 0.35, -2.2, 3.0, 0.78, 2.0],
    [6.2, 0.32, -2.8, 3.2, 0.72, 2.1],
    [-2.2, 0.1, 6.2, 1.2, 0.22, 0.8],
    [2.6, 0.1, 6.0, 1.1, 0.2, 0.75],
  ];
  for (const [x, y, z, sx, sy, sz] of drifts) sphM(g, 1, M.snow, x, y, z, sx, sy, sz);

  // Distant ridges
  for (let i = 0; i < 9; i++) {
    const x = -30 + i * 7.6 + hash(i) * 3;
    const z = -26 - hash(i + 4) * 9;
    const h = 4 + hash(i + 7) * 7;
    const hill = mk(g, new T.SphereGeometry(1, 16, 10), M.hill, x, -0.6, z, false);
    hill.scale.set(7 + hash(i + 2) * 4, h, 6 + hash(i + 3) * 4);
  }

  // Lid base collar (fixed) + moving lid
  const pad = new T.Group();
  pad.position.set(0, 0.02, 0.6);
  g.add(pad);
  cylM(pad, 2.46, 2.56, 0.24, 56, M.rustRed, 0, 0.12, 0);
  torusM(pad, 2.48, 0.11, M.ironDark, 0, 0.25, 0, PI / 2, 0, 0, PI * 2, 12, 64);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * PI * 2;
    cylM(pad, 0.14, 0.16, 0.14, 8, M.ironDark, Math.cos(a) * 2.28, 0.3, Math.sin(a) * 2.28);
    cylM(pad, 0.07, 0.07, 0.08, 6, M.rustLid, Math.cos(a) * 2.28, 0.38, Math.sin(a) * 2.28);
  }

  const lid = new T.Group();
  pad.add(lid);
  cylM(lid, 2.12, 2.14, 0.34, 64, M.rustLid, 0, 0.31, 0);
  cylM(lid, 2.18, 2.18, 0.075, 64, M.ironDark, 0, 0.5, 0);
  torusM(lid, 2.17, 0.06, M.ironDark, 0, 0.53, 0, PI / 2, 0, 0, PI * 2, 10, 64);
  // top face plate
  const topPlate = cylM(lid, 1.74, 1.76, 0.075, 64, M.rustTop, 0, 0.56, 0);
  // concentric machining rings
  for (const r of [1.62, 1.3, 1.0]) torusM(lid, r, 0.022, M.ironDark, 0, 0.601, 0, PI / 2, 0, 0, PI * 2, 6, 64);
  // central hub
  cylM(lid, 0.48, 0.54, 0.18, 28, M.ironDark, 0, 0.68, 0);
  torusM(lid, 0.5, 0.07, M.rustTop, 0, 0.77, 0, PI / 2, 0, 0, PI * 2, 10, 36);
  cylM(lid, 0.19, 0.22, 0.08, 16, M.steelBright, 0, 0.8, 0);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * PI * 2;
    cylM(lid, 0.075, 0.085, 0.1, 6, M.steelBright, Math.cos(a) * 0.36, 0.79, Math.sin(a) * 0.36);
  }
  // lifting lugs
  for (const sx of [-1, 1]) {
    torusM(lid, 0.16, 0.055, M.ironDark, sx * 1.15, 0.7, 0.25, 0, sx * 0.5, 0, PI * 1.35, 8, 20);
    boxM(lid, 0.16, 0.18, 0.2, M.rustTop, sx * 1.15, 0.63, 0.3);
  }
  // hazard strip segments around top perimeter
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * PI * 2;
    const seg = boxM(lid, 0.5, 0.035, 0.14, i % 2 === 0 ? M.yellowPaint : M.blackPaint, Math.cos(a) * 1.9, 0.607, Math.sin(a) * 1.9);
    seg.rotation.y = -a + PI / 2;
  }
  // sign plate on lid
  const signMat = new T.MeshStandardMaterial({ map: makeSignTexture("KOLA SG-3", "12,262 m"), roughness: 0.55, metalness: 0.35 });
  const sign = mk(lid, new T.PlaneGeometry(1.85, 0.92), signMat, 0, 0.607, 0.0, false);
  sign.rotation.x = -PI / 2;
  sign.rotation.z = PI; // readable from the camera on the +z side
  // yellow/black chevron strips on the lid front edge
  for (const sx of [-1, 1]) {
    const strip = mk(lid, new T.PlaneGeometry(0.9, 0.2), M.stripeMat, sx * 1.62, 0.55, 1.28, false);
    strip.rotation.y = sx * -0.72;
    strip.rotation.x = 0.0;
  }

  // glowing seam ring + light (animate intensity)
  const seamMat = new T.MeshBasicMaterial({ color: 0xff6a22, toneMapped: false });
  const seam = torusM(lid, 2.2, 0.035, seamMat, 0, 0.515, 0, PI / 2, 0, 0, PI * 2, 8, 72);
  seam.castShadow = false;
  const seamLight = new T.PointLight(0xff6a22, 6, 8, 2);
  seamLight.position.set(0, 1.2, 0.7);
  g.add(seamLight);

  // Derrick behind the pad
  const derrick = makeDerrick(12.2, 2.3, 0.95, M.ironDark, 7, 0.095);
  derrick.position.set(-5.0, 0, -7.2);
  derrick.rotation.y = 0.32;
  g.add(derrick);
  // crown block + drill line
  cylM(g, 0.07, 0.07, 11.0, 8, M.cable, -4.1, 5.5, -5.6, 0.12, 0, 0.06);
  cylM(g, 0.05, 0.05, 10.6, 8, M.cable, -3.9, 5.3, -5.2, 0.12, 0, 0.06);

  // site hut / container right background with warm window
  const hut = new T.Group();
  hut.position.set(5.2, 0, -8.4);
  hut.rotation.y = -0.24;
  g.add(hut);
  boxM(hut, 4.6, 2.5, 2.7, M.container, 0, 1.25, 0);
  boxM(hut, 4.9, 0.24, 3.0, M.snow, 0, 2.62, 0);
  // corrugation ribs
  for (let i = 0; i < 9; i++) boxM(hut, 0.06, 2.3, 0.08, M.ironDark, -2.0 + i * 0.5, 1.25, 1.37);
  const winMat = new T.MeshBasicMaterial({ color: 0xffc46b, toneMapped: false });
  const win = mk(hut, new T.PlaneGeometry(0.9, 0.55), winMat, -1.2, 1.55, 1.4, false);
  const winLight = new T.PointLight(0xffb055, 5, 8, 2);
  winLight.position.set(4.0, 1.8, -6.6);
  g.add(winLight);
  // chimney stack + beacon
  cylM(g, 0.16, 0.2, 5.8, 12, M.rustRed, 4.2, 2.9, -9.4);
  boxM(g, 1.2, 0.5, 1.2, M.ironDark, 4.2, 5.9, -9.4);
  const beaconMat = new T.MeshBasicMaterial({ color: 0xff3b2a, toneMapped: false });
  sphM(g, 0.13, beaconMat, 4.2, 6.25, -9.4);
  const beacon = new T.PointLight(0xff3b2a, 2.5, 9, 2);
  beacon.position.set(4.2, 6.3, -9.0);
  g.add(beacon);

  // foreground pipes left, barrels/crates, boulders
  for (let i = 0; i < 3; i++) {
    const y = 0.34 + (i === 1 ? 0.5 : 0);
    cylM(g, 0.27, 0.27, 4.4, 16, M.rustRed, -5.4 + (i === 1 ? 0.22 : 0), y, 1.2 + (i === 2 ? 0.55 : 0), PI / 2, 0.16, 0);
  }
  placeModel(g, G.assets.barrel, -3.9, 0, 2.9, 1.18, 0.4);
  placeModel(g, G.assets.barrel, -3.35, 0, 2.55, 1.08, -0.5);
  placeModel(g, G.assets.barrel, 4.4, 0, 2.1, 1.15, 0.9);
  placeModel(g, G.assets.crate1, 4.15, 0, 2.85, 1.05, 0.25);
  placeModel(g, G.assets.crate2, 3.55, 0, 2.45, 0.9, -0.3);
  placeModel(g, G.assets.utility, 4.9, 0, 1.5, 1.05, -0.5);
  placeModel(g, G.assets.crate1, -4.25, 1.02, 2.95, 0.82, 0.6);
  placeModel(g, G.assets.boulder1, 5.0, 0, 0.9, 1.05, 1.1);
  placeModel(g, G.assets.boulder1, -4.4, 0, 4.3, 0.85, 2.0);
  // lamp posts
  for (const [lx, lz, ry] of [[-2.3, 3.2, 0.6], [3.2, -2.6, -0.5]]) {
    const post = new T.Group();
    post.position.set(lx, 0, lz);
    post.rotation.y = ry;
    g.add(post);
    cylM(post, 0.07, 0.1, 3.4, 8, M.ironDark, 0, 1.7, 0);
    boxM(post, 0.5, 0.16, 0.3, M.ironDark, 0.16, 3.36, 0);
    const lampMat = new T.MeshBasicMaterial({ color: 0xffe2a8, toneMapped: false });
    boxM(post, 0.36, 0.05, 0.22, lampMat, 0.16, 3.26, 0);
    const pl = new T.PointLight(0xffd9a0, 7, 9, 2);
    pl.position.set(lx + 0.3, 3.1, lz);
    g.add(pl);
  }

  // Snow falling and lid steam
  const snow = makeSnow(420, [18, 14, 10], [0, 7.5, 1.5], 0.075, 0xffffff, 0.85);
  g.add(snow.points);
  const steam = createParticleEmitter({ count: 46, kind: "smoke", origin: [0.9, 0.75, 1.3], spread: 0.85, riseSpeed: 0.42, size: 0.68 });
  (steam.points.material as any).opacity = 0.2;
  g.add(steam.points);

  return { group: g, lid, seamMat, seamLight, snow, steam, beaconMat, beacon };
}

// ------------------------------------------------------------- SHAFT set ----
function buildShaft() {
  const g = new T.Group();
  const halfW = 1.65; // half-width of visible channel
  const strataCols = [0x6b5a48, 0x7d5d47, 0x5e5b60, 0x51545d, 0x6d4f41, 0x4b4a52, 0x7a5644, 0x4f4640, 0x3f3a3d];
  const bandH = 2.55;
  const topY = 5.2;
  const bands = 9;
  for (let l = 0; l < bands; l++) {
    const y = topY - bandH * (0.5 + l);
    const mat = M.strata[l % M.strata.length];
    // left/right blocks, each band is slightly stepped to read as strata
    const xo = 0.08 * Math.sin(l * 1.7);
    boxM(g, 2.9, bandH * 0.985, 3.4, mat, -(halfW + 1.45) - xo, y, 0);
    boxM(g, 2.9, bandH * 0.985, 3.4, mat, halfW + 1.45 + xo, y, 0);
    boxM(g, halfW * 2.1, bandH * 0.985, 0.5, mat, 0, y, -1.55);
    // thin lighter seam lip between bands (side blocks only, never across the bore)
    boxM(g, 2.9, 0.075, 3.5, M.seamRock, -(halfW + 1.45), y - bandH * 0.5, 0);
    boxM(g, 2.9, 0.075, 3.5, M.seamRock, halfW + 1.45, y - bandH * 0.5, 0);
    // rubble chunks on the exposed cut faces
    for (let k = 0; k < 3; k++) {
      const side = k % 2 === 0 ? -1 : 1;
      const bx = side * (halfW + 0.2 + hash(l * 7 + k) * 2.4);
      const by = y + (hash(l * 3 + k + 1) - 0.5) * 1.5;
      boxM(g, 0.32 + hash(k + l) * 0.3, 0.24 + hash(l + k * 3) * 0.25, 0.3, mat, bx, by, 1.72).rotation.set(hash(k + l) * 0.8, hash(l + k) * 1.2, hash(k * 2 + l) * 0.7);
    }
  }
  // top surface cap slabs
  boxM(g, 4.4, 0.38, 3.9, M.snow, -(halfW + 1.3), topY + 0.2, 0);
  boxM(g, 4.4, 0.38, 3.9, M.snow, halfW + 1.3, topY + 0.2, 0);
  sphM(g, 1, M.snow, -3.2, topY + 0.42, 0.7, 2.5, 0.42, 1.7);
  sphM(g, 1, M.snow, 3.4, topY + 0.42, 0.2, 2.2, 0.38, 1.6);
  // small surface derrick on the right slab
  const rig = makeDerrick(3.8, 0.9, 0.35, M.ironDark, 4, 0.05);
  rig.position.set(3.0, topY + 0.36, 0);
  g.add(rig);
  boxM(g, 1.4, 0.5, 1.2, M.container, 2.5, topY + 0.62, 0.9);
  cylM(g, 0.07, 0.07, 3.4, 6, M.cable, 3.0, topY + 2.2, 0);

  // Inner shaft bore backdrop and guide rings
  boxM(g, halfW * 2, bands * bandH, 0.2, M.boreDark, 0, topY - bands * bandH * 0.5, -1.24);
  // casing rings every band
  for (let l = 0; l < bands + 1; l++) {
    const y = topY - l * bandH;
    const r = 1.22 - l * 0.055;
    torusM(g, r, 0.11, M.ironDark, 0, y, 0, PI / 2, 0, 0, PI * 2, 8, 36);
    // bolts on ring front
    for (const sx of [-1, 0, 1]) cylM(g, 0.05, 0.05, 0.12, 6, M.steelBright, sx * (r - 0.12), y, 0.15);
  }
  // central drill string / casing pipes
  cylM(g, 0.2, 0.2, bands * bandH + 0.6, 14, M.steelBright, 0.1, topY - bands * bandH * 0.5 + 0.2, 0.2, 0.015, 0, 0.02);
  for (let l = 0; l < 16; l++) {
    cylM(g, 0.31, 0.31, 0.14, 14, M.ironDark, 0.1 + l * 0.012, topY - 0.4 - l * 1.42, 0.2, 0.015, 0, 0.02);
  }
  // glowing hot drill bit at bottom
  const bit = new T.Group();
  bit.position.set(0.2, topY - bands * bandH + 0.45, 0.25);
  g.add(bit);
  const bitMat = new T.MeshStandardMaterial({ color: 0x2a2422, roughness: 0.42, metalness: 0.85, emissive: 0xff5a18, emissiveIntensity: 1.15 });
  cylM(bit, 0.42, 0.34, 0.6, 14, bitMat, 0, 0, 0);
  cylM(bit, 0.16, 0.46, 0.55, 14, bitMat, 0, -0.55, 0);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * PI * 2;
    const roller = sphM(bit, 0.18, bitMat, Math.cos(a) * 0.34, -0.3, Math.sin(a) * 0.34, 0.75, 1.35, 0.75);
    roller.rotation.y = a;
  }
  const shaftGlow = new T.PointLight(0xff5f1e, 8, 11, 2);
  shaftGlow.position.set(0, topY - bands * bandH + 1.6, 1.0);
  g.add(shaftGlow);
  // cool fill so the cutaway strata stay readable on the way down
  const shaftFillTop = new T.PointLight(0xbcd6ff, 26, 30, 1.7);
  shaftFillTop.position.set(0.4, 3.4, 5.2);
  g.add(shaftFillTop);
  const shaftFillMid = new T.PointLight(0x8fb4e8, 16, 26, 1.8);
  shaftFillMid.position.set(-0.6, -7.5, 4.6);
  g.add(shaftFillMid);
  // depth scale ticks on the left face inside channel
  for (let l = 0; l < 13; l++) {
    const y = topY - 0.7 - l * 1.8;
    const tickMat = new T.MeshBasicMaterial({ color: l % 4 === 0 ? 0xffd24a : 0x9ab0c4, toneMapped: false });
    boxM(g, l % 4 === 0 ? 0.5 : 0.28, 0.055, 0.05, tickMat, -1.38, y, 1.2);
  }
  // floating dust/chips inside shaft
  const dust = makeSnow(150, [2.2, 26, 1.6], [0, -5.5, 0.2], 0.065, 0xffb066, 0.55);
  g.add(dust.points);
  // surface snow above
  const snow = makeSnow(120, [10, 3.2, 4], [0, topY + 1.8, 0.7], 0.08, 0xffffff, 0.8);
  g.add(snow.points);

  return { group: g, bit, shaftGlow, dust, snow };
}

// ------------------------------------------------------------ EVEREST set ---
function buildEverest() {
  const g = new T.Group();
  // base snow shelf
  const shelf = cylM(g, 10.5, 10.5, 0.7, 64, M.snow, 0, -0.35, 0);
  shelf.scale.z = 0.42;
  // snow dunes
  for (const [x, z, sx, sy, sz] of [[-4.6, 0.8, 2.4, 0.5, 1.2], [4.4, 1.0, 2.2, 0.44, 1.1], [0, 1.3, 2.6, 0.38, 0.9], [-7.5, 0, 2.6, 0.6, 1.2], [7.8, -0.4, 2.8, 0.62, 1.3]]) {
    sphM(g, 1, M.snow, x, 0.05, z, sx, sy, sz);
  }

  // Everest peaks with vertex-coloured rock/snow
  const makePeak = (radius: number, height: number, seed: number, segR = 22, segH = 16) => {
    const geo = new T.ConeGeometry(radius, height, segR, segH, true);
    geo.translate(0, height / 2, 0);
    const pos = geo.attributes.position as any;
    const colors = new Float32Array(pos.count * 3);
    const rock = new T.Color(0x3f4656);
    const rock2 = new T.Color(0x5d6470);
    const snow = new T.Color(0xf4f8fc);
    const ice = new T.Color(0xb9d4ee);
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const f = y / height;
      const a = Math.atan2(z, x);
      const n = Math.sin(a * 5 + seed * 1.7 + f * 3.2) * 0.5 + Math.sin(a * 9 + seed * 2.3 - f * 5) * 0.28 + Math.sin(f * 22 + seed) * 0.12;
      const bulge = 1 + n * 0.26 * (1 - f * 0.55);
      x *= bulge;
      z *= bulge;
      // ridged spire near the top
      if (f > 0.55) {
        const ridge = 1 + 0.12 * Math.sin(a * 3 + seed * 3.1) * (f - 0.55) / 0.45;
        x *= ridge;
        z *= ridge;
      }
      pos.setXYZ(i, x, y, z);
      const snowLine = 0.46 + 0.11 * Math.sin(a * 4 + seed) + 0.05 * Math.sin(a * 11 + f * 9);
      const mix = clamp((f - snowLine) / 0.2);
      const c = rock.clone().lerp(rock2, clamp(n * 0.5 + 0.5)).lerp(f > snowLine ? snow : ice, mix * 0.95);
      // dark rock bands
      if (mix < 0.4) c.multiplyScalar(0.82 + 0.2 * Math.sin(f * 30 + a * 3));
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute("color", new T.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0.02, flatShading: true });
    const m = mk(g, geo, mat, 0, 0, 0);
    return m;
  };
  const H_EV = 8.849;
  const peakMain = makePeak(4.3, H_EV, 1.3);
  peakMain.position.set(-2.9, 0, 0);
  peakMain.scale.set(0.92, 1, 0.92);
  const peakL = makePeak(2.6, 6.6, 4.1);
  peakL.position.set(-6.2, 0, -1.4);
  const peakR = makePeak(2.3, 5.9, 7.7);
  peakR.position.set(0.1, 0, -2.0);
  const peakBack = makePeak(3.0, 7.4, 9.4);
  peakBack.position.set(-4.3, 0, -3.6);
  // snow plume off the summit
  const plume = createParticleEmitter({ count: 34, kind: "smoke", origin: [-2.3, H_EV - 0.4, 0.2], spread: 1.8, riseSpeed: 0.25, size: 0.55 });
  (plume.points.material as any).opacity = 0.32;
  g.add(plume.points);
  // summit flag/marker
  const flagMat = new T.MeshBasicMaterial({ color: 0xffc83a, toneMapped: false });
  cylM(g, 0.035, 0.035, 0.7, 6, M.steelBright, -2.9, H_EV + 0.3, 0);
  boxM(g, 0.44, 0.26, 0.03, flagMat, -2.7, H_EV + 0.5, 0);

  // Kola shaft cutaway right side
  const kx = 2.95;
  const H_KOLA = 12.262;
  const bandsN = 12;
  const bandHh = H_KOLA / bandsN;
  for (let l = 0; l < bandsN; l++) {
    const y = -bandHh * (0.5 + l);
    const mat = M.strata[(l + 2) % M.strata.length];
    const inset = l * 0.035;
    boxM(g, 0.95, bandHh * 0.96, 1.5, mat, kx - 0.72 - inset, y, 0);
    boxM(g, 0.95, bandHh * 0.96, 1.5, mat, kx + 0.72 + inset, y, 0);
    boxM(g, 0.62, bandHh * 0.96, 0.25, mat, kx, y, -0.65);
    // outer band rings accent
    if (l % 2 === 0) boxM(g, 2.6, 0.06, 1.55, M.seamRock, kx, y - bandHh * 0.5, 0, 0, 0, 0);
  }
  // dark bore backdrop
  boxM(g, 0.62, H_KOLA + 0.2, 0.12, M.boreDark, kx, -H_KOLA / 2, -0.48);
  // drill pipe inside + glowing bottom
  cylM(g, 0.085, 0.085, H_KOLA - 0.15, 10, M.steelBright, kx, -H_KOLA / 2 + 0.1, 0.02);
  for (let l = 1; l < 8; l++) torusM(g, 0.38, 0.055, M.ironDark, kx, -l * (H_KOLA / 8), 0.05, PI / 2, 0, 0, PI * 2, 6, 24);
  const hotMat = new T.MeshStandardMaterial({ color: 0x2a1c16, roughness: 0.45, metalness: 0.8, emissive: 0xff5a18, emissiveIntensity: 2.4 });
  cylM(g, 0.3, 0.16, 0.5, 12, hotMat, kx, -H_KOLA + 0.28, 0.06);
  sphM(g, 0.36, hotMat, kx, -H_KOLA + 0.05, 0.06, 1, 0.45, 1);
  const hotLight = new T.PointLight(0xff6420, 12, 6, 2);
  hotLight.position.set(kx, -H_KOLA + 0.6, 1.0);
  g.add(hotLight);
  // surface cap around shaft
  boxM(g, 1.9, 0.28, 1.9, M.snow, kx - 0.3, 0.14, 0);
  boxM(g, 1.9, 0.28, 1.9, M.snow, kx + 0.3, 0.14, 0);
  const tinyRig = makeDerrick(2.4, 0.7, 0.28, M.ironDark, 3, 0.045);
  tinyRig.position.set(kx + 0.15, 0.28, 0);
  g.add(tinyRig);
  // small pine silhouettes / rocks on shelf for scale
  for (const [px, pz, s] of [[-8.0, 1.0, 0.9], [-7.2, 1.4, 0.7], [6.8, 1.1, 0.8], [7.6, 0.3, 1.0], [5.8, 1.6, 0.6]]) {
    const tree = new T.Group();
    tree.position.set(px, 0.12, pz);
    g.add(tree);
    cylM(tree, 0.07, 0.09, 0.5, 6, M.woodDark, 0, 0.25 * s, 0);
    for (let k = 0; k < 3; k++) {
      const cone = mk(tree, new T.ConeGeometry(0.42 - k * 0.09, 0.75, 8), M.pine, 0, 0.75 + k * 0.42, 0);
      cone.scale.setScalar(s);
    }
  }
  // soft clouds at mid-altitude
  const cloudMat = new T.MeshStandardMaterial({ color: 0xf3f7fb, roughness: 1, transparent: true, opacity: 0.72, depthWrite: false });
  for (const [x, y, z, sx, sy, sz] of [[-7.4, 4.6, 1.8, 2.0, 0.28, 0.6], [-5.4, 5.4, 2.2, 1.5, 0.22, 0.5], [0.6, 4.1, 1.9, 1.8, 0.25, 0.5], [-9.2, 3.4, 2.0, 1.4, 0.2, 0.5]]) {
    sphM(g, 1, cloudMat, x, y, z, sx, sy, sz).castShadow = false;
  }
  // drifting snow
  const snow = makeSnow(160, [22, 14, 6], [0, 3.0, 1.2], 0.075, 0xffffff, 0.8);
  g.add(snow.points);

  return { group: g, peakX: -2.9, kx, H_EV, H_KOLA, plume, snow, peakTopY: H_EV, shaftBottomY: -H_KOLA };
}

// -------------------------------------------------------------- DRILL set ---
function buildDrill() {
  const g = new T.Group();
  // steel drilling deck
  const deck = mk(g, new T.BoxGeometry(34, 0.42, 22), M.platform, 0, -0.21, -4);
  deck.receiveShadow = true;
  // deck seams / grating strips
  for (let i = 0; i < 12; i++) {
    boxM(g, 33, 0.05, 0.1, M.ironDark, 0, 0.01, -13 + i * 1.9);
  }
  // dark wet/ice patches on deck
  const wetMat = new T.MeshStandardMaterial({ color: 0x101820, roughness: 0.12, metalness: 0.55, transparent: true, opacity: 0.72 });
  for (const [x, z, sx, sz] of [[1.6, 2.4, 1.5, 0.8], [-2.8, 1.2, 1.1, 0.6], [2.9, -1.4, 1.7, 0.9]]) {
    const p = mk(g, new T.CircleGeometry(1, 28), wetMat, x, 0.028, z, false);
    p.rotation.x = -PI / 2;
    p.scale.set(sx, sz, 1);
    p.receiveShadow = true;
  }

  // main derrick behind drill string
  const derrick = makeDerrick(13.2, 3.1, 0.95, M.ironDark, 8, 0.115);
  derrick.position.set(-0.5, 0, -5.2);
  g.add(derrick);
  // crown sheave & drill line
  cylM(g, 0.52, 0.52, 0.24, 18, M.steelBright, -0.5, 13.5, -5.2, 0, 0, PI / 2);
  cylM(g, 0.06, 0.06, 11.5, 6, M.cable, 0.15, 8.0, 0.55, 0.06, 0, 0.06);
  // red aircraft beacon on crown
  const beaconMat = new T.MeshBasicMaterial({ color: 0xff3b2a, toneMapped: false });
  sphM(g, 0.16, beaconMat, -0.5, 13.95, -5.2);
  const beaconLight = new T.PointLight(0xff3020, 5, 12, 2);
  beaconLight.position.set(-0.5, 13.6, -4.6);
  g.add(beaconLight);

  // drill string at center foreground
  const sx = 0.15, sz = 1.15;
  cylM(g, 0.3, 0.3, 7.0, 20, M.steelBright, sx, 5.15, sz);
  for (let k = 0; k < 4; k++) cylM(g, 0.43, 0.43, 0.24, 20, M.ironDark, sx, 2.55 + k * 1.4, sz);
  // top drive + motors
  boxM(g, 1.6, 1.35, 1.5, M.rustRed, sx, 8.25, sz);
  boxM(g, 2.0, 0.24, 1.9, M.ironDark, sx, 9.02, sz);
  cylM(g, 0.5, 0.5, 1.9, 18, M.steelBright, sx + 1.15, 8.25, sz, 0, 0, PI / 2);
  cylM(g, 0.36, 0.36, 0.35, 16, M.ironDark, sx + 2.1, 8.25, sz, 0, 0, PI / 2);
  // hose loops on top drive
  torusM(g, 0.62, 0.075, M.cable, sx - 0.95, 8.55, sz + 0.1, 0, 0.5, 0.4, PI * 1.35, 8, 26);
  torusM(g, 0.45, 0.07, M.rustRed, sx + 0.9, 8.9, sz - 0.2, 0.4, 0.2, 0, PI * 1.2, 8, 24);

  // rotary table around string
  cylM(g, 1.3, 1.42, 0.2, 36, M.ironDark, sx, 0.62, sz);
  torusM(g, 1.16, 0.12, M.steelBright, sx, 0.74, sz, PI / 2, 0, 0, PI * 2, 10, 40);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * PI * 2;
    boxM(g, 0.24, 0.07, 0.14, M.yellowPaint, sx + cos(a) * 1.28, 0.74, sz + sin(a) * 1.28, 0, -a, 0);
  }

  // rotating drill bit assembly (below the kelly)
  const bit = new T.Group();
  bit.position.set(sx, 1.15, sz);
  g.add(bit);
  cylM(bit, 0.62, 0.66, 0.46, 22, M.ironDark, 0, 0.42, 0);
  cylM(bit, 0.4, 0.58, 1.0, 22, M.rustRed, 0, -0.22, 0);
  cylM(bit, 0.58, 0.36, 0.34, 22, M.steelBright, 0, 0.16, 0);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * PI * 2;
    const arm = new T.Group();
    arm.rotation.y = a;
    bit.add(arm);
    cylM(arm, 0.26, 0.34, 0.85, 16, M.steelBright, 0.34, -0.68, 0, 0.16, 0, -0.16);
    // roller cone teeth
    for (let k = 0; k < 7; k++) {
      const ty = -0.32 - k * 0.115;
      const bx2 = 0.34 + 0.085 * cos(k * 1.9) - (k > 3 ? 0.03 * (k - 3) : 0);
      const tooth = mk(arm, new T.ConeGeometry(0.065, 0.18, 6), M.teeth, bx2, ty, 0.22 * sin(k * 2.4));
      tooth.rotation.set(hash(i * 7 + k) * 0.6, 0, -0.5 - k * 0.08);
    }
    // glowing hot insert on each cone
    const hotTip = cylM(arm, 0.07, 0.05, 0.22, 8, M.hotMetal, 0.42, -1.16, 0, 0, 0, -0.24);
  }
  // contact glow disc on deck
  const contactMat = new T.MeshBasicMaterial({ color: 0xff7a24, transparent: true, opacity: 0.85, toneMapped: false, blending: T.AdditiveBlending, depthWrite: false });
  const contact = mk(g, new T.CircleGeometry(1.05, 32), contactMat, sx, 0.035, sz, false);
  contact.rotation.x = -PI / 2;
  const contactLight = new T.PointLight(0xff6a22, 18, 12, 2);
  contactLight.position.set(sx, 0.95, sz + 0.4);
  g.add(contactLight);

  // sparks, chips, smoke
  const sparks = createParticleEmitter({ count: 220, kind: "sparks", origin: [sx, 0.55, sz], spread: 1.85, riseSpeed: 3.4, size: 0.13 });
  g.add(sparks.points);
  const chips = createParticleEmitter({ count: 70, kind: "sparks", origin: [sx - 0.1, 0.45, sz], spread: 1.25, riseSpeed: 2.0, size: 0.11 });
  g.add(chips.points);
  const smoke = createParticleEmitter({ count: 70, kind: "smoke", origin: [sx - 0.15, 0.75, sz], spread: 0.95, riseSpeed: 1.1, size: 0.72 });
  (smoke.points.material as any).opacity = 0.2;
  g.add(smoke.points);
  const dust = createParticleEmitter({ count: 60, kind: "dust", origin: [sx + 0.2, 0.35, sz + 0.2], spread: 1.4, riseSpeed: 1.6, size: 0.17 });
  g.add(dust.points);

  // floodlight tower left
  const tower = new T.Group();
  tower.position.set(-6.4, 0, -1.8);
  tower.rotation.y = 0.42;
  g.add(tower);
  cylM(tower, 0.13, 0.2, 7.0, 10, M.ironDark, 0, 3.5, 0);
  boxM(tower, 0.2, 0.2, 2.6, M.ironDark, 0, 0.12, 0.7);
  boxM(tower, 2.4, 0.18, 0.62, M.ironDark, 0, 6.95, 0.2, 0.42, 0, 0);
  const lampMat = new T.MeshBasicMaterial({ color: 0xfff0c8, toneMapped: false });
  for (let i = 0; i < 3; i++) {
    boxM(tower, 0.62, 0.46, 0.16, M.ironDark, -0.78 + i * 0.78, 6.82, 0.58, 0.42, 0, 0);
    const bulb = boxM(tower, 0.48, 0.34, 0.06, lampMat, -0.78 + i * 0.78, 6.75, 0.66, 0.42, 0, 0);
    bulb.castShadow = false;
  }
  const flood = new T.PointLight(0xffdfae, 42, 28, 1.8);
  flood.position.set(-5.7, 6.6, -0.6);
  g.add(flood);
  // second warm work light on right
  const workMat = new T.MeshBasicMaterial({ color: 0xffd7a0, toneMapped: false });
  sphM(g, 0.15, workMat, 5.4, 4.8, -2.2).castShadow = false;
  const flood2 = new T.PointLight(0xffc27a, 26, 20, 1.8);
  flood2.position.set(5.0, 4.6, -1.4);
  g.add(flood2);
  // lamp mast right
  cylM(g, 0.08, 0.11, 4.9, 8, M.ironDark, 5.4, 2.45, -2.4);
  boxM(g, 0.5, 0.16, 0.5, M.ironDark, 5.4, 4.95, -2.3);

  // foreground stacks & clutter
  for (let i = 0; i < 4; i++) {
    cylM(g, 0.3, 0.3, 5.2, 16, i % 2 ? M.rustRed : M.ironDark, 5.2 + (i % 2) * 0.05, 0.32 + (i > 1 ? 0.58 : 0), 1.4 + (i > 1 ? 0.5 : 0), PI / 2, 0.28, 0);
  }
  for (let k = 0; k < 3; k++) {
    cylM(g, 0.22, 0.22, 3.6, 14, k === 1 ? M.rustRed : M.ironDark, -4.4 - (k === 1 ? 0.1 : 0), 0.24 + (k === 1 ? 0.44 : 0), 2.9, PI / 2, -0.35 + k * 0.05, 0);
  }
  placeModel(g, G.assets.barrel, -3.9, 0, 1.6, 1.15, 0.4);
  placeModel(g, G.assets.barrel, -4.55, 0, 2.0, 1.08, -0.4);
  placeModel(g, G.assets.crate1, 4.15, 0, 2.7, 1.1, 0.2);
  placeModel(g, G.assets.crate2, 4.6, 0, 2.0, 0.95, -0.3);
  placeModel(g, G.assets.utility, 3.8, 0, 3.3, 1.0, 0.5);
  placeModel(g, G.assets.crate1, 4.3, 1.04, 2.75, 0.8, 0.6);
  placeModel(g, G.assets.boulder1, -2.6, 0, 3.6, 0.7, 0.7);
  // mud pump / winch drum left midground
  const drum = new T.Group();
  drum.position.set(-3.4, 0, -1.6);
  g.add(drum);
  cylM(drum, 0.95, 0.95, 1.7, 24, M.rustRed, 0, 1.15, 0, 0, 0, PI / 2);
  cylM(drum, 1.05, 1.05, 0.14, 24, M.ironDark, -0.9, 1.15, 0, 0, 0, PI / 2);
  cylM(drum, 1.05, 1.05, 0.14, 24, M.ironDark, 0.9, 1.15, 0, 0, 0, PI / 2);
  boxM(drum, 2.4, 0.3, 2.0, M.ironDark, 0, 0.15, 0);
  for (let k = 0; k < 5; k++) torusM(drum, 0.98, 0.06, M.cable, 0, 1.15, 0, 0, PI / 2, 0, PI * 2, 6, 24);

  // background storage tanks & pipe yard
  for (const [tx, tz, r, h] of [[-10.5, -13.5, 2.6, 6.5], [10.0, -14.0, 2.9, 7.2], [1.5, -17.0, 2.1, 5.2]]) {
    cylM(g, r, r, h, 24, M.rustRed, tx, h / 2, tz);
    const dome = sphM(g, r, M.rustRed, tx, h, tz, 1, 0.3, 1);
    torusM(g, r + 0.02, 0.09, M.ironDark, tx, h * 0.72, tz, PI / 2, 0, 0, PI * 2, 8, 30);
    // ladder strip
    boxM(g, 0.3, h * 0.86, 0.08, M.ironDark, tx + r * 0.86, h * 0.48, tz + r * 0.5);
  }
  // distant snowy hills horizon
  for (let i = 0; i < 8; i++) {
    const hill = mk(g, new T.SphereGeometry(1, 16, 10), M.hillNight, -28 + i * 8.5, -0.8, -34 - hash(i) * 6, false);
    hill.scale.set(8, 3.5 + hash(i + 2) * 4, 6);
  }
  // light snow in the floodlights
  const snow = makeSnow(200, [24, 12, 16], [0, 6.5, -2], 0.07, 0xf4e6cf, 0.7);
  g.add(snow.points);

  return { group: g, bit, sparks, chips, smoke, dust, contact, contactMat, contactLight, beaconMat, beaconLight, snow, flood, flood2 };
}

// ------------------------------------------------------------- TUNNEL set ---
function makeDrillBit(parent: any, scale = 1, emissive = true) {
  const b = new T.Group();
  parent.add(b);
  b.scale.setScalar(scale);
  const hot = emissive ? M.hotMetal : M.steelBright;
  cylM(b, 0.62, 0.66, 0.46, 22, M.ironDark, 0, 0.42, 0);
  cylM(b, 0.4, 0.58, 0.95, 22, M.rustRed, 0, -0.2, 0);
  cylM(b, 0.6, 0.36, 0.34, 22, M.steelBright, 0, 0.16, 0);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * PI * 2;
    const arm = new T.Group();
    arm.rotation.y = a;
    b.add(arm);
    cylM(arm, 0.25, 0.35, 0.92, 16, M.ironDark, 0.35, -0.66, 0, 0.16, 0, -0.16);
    for (let k = 0; k < 7; k++) {
      const ty = -0.3 - k * 0.115;
      const tooth = mk(arm, new T.ConeGeometry(0.065, 0.19, 6), hot, 0.36 + 0.08 * cos(k * 1.9), ty, 0.22 * sin(k * 2.4));
      tooth.rotation.set(hash(i * 7 + k) * 0.6, 0, -0.5 - k * 0.08);
    }
    cylM(arm, 0.085, 0.06, 0.26, 8, hot, 0.42, -1.12, 0, 0, 0, -0.24);
  }
  return b;
}

function buildTunnel() {
  const g = new T.Group();
  // rough tunnel shell
  const shellGeo = new T.CylinderGeometry(4.9, 4.9, 36, 40, 16, true);
  const sp = shellGeo.attributes.position as any;
  for (let i = 0; i < sp.count; i++) {
    const x = sp.getX(i), y = sp.getY(i), z = sp.getZ(i);
    const a = Math.atan2(z, x);
    const f = 1 + 0.055 * sin(a * 5 + y * 0.9) + 0.035 * sin(a * 11 - y * 1.7) + 0.025 * sin(y * 3.1 + a * 3);
    sp.setX(i, x * f);
    sp.setZ(i, z * f);
  }
  shellGeo.computeVertexNormals();
  shellGeo.rotateX(PI / 2);
  const shellMat = pbrMaterial(M.rockSet, { color: 0x9a7a66, roughness: 0.95, metalness: 0.04, normalScale: 1.5, envMapIntensity: 0.5, side: T.BackSide });
  const shell = mk(g, shellGeo, shellMat, 0, 0, -9, false);
  shell.receiveShadow = true;

  // lava floor
  const floorMat = new T.MeshStandardMaterial({ map: M.lavaTex, emissive: 0xff5a14, emissiveMap: M.lavaTex, emissiveIntensity: 0.85, roughness: 0.86, metalness: 0.05, color: 0x8a7466 });
  const floor = mk(g, new T.PlaneGeometry(11, 36), floorMat, 0, -4.42, -9, false);
  floor.rotation.x = -PI / 2;
  floor.receiveShadow = true;
  // ceiling rock chunks / stalactites
  for (let i = 0; i < 14; i++) {
    const z = 2 - i * 2.1 + hash(i) * 0.8;
    const x = (hash(i * 3.1) - 0.5) * 6.0;
    const cone = mk(g, new T.ConeGeometry(0.35 + hash(i + 5) * 0.45, 1.0 + hash(i + 7) * 1.3, 7), shellMat, x, 4.15 - hash(i + 2) * 0.5, z);
    cone.rotation.set(PI + (hash(i) - 0.5) * 0.4, hash(i + 3) * 3, (hash(i + 9) - 0.5) * 0.4);
  }
  // tunnel ribs
  for (const z of [4.2, -0.8, -5.8, -10.8, -15.8, -20.8]) {
    torusM(g, 4.68, 0.15, M.ironDark, 0, 0, z, 0, 0, 0, PI * 2, 10, 44);
    for (const a of [0.6, 2.2, 3.8, 5.5]) {
      const rx = cos(a) * 4.52, ry = sin(a) * 4.52;
      const plate = boxM(g, 0.34, 0.5, 0.2, M.ironDark, rx, ry, z + 0.1);
      plate.lookAt(0, 0, z + 1.0);
    }
  }
  // longitudinal support beams
  boxM(g, 0.26, 0.3, 34, M.ironDark, -4.55, 0.0, -9);
  boxM(g, 0.26, 0.3, 34, M.ironDark, 4.55, 0.0, -9);
  boxM(g, 0.32, 0.22, 34, M.ironDark, 0, 4.5, -9);
  // wall pipes
  for (const [px, py, r, mat] of [[-3.95, 2.1, 0.16, M.rustRed], [-4.1, 1.62, 0.1, M.ironDark], [-3.8, 2.62, 0.09, M.ironDark], [3.95, 2.0, 0.15, M.pipeBlue], [4.05, 1.55, 0.09, M.ironDark]]) {
    cylM(g, r, r, 34, 14, mat, px, py, -9, PI / 2, 0, 0);
  }
  for (let k = 0; k < 9; k++) {
    torusM(g, 0.2, 0.06, M.ironDark, -3.95, 2.1, 3.2 - k * 3.1, 0, 0, 0, PI * 2, 6, 18);
    torusM(g, 0.19, 0.055, M.ironDark, 3.95, 2.0, 2.4 - k * 3.1, 0, 0, 0, PI * 2, 6, 18);
  }
  // glowing wall fissures
  const fissureMat = new T.MeshBasicMaterial({ color: 0xff641e, toneMapped: false });
  const fissures = [
    [0.15, 4.55, -7.5, 0.2, 0.4, 1.1], [0.12, 4.58, -12.5, -0.2, 0.2, 1.5], [0.2, 4.5, -16.5, 0.3, 1.3, 0.9],
    [1.8, 4.5, -10.2, 0.5, 2.2, 0.7], [2.5, 4.45, -14.6, -0.4, 2.9, 1.1], [1.4, 4.52, -3.6, 0.35, 2.0, 0.5],
  ];
  for (const [rx, ry, rz, rz2, ry2, arc] of fissures) {
    torusM(g, 4.56, 0.045, fissureMat, 0, 0, rz, 0, 0, rz2, arc, 6, 26).rotation.set(0, ry2, rz2);
  }
  // far magma glow sprites (soft radial, never flat discs)
  const glowTex = makeGlowTexture();
  const glowSprites: any[] = [];
  for (const [x, y, z, r] of [[0, -2.6, -19.5, 3.4], [-2.2, -3.3, -17.5, 1.7], [2.4, -3.0, -16.5, 1.9], [-1.2, -3.7, -8.5, 1.25], [2.1, -3.6, -9.5, 1.35]]) {
    const sm = new T.SpriteMaterial({ map: glowTex, color: 0xff8a3a, transparent: true, opacity: 0.55, toneMapped: false, blending: T.AdditiveBlending, depthWrite: false });
    const sp = new T.Sprite(sm);
    sp.position.set(x, y, z);
    sp.scale.set(r * 2.6, r * 2.6, 1);
    g.add(sp);
    glowSprites.push(sp);
  }
  const deepLight = new T.PointLight(0xff5a18, 34, 26, 1.8);
  deepLight.position.set(0, -1.6, -12.5);
  g.add(deepLight);

  // ---- intact drill rig ----
  const intact = new T.Group();
  g.add(intact);
  const bx = 0.45, bz = -5.2;
  // top drive + hoses
  boxM(intact, 1.7, 1.15, 1.35, M.rustRed, bx, 2.78, bz);
  boxM(intact, 2.05, 0.22, 1.65, M.ironDark, bx, 3.42, bz);
  cylM(intact, 0.45, 0.45, 1.6, 18, M.steelBright, bx + 1.15, 2.78, bz, 0, 0, PI / 2);
  torusM(intact, 0.66, 0.085, M.cable, bx - 0.95, 3.05, bz, 0.2, 0.5, 0.2, PI * 1.45, 8, 26);
  torusM(intact, 0.44, 0.075, M.rustRed, bx + 0.85, 3.3, bz - 0.2, 0.3, 0.2, 0, PI * 1.2, 8, 24);
  // drill pipe
  cylM(intact, 0.33, 0.33, 5.8, 20, M.steelBright, bx, -0.1, bz);
  for (let k = 0; k < 5; k++) cylM(intact, 0.47, 0.47, 0.24, 20, M.ironDark, bx, 1.8 - k * 1.15, bz);
  // rotating bit
  const bitGroup = makeDrillBit(intact, 1.0, true);
  bitGroup.position.set(bx, -3.72, bz);
  // contact glow + light
  const contactMat = new T.MeshBasicMaterial({ color: 0xff7a24, transparent: true, opacity: 0.9, toneMapped: false, blending: T.AdditiveBlending, depthWrite: false });
  const contact = mk(intact, new T.CircleGeometry(1.35, 32), contactMat, bx, -4.34, bz, false);
  contact.rotation.x = -PI / 2;
  const contactLight = new T.PointLight(0xff6a22, 26, 14, 2);
  contactLight.position.set(bx, -3.1, bz + 0.7);
  intact.add(contactLight);
  // heat shimmer planes (additive, subtle)
  const shimmerMat = new T.MeshBasicMaterial({ color: 0xffb066, transparent: true, opacity: 0.08, toneMapped: false, blending: T.AdditiveBlending, depthWrite: false });
  const shimmers: any[] = [];
  for (let i = 0; i < 3; i++) {
    const sh = mk(intact, new T.PlaneGeometry(2.6, 3.2), shimmerMat, bx - 1.2 + i * 1.2, -1.9 - i * 0.3, bz + 1.0, false);
    sh.visible = false; // additive planes read as hard rectangles on camera; steam sells the heat
    shimmers.push(sh);
  }

  // ---- broken drill rig ----
  const broken = new T.Group();
  broken.visible = false;
  g.add(broken);
  // upper stub snapped off
  const stub = new T.Group();
  stub.position.set(bx + 0.08, 1.35, bz);
  stub.rotation.z = 0.10;
  broken.add(stub);
  boxM(stub, 1.7, 1.15, 1.35, M.rustRed, 0, 1.45, 0);
  boxM(stub, 2.05, 0.22, 1.65, M.ironDark, 0, 2.09, 0);
  cylM(stub, 0.45, 0.45, 1.6, 18, M.steelBright, 1.15, 1.45, 0, 0, 0, PI / 2);
  cylM(stub, 0.33, 0.33, 1.5, 20, M.steelBright, 0, 0.25, 0);
  cylM(stub, 0.47, 0.47, 0.24, 20, M.ironDark, 0, -0.36, 0);
  // jagged torn end
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * PI * 2;
    const shard = mk(stub, new T.ConeGeometry(0.13, 0.5 + hash(k) * 0.35, 5), M.steelBright, cos(a) * 0.25, -0.82 - hash(k + 3) * 0.2, sin(a) * 0.25);
    shard.rotation.set(PI + (hash(k + 1) - 0.5) * 0.7, hash(k + 4) * 3, (hash(k + 7) - 0.5) * 0.7);
  }
  // dangling cable torn loose
  cylM(broken, 0.055, 0.055, 2.8, 6, M.cable, bx + 0.85, 0.2, bz + 0.2, 0.15, 0, -0.24);
  cylM(broken, 0.05, 0.05, 1.5, 6, M.cable, bx - 0.9, 0.7, bz + 0.4, -0.2, 0, 0.35);
  // fallen lower drill string + bit lying across the floor
  const fallen = new T.Group();
  fallen.position.set(1.05, -3.86, -4.25);
  fallen.rotation.set(0.18, 0.32, 1.34);
  broken.add(fallen);
  cylM(fallen, 0.33, 0.33, 2.7, 20, M.steelBright, 0, 0.2, 0);
  for (const yy of [-0.8, 0.0, 0.8]) cylM(fallen, 0.47, 0.47, 0.24, 20, M.ironDark, 0, yy, 0);
  const fallenBit = makeDrillBit(fallen, 0.92, true);
  fallenBit.position.set(0, 1.68, 0);
  fallenBit.rotation.x = PI; // bit tip faces away from pipe (up the fallen string)
  // broken companion piece left side
  const fallen2 = new T.Group();
  fallen2.position.set(-1.35, -4.02, -3.9);
  fallen2.rotation.set(0.5, -0.4, 1.5);
  broken.add(fallen2);
  cylM(fallen2, 0.3, 0.3, 1.7, 18, M.steelBright, 0, 0, 0);
  cylM(fallen2, 0.44, 0.44, 0.22, 18, M.ironDark, 0, 0.55, 0);
  // torn rubble bits
  for (let k = 0; k < 9; k++) {
    const chunk = boxM(broken, 0.22 + hash(k) * 0.25, 0.16 + hash(k + 3) * 0.2, 0.2 + hash(k + 5) * 0.22, k % 3 === 0 ? M.rustRed : M.ironDark, -1.3 + hash(k + 1) * 3.4, -4.2 + hash(k + 2) * 0.2, -3.2 - hash(k + 4) * 1.6);
    chunk.rotation.set(hash(k) * 2, hash(k + 7) * 3, hash(k + 9) * 2);
  }
  // red emergency lamps
  const redMat = new T.MeshBasicMaterial({ color: 0xff2a1a, toneMapped: false });
  const redPositions: [number, number, number][] = [[-4.2, 2.6, -2.6], [4.0, 2.7, -3.6], [-3.9, 2.5, -9.2]];
  const redLights: any[] = [];
  for (const [rx, ry, rz] of redPositions) {
    cylM(broken, 0.2, 0.24, 0.28, 12, M.ironDark, rx, ry, rz, 0, 0, rx < 0 ? -PI / 2.2 : PI / 2.2);
    const bulb = sphM(broken, 0.14, redMat, rx + (rx < 0 ? 0.22 : -0.22), ry, rz + 0.05);
    bulb.castShadow = false;
    const pl = new T.PointLight(0xff2a18, 12, 12, 2);
    pl.position.set(rx + (rx < 0 ? 0.7 : -0.7), ry, rz + 0.5);
    broken.add(pl);
    redLights.push(pl);
  }

  // particles
  const sparks = createParticleEmitter({ count: 120, kind: "sparks", origin: [bx, -4.0, bz], spread: 1.45, riseSpeed: 2.9, size: 0.13 });
  g.add(sparks.points);
  const steam = createParticleEmitter({ count: 90, kind: "smoke", origin: [bx - 0.1, -3.7, bz], spread: 1.05, riseSpeed: 0.95, size: 0.78 });
  (steam.points.material as any).opacity = 0.26;
  g.add(steam.points);
  const brokeSparks = createParticleEmitter({ count: 240, kind: "sparks", origin: [bx + 0.1, -0.75, bz], spread: 2.6, riseSpeed: 3.6, size: 0.15 });
  brokeSparks.points.visible = false;
  g.add(brokeSparks.points);
  const dust = createParticleEmitter({ count: 110, kind: "dust", origin: [1.0, -3.5, -4.2], spread: 1.8, riseSpeed: 1.8, size: 0.2 });
  dust.points.visible = false;
  g.add(dust.points);
  const embers = makeSnow(110, [6, 7, 16], [0, 1.2, -6], 0.055, 0xff9a4a, 0.75);
  g.add(embers.points);

  return { group: g, intact, broken, bitGroup, contact, contactMat, contactLight, deepLight, sparks, steam, brokeSparks, dust, embers, shimmers, redLights, submergedFloorY: -4.42 };
}

// ------------------------------------------------------------ PLASTIC set ---
function buildPlastic() {
  const g = new T.Group();
  // dark hot background wall + stalagmites
  const backMat = new T.MeshStandardMaterial({ color: 0x0d0705, roughness: 1 });
  mk(g, new T.PlaneGeometry(40, 24), backMat, 0, 2, -12, false);
  for (let i = 0; i < 9; i++) {
    const x = -9 + i * 2.3 + (hash(i) - 0.5) * 1.2;
    const h = 2.0 + hash(i + 3) * 4.0;
    const col = mk(g, new T.ConeGeometry(0.8 + hash(i + 5) * 0.6, h, 8), M.strata[i % M.strata.length], x, -3.2 + h / 2, -8 - hash(i + 7) * 2.5);
    col.rotation.y = hash(i + 9) * 3;
  }
  // glowing floor
  const floorMat = new T.MeshStandardMaterial({ map: M.lavaTex, emissive: 0xff5a14, emissiveMap: M.lavaTex, emissiveIntensity: 0.95, roughness: 0.88, metalness: 0.04, color: 0x8a7466 });
  const floor = mk(g, new T.PlaneGeometry(26, 22), floorMat, 0, -2.85, -3, false);
  floor.rotation.x = -PI / 2;
  // rock blocks flanking the bore (macro foreground)
  const rockL = boxM(g, 3.6, 1.6, 4.2, M.flowRock2, -3.55, -0.55, -0.2, 0.04, 0.18, -0.06);
  const rockR = boxM(g, 3.4, 1.5, 4.0, M.flowRock2, 3.65, -0.65, 0.0, -0.03, -0.2, 0.05);
  boxM(g, 5.0, 0.8, 2.6, M.flowRock2, -2.6, 0.28, -2.6, 0.1, 0.4, -0.1);
  boxM(g, 5.0, 0.8, 2.6, M.flowRock2, 2.9, 0.22, -2.8, -0.08, -0.35, 0.08);
  // boulders at rim
  placeModel(g, G.assets.boulder1, -3.2, 0.3, 2.5, 1.2, 0.4);
  placeModel(g, G.assets.boulder1, 3.4, 0.25, 2.3, 1.05, -0.8);
  placeModel(g, G.assets.boulder1, -2.4, -0.1, -2.0, 0.85, 1.7);
  placeModel(g, G.assets.boulder1, 2.5, -0.15, -2.2, 0.9, 2.4);

  // deformable rock sheet sagging into the bore like thick plastic
  const NX = 64, NZ = 50;
  const xMin = -5.2, xMax = 5.2, zMin = -3.9, zMax = 3.9;
  const positions = new Float32Array((NX + 1) * (NZ + 1) * 3);
  const uvs = new Float32Array((NX + 1) * (NZ + 1) * 2);
  const indices: number[] = [];
  for (let iz = 0; iz <= NZ; iz++) {
    for (let ix = 0; ix <= NX; ix++) {
      const idx = iz * (NX + 1) + ix;
      const x = lerp(xMin, xMax, ix / NX);
      const z = lerp(zMin, zMax, iz / NZ);
      positions[idx * 3] = x;
      positions[idx * 3 + 1] = 0.1;
      positions[idx * 3 + 2] = z;
      uvs[idx * 2] = (x - xMin) / 2.6;
      uvs[idx * 2 + 1] = (z - zMin) / 2.6;
    }
  }
  for (let iz = 0; iz < NZ; iz++) {
    for (let ix = 0; ix < NX; ix++) {
      const a = iz * (NX + 1) + ix;
      const b = a + 1;
      const c = a + (NX + 1);
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const sheetGeo = new T.BufferGeometry();
  sheetGeo.setAttribute("position", new T.BufferAttribute(positions, 3));
  sheetGeo.setAttribute("uv", new T.BufferAttribute(uvs, 2));
  sheetGeo.setIndex(indices);
  const sheetMat = pbrMaterial(M.flowRock, { color: 0x9a7a5e, roughness: 0.82, metalness: 0.05, normalScale: 2.0, envMapIntensity: 0.4 });
  const sheet = mk(g, sheetGeo, sheetMat, 0, 0, 0, false);
  sheet.castShadow = true;
  sheet.receiveShadow = true;

  const updateSheet = (tt: number) => {
    const pos = sheetGeo.attributes.position as any;
    for (let iz = 0; iz <= NZ; iz++) {
      for (let ix = 0; ix <= NX; ix++) {
        const idx = iz * (NX + 1) + ix;
        const x = pos.getX(idx);
        const z = pos.getZ(idx);
        const r = Math.sqrt(x * x + z * z * 0.92);
        const funnel = Math.exp(-Math.pow(r / 1.22, 3.0));
        const pulse = 0.84 + 0.16 * sin(tt * 2.1 - r * 1.7);
        const sag = -2.35 * funnel * pulse;
        // slow plastic creep / wrinkles around the sink
        const wrinkle = 0.13 * sin(x * 2.2 + tt * 1.3) * cos(z * 2.0 - tt * 1.1) * Math.exp(-Math.pow((r - 2.3) / 1.4, 2));
        const ripple = 0.08 * sin(r * 5.5 - tt * 2.6) * funnel;
        pos.setY(idx, 0.16 + sag + wrinkle + ripple);
      }
    }
    pos.needsUpdate = true;
    sheetGeo.computeVertexNormals();
  };
  updateSheet(0);

  // glowing magma ring peeking from under the rock sheet around the funnel
  const ringMat = new T.MeshBasicMaterial({ color: 0xff6a22, transparent: true, opacity: 0.85, toneMapped: false, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
  const ring1 = mk(g, new T.RingGeometry(0.92, 1.38, 48), ringMat, 0, -1.42, 0, false);
  ring1.rotation.x = -PI / 2;
  const ring2 = mk(g, new T.RingGeometry(1.95, 2.12, 48), ringMat, 0, -0.24, 0, false);
  ring2.rotation.x = -PI / 2;
  // heat core sphere glowing under the sag
  const coreMat = new T.MeshBasicMaterial({ color: 0xff7a26, transparent: true, opacity: 0.9, toneMapped: false, blending: T.AdditiveBlending, depthWrite: false });
  const core = mk(g, new T.SphereGeometry(0.55, 24, 16), coreMat, 0, -1.75, 0, false);
  core.scale.set(1.25, 0.6, 1.25);
  const deepLight = new T.PointLight(0xff6420, 30, 18, 1.8);
  deepLight.position.set(0, -0.6, 1.2);
  g.add(deepLight);

  // thick taffy-like rock strands being pulled into the bore (from surrounding rim)
  const strands = new T.Group();
  g.add(strands);
  const strandMat = pbrMaterial(M.flowRock, { color: 0x8f6f55, roughness: 0.78, metalness: 0.05, normalScale: 2.2, envMapIntensity: 0.4 });
  const angles = [0.35, 1.25, 2.1, 2.95, 3.85, 4.75, 5.55];
  for (let i = 0; i < angles.length; i++) {
    const a = angles[i];
    const startR = 2.6 + hash(i) * 0.5;
    const pts = [
      new T.Vector3(cos(a) * startR, 0.3 + hash(i + 1) * 0.15, sin(a) * startR),
      new T.Vector3(cos(a) * (startR - 0.75), 0.38, sin(a) * (startR - 0.75)),
      new T.Vector3(cos(a) * 1.28, -0.15, sin(a) * 1.28),
      new T.Vector3(cos(a) * 0.86, -1.05, sin(a) * 0.86),
      new T.Vector3(cos(a) * 0.38, -2.0 - hash(i + 2) * 0.25, sin(a) * 0.38),
    ];
    const curve = new T.CatmullRomCurve3(pts);
    const tube = mk(strands, new T.TubeGeometry(curve, 30, 0.15 + hash(i + 4) * 0.07, 8, false), strandMat, 0, 0, 0);
    const end = pts[pts.length - 1];
    sphM(strands, 0.3 + hash(i + 4) * 0.12, strandMat, end.x, end.y + 0.05, end.z);
    // little pebbles riding the strand
    sphM(strands, 0.11, M.flowRock2, pts[2].x + 0.18 * cos(a + 1), pts[2].y + 0.12, pts[2].z + 0.18 * sin(a + 1));
  }
  // rim pebbles
  for (let i = 0; i < 14; i++) {
    const a = hash(i * 3.3) * PI * 2;
    const r = 1.7 + hash(i * 5.1) * 2.4;
    sphM(g, 0.12 + hash(i + 2) * 0.14, M.flowRock2, cos(a) * r, 0.05 + 0.2 * Math.exp(-Math.pow(r / 1.22, 3.0)), sin(a) * r, 1, 0.7, 1);
  }

  // particles: embers, steam/dust
  const dust = createParticleEmitter({ count: 70, kind: "dust", origin: [0, -1.2, 0.3], spread: 1.1, riseSpeed: 1.5, size: 0.18 });
  g.add(dust.points);
  const smoke = createParticleEmitter({ count: 50, kind: "smoke", origin: [0, -1.6, 0], spread: 0.85, riseSpeed: 1.0, size: 0.66 });
  (smoke.points.material as any).opacity = 0.22;
  g.add(smoke.points);
  const embers = makeSnow(80, [8, 6, 8], [0, 0.8, 0], 0.05, 0xffa050, 0.8);
  g.add(embers.points);

  return { group: g, sheet, sheetGeo, sheetMat, updateSheet, strands, ringMat, coreMat, deepLight, dust, smoke, embers, ring1, ring2, core };
}

// ------------------------------------------------------------------ init ----
let hemi: any, sun: any, fill: any, ambient: any;
const win = window as unknown as Record<string, any>;
let lastShot = -1;

async function init() {
  const A = "/assets";
  const [
    hdri, rust, concrete, ballast, sleeper, sand, sandFine, ballastRock, concreteRock,
    barrel, crate1, crate2, utility, boulder,
  ] = await Promise.all([
    loadHdriEnv(renderer, `${A}/hdri/kloofendal_48d_partly_cloudy_puresky_2k.hdr`),
    loadPbrSet(`${A}/textures/weathered_iron`, 2, 2),
    loadPbrSet(`${A}/textures/depot_concrete`, 2, 2),
    loadPbrSet(`${A}/textures/railway_ballast`, 2, 2),
    loadPbrSet(`${A}/textures/railway_sleeper`, 2, 2),
    loadPbrSet(`${A}/textures/outback_sand`, 2, 2),
    loadPbrSet(`${A}/textures/outback_sand`, 3, 3),
    loadPbrSet(`${A}/textures/railway_ballast`, 4, 6),
    loadPbrSet(`${A}/textures/depot_concrete`, 3, 5),
    loadNormalizedAsset(`${A}/models/props/Barrel_01/Barrel_01_1k.gltf`, 1.05),
    loadNormalizedAsset(`${A}/models/props/wooden_crate_01/wooden_crate_01_1k.gltf`, 1.1),
    loadNormalizedAsset(`${A}/models/props/wooden_crate_02/wooden_crate_02_1k.gltf`, 0.92),
    loadNormalizedAsset(`${A}/models/props/utility_box_01/utility_box_01_1k.gltf`, 1.18),
    loadNormalizedAsset(`${A}/models/nature/boulder_01/boulder_01_1k.gltf`, 2.2),
  ]);
  G.assets = { barrel, crate1, crate2, utility, boulder, boulder1: boulder };

  // --- materials ---
  M.snow = pbrMaterial(concrete, { color: 0xdde8f2, roughness: 1, metalness: 0.0, normalScale: 0.55, envMapIntensity: 0.45 });
  M.hill = new T.MeshStandardMaterial({ color: 0x6e8ba8, roughness: 1, metalness: 0 });
  M.hillNight = new T.MeshStandardMaterial({ color: 0x1b2838, roughness: 1, metalness: 0 });
  M.rustLid = pbrMaterial(rust, { color: 0xb59d86, roughness: 0.82, metalness: 0.6, normalScale: 1.7, envMapIntensity: 1.0 });
  M.rustTop = pbrMaterial(rust, { color: 0xcdb49a, roughness: 0.7, metalness: 0.68, normalScale: 1.5, envMapIntensity: 1.15 });
  M.rustRed = pbrMaterial(rust, { color: 0xb8563a, roughness: 0.86, metalness: 0.5, normalScale: 1.5, envMapIntensity: 0.9 });
  M.ironDark = pbrMaterial(rust, { color: 0x8c929c, roughness: 0.58, metalness: 0.82, normalScale: 1.2, envMapIntensity: 1.1 });
  M.steelBright = pbrMaterial(rust, { color: 0xc9d0d8, roughness: 0.36, metalness: 0.92, normalScale: 0.8, envMapIntensity: 1.45 });
  M.yellowPaint = new T.MeshStandardMaterial({ color: 0xe8b62a, roughness: 0.6, metalness: 0.25 });
  M.blackPaint = new T.MeshStandardMaterial({ color: 0x16181c, roughness: 0.72, metalness: 0.3 });
  M.container = pbrMaterial(concrete, { color: 0x4e6070, roughness: 0.8, metalness: 0.35, normalScale: 1.1, envMapIntensity: 0.8 });
  M.cable = new T.MeshStandardMaterial({ color: 0x15171a, roughness: 0.62, metalness: 0.4 });
  M.stripeMat = new T.MeshStandardMaterial({ map: makeStripeTexture(), roughness: 0.62, metalness: 0.28 });
  M.platform = pbrMaterial(ballast, { color: 0x5c6672, roughness: 0.82, metalness: 0.55, normalScale: 1.3, envMapIntensity: 0.85 });
  M.pipeBlue = pbrMaterial(rust, { color: 0x3f73a8, roughness: 0.55, metalness: 0.65, normalScale: 1.0, envMapIntensity: 1.0 });
  M.seamRock = new T.MeshStandardMaterial({ color: 0x181616, roughness: 0.96, metalness: 0.05 });
  M.boreDark = new T.MeshBasicMaterial({ color: 0x040506 });
  M.woodDark = new T.MeshStandardMaterial({ color: 0x3a2a1c, roughness: 0.95 });
  M.pine = new T.MeshStandardMaterial({ color: 0x1e3830, roughness: 0.95 });
  const strataCols = [0x7a5c46, 0x8a644c, 0x6e6a6c, 0x5d5f68, 0x7d5646, 0x55545e, 0x8a6048, 0x5e5148, 0x4a4446];
  M.strata = strataCols.map((c, i) => pbrMaterial([sand, concrete, ballast][i % 3], { color: c, roughness: 0.97, metalness: 0.03, normalScale: 1.6, envMapIntensity: 0.45 }));
  M.rockSet = ballastRock;
  M.flowRock = pbrMaterial(sandFine, { color: 0x9a7a5e, roughness: 0.82, metalness: 0.05, normalScale: 2.0, envMapIntensity: 0.4 });
  M.flowRock2 = pbrMaterial(concreteRock, { color: 0x7a5c46, roughness: 0.9, metalness: 0.04, normalScale: 1.8, envMapIntensity: 0.32 });
  M.hotMetal = new T.MeshStandardMaterial({ color: 0x3a241c, roughness: 0.4, metalness: 0.8, emissive: 0xff5a18, emissiveIntensity: 2.8 });
  M.teeth = new T.MeshStandardMaterial({ color: 0xd8dde2, roughness: 0.32, metalness: 0.95, envMapIntensity: 1.5 });
  M.lavaTex = makeLavaTexture();
  M.lavaTex.repeat.set(2, 5);
  M.lavaTex.needsUpdate = true;

  // --- scene / camera ---
  scene = new T.Scene();
  scene.background = new T.Color(0x0a1320);
  scene.environment = hdri.envMap;
  scene.fog = new T.Fog(0x0a1320, 14, 46);
  cam = new T.PerspectiveCamera(46, W / H, 0.1, 320);
  cam.position.set(3.9, 2.5, 7.2);
  cam.lookAt(0, 0.45, 0.6);

  hemi = new T.HemisphereLight(0xbcd4f0, 0x2a3140, 0.55);
  scene.add(hemi);
  sun = new T.DirectionalLight(0xffffff, 2.0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -18;
  sun.shadow.camera.right = 18;
  sun.shadow.camera.top = 18;
  sun.shadow.camera.bottom = -18;
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 80;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);
  scene.add(sun.target);
  fill = new T.DirectionalLight(0x7fb0ff, 0.4);
  scene.add(fill);
  ambient = new T.AmbientLight(0xffffff, 0.15);
  scene.add(ambient);

  // --- build sets ---
  G.surface = buildSurface();
  G.shaft = buildShaft();
  G.everest = buildEverest();
  G.drill = buildDrill();
  G.tunnel = buildTunnel();
  G.plastic = buildPlastic();
  for (const k of ["surface", "shaft", "everest", "drill", "tunnel", "plastic"]) {
    scene.add(G[k].group);
    G[k].group.visible = false;
  }

  const post = createPostPipeline(renderer, scene, cam, W, H);
  composer = post.composer;
  bloomPass = post.bloom;

  win.__renderFrame = renderFrame;
  win.__frameDataUrl = (f: number) => {
    renderFrame(f);
    return outCanvas.toDataURL("image/jpeg", 0.92);
  };
  win.__totalFrames = Math.round(TOTAL_DUR * FPS);
  win.__shots = SHOTS;
  win.__beats = BEATS.map((b) => ({ tokens: b.tokens.map((t) => t.text), s: b.s, e: b.e }));

  try {
    const f = new FontFace("InterLocal", 'url("inter.woff2")', { weight: "900" });
    await f.load();
    document.fonts.add(f);
  } catch (e) {
    console.warn("font warning", e);
  }
  await document.fonts.ready;
  win.__ready = true;
}

// ------------------------------------------------------------ shot logic ----
function applyEnv(id: string) {
  let bg = 0x0a1320, fogC = 0x0a1320, fogN = 14, fogF = 46;
  let hemiS = 0x9ab8e0, hemiG = 0x1e2634, hemiI = 0.55;
  let sunC = 0xbcd6ff, sunI = 2.3, sunP: [number, number, number] = [-7, 10, 6];
  let fillI = 0.35, ambI = 0.12, exp = 1.06, bS = 0.32, bR = 0.5, bT = 0.82;
  let sunTarget: [number, number, number] = [0, 0, 0];
  if (id === "hook") {
    bg = fogC = 0x0a1320; fogN = 14; fogF = 48; hemiI = 0.55; sunI = 2.3; fillI = 0.35; ambI = 0.12; exp = 1.06; bS = 0.3; bR = 0.5; bT = 0.84;
  } else if (id === "lid") {
    bg = fogC = 0x07101c; fogN = 16; fogF = 58; hemiS = 0x9fc0ec; hemiG = 0x232c3e; hemiI = 0.62; sunC = 0xb8d4ff; sunI = 2.2; sunP = [-8, 10, 6]; fillI = 0.42; ambI = 0.24; exp = 1.14; bS = 0.34; bR = 0.55; bT = 0.82;
  } else if (id === "everest") {
    bg = 0x86b8e6; fogC = 0xa9cdec; fogN = 24; fogF = 78; hemiS = 0xd2e8ff; hemiG = 0x9fb2c8; hemiI = 0.95; sunC = 0xfff2dc; sunI = 3.0; sunP = [-13, 17, 11]; fillI = 0.55; ambI = 0.2; exp = 1.02; bS = 0.2; bR = 0.4; bT = 0.92;
  } else if (id === "years") {
    bg = fogC = 0x101823; fogN = 16; fogF = 52; hemiS = 0x8da8c8; hemiG = 0x2b241e; hemiI = 0.48; sunC = 0xc2d6f2; sunI = 1.8; sunP = [-9, 11, 8]; fillI = 0.35; ambI = 0.15; exp = 1.08; bS = 0.38; bR = 0.55; bT = 0.8;
  } else if (id === "heat") {
    bg = 0x150a06; fogC = 0x2b120a; fogN = 7; fogF = 30; hemiS = 0xff9a66; hemiG = 0x220c08; hemiI = 0.35; sunC = 0xffb37a; sunI = 0.45; sunP = [1, 6, 6]; fillI = 0.22; ambI = 0.08; exp = 1.12; bS = 0.48; bR = 0.6; bT = 0.78;
  } else if (id === "plastic") {
    bg = 0x130805; fogC = 0x2e130b; fogN = 9; fogF = 34; hemiS = 0xff9a66; hemiG = 0x1e0a06; hemiI = 0.38; sunC = 0xffd2a8; sunI = 1.55; sunP = [4, 8, 6]; fillI = 0.18; ambI = 0.1; exp = 1.1; bS = 0.42; bR = 0.55; bT = 0.8;
  } else if (id === "broke") {
    bg = 0x140806; fogC = 0x2a0f0a; fogN = 6; fogF = 28; hemiS = 0xff8a5c; hemiG = 0x1c0806; hemiI = 0.32; sunC = 0xffb37a; sunI = 0.35; sunP = [1, 6, 6]; fillI = 0.16; ambI = 0.08; exp = 1.14; bS = 0.5; bR = 0.62; bT = 0.76;
  } else if (id === "sealed") {
    bg = fogC = 0x0b1626; fogN = 14; fogF = 48; hemiS = 0xaac6ea; hemiG = 0x283244; hemiI = 0.62; sunC = 0xd6e6ff; sunI = 2.5; sunP = [-6, 9, 7]; fillI = 0.4; ambI = 0.14; exp = 1.06; bS = 0.3; bR = 0.5; bT = 0.84;
  } else {
    bg = fogC = 0x0b1626; fogN = 14; fogF = 48; hemiS = 0xaac6ea; hemiG = 0x283244; hemiI = 0.62; sunC = 0xd6e6ff; sunI = 2.5; sunP = [-6, 9, 7]; fillI = 0.4; ambI = 0.14; exp = 1.07; bS = 0.3; bR = 0.5; bT = 0.84;
  }
  scene.background.set(bg);
  scene.fog = new T.Fog(fogC, fogN, fogF);
  hemi.color.set(hemiS);
  hemi.groundColor.set(hemiG);
  hemi.intensity = hemiI;
  sun.color.set(sunC);
  sun.intensity = sunI;
  sun.position.set(...sunP);
  sun.target.position.set(...sunTarget);
  sun.target.updateMatrixWorld();
  fill.intensity = fillI;
  ambient.intensity = ambI;
  renderer.toneMappingExposure = exp;
  bloomPass.strength = bS;
  bloomPass.radius = bR;
  bloomPass.threshold = bT;
}

function updateSurface(t: number, mode: string, u: number) {
  const S = G.surface;
  // lid landing / rattle
  let lidY = 0;
  if (mode === "hook") {
    lidY = 0.012 * sin(t * 9.5) * Math.exp(-t * 1.3);
  } else if (mode === "sealed") {
    const land = 0.10;
    if (u < land) lidY = 0.55 * (1 - easeOutCubic(u / land));
    else {
      const b = u - land;
      lidY = 0.035 * Math.exp(-b * 11) * Math.sin(b * 46);
    }
  }
  S.lid.position.y = lidY;
  // seam glow & light
  let glow = 0.5, gi = 2;
  if (mode === "hook") {
    const pulse = 0.72 + 0.28 * sin(t * 7.2);
    glow = pulse;
    S.seamMat.color.setRGB(1.0, 0.35 + 0.12 * pulse, 0.1 + 0.05 * pulse);
    S.seamLight.intensity = 5.2 + 2.6 * sin(t * 6.8);
  } else {
    const since = mode === "sealed" ? Math.max(0, u - 0.08) : 9;
    const cool = smooth(clamp(since / 1.9));
    glow = lerp(1.0, 0.32, cool);
    S.seamMat.color.setRGB(lerp(1.0, 0.55, cool), lerp(0.45, 0.18, cool), lerp(0.14, 0.05, cool));
    S.seamLight.intensity = lerp(7.8, 1.4, cool);
  }
  // seam emissive pulse on the top of the ring (no extra mesh: scale seam slightly)
  // snow + steam
  S.snow.update(t);
  S.steam.update(t);
  // beacons
  const bl = 0.45 + 0.55 * Math.pow(0.5 + 0.5 * sin(t * 3.6), 2);
  S.beaconMat.color.setRGB(bl, 0.12 * bl, 0.08 * bl);
  S.beacon.intensity = 1.0 + 3.2 * bl;
}

function renderFrame(frame: number) {
  const t = frame / FPS;
  let si = 0;
  for (let i = 0; i < SHOTS.length; i++) if (t >= SHOTS[i].start - 1e-6) si = i;
  const sh = SHOTS[si];
  const id = sh.id;
  const u = Math.max(0, t - sh.start);
  const dur = Math.max(0.1, sh.end - sh.start);
  const q = smooth(clamp(u / dur));

  if (si !== lastShot) {
    renderer.shadowMap.needsUpdate = true;
    lastShot = si;
  }
  applyEnv(id);
  cam.up.set(0, 1, 0);
  cam.fov = 46;
  cam.updateProjectionMatrix();
  cam.position.set(0, 0, 8);
  cam.lookAt(0, 0, 0);

  const show = (keys: string[]) => {
    for (const k of ["surface", "shaft", "everest", "drill", "tunnel", "plastic"]) G[k].group.visible = keys.includes(k);
  };

  if (id === "hook") {
    show(["surface"]);
    updateSurface(t, "hook", u);
    const shake = Math.exp(-t * 4.2) * 0.055;
    cam.position.set(
      lerp(3.95, 2.6, q) + sin(t * 41) * shake,
      lerp(2.5, 1.6, q) + cos(t * 47) * shake,
      lerp(7.3, 5.2, q),
    );
    cam.lookAt(lerp(-0.12, 0.02, q), lerp(0.5, 0.38, q), lerp(0.3, 0.8, q));
    cam.fov = 44;
    cam.updateProjectionMatrix();
    composer.render();
    ctx.drawImage(glCanvas, 0, 0, W, H);
    drawHookOverlay(t, u, dur);
    drawTopTag("KOLA SUPERDEEP / 12,262 m", "#ff5a3a");
  } else if (id === "lid") {
    show(["shaft"]);
    const S = G.shaft;
    S.bit.rotation.y = t * 4.6;
    S.shaftGlow.intensity = 14 + 4 * sin(t * 7.5);
    S.dust.update(t);
    S.snow.update(t);
    const e = smooth(q);
    cam.position.set(
      lerp(2.3, 1.05, e) + sin(e * PI) * 0.4,
      lerp(6.9, -11.6, e) + sin(e * PI) * 0.35,
      lerp(11.4, 10.4, e),
    );
    cam.lookAt(0, lerp(2.8, -13.6, e), 0);
    cam.fov = 50;
    cam.updateProjectionMatrix();
    composer.render();
    ctx.drawImage(glCanvas, 0, 0, W, H);
    drawDepthGauge(t, u, dur);
    drawExplorer(566, 1300, 1.04, explorerPose("explain", t, { look: 0.35, armR: 1.5 + 0.12 * sin(t * 3.0), armL: 0.5 }));
    drawTopTag("THE DEEPEST HOLE ON EARTH", "#ffd24a");
  } else if (id === "everest") {
    show(["everest"]);
    const S = G.everest;
    S.plume.update(t);
    S.snow.update(t);
    const e = smooth(q);
    cam.position.set(lerp(0.9, -0.5, e), lerp(-1.4, -2.0, e), lerp(35.2, 33.4, e));
    cam.lookAt(0, -2.15, 0);
    cam.fov = 44;
    cam.updateProjectionMatrix();
    composer.render();
    ctx.drawImage(glCanvas, 0, 0, W, H);
    drawEverestOverlay(t, u, dur);
    drawExplorer(126, 1318, 0.98, explorerPose("explain", t, { look: 0.55, armR: 1.75 + 0.12 * sin(t * 3.1), armL: 0.42 }), 1);
    drawTopTag("DEPTH CHECK / 1 UNIT = 1 KM", "#ffd24a");
  } else if (id === "years") {
    show(["drill"]);
    const S = G.drill;
    S.bit.rotation.y = t * 7.2;
    S.rotary = 0;
    S.contactMat.opacity = 0.62 + 0.3 * (0.5 + 0.5 * sin(t * 17));
    S.contact.scale.setScalar(0.92 + 0.12 * sin(t * 12));
    S.contactLight.intensity = 16 + 6 * sin(t * 13.5);
    S.sparks.update(t * 2.0);
    S.chips.update(t * 2.5 + 0.4);
    S.smoke.update(t * 1.1);
    S.dust.update(t * 1.7);
    S.snow.update(t);
    const bl = 0.4 + 0.6 * Math.pow(0.5 + 0.5 * sin(t * 3.8), 2);
    S.beaconMat.color.setRGB(bl, 0.14 * bl, 0.08 * bl);
    S.beaconLight.intensity = 1.5 + 4.5 * bl;
    const e = smooth(q);
    cam.position.set(lerp(5.2, 1.75, e) - sin(e * PI) * 0.6, lerp(3.9, 1.42, e), lerp(9.4, 5.55, e));
    cam.lookAt(lerp(0.2, 0.25, e), lerp(3.0, 1.55, e), lerp(-1.2, 0.85, e));
    cam.fov = 46;
    cam.updateProjectionMatrix();
    composer.render();
    ctx.drawImage(glCanvas, 0, 0, W, H);
    drawYearOverlay(t, u, dur);
    drawExplorer(570, 1304, 1.05, explorerPose("dig", t, { propR: undefined, eyes: "dot", mouth: "teeth", brow: 0.32, armR: 1.25 + 0.25 * sin(t * 6.2), bendR: 34, armL: 0.58, lean: 0.09, look: 0.8 }));
    drawTopTag("KOLA SG-3 / DRILLING", "#ffd24a");
  } else if (id === "heat") {
    show(["tunnel"]);
    const S = G.tunnel;
    S.intact.visible = true;
    S.broken.visible = false;
    S.sparks.points.visible = true;
    S.steam.points.visible = true;
    S.brokeSparks.points.visible = false;
    S.dust.points.visible = false;
    S.bitGroup.rotation.y = t * 5.0;
    S.contactMat.opacity = 0.62 + 0.3 * (0.5 + 0.5 * sin(t * 16));
    S.contactLight.intensity = 22 + 8 * sin(t * 13);
    S.deepLight.intensity = 30 + 6 * sin(t * 2.2);
    S.sparks.update(t * 1.55);
    S.steam.update(t * 1.35);
    S.embers.update(t * 1.25);
    S.shimmers.forEach((sh: any, i: number) => {
      sh.scale.x = 1 + 0.07 * sin(t * 4.2 + i * 2);
      sh.position.y = -1.9 - i * 0.3 + 0.12 * sin(t * 3.1 + i);
      (sh.material as any).opacity = 0.07 + 0.03 * sin(t * 6 + i);
    });
    cam.position.set(lerp(1.55, 0.22, q) + 0.05 * sin(t * 1.3), lerp(1.05, 0.42, q), lerp(5.5, 3.35, q));
    cam.lookAt(lerp(0.1, 0.5, q), lerp(-0.45, -1.15, q), -5.2);
    cam.fov = 48;
    cam.updateProjectionMatrix();
    composer.render();
    ctx.drawImage(glCanvas, 0, 0, W, H);
    drawThermoOverlay(t, u, dur);
    drawExplorer(570, 1304, 1.05, heatPose(t));
    drawTopTag("12 KM DOWN / KOLA SG-3", "#ff7a3a");
  } else if (id === "plastic") {
    show(["plastic"]);
    const S = G.plastic;
    S.updateSheet(t);
    S.strands.position.y = 0.035 * sin(t * 1.5);
    S.ringMat.opacity = 0.62 + 0.25 * sin(t * 3.6);
    S.core.scale.set(1.25 + 0.08 * sin(t * 4.2), 0.6 + 0.06 * sin(t * 4.2), 1.25 + 0.08 * sin(t * 4.2));
    S.deepLight.intensity = 28 + 6 * sin(t * 3.1);
    S.dust.update(t * 1.4);
    S.smoke.update(t * 1.1);
    S.embers.update(t * 1.3);
    const e = smooth(q);
    cam.position.set(lerp(4.3, -1.7, e), lerp(3.35, 2.35, e), lerp(6.9, 6.1, e) + sin(e * PI) * 0.8);
    cam.lookAt(0, lerp(-0.35, -0.85, e), 0);
    cam.fov = 43;
    cam.updateProjectionMatrix();
    composer.render();
    ctx.drawImage(glCanvas, 0, 0, W, H);
    drawPlasticOverlay(t, u, dur);
    drawExplorer(570, 1304, 1.06, explorerPose("shock", t, { mouth: "o", eyes: "ring", brow: -0.6, armR: 2.12 + 0.06 * sin(t * 9), armL: 2.0, look: 0.5, headRot: 0.1 }));
    drawTopTag("PLASTIC DEFORMATION", "#ff7a3a");
  } else if (id === "broke") {
    show(["tunnel"]);
    const S = G.tunnel;
    S.intact.visible = false;
    S.broken.visible = true;
    S.sparks.points.visible = false;
    S.steam.points.visible = false;
    S.brokeSparks.points.visible = true;
    S.dust.points.visible = true;
    S.brokeSparks.update(0.15 + t * 1.85);
    S.dust.update(t * 1.5);
    S.embers.update(t * 1.25);
    S.deepLight.intensity = 22 + 4 * sin(t * 2.4);
    S.redLights.forEach((pl: any, i: number) => {
      const b = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * sin(t * 11 + i * 1.9), 2);
      pl.intensity = 3 + 16 * b;
    });
    const shake = Math.exp(-u * 3.4);
    cam.position.set(
      lerp(1.8, 1.0, q) + sin(t * 49) * 0.055 * shake,
      lerp(0.3, -0.16, q) + cos(t * 57) * 0.05 * shake,
      lerp(4.85, 3.55, q),
    );
    cam.lookAt(lerp(0.85, 0.95, q), lerp(-1.05, -1.72, q), -4.4);
    cam.fov = 49;
    cam.updateProjectionMatrix();
    composer.render();
    ctx.drawImage(glCanvas, 0, 0, W, H);
    drawBrokeOverlay(t, u, dur);
    drawExplorer(568, 1304, 1.07, explorerPose("shock", t, { mouth: "open", eyes: "ring", brow: -0.72, armR: 2.32 + 0.06 * sin(t * 14), armL: 2.18, lean: -0.14, headDY: -7, look: 0.25, sweat: true }));
    drawTopTag("DRILL SNAP / KOLA SG-3", "#ff4938");
  } else if (id === "sealed" || id === "question" || id === "cta") {
    show(["surface"]);
    const frozen = id !== "sealed";
    const tf = frozen ? SHOT.question.start : t;
    const uf = frozen ? 9.0 : u;
    updateSurface(tf, id === "sealed" ? "sealed" : "frozen", uf);
    let lidY = 0;
    if (id === "sealed") {
      const land = 0.10;
      if (u < land) lidY = 0.55 * (1 - easeOutCubic(u / land));
      else {
        const b = u - land;
        lidY = 0.035 * Math.exp(-b * 11) * Math.sin(b * 46);
      }
      G.surface.lid.position.y = lidY;
    }
    if (id === "sealed") {
      const e = smooth(q);
      cam.position.set(lerp(4.9, 3.15, e), lerp(3.15, 2.2, e), lerp(9.3, 6.9, e));
      cam.lookAt(0, 0.45, 0.55);
      cam.fov = 44;
    } else if (id === "question") {
      cam.position.set(lerp(2.85, 2.5, q), lerp(1.82, 1.56, q), lerp(5.95, 5.35, q));
      cam.lookAt(0, 0.45, 0.75);
      cam.fov = 43;
    } else {
      cam.position.set(lerp(2.35, 1.78, q), lerp(1.45, 1.12, q), lerp(5.15, 4.2, q));
      cam.lookAt(0, 0.44, 0.85);
      cam.fov = 43;
    }
    cam.updateProjectionMatrix();
    composer.render();
    ctx.drawImage(glCanvas, 0, 0, W, H);
    if (id === "sealed") {
      drawSealShock(u);
      drawSealedStamp(u);
      drawExplorer(568, 1304, 1.05, sealPose(t, u));
      drawTopTag("KOLA SG-3 / SEALED", "#ffd24a");
    } else if (id === "question") {
      drawQuestionOverlay(t, u, dur);
      drawExplorer(570, 1304, 1.06, questionPose(t));
      drawTopTag("KOLA SG-3 / THE DECISION", "#ffd24a");
    } else {
      drawCtaOverlay(t, u, dur);
      drawExplorer(572, 1304, 1.08, ctaPose(t));
      drawTopTag("JOIN THE PACK", "#ffd24a");
    }
  }

  drawCaptions(t);
  drawVignette();
}

// ------------------------------------------------------------ pose helpers --
function explorerPose(name: string, t: number, extra: Record<string, unknown> = {}) {
  return { ...(getExpressionPose(name as any, t) as any), ...extra };
}
function heatPose(t: number) {
  return {
    ...(getExpressionPose("warn", t) as any),
    eyes: "half",
    mouth: "squiggle",
    brow: -0.18,
    armR: 1.95 + 0.28 * sin(t * 2.6),
    bendR: 118,
    armL: 0.55,
    bendL: 30,
    look: 0.3,
    headRot: 0.06 * sin(t * 1.4),
    sweat: true,
    steam: true,
  };
}
function sealPose(t: number, u: number) {
  const relief = clamp((u - 0.55) / 0.6);
  return {
    ...(getExpressionPose("warn", t) as any),
    eyes: relief > 0.6 ? "half" : "half",
    mouth: "line",
    brow: 0.3 - 0.12 * relief,
    armR: 1.55 - 0.25 * relief,
    bendR: 28,
    armL: 0.52,
    look: 0.15 + 0.12 * relief,
    lean: -0.03,
    headRot: 0.04 * sin(t * 1.8),
  };
}
function questionPose(t: number) {
  return {
    ...(getExpressionPose("curious", t) as any),
    eyes: "ring",
    mouth: "o",
    brow: -0.45,
    armR: 1.72 + 0.1 * sin(t * 3.2),
    bendR: 72,
    armL: 0.5,
    look: 0.55,
    headRot: 0.1 + 0.04 * sin(t * 2.4),
    lean: 0.03,
  };
}
function ctaPose(t: number) {
  return {
    ...(getExpressionPose("wave", t) as any),
    eyes: "arc",
    mouth: "grin",
    brow: -0.1,
    armR: 2.2 + 0.3 * sin(t * 7.0),
    bendR: 44,
    armL: 0.42,
    look: 0.55,
    lean: -0.02,
  };
}

// --------------------------------------------------------------- overlays ---
function fitSize(text: string, maxSize: number, maxW: number, weight = 900) {
  let size = maxSize;
  ctx.font = `${weight} ${size}px InterLocal, "Arial Black", sans-serif`;
  const w = ctx.measureText(text).width;
  if (w > maxW) size = Math.max(10, Math.floor(size * maxW / w));
  return size;
}
function txt(s: string, x: number, y: number, size: number, fill: string, stroke = "rgba(8,9,14,0.95)", lw = 10, align = "center") {
  ctx.save();
  ctx.font = `900 ${size}px InterLocal, "Arial Black", sans-serif`;
  ctx.textAlign = align as any;
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  if (lw > 0) {
    ctx.lineWidth = lw;
    ctx.strokeStyle = stroke;
    ctx.strokeText(s, x, y);
  }
  ctx.fillStyle = fill;
  ctx.fillText(s, x, y);
  ctx.restore();
}
function panel(x: number, y: number, w: number, h: number, r: number, fill = "rgba(8,10,16,0.82)", stroke: string | null = null, lw = 3) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  ctx.restore();
}
function drawTopTag(label: string, color = "#ffd24a") {
  ctx.save();
  ctx.font = "900 19px InterLocal, sans-serif";
  const tw = ctx.measureText(label).width + 54;
  panel(26, 38, tw, 40, 20, "rgba(8,10,16,0.78)", color, 2.5);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(46, 58, 5.5, 0, PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 59, 59);
  ctx.restore();
}

function drawHookOverlay(t: number, u: number, dur: number) {
  const slam = easeOutCubic(clamp((u + 0.02) / 0.18));
  const sc = lerp(1.14, 1, slam);
  ctx.save();
  ctx.translate(W * 0.5, 230);
  ctx.scale(sc, sc);
  const s1 = fitSize("DO NOT", 146, 650);
  txt("DO NOT", 0, -82, s1, "#ffd84d", "#101016", 22);
  const s2 = fitSize("OPEN THIS.", 116, 660);
  txt("OPEN THIS.", 0, 64, s2, "#ffffff", "#101016", 20);
  ctx.restore();
  // danger strip
  const a = clamp((u - 0.15) / 0.3);
  if (a > 0) {
    ctx.save();
    ctx.globalAlpha = a;
    const w = 340;
    panel(W * 0.5 - w / 2, 388, w, 48, 10, "#c9251c", "#ffd84d", 2.5);
    ctx.fillStyle = "#fff";
    ctx.font = "900 22px InterLocal, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("DANGER / SEALED SHAFT", W * 0.5, 413);
    ctx.restore();
  }
  drawExplorer(570, 1308, 1.12, explorerPose("shock", t, {
    eyes: "ring",
    mouth: "open",
    brow: -0.62,
    armR: 2.24 + 0.05 * sin(t * 12),
    armL: 2.06,
    lean: -0.12 + 0.02 * sin(t * 3),
    headDY: -6,
    look: 0.22,
    sweat: true,
  }));
}

function drawDepthGauge(t: number, u: number, dur: number) {
  const p = clamp((u - 0.12) / (dur * 0.80));
  const dp = smooth(p);
  const meters = Math.round((12262 * dp) / 1) * 1;
  // readout card
  panel(26, 96, 316, 108, 18, "rgba(6,10,16,0.84)", "#ffd24a", 3);
  ctx.save();
  ctx.fillStyle = "#ffd24a";
  ctx.font = "900 18px InterLocal, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("DEPTH BELOW SURFACE", 48, 122);
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 54px InterLocal, sans-serif";
  ctx.fillText(`${meters.toLocaleString("en-US")} m`, 46, 170);
  ctx.restore();
  // vertical gauge
  const gx = 62, top = 248, bot = 846, trackW = 24;
  panel(gx - 4, top - 4, trackW + 8, bot - top + 8, 16, "rgba(6,10,16,0.78)", "rgba(255,255,255,0.35)", 2);
  const yMark = lerp(top, bot, dp);
  const grad = ctx.createLinearGradient(0, top, 0, bot);
  grad.addColorStop(0, "#ffd24a");
  grad.addColorStop(0.5, "#ff8a2a");
  grad.addColorStop(1, "#ff3b2a");
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(gx, top, trackW, Math.max(8, yMark - top), 12);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();
  // ticks
  ctx.save();
  ctx.textBaseline = "middle";
  for (const km of [0, 4, 8, 12]) {
    const yy = lerp(top, bot, km / 12.262);
    ctx.strokeStyle = "rgba(255,255,255,0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(gx + trackW + 6, yy);
    ctx.lineTo(gx + trackW + 20, yy);
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 21px InterLocal, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`${km} km`, gx + trackW + 28, yy);
  }
  ctx.restore();
  // marker bubble
  ctx.save();
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#0b0c12";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(gx + trackW / 2, yMark, 15, 0, PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#ff7a24";
  ctx.beginPath();
  ctx.arc(gx + trackW / 2, yMark, 7, 0, PI * 2);
  ctx.fill();
  ctx.restore();
  // final tag
  if (dp > 0.985) {
    const s = easeBack(clamp((u - (0.12 + dur * 0.80)) / 0.3));
    ctx.save();
    ctx.translate(186, 944);
    ctx.scale(lerp(1.3, 1, Math.min(1, s)), lerp(1.3, 1, Math.min(1, s)));
    panel(-132, -27, 264, 54, 12, "#c9251c", "#ffd84d", 2.5);
    txt("12,262 m / DEEPEST", 0, 1, 21, "#ffffff", "rgba(0,0,0,0.6)", 3);
    ctx.restore();
  }
}

function drawEverestOverlay(t: number, u: number, dur: number) {
  // surface line
  cam.updateMatrixWorld();
  const pL = projectScreen(cam, -8, 0, 0);
  const pR = projectScreen(cam, 8, 0, 0);
  ctx.save();
  ctx.setLineDash([12, 10]);
  ctx.strokeStyle = "rgba(255,255,255,0.8)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(20, pL.y);
  ctx.lineTo(W - 20, pR.y);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "rgba(8,10,16,0.78)";
  ctx.beginPath();
  ctx.roundRect(W * 0.5 - 64, pL.y - 16, 128, 32, 16);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 17px InterLocal, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("SURFACE", W * 0.5, pL.y + 1);
  ctx.restore();
  // pins
  const pPeak = projectScreen(cam, G.everest.peakX, G.everest.H_EV, 0);
  const pBot = projectScreen(cam, G.everest.kx, -G.everest.H_KOLA, 0);
  ctx.save();
  ctx.strokeStyle = "#ffd84d";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(pPeak.x, pPeak.y, 12, 0, PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#ffd84d";
  ctx.beginPath();
  ctx.arc(pPeak.x, pPeak.y, 5, 0, PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#ff7a24";
  ctx.beginPath();
  ctx.arc(pBot.x, pBot.y, 13, 0, PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#ff7a24";
  ctx.beginPath();
  ctx.arc(pBot.x, pBot.y, 5.5, 0, PI * 2);
  ctx.fill();
  ctx.restore();
  // Everest card (left, below the summit)
  const a1 = easeOutCubic(clamp((u + 0.03) / 0.25));
  ctx.save();
  ctx.globalAlpha = a1;
  panel(22, 238, 252, 104, 16, "rgba(8,12,20,0.82)", "#ffffff", 3);
  ctx.fillStyle = "#cfe6ff";
  ctx.font = "900 19px InterLocal, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("MOUNT EVEREST", 42, 268);
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 50px InterLocal, sans-serif";
  ctx.fillText("8,849 m", 40, 312);
  ctx.restore();
  // Kola card (right, above the shaft bottom)
  const a2 = easeOutCubic(clamp((u - 0.12) / 0.3));
  ctx.save();
  ctx.globalAlpha = a2;
  panel(W - 274, 862, 252, 104, 16, "rgba(8,12,20,0.86)", "#ff7a24", 3);
  ctx.fillStyle = "#ffb066";
  ctx.font = "900 19px InterLocal, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("KOLA SUPERDEEP HOLE", W - 254, 892);
  ctx.fillStyle = "#ffd84d";
  ctx.font = "900 50px InterLocal, sans-serif";
  ctx.fillText("12,262 m", W - 256, 936);
  ctx.restore();
  // deeper badge
  const a3 = easeBack(clamp((u - 0.3) / 0.35));
  if (a3 > 0) {
    ctx.save();
    ctx.translate(W * 0.5, 596);
    const sc = lerp(1.25, 1, Math.min(1.1, a3));
    ctx.scale(sc, sc);
    panel(-168, -27, 336, 54, 27, "#c9251c", "#ffd84d", 3);
    txt("+3,413 m DEEPER", 0, 1, 27, "#ffffff", "rgba(0,0,0,0.6)", 3);
    ctx.restore();
  }
}

function drawYearOverlay(t: number, u: number, dur: number) {
  const years = Math.min(22, Math.floor(22 * smooth(clamp((u - 0.1) / (dur * 0.72)))));
  const yearNow = 1970 + years;
  const done = years >= 22;
  const pop = easeBack(clamp((u + 0.02) / 0.22));
  ctx.save();
  ctx.translate(W * 0.5, 200);
  const sc = lerp(0.86, 1, Math.min(1.05, pop));
  ctx.scale(sc, sc);
  panel(-215, -92, 430, 184, 20, "rgba(7,10,16,0.84)", done ? "#ffd24a" : "rgba(255,255,255,0.3)", done ? 4 : 2);
  ctx.fillStyle = "#ffd24a";
  ctx.font = "900 18px InterLocal, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("DRILLING NON-STOP SINCE 1970", 0, -66);
  const s = fitSize(String(yearNow), 82, 330);
  txt(String(yearNow), 0, 1, s, done ? "#ffd84d" : "#ffffff", "#0b0c12", 10);
  ctx.fillStyle = done ? "#ffd84d" : "#e8edf4";
  ctx.font = "900 32px InterLocal, sans-serif";
  ctx.fillText(done ? "22 YEARS LATER" : `YEAR ${years + 1} OF 22`, 0, 62);
  ctx.restore();
  if (done) {
    const p = clamp((u - (0.1 + dur * 0.72)) / 0.25);
    if (p > 0 && p < 1) {
      ctx.save();
      ctx.strokeStyle = `rgba(255,216,77,${1 - p})`;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(W * 0.5, 200, 150 + p * 90, 0, PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }
}

function drawThermoOverlay(t: number, u: number, dur: number) {
  const frac = clamp((u - 0.1) / (dur * 0.72));
  const temp = Math.round(350 * smooth(frac));
  const hot = temp >= 340;
  panel(26, 96, 318, 112, 18, "rgba(10,6,5,0.84)", hot ? "#ff5a2a" : "#ffb066", 3);
  ctx.save();
  ctx.fillStyle = "#ffb066";
  ctx.font = "900 18px InterLocal, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("BOREHOLE TEMPERATURE", 48, 122);
  ctx.fillStyle = hot ? "#ff6a32" : "#ffffff";
  ctx.font = "900 58px InterLocal, sans-serif";
  ctx.fillText(`${temp}°C`, 46, 170);
  // thermometer
  const cx = 92, top = 268, bot = 806, wTube = 40, bulbY = 858, bulbR = 44;
  ctx.fillStyle = "rgba(8,8,12,0.8)";
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(cx - wTube / 2 - 6, top - 10, wTube + 12, bot - top + 20, 26);
  ctx.fill();
  ctx.stroke();
  // bulb
  ctx.beginPath();
  ctx.arc(cx, bulbY, bulbR + 6, 0, PI * 2);
  ctx.fillStyle = "rgba(8,8,12,0.86)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.stroke();
  // mercury level: map 0..400°C to top..bot
  const level = clamp(temp / 400);
  const yM = lerp(bot, top, level);
  const grad = ctx.createLinearGradient(0, bot, 0, top);
  grad.addColorStop(0, "#ff3b2a");
  grad.addColorStop(0.55, "#ff7a24");
  grad.addColorStop(1, "#ffd24a");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(cx - wTube / 2 + 3, yM, wTube - 6, bot - yM + 10, 16);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, bulbY, bulbR - 4, 0, PI * 2);
  ctx.fill();
  // glass highlight
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.beginPath();
  ctx.roundRect(cx - wTube / 2 + 6, top, 7, bot - top, 4);
  ctx.fill();
  // ticks
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  for (const deg of [0, 100, 200, 300, 400]) {
    const yy = lerp(bot, top, deg / 400);
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx + wTube / 2 + 8, yy);
    ctx.lineTo(cx + wTube / 2 + 26, yy);
    ctx.stroke();
    ctx.fillStyle = deg === 300 || deg === 400 ? "#ffd24a" : "#ffffff";
    ctx.font = "900 22px InterLocal, sans-serif";
    ctx.fillText(`${deg}°C`, cx + wTube / 2 + 34, yy);
  }
  // target marker at 350
  const y350 = lerp(bot, top, 350 / 400);
  ctx.fillStyle = hot ? "#ffd24a" : "#ff8a4a";
  ctx.beginPath();
  ctx.moveTo(cx - wTube / 2 - 12, y350);
  ctx.lineTo(cx - wTube / 2 - 28, y350 - 9);
  ctx.lineTo(cx - wTube / 2 - 28, y350 + 9);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // 12 km / 350 badge above character
  const ta = easeBack(clamp((u - dur * 0.62) / 0.3));
  if (ta > 0) {
    ctx.save();
    ctx.translate(500, 152);
    ctx.scale(lerp(1.2, 1, Math.min(1.08, ta)), lerp(1.2, 1, Math.min(1.08, ta)));
    ctx.rotate(0.03);
    panel(-128, -29, 256, 58, 14, "#c9251c", "#ffd84d", 3);
    txt("350°C AT 12 KM", 0, 1, 25, "#ffffff", "rgba(0,0,0,0.6)", 3);
    ctx.restore();
  }
}

function drawPlasticOverlay(t: number, u: number, dur: number) {
  const pop = easeBack(clamp((u + 0.02) / 0.24));
  ctx.save();
  ctx.translate(W * 0.5, 186);
  const sc = lerp(0.86, 1, Math.min(1.06, pop));
  ctx.scale(sc, sc);
  panel(-270, -84, 540, 168, 22, "rgba(8,6,6,0.82)", "rgba(255,170,90,0.85)", 3);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "900 48px InterLocal, sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.fillText("ROCK MOVED", 0, -36);
  const s = fitSize("LIKE PLASTIC", 74, 490);
  txt("LIKE PLASTIC", 0, 36, s, "#ffb24a", "#0b0c12", 10);
  ctx.restore();
}

function drawBrokeOverlay(t: number, u: number, dur: number) {
  const pop = easeBack(clamp((u + 0.02) / 0.2));
  ctx.save();
  ctx.translate(W * 0.5, 190);
  const sc = lerp(1.22, 1, Math.min(1.08, pop));
  ctx.scale(sc, sc);
  panel(-278, -90, 556, 180, 22, "rgba(10,6,6,0.86)", "#ff4938", 4);
  // corner glitch slashes
  ctx.strokeStyle = "#ff4938";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-250, -68);
  ctx.lineTo(-212, -68);
  ctx.moveTo(250, 68);
  ctx.lineTo(212, 68);
  ctx.stroke();
  const s = fitSize("DRILL BROKE", 96, 500);
  txt("DRILL BROKE", 0, -14, s, "#ffffff", "#0b0c12", 12);
  ctx.fillStyle = "#ffd84d";
  ctx.font = "900 29px InterLocal, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("22 YEARS / SNAPPED", 0, 54);
  ctx.restore();
  // snap flash for the first 0.25s
  if (u < 0.28) {
    ctx.save();
    const a = (1 - u / 0.28) * 0.55;
    const gr = ctx.createRadialGradient(W * 0.5, 560, 40, W * 0.5, 560, 520);
    gr.addColorStop(0, `rgba(255,220,160,${a})`);
    gr.addColorStop(1, "rgba(255,120,40,0)");
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }
}

function drawSealShock(u: number) {
  if (u < 0.62) {
    cam.updateMatrixWorld();
    const p = projectScreen(cam, 0, 0.6, 0.65);
    const k = u / 0.62;
    ctx.save();
    ctx.strokeStyle = `rgba(255,170,90,${(1 - k) * 0.85})`;
    ctx.lineWidth = 7 * (1 - k) + 1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 70 + k * 360, 0, PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

function drawSealedStamp(u: number) {
  const a = clamp((u - 0.28) / 0.32);
  if (a <= 0) return;
  const pop = Math.min(1.08, easeBack(clamp((u - 0.28) / 0.34)));
  ctx.save();
  ctx.translate(W * 0.5, 286);
  ctx.rotate(-0.085);
  const sc = lerp(1.35, 1, pop);
  ctx.scale(sc, sc);
  ctx.globalAlpha = clamp(a * 1.4);
  ctx.fillStyle = "rgba(8,10,14,0.76)";
  ctx.strokeStyle = "#ffd24a";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.roundRect(-288, -96, 576, 192, 20);
  ctx.fill();
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(-272, -80, 544, 160, 12);
  ctx.stroke();
  const s = fitSize("SEALED", 124, 500);
  txt("SEALED", 0, -12, s, "#ffd24a", "rgba(0,0,0,0.65)", 6);
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 34px InterLocal, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("F O R E V E R", 0, 58);
  ctx.restore();
}

function drawQuestionOverlay(t: number, u: number, dur: number) {
  const pop = easeOutCubic(clamp((u + 0.02) / 0.24));
  ctx.save();
  ctx.translate(W * 0.5, 206);
  ctx.scale(lerp(1.12, 1, pop), lerp(1.12, 1, pop));
  const s1 = fitSize("WOULD YOU", 104, 600);
  txt("WOULD YOU", 0, -74, s1, "#ffffff", "#0b0c12", 18);
  const s2 = fitSize("OPEN IT?", 134, 610);
  txt("OPEN IT?", 0, 46, s2, "#ffd84d", "#0b0c12", 20);
  ctx.restore();
  // debate chips
  const c1 = easeBack(clamp((u - 0.18) / 0.32));
  if (c1 > 0) {
    ctx.save();
    ctx.translate(318, 520);
    ctx.rotate(-0.055);
    const sc = lerp(1.3, 1, Math.min(1.08, c1));
    ctx.scale(sc, sc);
    panel(-214, -44, 428, 88, 44, "#d23326", "#ffd84d", 4);
    ctx.fillStyle = "#fff";
    ctx.font = "900 44px InterLocal, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("OPEN IT", 18, 2);
    // open lock glyph
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(-152, -6, 15, PI, PI * 1.9);
    ctx.stroke();
    ctx.fillStyle = "#ffd84d";
    ctx.beginPath();
    ctx.roundRect(-174, -6, 44, 34, 6);
    ctx.fill();
    ctx.restore();
  }
  const c2 = easeBack(clamp((u - 0.4) / 0.32));
  if (c2 > 0) {
    ctx.save();
    ctx.translate(398, 632);
    ctx.rotate(0.04);
    const sc = lerp(1.3, 1, Math.min(1.08, c2));
    ctx.scale(sc, sc);
    panel(-238, -44, 476, 88, 44, "#1d4f8f", "#bfe0ff", 4);
    ctx.fillStyle = "#fff";
    ctx.font = "900 39px InterLocal, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("KEEP IT SEALED", 16, 2);
    // closed lock glyph
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(-180, -8, 15, PI, PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#bfe0ff";
    ctx.beginPath();
    ctx.moveTo(-195, -8);
    ctx.lineTo(-195, 2);
    ctx.moveTo(-165, -8);
    ctx.lineTo(-165, 2);
    ctx.stroke();
    ctx.fillStyle = "#ffd84d";
    ctx.beginPath();
    ctx.roundRect(-202, 0, 44, 32, 6);
    ctx.fill();
    ctx.restore();
  }
}

function drawCtaOverlay(t: number, u: number, dur: number) {
  // soft dark backdrop panel
  const e = easeOutCubic(clamp((u + 0.02) / 0.28));
  ctx.save();
  ctx.globalAlpha = e;
  const gr = ctx.createLinearGradient(0, 250, 0, 800);
  gr.addColorStop(0, "rgba(4,6,10,0)");
  gr.addColorStop(0.18, "rgba(4,6,10,0.45)");
  gr.addColorStop(0.82, "rgba(4,6,10,0.45)");
  gr.addColorStop(1, "rgba(4,6,10,0)");
  ctx.fillStyle = gr;
  ctx.fillRect(0, 250, W, 550);
  ctx.restore();
  // card
  ctx.save();
  ctx.translate(W * 0.5, 500);
  const sc = lerp(0.86, 1, Math.min(1.05, e));
  ctx.scale(sc, sc);
  ctx.globalAlpha = e;
  panel(-322, -218, 644, 436, 28, "rgba(8,10,16,0.86)", "#ffd24a", 5);
  // inner corner accents
  ctx.strokeStyle = "rgba(255,210,74,0.55)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(-306, -202, 612, 404, 20);
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 62px InterLocal, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("COMMENT", 0, -158);
  ctx.restore();

  // PACK slam
  const pk = clamp((u - 0.32) / 0.2);
  if (pk > 0) {
    const ps = Math.min(1.06, easeBack(pk));
    ctx.save();
    ctx.translate(W * 0.5, 505);
    ctx.rotate(-0.035);
    ctx.scale(lerp(1.45, 1, ps), lerp(1.45, 1, ps));
    ctx.globalAlpha = clamp(pk * 2.2);
    const s = fitSize("PACK", 200, 560);
    // yellow shadow plate
    ctx.font = `900 ${s}px InterLocal, "Arial Black", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.lineWidth = 30;
    ctx.strokeStyle = "#0b0c12";
    ctx.strokeText("PACK", 0, 0);
    ctx.lineWidth = 14;
    ctx.strokeStyle = "#8f1d14";
    ctx.strokeText("PACK", 4, 7);
    ctx.fillStyle = "#ffd84d";
    ctx.fillText("PACK", 0, 0);
    ctx.restore();
  }
  // subtitle
  const sk = easeOutCubic(clamp((u - 0.72) / 0.26));
  if (sk > 0) {
    ctx.save();
    ctx.globalAlpha = sk;
    ctx.translate(W * 0.5, 660);
    ctx.translate(0, (1 - sk) * 14);
    panel(-272, -32, 544, 64, 16, "rgba(255,216,77,0.96)", "#0b0c12", 4);
    const s = fitSize("I WILL SEND THE SETUP", 42, 480);
    txt("I WILL SEND THE SETUP", 0, 1, s, "#0b0c12", "rgba(0,0,0,0)", 0);
    ctx.restore();
  }
  // bottom arrow hint
  const hk = clamp((u - 0.95) / 0.3);
  if (hk > 0) {
    ctx.save();
    ctx.globalAlpha = hk * (0.7 + 0.3 * sin(t * 5));
    ctx.translate(W * 0.5, 786);
    ctx.fillStyle = "#ffd84d";
    ctx.strokeStyle = "#0b0c12";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-26, -22);
    ctx.lineTo(0, 6);
    ctx.lineTo(26, -22);
    ctx.lineTo(34, -14);
    ctx.lineTo(0, 22);
    ctx.lineTo(-34, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

// --------------------------------------------------------------- captions ---
function drawCaptions(t: number) {
  let beat: Beat | null = null;
  for (let i = 0; i < BEATS.length; i++) {
    if (t >= BEATS[i].s - 0.05 && t <= BEATS[i].e + 0.26) {
      beat = BEATS[i];
      if (i + 1 < BEATS.length && t >= BEATS[i + 1].s - 0.05) continue;
      break;
    }
  }
  if (!beat) return;
  const age = t - beat.s;
  const pop = Math.min(1.1, easeBack(clamp((age + 0.05) / 0.15)));
  ctx.save();
  ctx.translate(W * 0.5, 1142);
  ctx.scale(lerp(0.86, 1, pop), lerp(0.86, 1, pop));
  ctx.font = '900 56px InterLocal, "Arial Black", sans-serif';
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.lineJoin = "round";
  const gap = 16;
  const widths = beat.tokens.map((tok) => ctx.measureText(tok.text).width);
  const totalW = widths.reduce((a, b) => a + b, 0) + gap * (beat.tokens.length - 1);
  const fit = Math.min(1, 640 / Math.max(1, totalW));
  ctx.scale(fit, fit);
  // backing plate
  ctx.fillStyle = "rgba(6,8,12,0.46)";
  ctx.beginPath();
  ctx.roundRect(-totalW * 0.5 - 24, -44, totalW + 48, 88, 22);
  ctx.fill();
  let cx = -totalW * 0.5;
  for (let i = 0; i < beat.tokens.length; i++) {
    const tok = beat.tokens[i];
    ctx.lineWidth = 15;
    ctx.strokeStyle = "rgba(0,0,0,0.5)";
    ctx.strokeText(tok.text, cx, 5);
    ctx.lineWidth = 11;
    ctx.strokeStyle = "#0a0b10";
    ctx.strokeText(tok.text, cx, 0);
    ctx.fillStyle = tok.hl ? "#ffd84d" : "#ffffff";
    ctx.fillText(tok.text, cx, 0);
    cx += widths[i] + gap;
  }
  ctx.restore();
}

function drawVignette() {
  const v = ctx.createRadialGradient(W * 0.5, H * 0.47, 280, W * 0.5, H * 0.5, 820);
  v.addColorStop(0, "rgba(8,8,12,0)");
  v.addColorStop(1, "rgba(8,8,12,0.36)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}

init().catch((err) => {
  console.error("INIT FAILED:", err);
  win.__error = String(err && err.stack ? err.stack : err);
});
