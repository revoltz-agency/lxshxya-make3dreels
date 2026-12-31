import * as T from "../../../references/source/node_modules/three/build/three.module.js";
import { EffectComposer } from "../../../references/source/node_modules/three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "../../../references/source/node_modules/three/examples/jsm/postprocessing/RenderPass.js";
import { OutputPass } from "../../../references/source/node_modules/three/examples/jsm/postprocessing/OutputPass.js";
import { drawChar, setLook } from "../../../references/source/src/draw";
import { SAILOR } from "../../../references/source/src/chars";
import {
  applyTransformCommand,
  captureTransformState,
  createDestructionSet,
  createHeightfieldTerrain,
  createMotionBlurPass,
  createParticleEmitter,
  createWaterSurface,
  getExpressionPose,
  loadHdriEnv,
  loadNormalizedAsset,
  loadPbrSet,
  pbrMaterial,
} from "../../assets/lib/index";
import gsap from "../../stack/node_modules/gsap/index.js";
import timing from "./timing.json";

setLook("locked");

const W = 720;
const H = 1280;
const FPS = 30;
const PI = Math.PI;
const sin = Math.sin;

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const gsapSmooth = gsap.parseEase("power2.inOut");
const gsapBack = gsap.parseEase("back.out(1.7)");
const smooth = (x: number) => gsapSmooth(clamp(x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutBack = (x: number) => gsapBack(clamp(x));

// Original Bridge Foreman character on locked flat-paint body plan
const FOREMAN = {
  ...SAILOR,
  headShape: "squircle",
  bodyShape: "barrel",
  coat: "#ea580c", // high-vis safety orange vest
  accent: "#1e293b",
  hat: "adrian",
  hatCol: "#facc15",
  outfit: "shirt",
  specs: true,
  beard: undefined,
  mustache: true,
  boots: true,
};

interface WordTok {
  w: string;
  s: number;
  e: number;
  shot: string;
}
interface Beat {
  tokens: { text: string; hl: boolean }[];
  s: number;
  e: number;
}

const HL = new Set([
  "HOLD",
  "FORTY-TON",
  "DUMP",
  "TRUCK",
  "TWENTY-FIVE",
  "CRACKS",
  "TEARING",
  "OPEN",
  "BUMP",
  "HARD",
  "GIVES",
  "WAY",
  "STEEL",
  "GIRDERS",
  "STRONGER",
  "FIRE",
  "ENGINE",
  "COMMENT",
  "PACK",
]);

function buildBeats(raw: WordTok[]): Beat[] {
  const beats: Beat[] = [];
  let i = 0;
  while (i < raw.length) {
    const shot = raw[i].shot;
    let take = 3;
    for (let k = 0; k < 3 && i + k < raw.length; k++) {
      if (raw[i + k].shot !== shot) {
        take = k;
        break;
      }
      if (/[.?!,—]$/.test(raw[i + k].w)) {
        take = k + 1;
        break;
      }
    }
    take = Math.max(1, Math.min(take, raw.length - i));
    const sl = raw.slice(i, i + take);
    const tokens = sl
      .map((x) => {
        const up = x.w
          .replace(/^["'“”]+|[.,!?;:"'“”—]+$/g, "")
          .toUpperCase()
          .trim();
        return { text: up, hl: HL.has(up) };
      })
      .filter((t) => t.text.length > 0);
    if (tokens.length) {
      beats.push({ tokens, s: sl[0].s, e: sl[sl.length - 1].e });
    }
    i += take;
  }
  return beats;
}

const SHOTS = (
  timing as { shots: { id: string; start: number; end: number }[] }
).shots;
const TOTAL_DUR = (timing as { duration: number }).duration;
const BEATS = buildBeats((timing as { words: WordTok[] }).words);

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
renderer.toneMappingExposure = 1.06;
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

// Dedicated offscreen canvas isolates drawChar's internal clip/multiply ops from outCanvas
const charCanvas = document.createElement("canvas");
charCanvas.width = 320;
charCanvas.height = 480;
const charCtx = charCanvas.getContext("2d")!;

// Large, crisp waist-up foreman narrator framing anchored cleanly to bottom edge (zero floating stick legs!)
function drawForemanBust(
  sx: number,
  sy: number,
  scale: number,
  pose: Record<string, unknown>,
) {
  charCtx.clearRect(0, 0, charCanvas.width, charCanvas.height);
  charCtx.save();
  charCtx.translate(32, 32);
  drawChar(charCtx, { ...FOREMAN, ...pose });
  charCtx.restore();

  ctx.save();
  ctx.translate(sx, sy);
  ctx.scale(scale, scale);
  ctx.drawImage(charCanvas, -160, -464);
  ctx.restore();
}

function projectScreen(cam: T.PerspectiveCamera, pt: T.Vector3) {
  const p = pt.clone().project(cam);
  return {
    x: (p.x + 1) * W * 0.5,
    y: (1 - p.y) * H * 0.5,
    ok: p.z >= -1 && p.z <= 1,
  };
}

function drawDangerRing(
  x: number,
  y: number,
  r: number,
  pulse: number,
  label: string,
) {
  const cx = clamp(x, r + 24, W - r - 24);
  const cy = clamp(y, 260, 880);
  ctx.save();
  ctx.strokeStyle = "rgba(255, 42, 42, 0.96)";
  ctx.lineWidth = 7;
  ctx.shadowColor = "rgba(255, 0, 0, 0.72)";
  ctx.shadowBlur = 16;
  ctx.beginPath();
  ctx.arc(cx, cy, r * (1 + 0.07 * sin(pulse * 11)), 0, PI * 2);
  ctx.stroke();

  ctx.shadowBlur = 6;
  ctx.font = "900 18px InterLocal, sans-serif";
  const tw = Math.max(146, ctx.measureText(label).width + 30);
  ctx.fillStyle = "#dc2626";
  ctx.beginPath();
  ctx.roundRect(cx - tw * 0.5, cy - r - 44, tw, 34, 9);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, cx, cy - r - 27);
  ctx.restore();
}

function hash2(x: number, y: number, seed: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

// High-res asphalt/concrete bridge roadway deck texture with tire wear + double yellow centerline
function makeRoadTexture(): T.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#474a4f";
  g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 4200; i++) {
    const x = hash2(i, 1, 91) * 512;
    const y = hash2(i, 2, 91) * 256;
    const v = 52 + hash2(i, 3, 91) * 46;
    g.fillStyle = `rgba(${v},${v},${v + 3},0.35)`;
    g.fillRect(x, y, 2, 2);
  }
  g.fillStyle = "rgba(20,20,24,0.32)";
  g.fillRect(0, 48, 512, 34);
  g.fillRect(0, 174, 512, 34);
  g.fillStyle = "#e5e7eb";
  g.fillRect(0, 16, 512, 8);
  g.fillRect(0, 232, 512, 8);
  g.fillStyle = "#facc15";
  g.fillRect(0, 118, 512, 6);
  g.fillRect(0, 132, 512, 6);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.wrapS = T.RepeatWrapping;
  tex.wrapT = T.ClampToEdgeWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

// Realistic 1024x512 concrete crack canvas with fine jagged micro-fractures, spalling dust, and moisture stains
function createCrackCanvas() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const g = c.getContext("2d")!;
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;

  const subdivide = (pts: [number, number][], seed: number, amp: number) => {
    const out: [number, number][] = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const segs = 6;
      for (let s = 1; s <= segs; s++) {
        const u = s / segs;
        const j = s < segs ? (hash2(i * 17 + s, seed, 55) - 0.5) * amp : 0;
        const nx = -(b[1] - a[1]);
        const ny = b[0] - a[0];
        const len = Math.hypot(nx, ny) || 1;
        out.push([
          a[0] + (b[0] - a[0]) * u + (nx / len) * j,
          a[1] + (b[1] - a[1]) * u + (ny / len) * j,
        ]);
      }
    }
    return out;
  };

  const branches = [
    subdivide(
      [
        [512, 505],
        [496, 408],
        [528, 305],
        [488, 200],
        [524, 92],
        [502, 12],
      ],
      1,
      26,
    ),
    subdivide(
      [
        [496, 408],
        [430, 352],
        [364, 302],
        [292, 266],
        [218, 224],
      ],
      2,
      20,
    ),
    subdivide(
      [
        [528, 305],
        [602, 268],
        [684, 232],
        [760, 186],
        [832, 162],
      ],
      3,
      22,
    ),
    subdivide(
      [
        [488, 200],
        [418, 152],
        [356, 108],
        [294, 72],
      ],
      4,
      16,
    ),
    subdivide(
      [
        [524, 92],
        [588, 66],
        [652, 42],
        [710, 18],
      ],
      5,
      14,
    ),
    subdivide(
      [
        [430, 352],
        [412, 412],
        [388, 468],
      ],
      6,
      12,
    ),
    subdivide(
      [
        [602, 268],
        [630, 338],
        [664, 415],
      ],
      7,
      14,
    ),
  ];

  // Precompute concrete aggregate speckles onto offscreen canvas for crisp speed
  const baseC = document.createElement("canvas");
  baseC.width = 1024;
  baseC.height = 512;
  const bg = baseC.getContext("2d")!;
  bg.fillStyle = "#9c9488";
  bg.fillRect(0, 0, 1024, 512);
  // Subtle vertical rain/weather streaks
  for (let i = 0; i < 65; i++) {
    const sx = hash2(i, 1, 21) * 1024;
    const sw = 6 + hash2(i, 2, 21) * 28;
    const gr = bg.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0, "rgba(65,60,52,0.18)");
    gr.addColorStop(0.6, "rgba(65,60,52,0.04)");
    gr.addColorStop(1, "rgba(65,60,52,0.22)");
    bg.fillStyle = gr;
    bg.fillRect(sx, 0, sw, 512);
  }
  for (let i = 0; i < 3600; i++) {
    const rx = hash2(i, 1, 7) * 1024;
    const ry = hash2(i, 2, 7) * 512;
    const s = 1 + hash2(i, 3, 7) * 3.5;
    bg.fillStyle =
      i % 2 === 0 ? "rgba(58,53,48,0.26)" : "rgba(225,219,206,0.22)";
    bg.fillRect(rx, ry, s, s);
  }
  bg.fillStyle = "rgba(35,32,28,0.24)";
  bg.fillRect(0, 250, 1024, 5);
  bg.fillRect(256, 0, 4, 512);
  bg.fillRect(768, 0, 4, 512);

  const update = (progress: number) => {
    const p = clamp(progress);
    g.drawImage(baseC, 0, 0);
    if (p > 0.01) {
      g.save();
      g.lineCap = "round";
      g.lineJoin = "round";
      branches.forEach((pts, idx) => {
        const local = clamp((p - idx * 0.08) / 0.6);
        if (local <= 0) return;
        const maxSeg = Math.max(1, Math.floor((pts.length - 1) * local));
        const widthCore = (idx === 0 ? 5.5 : idx < 3 ? 3.8 : 2.3) + 6.5 * local;

        // Dusty spalled rim around concrete fracture
        g.strokeStyle = `rgba(72,62,52,${0.32 * local})`;
        g.lineWidth = widthCore + 10;
        g.beginPath();
        g.moveTo(pts[0][0], pts[0][1]);
        for (let k = 1; k <= maxSeg; k++) g.lineTo(pts[k][0], pts[k][1]);
        g.stroke();

        // Sharp chipped light edge highlight
        g.strokeStyle = `rgba(228,221,206,${0.55 * local})`;
        g.lineWidth = widthCore + 2.5;
        g.beginPath();
        g.moveTo(pts[0][0] + 2, pts[0][1] - 1.5);
        for (let k = 1; k <= maxSeg; k++) {
          g.lineTo(pts[k][0] + 2, pts[k][1] - 1.5);
        }
        g.stroke();

        // Deep charcoal crack core
        g.strokeStyle = "#120f0e";
        g.lineWidth = widthCore;
        g.beginPath();
        g.moveTo(pts[0][0], pts[0][1]);
        for (let k = 1; k <= maxSeg; k++) g.lineTo(pts[k][0], pts[k][1]);
        g.stroke();
      });
      g.restore();
    }
    tex.needsUpdate = true;
  };
  update(0);
  return { tex, update };
}

function makeWeightSign(text1: string, text2: string): T.Group {
  const grp = new T.Group();
  const postMat = new T.MeshStandardMaterial({
    color: 0x6b7280,
    metalness: 0.78,
    roughness: 0.42,
  });
  const post = new T.Mesh(new T.CylinderGeometry(0.06, 0.07, 2.8, 8), postMat);
  post.position.y = 1.4;
  post.castShadow = true;

  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 320;
  const g = c.getContext("2d")!;
  g.fillStyle = "#facc15";
  g.fillRect(0, 0, 256, 320);
  g.strokeStyle = "#111827";
  g.lineWidth = 18;
  g.strokeRect(14, 14, 228, 292);
  g.fillStyle = "#111827";
  g.font = "900 54px sans-serif";
  g.textAlign = "center";
  g.fillText(text1, 128, 122);
  g.font = "900 84px sans-serif";
  g.fillStyle = "#b91c1c";
  g.fillText(text2, 128, 218);
  g.font = "800 32px sans-serif";
  g.fillStyle = "#111827";
  g.fillText("LIMIT", 128, 272);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  const board = new T.Mesh(
    new T.BoxGeometry(1.15, 1.45, 0.09),
    new T.MeshStandardMaterial({ map: tex, roughness: 0.45 }),
  );
  board.position.y = 2.65;
  board.castShadow = true;
  grp.add(post, board);
  return grp;
}

function makeBarricade(): T.Group {
  const g = new T.Group();
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 64;
  const ctx2 = c.getContext("2d")!;
  ctx2.fillStyle = "#f8fafc";
  ctx2.fillRect(0, 0, 256, 64);
  ctx2.fillStyle = "#f97316";
  for (let x = -64; x < 320; x += 48) {
    ctx2.beginPath();
    ctx2.moveTo(x, 0);
    ctx2.lineTo(x + 24, 0);
    ctx2.lineTo(x + 4, 64);
    ctx2.lineTo(x - 20, 64);
    ctx2.fill();
  }
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  const plank = new T.Mesh(
    new T.BoxGeometry(1.85, 0.28, 0.09),
    new T.MeshStandardMaterial({ map: tex, roughness: 0.55 }),
  );
  plank.position.y = 0.85;
  plank.castShadow = true;
  const legMat = new T.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.55,
    roughness: 0.65,
  });
  for (const sx of [-0.72, 0.72]) {
    const legA = new T.Mesh(new T.BoxGeometry(0.08, 1.05, 0.08), legMat);
    legA.position.set(sx, 0.5, 0.16);
    legA.rotation.x = -0.22;
    const legB = new T.Mesh(new T.BoxGeometry(0.08, 1.05, 0.08), legMat);
    legB.position.set(sx, 0.5, -0.16);
    legB.rotation.x = 0.22;
    g.add(legA, legB);
  }
  g.add(plank);
  return g;
}

function makeTrafficCone(): T.Group {
  const g = new T.Group();
  const base = new T.Mesh(
    new T.BoxGeometry(0.46, 0.06, 0.46),
    new T.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 }),
  );
  base.position.y = 0.03;
  const cone = new T.Mesh(
    new T.ConeGeometry(0.18, 0.62, 10),
    new T.MeshStandardMaterial({ color: 0xf97316, roughness: 0.48 }),
  );
  cone.position.y = 0.36;
  cone.castShadow = true;
  const stripe = new T.Mesh(
    new T.CylinderGeometry(0.09, 0.12, 0.12, 10),
    new T.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 }),
  );
  stripe.position.y = 0.43;
  g.add(base, cone, stripe);
  return g;
}

// Paint fire engine body panels bright emergency red while keeping wheels dark and monitor silver
function tintFireEngine(root: T.Object3D) {
  const redMat = new T.MeshStandardMaterial({
    color: 0xdc2626,
    roughness: 0.32,
    metalness: 0.34,
  });
  const silverMat = new T.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.28,
    metalness: 0.85,
  });
  const tireMat = new T.MeshStandardMaterial({
    color: 0x1c1917,
    roughness: 0.9,
    metalness: 0.05,
  });
  root.traverse((obj: T.Object3D) => {
    const mesh = obj as T.Mesh;
    if (!mesh.isMesh) return;
    const n = (mesh.name || "").toLowerCase();
    if (n.includes("cab") || n.includes("equipment-body")) {
      mesh.material = redMat;
    } else if (n.includes("monitor") || n.includes("nozzle")) {
      mesh.material = silverMat;
    } else if (n.includes("wheel") || n.includes("chassis")) {
      mesh.material = tireMat;
    }
    mesh.castShadow = true;
    mesh.receiveShadow = true;
  });
}

// Multi-tier evergreen pines kept strictly behind bridge & far canyon rims
function buildLayeredPineForest(
  terrain: ReturnType<typeof createHeightfieldTerrain>,
  seed = 41,
) {
  const group = new T.Group();
  const trunkMat = new T.MeshStandardMaterial({
    color: 0x4b3626,
    roughness: 0.96,
  });
  const foliageMat = new T.MeshStandardMaterial({
    color: 0x2d4f2c,
    roughness: 0.9,
  });

  const positions: {
    x: number;
    y: number;
    z: number;
    s: number;
    rot: number;
  }[] = [];
  for (let i = 0; i < 650 && positions.length < 78; i++) {
    const x = (hash2(i, 1, seed) - 0.5) * 64;
    const z = -7.5 - hash2(i, 2, seed) * 26;
    if (Math.abs(x) < 6.5 && z > -13) continue;
    const y = terrain.sampleHeight(z, -x);
    if (y < -0.4) continue;
    const s = 0.72 + hash2(i, 3, seed) * 0.8;
    positions.push({ x, y, z, s, rot: hash2(i, 4, seed) * PI * 2 });
  }
  for (let i = 0; i < 180 && positions.length < 102; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * (16.5 + hash2(i, 11, seed) * 14);
    const z = 1 + (hash2(i, 12, seed) - 0.5) * 16;
    if (z > 5 && Math.abs(x) < 22) continue;
    const y = terrain.sampleHeight(z, -x);
    if (y < -0.3) continue;
    const s = 0.75 + hash2(i, 13, seed) * 0.65;
    positions.push({ x, y, z, s, rot: hash2(i, 14, seed) * PI * 2 });
  }

  const trunkGeo = new T.CylinderGeometry(0.11, 0.17, 1.3, 6);
  trunkGeo.translate(0, 0.65, 0);
  const tier1 = new T.ConeGeometry(1.05, 1.65, 7);
  tier1.translate(0, 1.75, 0);
  const tier2 = new T.ConeGeometry(0.82, 1.5, 7);
  tier2.translate(0, 2.75, 0);
  const tier3 = new T.ConeGeometry(0.55, 1.25, 7);
  tier3.translate(0, 3.6, 0);

  const count = positions.length;
  const iTrunk = new T.InstancedMesh(trunkGeo, trunkMat, count);
  const iT1 = new T.InstancedMesh(tier1, foliageMat, count);
  const iT2 = new T.InstancedMesh(tier2, foliageMat, count);
  const iT3 = new T.InstancedMesh(tier3, foliageMat, count);
  const dummy = new T.Object3D();
  positions.forEach((p, idx) => {
    dummy.position.set(p.x, p.y - 0.15, p.z);
    dummy.rotation.set(0, p.rot, 0);
    dummy.scale.setScalar(p.s);
    dummy.updateMatrix();
    iTrunk.setMatrixAt(idx, dummy.matrix);
    iT1.setMatrixAt(idx, dummy.matrix);
    iT2.setMatrixAt(idx, dummy.matrix);
    iT3.setMatrixAt(idx, dummy.matrix);
  });
  [iTrunk, iT1, iT2, iT3].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    m.instanceMatrix.needsUpdate = true;
    group.add(m);
  });
  return group;
}

function scatterBoulders(
  terrain: ReturnType<typeof createHeightfieldTerrain>,
  mat: T.Material,
  seed = 12,
) {
  const geo = new T.DodecahedronGeometry(0.85, 1);
  const pos = geo.attributes.position as T.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const k = 0.8 + hash2(i, 3, seed) * 0.38;
    pos.setXYZ(i, pos.getX(i) * k, pos.getY(i) * (k * 0.72), pos.getZ(i) * k);
  }
  geo.computeVertexNormals();
  const spots: [number, number, number][] = [
    [-8.5, 4.2, 1.15],
    [-11.2, 5.4, 0.85],
    [8.2, 3.8, 1.25],
    [10.8, 4.9, 0.9],
    [-7.8, -4.6, 1.05],
    [7.4, -4.2, 1.1],
    [-14.5, 2.8, 1.4],
    [13.8, -2.5, 1.3],
    [-4.8, 6.2, 0.72],
    [5.6, 5.8, 0.78],
  ];
  const grp = new T.Group();
  spots.forEach(([x, z, s], idx) => {
    const m = new T.Mesh(geo, mat);
    const y = terrain.sampleHeight(z, -x);
    m.position.set(x, Math.max(-0.9, y) + 0.15 * s, z);
    m.rotation.set(idx * 0.4, idx * 1.1, idx * 0.25);
    m.scale.setScalar(s);
    m.castShadow = true;
    m.receiveShadow = true;
    grp.add(m);
  });
  return grp;
}

function buildRoadBridge(
  concrete: Awaited<ReturnType<typeof loadPbrSet>>,
  iron: Awaited<ReturnType<typeof loadPbrSet>>,
  roadTex: T.CanvasTexture,
  crackTex: T.CanvasTexture,
) {
  const outerBridge = new T.Group();
  const centerSpan = new T.Group();
  const retrofitGirders = new T.Group();
  const deckY = 2.8;

  const pierMat = pbrMaterial(concrete, {
    color: 0x9c9487,
    roughness: 0.92,
    metalness: 0.04,
  });
  const railMat = pbrMaterial(iron, {
    color: 0x525b66,
    roughness: 0.52,
    metalness: 0.72,
  });
  const deckTopMat = new T.MeshStandardMaterial({
    map: roadTex,
    roughness: 0.84,
    metalness: 0.05,
  });
  const crackFaceMat = new T.MeshStandardMaterial({
    map: crackTex,
    roughness: 0.92,
    metalness: 0.04,
  });
  const steelGoldMat = new T.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.34,
    metalness: 0.65,
  });

  for (const px of [-14.2, -5.2, 5.2, 14.2]) {
    const pier = new T.Mesh(new T.BoxGeometry(1.9, 6.2, 5.2), pierMat);
    pier.position.set(px, -0.55, 0);
    pier.castShadow = true;
    pier.receiveShadow = true;
    const cap = new T.Mesh(new T.BoxGeometry(2.55, 0.48, 5.8), pierMat);
    cap.position.set(px, deckY - 0.85, 0);
    cap.castShadow = true;
    cap.receiveShadow = true;
    outerBridge.add(pier, cap);
  }

  for (const dx of [-13.6, 13.6]) {
    const base = new T.Mesh(new T.BoxGeometry(17.6, 0.92, 5.4), pierMat);
    base.position.set(dx, deckY - 0.46, 0);
    base.castShadow = true;
    base.receiveShadow = true;
    const top = new T.Mesh(new T.BoxGeometry(17.6, 0.08, 4.9), deckTopMat);
    top.position.set(dx, deckY + 0.02, 0);
    top.receiveShadow = true;
    outerBridge.add(base, top);

    for (const side of [-1, 1]) {
      const z = side * 2.52;
      const curb = new T.Mesh(new T.BoxGeometry(17.6, 0.28, 0.34), pierMat);
      curb.position.set(dx, deckY + 0.14, z);
      const beam = new T.Mesh(new T.BoxGeometry(17.6, 0.22, 0.14), railMat);
      beam.position.set(dx, deckY + 0.82, z);
      outerBridge.add(curb, beam);
      for (let i = -3; i <= 3; i++) {
        const post = new T.Mesh(new T.BoxGeometry(0.14, 0.88, 0.14), railMat);
        post.position.set(dx + i * 2.6, deckY + 0.42, z);
        outerBridge.add(post);
      }
    }
  }

  const cLeft = new T.Mesh(new T.BoxGeometry(4.82, 1.05, 5.42), pierMat);
  cLeft.position.set(-2.41, deckY - 0.52, 0);
  cLeft.castShadow = true;
  cLeft.receiveShadow = true;
  const cRight = new T.Mesh(new T.BoxGeometry(4.82, 1.05, 5.42), pierMat);
  cRight.position.set(2.41, deckY - 0.52, 0);
  cRight.castShadow = true;
  cRight.receiveShadow = true;
  const cTop = new T.Mesh(new T.BoxGeometry(9.64, 0.08, 4.9), deckTopMat);
  cTop.position.set(0, deckY + 0.02, 0);
  cTop.receiveShadow = true;

  const crackPlate = new T.Mesh(new T.PlaneGeometry(9.5, 1.5), crackFaceMat);
  crackPlate.position.set(0, deckY - 0.65, 2.74);
  centerSpan.add(cLeft, cRight, cTop, crackPlate);

  for (const side of [-1, 1]) {
    const z = side * 2.52;
    const beam = new T.Mesh(new T.BoxGeometry(9.6, 0.22, 0.14), railMat);
    beam.position.set(0, deckY + 0.82, z);
    centerSpan.add(beam);
  }

  // Prominent golden-yellow reinforced steel I-beam girders visible along +Z side during s5 & s6!
  for (const gz of [-2.8, 2.85]) {
    const girder = new T.Mesh(
      new T.BoxGeometry(11.8, 0.66, 0.42),
      steelGoldMat,
    );
    girder.position.set(0, deckY - 1.15, gz);
    girder.castShadow = true;
    const flange = new T.Mesh(
      new T.BoxGeometry(12.0, 0.16, 0.72),
      steelGoldMat,
    );
    flange.position.set(0, deckY - 1.54, gz);
    const trussA = new T.Mesh(new T.BoxGeometry(5.6, 0.34, 0.34), steelGoldMat);
    trussA.position.set(-2.7, deckY - 2.15, gz);
    trussA.rotation.z = 0.28;
    const trussB = new T.Mesh(new T.BoxGeometry(5.6, 0.34, 0.34), steelGoldMat);
    trussB.position.set(2.7, deckY - 2.15, gz);
    trussB.rotation.z = -0.28;
    const postMid = new T.Mesh(
      new T.BoxGeometry(0.32, 1.35, 0.32),
      steelGoldMat,
    );
    postMid.position.set(0, deckY - 2.0, gz);
    retrofitGirders.add(girder, flange, trussA, trussB, postMid);
  }

  return { outerBridge, centerSpan, retrofitGirders, deckY };
}

const win = window as unknown as Record<string, unknown>;

async function init() {
  const A = "/assets";
  const [
    hdri,
    concrete,
    iron,
    ballast,
    dumpTruck,
    fireEngine,
    barrel,
    crate1,
    crate2,
    utilBox,
  ] = await Promise.all([
    loadHdriEnv(
      renderer,
      `${A}/hdri/kloofendal_48d_partly_cloudy_puresky_2k.hdr`,
    ),
    loadPbrSet(`${A}/textures/depot_concrete`, 2, 2),
    loadPbrSet(`${A}/textures/weathered_iron`, 2, 2),
    loadPbrSet(`${A}/textures/railway_ballast`, 3, 3),
    loadNormalizedAsset(`${A}/models/trucks/articulated-dump-truck.glb`, 6.8),
    loadNormalizedAsset(`${A}/models/trucks/airport-fire-engine.glb`, 6.8),
    loadNormalizedAsset(`${A}/models/props/Barrel_01/Barrel_01_1k.gltf`, 1.05),
    loadNormalizedAsset(
      `${A}/models/props/wooden_crate_01/wooden_crate_01_1k.gltf`,
      1.1,
    ),
    loadNormalizedAsset(
      `${A}/models/props/wooden_crate_02/wooden_crate_02_1k.gltf`,
      0.92,
    ),
    loadNormalizedAsset(
      `${A}/models/props/utility_box_01/utility_box_01_1k.gltf`,
      1.18,
    ),
  ]);

  // Paint fire engine bright emergency red & keep wheels/chassis dark
  tintFireEngine(fireEngine);

  const scene = new T.Scene();
  scene.environment = hdri.envMap;
  scene.background = hdri.rawBg;
  scene.fog = new T.FogExp2(0xe3cba6, 0.0085);

  const cam = new T.PerspectiveCamera(46, W / H, 0.1, 220);

  const sun = new T.DirectionalLight(0xffcf82, 3.3);
  sun.position.set(-16, 22, 18);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -26,
    right: 26,
    top: 22,
    bottom: -22,
    near: 1,
    far: 95,
  });
  scene.add(sun);
  scene.add(new T.HemisphereLight(0xffe7bf, 0x3b4852, 0.92));

  const terrain = createHeightfieldTerrain({
    width: 72,
    depth: 72,
    segments: 76,
    heightScale: 6.4,
    freq: 0.06,
    riverChannel: true,
    seed: 14,
  });
  terrain.mesh.rotation.y = PI * 0.5;
  scene.add(terrain.mesh);

  scene.add(buildLayeredPineForest(terrain, 41));

  const rockMat = pbrMaterial(ballast, {
    color: 0x7c746a,
    roughness: 0.95,
    metalness: 0.02,
  });
  scene.add(scatterBoulders(terrain, rockMat, 12));

  const water = createWaterSurface({
    width: 72,
    depth: 18,
    y: -1.1,
    segments: 40,
    color: 0x0f5e7d,
  });
  water.mesh.rotation.y = PI * 0.5;
  scene.add(water.mesh);

  const roadTex = makeRoadTexture();
  const crackCtrl = createCrackCanvas();
  const { outerBridge, centerSpan, retrofitGirders, deckY } = buildRoadBridge(
    concrete,
    iron,
    roadTex,
    crackCtrl.tex,
  );
  scene.add(outerBridge, centerSpan, retrofitGirders);
  const centerState = captureTransformState(centerSpan);
  const retrofitState = captureTransformState(retrofitGirders);

  // Foreground dense shoulders on BOTH left and right abutments!
  const shMat = pbrMaterial(ballast, { color: 0x9b9282, roughness: 0.96 });
  for (const sx of [-7.6, 7.6]) {
    const pad = new T.Mesh(new T.BoxGeometry(5.6, 6.2, 3.6), shMat);
    pad.position.set(sx, deckY - 3.12, 3.9);
    pad.receiveShadow = true;
    scene.add(pad);
  }

  const weightSign = makeWeightSign("MAX", "25 T");
  weightSign.position.set(-3.85, deckY + 0.02, 2.75);
  weightSign.rotation.y = 0.18;
  scene.add(weightSign);

  barrel.position.set(-6.4, deckY - 0.02, 3.7);
  const barrelR = barrel.clone();
  barrelR.position.set(6.2, deckY - 0.02, 3.55);
  crate1.position.set(-7.6, deckY - 0.02, 3.6);
  crate2.position.set(-8.6, deckY - 0.02, 3.45);
  utilBox.position.set(7.4, deckY - 0.02, 3.65);
  const barL = makeBarricade();
  barL.position.set(-5.9, deckY - 0.02, 4.15);
  barL.rotation.y = 0.24;
  const barR = makeBarricade();
  barR.position.set(5.6, deckY - 0.02, 4.05);
  barR.rotation.y = -0.22;
  const cone1 = makeTrafficCone();
  cone1.position.set(-4.8, deckY - 0.02, 2.85);
  const cone2 = makeTrafficCone();
  cone2.position.set(4.85, deckY - 0.02, 2.85);
  const cone3 = makeTrafficCone();
  cone3.position.set(6.65, deckY - 0.02, 2.95);
  scene.add(
    barrel,
    barrelR,
    crate1,
    crate2,
    utilBox,
    barL,
    barR,
    cone1,
    cone2,
    cone3,
  );

  // --- HERO VEHICLES IN CLEAN SIDE PROFILE (rotation.y = 0 aligns along X-axis bridge!) ---
  const truckGroup = new T.Group();
  truckGroup.position.set(-3.2, deckY + 0.06, 0);
  dumpTruck.rotation.y = 0;
  truckGroup.add(dumpTruck);
  scene.add(truckGroup);

  const fireGroup = new T.Group();
  fireGroup.position.set(-1.0, deckY + 0.06, 0);
  fireEngine.rotation.y = 0;
  // Find actual cab mesh top & center so beacons sit flush on the front cab roof
  const cabBox = new T.Box3();
  fireEngine.updateMatrixWorld(true);
  fireEngine.traverse((o: T.Object3D) => {
    const m = o as T.Mesh;
    if (m.isMesh && (m.name || "").toLowerCase().includes("cab")) {
      cabBox.expandByObject(m);
    }
  });
  const cabRoofY = cabBox.isEmpty() ? 2.4 : cabBox.max.y + 0.1;
  const cabCenter = new T.Vector3();
  if (!cabBox.isEmpty()) cabBox.getCenter(cabCenter);
  else cabCenter.set(1.5, 0, 0);
  const fullBox = new T.Box3().setFromObject(fireEngine);
  const fSize = new T.Vector3();
  const fCenter = new T.Vector3();
  fullBox.getSize(fSize);
  fullBox.getCenter(fCenter);

  // Safety yellow reflective stripes along both sides + dark shutter lines + chrome roof bar + headlights
  const stripeMat = new T.MeshStandardMaterial({
    color: 0xfacc15,
    roughness: 0.35,
    metalness: 0.25,
  });
  const chromeMat = new T.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.22,
    metalness: 0.9,
  });
  const glassMat = new T.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.14,
    metalness: 0.65,
  });
  const headMat = new T.MeshBasicMaterial({ color: 0xfff3c4 });
  for (const side of [-1, 1]) {
    const stripe = new T.Mesh(
      new T.BoxGeometry(fSize.x * 0.88, 0.16, 0.06),
      stripeMat,
    );
    stripe.position.set(
      fCenter.x,
      fullBox.min.y + fSize.y * 0.34,
      side * (fSize.z * 0.5 + 0.02),
    );
    const shutter = new T.Mesh(
      new T.BoxGeometry(fSize.x * 0.42, fSize.y * 0.34, 0.05),
      chromeMat,
    );
    shutter.position.set(
      fCenter.x - fSize.x * 0.16,
      fullBox.min.y + fSize.y * 0.56,
      side * (fSize.z * 0.5 + 0.01),
    );
    fireGroup.add(stripe, shutter);
  }
  const bumper = new T.Mesh(
    new T.BoxGeometry(0.24, 0.28, fSize.z * 0.98),
    chromeMat,
  );
  bumper.position.set(fullBox.max.x + 0.08, fullBox.min.y + 0.42, 0);
  const windshield = new T.Mesh(
    new T.BoxGeometry(0.08, 0.55, fSize.z * 0.84),
    glassMat,
  );
  windshield.position.set(fullBox.max.x + 0.01, cabRoofY - 0.58, 0);
  const lightBar = new T.Mesh(new T.BoxGeometry(0.32, 0.12, 1.24), chromeMat);
  lightBar.position.set(cabCenter.x, cabRoofY - 0.06, 0);
  fireGroup.add(bumper, windshield, lightBar);
  for (const hz of [-0.62, 0.62]) {
    const hl = new T.Mesh(new T.BoxGeometry(0.1, 0.2, 0.32), headMat);
    hl.position.set(fullBox.max.x + 0.05, fullBox.min.y + 0.72, hz);
    fireGroup.add(hl);
  }

  const redBeacon = new T.Mesh(
    new T.SphereGeometry(0.2, 12, 12),
    new T.MeshBasicMaterial({ color: 0xff2222 }),
  );
  redBeacon.position.set(cabCenter.x, cabRoofY + 0.04, 0.48);
  const blueBeacon = new T.Mesh(
    new T.SphereGeometry(0.2, 12, 12),
    new T.MeshBasicMaterial({ color: 0x3b82f6 }),
  );
  blueBeacon.position.set(cabCenter.x, cabRoofY + 0.04, -0.48);
  const sirenLight = new T.PointLight(0xff3333, 12, 16);
  sirenLight.position.set(cabCenter.x, cabRoofY + 0.55, 0);
  fireGroup.add(fireEngine, redBeacon, blueBeacon, sirenLight);
  fireGroup.visible = false;
  scene.add(fireGroup);

  const dust = createParticleEmitter({
    count: 55,
    kind: "smoke",
    origin: [0, deckY - 0.1, 1.5],
    spread: 1.8,
    riseSpeed: 0.7,
    size: 0.65,
  });
  const crackChips = createParticleEmitter({
    count: 75,
    kind: "dust",
    origin: [0, deckY - 0.85, 2.9],
    spread: 2.8,
    riseSpeed: -0.9,
    size: 0.28,
  });
  const splash = createParticleEmitter({
    count: 115,
    kind: "smoke",
    origin: [0, -0.6, 0.8],
    spread: 3.6,
    riseSpeed: 3.9,
    size: 1.65,
  });
  const debris = createDestructionSet({
    count: 34,
    origin: [0, deckY - 0.4, 0.6],
    floorY: -1.1,
    color: 0x878077,
    size: 0.3,
    spread: 4.9,
  });
  scene.add(dust.points, crackChips.points, splash.points, debris.group);

  const mainComposer = new EffectComposer(renderer);
  mainComposer.setSize(W, H);
  mainComposer.addPass(new RenderPass(scene, cam));
  const mbPass = createMotionBlurPass();
  mainComposer.addPass(mbPass.pass);
  mainComposer.addPass(new OutputPass());

  renderer.shadowMap.needsUpdate = true;
  let lastShot = -1;

  const renderFrame = (frameIdx: number) => {
    const t = Math.min(TOTAL_DUR - 0.001, frameIdx / FPS);
    let si = 0;
    for (let i = 0; i < SHOTS.length; i++) {
      if (t >= SHOTS[i].start) si = i;
    }
    const sh = SHOTS[si];
    const u = t - sh.start;
    const dur = Math.max(0.1, sh.end - sh.start);
    const q = smooth(clamp(u / dur));

    if (si !== lastShot) {
      renderer.shadowMap.needsUpdate = true;
      lastShot = si;
    }

    water.update(t);
    dust.points.visible = false;
    crackChips.points.visible = false;
    splash.points.visible = false;
    debris.group.visible = false;
    truckGroup.visible = true;
    fireGroup.visible = false;
    retrofitGirders.visible = false;
    mbPass.setVelocity(0);
    cam.fov = 46;
    cam.updateProjectionMatrix();

    let overlay: (() => void) | null = null;

    if (si === 0) {
      // s1: FRAME 1 HOOK — full heavy yellow dump truck side-profile + MAX 25 T sign + dense foreground + BIG foreman bust!
      applyTransformCommand(centerState, "build", 1);
      crackCtrl.update(0.18 + 0.08 * sin(t * 9));
      truckGroup.position.x = lerp(-2.8, -0.4, q);
      centerSpan.position.y = -0.14 * q;
      dust.points.visible = true;
      dust.points.position.x = truckGroup.position.x - 1.5;
      dust.update(t);

      cam.position.set(
        lerp(4.6, 2.2, q),
        lerp(6.2, 5.2, q),
        lerp(21.5, 18.8, q),
      );
      cam.lookAt(-0.8, 3.0, 0.2);
      mainComposer.render();
      ctx.drawImage(glCanvas, 0, 0, W, H);
      const sp = projectScreen(cam, new T.Vector3(0.2, deckY - 0.55, 2.75));
      overlay = () => {
        if (sp.ok) drawDangerRing(sp.x, sp.y, 60, t, "STRESS POINT");
        drawHookBanner("WILL IT", "HOLD?");
        drawForemanBust(575, 1295, 1.05, getExpressionPose("curious", t));
      };
    } else if (si === 1) {
      // s2: WEIGHT / OVER LIMIT — smooth trackside dolly showing full truck pressing down the sagging span!
      applyTransformCommand(centerState, "build", 1);
      crackCtrl.update(0.32 + 0.14 * q);
      centerSpan.position.y = -0.22 - 0.06 * sin(t * 16);
      truckGroup.position.x = lerp(-1.2, 0.2, q);
      dust.points.visible = true;
      dust.points.position.x = truckGroup.position.x - 1.2;
      dust.update(t * 1.4);

      cam.position.set(lerp(-4.5, 2.2, q), deckY + 2.4, lerp(16.8, 15.2, q));
      cam.lookAt(-0.8, deckY + 1.4, 0);
      renderer.render(scene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);
      overlay = () => {
        drawStageTag("40 TONS • LIMIT 25 T", "#f59e0b");
        drawForemanBust(146, 1295, 1.08, getExpressionPose("warn", t));
      };
    } else if (si === 2) {
      // s3: MACRO CRACKS — razor-sharp branching fractures in weathered concrete + falling dust chips!
      applyTransformCommand(centerState, "build", 1);
      centerSpan.position.y = -0.26 - 0.04 * sin(t * 28);
      const cp = smooth(clamp(u / (dur * 0.88)));
      crackCtrl.update(0.2 + cp * 0.8);
      truckGroup.position.x = -0.2;
      crackChips.points.visible = true;
      crackChips.update(t * 1.6);

      cam.fov = 38;
      cam.updateProjectionMatrix();
      cam.position.set(lerp(-0.9, 0.45, q), deckY - 0.65, lerp(6.8, 5.2, q));
      cam.lookAt(0, deckY - 0.65, 2.74);
      renderer.render(scene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);
      overlay = () => {
        drawStageTag("MACRO CRACK CHECK", "#ef4444");
        drawDangerRing(W * 0.5, 595, 84, t, "CRACKING!");
      };
    } else if (si === 3) {
      // s4: DESTRUCTION / COLLAPSE — center span snaps + rubble + splash + HUGE shocked foreman bust!
      const br = smooth(clamp((u - 0.25) / 0.72));
      centerSpan.position.y = 0;
      crackCtrl.update(1.0);
      applyTransformCommand(centerState, "break", br * 0.85);
      truckGroup.position.x = lerp(-1.2, -3.5, br);
      const shake = br > 0.05 && br < 0.85 ? sin(t * 72) * 0.18 : 0;

      if (u > 0.25) {
        debris.group.visible = true;
        debris.update((u - 0.25) * 1.15);
      }
      if (u > 0.7) {
        splash.points.visible = true;
        splash.update((u - 0.7) * 1.6);
      }
      cam.position.set(
        lerp(5.2, 2.4, q) + shake,
        lerp(5.8, 4.9, q) + shake * 0.4,
        lerp(18.5, 15.8, q),
      );
      cam.lookAt(-0.6, 2.1, 0);
      mbPass.setVelocity(br > 0 ? (1 - q) * 0.18 : 0, 1, 0.12);
      mainComposer.render();
      ctx.drawImage(glCanvas, 0, 0, W, H);
      overlay = () => {
        drawStageTag("BRIDGE COLLAPSE!", "#ef4444");
        drawForemanBust(152, 1295, 1.12, getExpressionPose("shock", t));
      };
    } else if (si === 4) {
      // s5: REBUILD — twin golden-yellow steel I-beam girders lock in cleanly!
      truckGroup.visible = false;
      centerSpan.position.y = 0;
      crackCtrl.update(0);
      const reb = clamp(u / (dur * 0.72));
      applyTransformCommand(centerState, "rebuild", reb);
      retrofitGirders.visible = true;
      applyTransformCommand(
        retrofitState,
        "build",
        clamp((u - 0.32) / (dur * 0.65)),
      );

      cam.position.set(
        lerp(-9.0, 8.2, q),
        lerp(4.2, 5.0, q),
        lerp(18.0, 16.5, q),
      );
      cam.lookAt(0, 1.9, 0);
      renderer.render(scene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);
      overlay = () => {
        drawStageTag("STEEL REBUILD", "#22c55e");
        drawForemanBust(575, 1295, 1.05, getExpressionPose("inspect", t));
      };
    } else {
      // s6: BRIGHT RED FIRE ENGINE CROSSING + FLASHING BEACONS + WAVING FOREMAN + "COMMENT PACK" (NO price, NO website!)
      truckGroup.visible = false;
      fireGroup.visible = true;
      centerSpan.position.y = 0;
      crackCtrl.update(0);
      applyTransformCommand(centerState, "rebuild", 1);
      retrofitGirders.visible = true;
      applyTransformCommand(retrofitState, "build", 1);

      fireGroup.position.x = lerp(-3.6, 1.8, q);
      const blink = Math.floor(t * 7) % 2 === 0;
      (redBeacon.material as T.MeshBasicMaterial).color.setHex(
        blink ? 0xff2222 : 0x551111,
      );
      (blueBeacon.material as T.MeshBasicMaterial).color.setHex(
        blink ? 0x112255 : 0x3b82f6,
      );
      sirenLight.color.setHex(blink ? 0xff3333 : 0x3b82f6);

      cam.position.set(
        lerp(6.8, 3.0, q),
        lerp(5.8, 6.4, q),
        lerp(19.5, 21.0, q),
      );
      cam.lookAt(0.0, 2.8, 0);
      renderer.render(scene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);
      overlay = () => {
        if (u < 2.15) {
          drawStageTag("REINFORCED!", "#22c55e");
          drawForemanBust(146, 1295, 1.08, getExpressionPose("wave", t));
        } else {
          const pop = easeOutBack(clamp((u - 2.15) / 0.35));
          ctx.save();
          ctx.translate(W * 0.5, 920);
          ctx.scale(lerp(0.84, 1.0, pop), lerp(0.84, 1.0, pop));
          ctx.fillStyle = "rgba(10, 14, 24, 0.92)";
          ctx.strokeStyle = "#ffdf4d";
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.roundRect(-275, -92, 550, 184, 24);
          ctx.fill();
          ctx.stroke();

          ctx.textBaseline = "middle";
          ctx.font = "900 38px InterLocal, sans-serif";
          const w1 = ctx.measureText("COMMENT").width;
          ctx.font = "900 48px InterLocal, sans-serif";
          const w2 = ctx.measureText('"PACK"').width;
          const gap = 18;
          const total = w1 + gap + w2;
          ctx.textAlign = "left";
          ctx.fillStyle = "#ffffff";
          ctx.font = "900 38px InterLocal, sans-serif";
          ctx.fillText("COMMENT", -total * 0.5, -28);
          ctx.fillStyle = "#ffdf4d";
          ctx.font = "900 48px InterLocal, sans-serif";
          ctx.fillText('"PACK"', -total * 0.5 + w1 + gap, -28);

          ctx.textAlign = "center";
          ctx.fillStyle = "#e2e8f0";
          ctx.font = "800 30px InterLocal, sans-serif";
          ctx.fillText("I will send setup", 0, 42);
          ctx.restore();
        }
      };
    }

    if (overlay) overlay();
    drawVignette();
    if (t < SHOTS[5].start + 2.15) drawCaptions(t);
  };

  win.__renderFrame = renderFrame;
  win.__frameDataUrl = (f: number) => {
    renderFrame(f);
    return outCanvas.toDataURL("image/jpeg", 0.92);
  };
  win.__totalFrames = Math.round(TOTAL_DUR * FPS);

  try {
    const f = new FontFace(
      "InterLocal",
      'url("inter-latin-900-normal.woff2")',
      { weight: "900" },
    );
    await f.load();
    document.fonts.add(f);
  } catch (e) {
    console.warn("font warning", e);
  }
  await document.fonts.ready;
  win.__ready = true;
}

function drawHookBanner(big: string, sub: string) {
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.font = "900 96px InterLocal, sans-serif";
  ctx.lineWidth = 18;
  ctx.strokeStyle = "#0c0d14";
  ctx.strokeText(big, W * 0.5, 172);
  ctx.fillStyle = "#ffdf4d";
  ctx.fillText(big, W * 0.5, 172);
  ctx.font = "900 88px InterLocal, sans-serif";
  ctx.lineWidth = 16;
  ctx.strokeText(sub, W * 0.5, 266);
  ctx.fillStyle = "#ffffff";
  ctx.fillText(sub, W * 0.5, 266);
  ctx.restore();
}

function drawStageTag(label: string, color: string) {
  ctx.save();
  ctx.font = "900 22px InterLocal, sans-serif";
  const tw = Math.max(200, ctx.measureText(label).width + 58);
  ctx.fillStyle = "rgba(10, 14, 24, 0.88)";
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(42, 86, tw, 46, 23);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 42 + tw * 0.5, 110);
  ctx.restore();
}

function drawCaptions(t: number) {
  let beat: Beat | null = null;
  for (let i = 0; i < BEATS.length; i++) {
    if (t >= BEATS[i].s - 0.04 && t <= BEATS[i].e + 0.25) {
      beat = BEATS[i];
      if (i + 1 < BEATS.length && t >= BEATS[i + 1].s - 0.04) continue;
      break;
    }
  }
  if (!beat) return;
  const pop = easeOutBack(clamp((t - beat.s + 0.04) / 0.14));
  ctx.save();
  ctx.translate(W * 0.5, 1140);
  ctx.scale(lerp(0.86, 1.0, pop), lerp(0.86, 1.0, pop));
  ctx.font = "900 50px InterLocal, sans-serif";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.lineJoin = "round";
  const gap = 15;
  const widths = beat.tokens.map((tok) => ctx.measureText(tok.text).width);
  const totalW =
    widths.reduce((a, b) => a + b, 0) + gap * (beat.tokens.length - 1);
  const fit = Math.min(1, 620 / Math.max(1, totalW));
  ctx.scale(fit, fit);
  let cx = -totalW * 0.5;
  for (let i = 0; i < beat.tokens.length; i++) {
    const tok = beat.tokens[i];
    ctx.lineWidth = 14;
    ctx.strokeStyle = "rgba(0,0,0,0.48)";
    ctx.strokeText(tok.text, cx, 5);
    ctx.lineWidth = 11;
    ctx.strokeStyle = "#0c0b12";
    ctx.strokeText(tok.text, cx, 0);
    ctx.fillStyle = tok.hl ? "#ffdf4d" : "#ffffff";
    ctx.fillText(tok.text, cx, 0);
    cx += widths[i] + gap;
  }
  ctx.restore();
}

function drawVignette() {
  const v = ctx.createRadialGradient(
    W * 0.5,
    H * 0.48,
    300,
    W * 0.5,
    H * 0.5,
    820,
  );
  v.addColorStop(0, "rgba(10,8,14,0)");
  v.addColorStop(1, "rgba(10,8,14,0.34)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}

init().catch((err) => {
  console.error("INIT FAILED:", err);
  win.__error = String(err);
});
