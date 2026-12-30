import * as T from "../../../references/source/node_modules/three/build/three.module.js";
import { drawChar, setLook } from "../../../references/source/src/draw";
import { SAILOR } from "../../../references/source/src/chars";
import timing from "./timing.json";

setLook("locked");

const W = 1080;
const H = 1920;
const FPS = 30;
const PI = Math.PI;
const sin = Math.sin;
const cos = Math.cos;

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const smooth = (x: number) => {
  const k = clamp(x);
  return k * k * (3 - 2 * k);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutBack = (x: number) => {
  const c = clamp(x);
  const c1 = 1.70158;
  return 1 + (c1 + 1) * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
};

// Deterministic PRNG so every frame is 100% reproducible
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Smooth 2D value noise for organic sandstone/desert textures (ZERO stripes!)
function makeNoise2D(seed: number, grid = 16) {
  const rand = mulberry32(seed);
  const vals = new Float32Array(grid * grid);
  for (let i = 0; i < vals.length; i++) vals[i] = rand();
  const sample = (x: number, y: number) => {
    const gx = ((x % grid) + grid) % grid;
    const gy = ((y % grid) + grid) % grid;
    const x0 = Math.floor(gx);
    const y0 = Math.floor(gy);
    const x1 = (x0 + 1) % grid;
    const y1 = (y0 + 1) % grid;
    const fx = gx - x0;
    const fy = gy - y0;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = vals[y0 * grid + x0];
    const b = vals[y0 * grid + x1];
    const c = vals[y1 * grid + x0];
    const d = vals[y1 * grid + x1];
    return lerp(lerp(a, b, ux), lerp(c, d, ux), uy);
  };
  return (x: number, y: number) =>
    sample(x * 2, y * 2) * 0.5 +
    sample(x * 4, y * 4) * 0.25 +
    sample(x * 8, y * 8) * 0.15 +
    sample(x * 16, y * 16) * 0.1;
}

// Characters built on the locked repo flat-paint body plan
const MINER = {
  ...SAILOR,
  headShape: "squircle",
  bodyShape: "bean",
  coat: "#b85a32",
  accent: "#f0b94a",
  hat: "beanie",
  hatCol: "#402c20",
  outfit: "overall",
  beard: undefined,
  mustache: false,
  boots: true,
};
const BELLHOP = {
  ...SAILOR,
  headShape: "egg",
  bodyShape: "bell",
  coat: "#7d202e",
  accent: "#f2c14e",
  hat: "cap",
  hatCol: "#591620",
  outfit: "coat",
  bowtie: "#f2c14e",
  mustache: true,
  boots: true,
};
const GOLFER = {
  ...SAILOR,
  headShape: "round",
  bodyShape: "barrel",
  coat: "#2a6f7f",
  accent: "#f5e6c8",
  hat: "cap",
  hatCol: "#d9d2c5",
  outfit: "shirt",
  specs: true,
  beard: undefined,
  mustache: false,
  boots: true,
};
const RESIDENT = {
  ...SAILOR,
  headShape: "bean",
  bodyShape: "bean",
  coat: "#3d7068",
  accent: "#f2c879",
  hat: "none",
  hatCol: "#3d7068",
  outfit: "shirt",
  beard: undefined,
  mustache: false,
  boots: false,
};

interface WordTok {
  w: string;
  s: number;
  e: number;
  shot: string;
}
interface CaptionBeat {
  tokens: { text: string; hl: boolean }[];
  s: number;
  e: number;
}

const HL_WORDS = new Set([
  "UNDERGROUND",
  "PURPOSE",
  "48°C",
  "COOK",
  "ROCK",
  "COOL",
  "NO",
  "HOTELS",
  "CHURCHES",
  "GOLF",
  "GRASS",
  "OPALS",
  "SMARTER",
  "VENT",
  "PIPES",
  "CHIMNEYS",
  "COMMENT",
  "PACK",
]);

function cleanTok(s: string) {
  return s
    .replace(/^["“”']+|[.,!?;:"“”']+$/g, "")
    .replace(/degrees/i, "")
    .trim();
}

function buildCaptionBeats(raw: WordTok[]): CaptionBeat[] {
  // Filter out standalone "degrees." right after "48°C" so it reads crisp "48°C"
  const filtered: WordTok[] = [];
  for (let i = 0; i < raw.length; i++) {
    const t = raw[i];
    if (
      t.w.toLowerCase().startsWith("degree") &&
      filtered.length > 0 &&
      filtered[filtered.length - 1].w === "48°C"
    ) {
      filtered[filtered.length - 1] = {
        ...filtered[filtered.length - 1],
        e: t.e,
      };
      continue;
    }
    filtered.push(t);
  }
  const beats: CaptionBeat[] = [];
  let i = 0;
  while (i < filtered.length) {
    const shot = filtered[i].shot;
    let take = 3;
    for (let k = 0; k < 3 && i + k < filtered.length; k++) {
      if (filtered[i + k].shot !== shot) {
        take = k;
        break;
      }
      if (/[.?!,]$/.test(filtered[i + k].w) || filtered[i + k].w === "48°C") {
        take = k + 1;
        break;
      }
    }
    take = Math.max(1, Math.min(take, filtered.length - i));
    if (
      i + take < filtered.length &&
      filtered[i + take].shot === shot &&
      filtered.length - (i + take) === 1
    ) {
      take = 2;
    }
    const sl = filtered.slice(i, i + take);
    const tokens = sl
      .map((x) => {
        const up = cleanTok(x.w).toUpperCase();
        return { text: up, hl: HL_WORDS.has(up) };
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
const BEATS = buildCaptionBeats((timing as { words: WordTok[] }).words);

// ---------- Rich Procedural Textures & Bump Maps (NO Flat Red Stripes!) ----------
function makeCanvasTex(
  w: number,
  h: number,
  draw: (g: CanvasRenderingContext2D) => void,
  repeat = 1,
  srgb = true,
) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const tx = new T.CanvasTexture(c);
  if (srgb) tx.colorSpace = T.SRGBColorSpace;
  if (repeat > 1) {
    tx.wrapS = tx.wrapT = T.RepeatWrapping;
    tx.repeat.set(repeat, repeat);
  }
  return tx;
}

function buildStoneMaps(
  seed: number,
  palette: [number, number, number][],
  contrast = 1.0,
) {
  const n = makeNoise2D(seed, 16);
  const nFine = makeNoise2D(seed + 101, 32);
  const colorTex = makeCanvasTex(
    256,
    256,
    (g) => {
      const img = g.createImageData(256, 256);
      const d = img.data;
      for (let y = 0; y < 256; y++) {
        for (let x = 0; x < 256; x++) {
          const u = x / 256;
          const v = y / 256;
          const warp = n(u * 1.4, v * 1.4) * 0.16;
          const val = clamp(
            (n(u * 2 + warp, v * 2.3) * 0.65 +
              nFine(u * 3.5, v * 3.5) * 0.35 -
              0.5) *
              contrast +
              0.5,
          );
          const idx = val * (palette.length - 1);
          const i0 = Math.floor(idx);
          const i1 = Math.min(palette.length - 1, i0 + 1);
          const f = idx - i0;
          const o = (y * 256 + x) * 4;
          d[o] = lerp(palette[i0][0], palette[i1][0], f);
          d[o + 1] = lerp(palette[i0][1], palette[i1][1], f);
          d[o + 2] = lerp(palette[i0][2], palette[i1][2], f);
          d[o + 3] = 255;
        }
      }
      g.putImageData(img, 0, 0);
      // Subtle mineral flecks & hair cracks
      const rand = mulberry32(seed + 7);
      for (let i = 0; i < 380; i++) {
        g.fillStyle =
          rand() > 0.45 ? "rgba(255,235,205,0.14)" : "rgba(55,28,18,0.18)";
        g.beginPath();
        g.arc(rand() * 256, rand() * 256, 0.8 + rand() * 2.1, 0, PI * 2);
        g.fill();
      }
    },
    1,
    true,
  );
  const bumpTex = makeCanvasTex(
    256,
    256,
    (g) => {
      const img = g.createImageData(256, 256);
      const d = img.data;
      for (let y = 0; y < 256; y++) {
        for (let x = 0; x < 256; x++) {
          const val = Math.floor(
            clamp(n(x / 128, y / 128) * 0.6 + nFine(x / 64, y / 64) * 0.4) *
              255,
          );
          const o = (y * 256 + x) * 4;
          d[o] = d[o + 1] = d[o + 2] = val;
          d[o + 3] = 255;
        }
      }
      g.putImageData(img, 0, 0);
    },
    1,
    false,
  );
  return { map: colorTex, bumpMap: bumpTex };
}

// Warm ochre Outback desert soil texture
const desertMaps = buildStoneMaps(
  11,
  [
    [138, 72, 42],
    [178, 102, 58],
    [206, 134, 82],
    [224, 166, 114],
  ],
  1.15,
);
desertMaps.map.wrapS = desertMaps.map.wrapT = T.RepeatWrapping;
desertMaps.map.repeat.set(6, 6);
desertMaps.bumpMap.wrapS = desertMaps.bumpMap.wrapT = T.RepeatWrapping;
desertMaps.bumpMap.repeat.set(6, 6);

// Natural cream-ochre carved Coober Pedy sandstone cavern rock
const cavernMaps = buildStoneMaps(
  43,
  [
    [118, 74, 52],
    [156, 106, 74],
    [192, 146, 108],
    [214, 174, 136],
  ],
  1.1,
);

// Deep earth cross-section strata (mottled rock + limestone + ironstone)
const strataMaps = buildStoneMaps(
  79,
  [
    [76, 44, 32],
    [118, 66, 42],
    [158, 96, 62],
    [186, 136, 98],
  ],
  1.25,
);

// Warm oak timber floorboards texture
const woodFloorTex = makeCanvasTex(256, 256, (g) => {
  const rand = mulberry32(99);
  for (let i = 0; i < 8; i++) {
    const y = i * 32;
    const tone = Math.floor(110 + rand() * 38);
    g.fillStyle = `rgb(${tone + 28}, ${tone - 8}, ${tone - 42})`;
    g.fillRect(0, y, 256, 31);
    g.fillStyle = "rgba(40,22,12,0.35)";
    g.fillRect(0, y + 31, 256, 1.5);
    for (let k = 0; k < 18; k++) {
      g.fillStyle = "rgba(65,35,16,0.12)";
      g.fillRect(0, y + rand() * 28, 256, 1 + rand() * 1.5);
    }
  }
});
woodFloorTex.wrapS = woodFloorTex.wrapT = T.RepeatWrapping;

// Iridescent Coober Pedy opal play-of-color texture
const opalTex = makeCanvasTex(256, 256, (g) => {
  const rand = mulberry32(2026);
  g.fillStyle = "#0e2838";
  g.fillRect(0, 0, 256, 256);
  const cols = [
    "#00f2ff",
    "#14f195",
    "#7c3aed",
    "#38bdf8",
    "#f472b6",
    "#facc15",
    "#2dd4bf",
  ];
  for (let i = 0; i < 85; i++) {
    g.fillStyle = cols[Math.floor(rand() * cols.length)];
    g.globalAlpha = 0.55 + rand() * 0.4;
    const cx = rand() * 256;
    const cy = rand() * 256;
    const r = 10 + rand() * 26;
    g.beginPath();
    const sides = 3 + Math.floor(rand() * 3);
    for (let s = 0; s < sides; s++) {
      const a = (s / sides) * PI * 2 + rand() * 0.5;
      const px = cx + cos(a) * r;
      const py = cy + sin(a) * r;
      if (s === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.closePath();
    g.fill();
  }
  g.globalAlpha = 0.85;
  for (let i = 0; i < 24; i++) {
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.arc(rand() * 256, rand() * 256, 1.5 + rand() * 2.5, 0, PI * 2);
    g.fill();
  }
});

// Soft contact shadow texture
const shadowTex = makeCanvasTex(128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 8, 64, 64, 62);
  gr.addColorStop(0, "rgba(12, 8, 10, 0.62)");
  gr.addColorStop(0.65, "rgba(12, 8, 10, 0.28)");
  gr.addColorStop(1, "rgba(12, 8, 10, 0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
});

// Puffy sky backdrop helper with subtle clouds
function skyBackdrop(stops: [number, string][], clouds = true, stars = false) {
  return makeCanvasTex(512, 896, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 896);
    stops.forEach(([p, c]) => gr.addColorStop(p, c));
    g.fillStyle = gr;
    g.fillRect(0, 0, 512, 896);
    const rand = mulberry32(314);
    if (stars) {
      for (let i = 0; i < 160; i++) {
        g.fillStyle = `rgba(255,250,230,${0.35 + rand() * 0.65})`;
        g.beginPath();
        g.arc(rand() * 512, rand() * 440, 0.8 + rand() * 1.6, 0, PI * 2);
        g.fill();
      }
    }
    if (clouds) {
      g.fillStyle = "rgba(255,244,225,0.34)";
      for (let i = 0; i < 7; i++) {
        const cx = rand() * 512;
        const cy = 90 + rand() * 240;
        const w = 60 + rand() * 90;
        g.beginPath();
        g.ellipse(cx, cy, w, 14 + rand() * 14, 0, 0, PI * 2);
        g.ellipse(cx - w * 0.35, cy + 4, w * 0.55, 12, 0, 0, PI * 2);
        g.ellipse(cx + w * 0.35, cy + 5, w * 0.5, 11, 0, 0, PI * 2);
        g.fill();
      }
    }
  });
}

// ---------- Material & Mesh Factories ----------
interface MeshOpts {
  x?: number;
  y?: number;
  z?: number;
  rx?: number;
  ry?: number;
  rz?: number;
  sx?: number;
  sy?: number;
  sz?: number;
  rough?: number;
  metal?: number;
  flat?: boolean;
  map?: T.Texture;
  bumpMap?: T.Texture;
  bumpScale?: number;
  emissive?: number | string;
  ei?: number;
  basic?: boolean;
  side?: T.Side;
  opacity?: number;
  cast?: boolean;
  recv?: boolean;
}

function mkMesh(geo: T.BufferGeometry, col: number | string, o: MeshOpts = {}) {
  const mat = o.basic
    ? new T.MeshBasicMaterial({
        color: col,
        side: o.side ?? T.FrontSide,
        ...(o.map ? { map: o.map } : {}),
        ...(o.opacity !== undefined
          ? { transparent: true, opacity: o.opacity, depthWrite: false }
          : {}),
      })
    : new T.MeshStandardMaterial({
        color: col,
        roughness: o.rough ?? 0.86,
        metalness: o.metal ?? 0.04,
        flatShading: o.flat ?? false,
        side: o.side ?? T.FrontSide,
        ...(o.map ? { map: o.map } : {}),
        ...(o.bumpMap
          ? { bumpMap: o.bumpMap, bumpScale: o.bumpScale ?? 0.08 }
          : {}),
        ...(o.emissive !== undefined
          ? { emissive: o.emissive, emissiveIntensity: o.ei ?? 1 }
          : {}),
        ...(o.opacity !== undefined
          ? { transparent: true, opacity: o.opacity }
          : {}),
      });
  const m = new T.Mesh(geo, mat);
  m.position.set(o.x ?? 0, o.y ?? 0, o.z ?? 0);
  if (o.rx) m.rotation.x = o.rx;
  if (o.ry) m.rotation.y = o.ry;
  if (o.rz) m.rotation.z = o.rz;
  if (o.sx || o.sy || o.sz) m.scale.set(o.sx ?? 1, o.sy ?? 1, o.sz ?? 1);
  if (o.cast) m.castShadow = true;
  if (o.recv) m.receiveShadow = true;
  return m;
}

// Displace geometry slightly for genuine organic rock sculpting
function roughenGeo(geo: T.BufferGeometry, amp: number, seed = 5) {
  const n = makeNoise2D(seed, 16);
  const pos = geo.attributes.position as T.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const d = (n(x * 0.65 + y * 0.4, z * 0.65 + y * 0.35) - 0.5) * 2 * amp;
    pos.setXYZ(i, x + d * 0.4, y + d * 0.55, z + d * 0.85);
  }
  geo.computeVertexNormals();
  return geo;
}

// Build a crisp arched sandstone cavern niche frame
function makeArchFrame(
  w: number,
  h: number,
  depth: number,
  thickness: number,
  col: string,
) {
  const shape = new T.Shape();
  const hw = w * 0.5 + thickness;
  const rOut = w * 0.5 + thickness;
  const rIn = w * 0.5;
  shape.moveTo(-hw, -h * 0.5);
  shape.lineTo(-hw, h * 0.2);
  shape.absarc(0, h * 0.2, rOut, PI, 0, true);
  shape.lineTo(hw, -h * 0.5);
  shape.lineTo(rIn, -h * 0.5);
  shape.lineTo(rIn, h * 0.2);
  shape.absarc(0, h * 0.2, rIn, 0, PI, false);
  shape.lineTo(-rIn, -h * 0.5);
  shape.closePath();
  const geo = new T.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.08,
    bevelSegments: 2,
    curveSegments: 16,
  });
  geo.center();
  return mkMesh(geo, col, {
    map: cavernMaps.map,
    bumpMap: cavernMaps.bumpMap,
    bumpScale: 0.1,
    rough: 0.92,
    cast: true,
    recv: true,
  });
}

// Add grounded contact shadow disc on a 3D floor
function addContactShadow(
  parent: T.Object3D,
  x: number,
  y: number,
  z: number,
  r = 0.52,
) {
  const sh = mkMesh(new T.PlaneGeometry(r * 2, r * 1.4), "#ffffff", {
    x,
    y: y + 0.015,
    z,
    rx: -PI * 0.5,
    map: shadowTex,
    basic: true,
    opacity: 0.85,
  });
  parent.add(sh);
  return sh;
}

// Build a white Coober Pedy ventilation chimney pipe with metal wind cowl
function makeVentPipe(height: number, r = 0.14) {
  const g = new T.Group();
  g.add(
    mkMesh(new T.CylinderGeometry(r, r * 1.06, height, 16), "#f0ebe0", {
      y: height * 0.5,
      rough: 0.62,
      metal: 0.12,
      cast: true,
    }),
  );
  // Flange collar at ground entry
  g.add(
    mkMesh(new T.CylinderGeometry(r * 1.5, r * 1.6, 0.12, 16), "#c9c1b4", {
      y: 0.06,
      rough: 0.78,
    }),
  );
  // Galvanized rain cap cowl supported by 2 thin struts
  g.add(
    mkMesh(new T.ConeGeometry(r * 1.75, r * 1.15, 16), "#8f969e", {
      y: height + r * 1.05,
      rough: 0.42,
      metal: 0.68,
      cast: true,
    }),
  );
  g.add(
    mkMesh(new T.CylinderGeometry(r * 0.18, r * 0.18, r * 0.9, 6), "#6b727a", {
      x: r * 0.7,
      y: height + r * 0.35,
      metal: 0.7,
    }),
  );
  g.add(
    mkMesh(new T.CylinderGeometry(r * 0.18, r * 0.18, r * 0.9, 6), "#6b727a", {
      x: -r * 0.7,
      y: height + r * 0.35,
      metal: 0.7,
    }),
  );
  return g;
}

// ---------- Renderer & Compositor ----------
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
renderer.toneMappingExposure = 1.14;
renderer.outputColorSpace = T.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;

const outCanvas = document.createElement("canvas");
outCanvas.width = W;
outCanvas.height = H;
outCanvas.style.width = "360px";
outCanvas.style.height = "640px";
document.body.appendChild(outCanvas);
const ctx = outCanvas.getContext("2d")!;

// Project a 3D foot position directly to canvas coordinates and draw grounded flat-paint char
function drawGroundedChar(
  cam: T.PerspectiveCamera,
  footWorld: T.Vector3,
  charDef: Record<string, unknown>,
  pose: Record<string, unknown>,
  scaleMul = 1.0,
) {
  const p = footWorld.clone().project(cam);
  if (p.z < -1 || p.z > 1) return;
  const dist = Math.max(1.0, footWorld.distanceTo(cam.position));
  const scale =
    (H / (2 * dist * Math.tan((cam.fov * 0.5 * PI) / 180) * 215)) * scaleMul;
  const sx = (p.x + 1) * W * 0.5;
  const sy = (1 - p.y) * H * 0.5;
  ctx.save();
  ctx.translate(sx, sy);
  ctx.scale(scale, scale);
  ctx.translate(-128, -432);
  drawChar(ctx, { ...charDef, ...pose });
  ctx.restore();
}

// =========================================================================
// SHOT 1 (0.00 - 3.95s): FRAME 1 HOOK — FULL UNDERGROUND CUTAWAY TOWN
// =========================================================================
function buildShot1() {
  const scene = new T.Scene();
  scene.background = skyBackdrop(
    [
      [0, "#4f86b8"],
      [0.36, "#e8b382"],
      [0.58, "#f5d29c"],
      [1, "#261712"],
    ],
    true,
  );
  scene.fog = new T.FogExp2("#c98e62", 0.018);
  const cam = new T.PerspectiveCamera(44, W / H, 0.1, 140);

  scene.add(new T.HemisphereLight(0xfff0d4, 0x5c3624, 1.35));
  const sun = new T.DirectionalLight(0xffe0ad, 2.3);
  sun.position.set(7, 14, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(sun);

  // Outback sunlit plateau sitting above the cutaway cross-section (y = 1.65)
  const topY = 1.65;
  const plateau = mkMesh(
    roughenGeo(new T.BoxGeometry(16, 0.7, 8, 12, 2, 6), 0.16, 5),
    "#d98b55",
    {
      y: topY,
      z: -1.8,
      map: desertMaps.map,
      bumpMap: desertMaps.bumpMap,
      bumpScale: 0.14,
      recv: true,
    },
  );
  scene.add(plateau);

  // Distant layered red Outback mesas for genuine horizon depth
  const mesaCoords: [number, number, number, number, number][] = [
    [-6.5, 2.55, -7.2, 5.2, 1.4],
    [5.8, 2.75, -8.5, 6.0, 1.7],
    [-0.5, 2.45, -10.5, 7.5, 1.2],
  ];
  for (const [x, y, z, w, h] of mesaCoords) {
    scene.add(
      mkMesh(
        roughenGeo(new T.BoxGeometry(w, h, 2.8, 8, 3, 3), 0.22, x * 13),
        "#b8633e",
        { x, y, z, map: desertMaps.map, rough: 0.94 },
      ),
    );
  }

  // White cylindrical vent pipes poking out of the desert roof
  for (const [px, pz, ph] of [
    [-2.5, -1.0, 1.3],
    [0.2, -1.6, 1.6],
    [2.4, -0.9, 1.15],
    [-1.1, -2.8, 1.25],
    [1.3, -2.7, 1.45],
  ] as [number, number, number][]) {
    const vp = makeVentPipe(ph, 0.13);
    vp.position.set(px, topY + 0.28, pz);
    scene.add(vp);
  }
  // Tiny desert boulders & scrub bushes
  const rand = mulberry32(19);
  for (let i = 0; i < 14; i++) {
    const bx = (rand() - 0.5) * 9;
    const bz = -0.3 - rand() * 4.5;
    scene.add(
      mkMesh(
        new T.DodecahedronGeometry(0.14 + rand() * 0.22, 0),
        i % 3 === 0 ? "#787d4a" : "#a85d38",
        { x: bx, y: topY + 0.36, z: bz, sy: 0.65, rough: 0.95 },
      ),
    );
  }

  // Massive organic earth cutaway facade framing 3 recessed arched rooms
  const rockBack = mkMesh(new T.BoxGeometry(16, 7.6, 0.8), "#633b28", {
    y: -2.2,
    z: -3.2,
    map: strataMaps.map,
    bumpMap: strataMaps.bumpMap,
    bumpScale: 0.12,
    recv: true,
  });
  scene.add(rockBack);
  const rockSlabBottom = mkMesh(new T.BoxGeometry(16, 1.4, 6.2), "#523122", {
    y: -5.4,
    z: -0.6,
    map: strataMaps.map,
    rough: 0.96,
  });
  scene.add(rockSlabBottom);

  // Recessed arched underground living rooms visible immediately on Frame 1!
  const rooms: {
    x: number;
    y: number;
    w: number;
    h: number;
    glow: number;
    col: string;
  }[] = [
    { x: -2.05, y: 0.05, w: 2.35, h: 1.9, glow: 0xffc978, col: "#b8835a" },
    { x: 1.55, y: 0.05, w: 2.45, h: 1.9, glow: 0xffd78c, col: "#ab7652" },
    { x: -0.35, y: -2.65, w: 3.1, h: 2.25, glow: 0xffe0a3, col: "#a8724e" },
  ];
  for (const rm of rooms) {
    // Room recessed floor
    scene.add(
      mkMesh(new T.BoxGeometry(rm.w + 0.2, 0.14, 2.2), "#7a5238", {
        x: rm.x,
        y: rm.y - rm.h * 0.45,
        z: -1.8,
        map: woodFloorTex,
        recv: true,
      }),
    );
    // Arch surround carved into sandstone
    const arch = makeArchFrame(rm.w, rm.h, 0.55, 0.34, "#8f593b");
    arch.position.set(rm.x, rm.y, -0.75);
    scene.add(arch);
    // Warm back room wall
    scene.add(
      mkMesh(new T.PlaneGeometry(rm.w + 0.4, rm.h + 0.3), rm.col, {
        x: rm.x,
        y: rm.y,
        z: -2.75,
        map: cavernMaps.map,
        bumpMap: cavernMaps.bumpMap,
        bumpScale: 0.08,
      }),
    );
    // Glowing pendant Edison lamp
    scene.add(
      mkMesh(new T.CylinderGeometry(0.015, 0.015, 0.5, 6), "#241a15", {
        x: rm.x,
        y: rm.y + rm.h * 0.34,
        z: -1.7,
        basic: true,
      }),
    );
    scene.add(
      mkMesh(new T.SphereGeometry(0.14, 12, 10), "#fff3b8", {
        x: rm.x,
        y: rm.y + rm.h * 0.16,
        z: -1.7,
        emissive: 0xffb84d,
        ei: 1.8,
      }),
    );
    const pt = new T.PointLight(rm.glow, 11, 7.5, 1.4);
    pt.position.set(rm.x, rm.y + 0.15, -1.2);
    scene.add(pt);
  }

  // Real miniature furniture inside Frame 1 rooms
  // Upper-left bedroom: bed + pillow + blanket
  scene.add(
    mkMesh(new T.BoxGeometry(1.15, 0.28, 0.72), "#694228", {
      x: -2.25,
      y: -0.68,
      z: -2.1,
    }),
  );
  scene.add(
    mkMesh(new T.BoxGeometry(1.08, 0.18, 0.66), "#3d6e82", {
      x: -2.25,
      y: -0.49,
      z: -2.1,
    }),
  );
  scene.add(
    mkMesh(new T.BoxGeometry(0.28, 0.1, 0.52), "#f2e8d5", {
      x: -2.62,
      y: -0.38,
      z: -2.1,
    }),
  );
  // Upper-right kitchen: counter + table + chairs
  scene.add(
    mkMesh(new T.BoxGeometry(1.25, 0.45, 0.52), "#6e4930", {
      x: 1.7,
      y: -0.58,
      z: -2.25,
    }),
  );
  scene.add(
    mkMesh(new T.BoxGeometry(1.32, 0.06, 0.58), "#d9cbb8", {
      x: 1.7,
      y: -0.34,
      z: -2.25,
    }),
  );
  // Lower main living room: plush sofa + coffee table + glowing opal accent lamp
  scene.add(
    mkMesh(new T.BoxGeometry(1.65, 0.34, 0.65), "#3c6e78", {
      x: -0.65,
      y: -3.48,
      z: -2.2,
    }),
  );
  scene.add(
    mkMesh(new T.BoxGeometry(1.65, 0.48, 0.18), "#2c535c", {
      x: -0.65,
      y: -3.16,
      z: -2.45,
    }),
  );
  scene.add(
    mkMesh(new T.BoxGeometry(0.65, 0.22, 0.42), "#6b4228", {
      x: 0.45,
      y: -3.55,
      z: -1.7,
    }),
  );
  scene.add(
    mkMesh(new T.OctahedronGeometry(0.14, 0), "#00f2ff", {
      x: 0.5,
      y: -3.32,
      z: -1.7,
      map: opalTex,
      emissive: 0x00d9ff,
      ei: 1.1,
    }),
  );
  // Vertical connecting vent shafts visible inside the cutaway rock
  for (const vx of [-2.4, 0.2, 2.35]) {
    scene.add(
      mkMesh(new T.CylinderGeometry(0.1, 0.1, 3.0, 10), "#e8e0d0", {
        x: vx,
        y: 0.9,
        z: -0.95,
        rough: 0.6,
      }),
    );
  }
  addContactShadow(scene, -0.15, -3.58, -1.65, 0.38);

  return {
    render(u: number, dur: number) {
      const q = smooth(clamp(u / dur));
      // Smooth orbital push-in immediately showcasing FULL desert + subterranean cutaway town
      cam.position.set(
        lerp(-1.6, 1.1, q),
        lerp(0.65, -0.45, q),
        lerp(13.8, 10.6, q),
      );
      cam.lookAt(lerp(-0.1, 0.05, q), lerp(-0.3, -0.6, q), -1.6);
      renderer.render(scene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);

      // Grounded resident waving inside lower living room
      drawGroundedChar(
        cam,
        new T.Vector3(-0.15, -3.56, -1.65),
        MINER,
        {
          armR: 2.0 + 0.35 * sin(u * 6),
          bendR: 40,
          armL: 0.38,
          eyes: "dot",
          mouth: "smile",
          headRot: 0.05 * sin(u * 3),
        },
        0.74,
      );
    },
  };
}

// =========================================================================
// SHOT 2 (3.95 - 9.40s): DESERT ROAD, COOBER PEDY SIGN, TRUCK, 48°C THERMOMETER
// =========================================================================
function buildShot2() {
  const scene = new T.Scene();
  scene.background = skyBackdrop(
    [
      [0, "#b53418"],
      [0.34, "#e66c28"],
      [0.64, "#ffb347"],
      [1, "#f2d39c"],
    ],
    true,
  );
  scene.fog = new T.FogExp2("#e89143", 0.022);
  const cam = new T.PerspectiveCamera(42, W / H, 0.1, 140);

  scene.add(new T.HemisphereLight(0xffe6b3, 0x8f4324, 1.4));
  const sun = new T.DirectionalLight(0xffd685, 2.5);
  sun.position.set(-6, 13, -8);
  sun.castShadow = true;
  scene.add(sun);

  // Endless sun-baked desert ground + undulating rocky mesas
  scene.add(
    mkMesh(new T.BoxGeometry(60, 0.6, 60), "#d4814a", {
      y: -0.3,
      map: desertMaps.map,
      bumpMap: desertMaps.bumpMap,
      bumpScale: 0.18,
      recv: true,
    }),
  );
  for (const [mx, mz, mw, mh] of [
    [-9, -18, 9, 3.2],
    [8, -22, 11, 3.8],
    [-1, -28, 16, 2.6],
  ]) {
    scene.add(
      mkMesh(
        roughenGeo(new T.BoxGeometry(mw, mh, 4.5, 8, 3, 3), 0.25, mx * 7),
        "#b35c36",
        { x: mx, y: mh * 0.45, z: mz, map: desertMaps.map, rough: 0.96 },
      ),
    );
  }
  // Blazing sun disc framed cleanly in upper sky
  scene.add(
    mkMesh(new T.SphereGeometry(2.1, 24, 18), "#fff4c2", {
      x: -0.4,
      y: 7.4,
      z: -24,
      basic: true,
    }),
  );

  // Bitumen Outback highway stretching toward horizon
  scene.add(
    mkMesh(new T.BoxGeometry(5.4, 0.04, 48), "#594e48", {
      x: 0,
      y: 0.02,
      z: -10,
      recv: true,
    }),
  );
  for (let i = -3; i < 12; i++) {
    scene.add(
      mkMesh(new T.BoxGeometry(0.14, 0.05, 1.3), "#e6c260", {
        x: 0,
        y: 0.03,
        z: 4 - i * 3.1,
        basic: true,
      }),
    );
  }

  // Weathered timber COOBER PEDY sign — CAREFULLY FRAMED INSIDE 9:16 SAFE MARGINS
  const signTex = makeCanvasTex(512, 220, (g) => {
    g.fillStyle = "#5e361c";
    g.fillRect(0, 0, 512, 220);
    g.strokeStyle = "#d9b98b";
    g.lineWidth = 10;
    g.strokeRect(10, 10, 492, 200);
    g.fillStyle = "#fff3d6";
    g.font = "900 56px InterLocal, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("COOBER PEDY", 256, 88);
    g.fillStyle = "#ffbe55";
    g.font = "900 28px InterLocal, sans-serif";
    g.fillText("SOUTH AUSTRALIA", 256, 152);
  });
  const signG = new T.Group();
  signG.position.set(-1.35, 0, -2.2);
  signG.rotation.y = 0.2;
  signG.add(
    mkMesh(new T.BoxGeometry(2.35, 1.0, 0.1), "#ffffff", {
      y: 2.35,
      map: signTex,
      basic: true,
    }),
  );
  signG.add(
    mkMesh(new T.BoxGeometry(0.12, 2.0, 0.12), "#4d2c17", {
      x: -0.82,
      y: 1.0,
      cast: true,
    }),
  );
  signG.add(
    mkMesh(new T.BoxGeometry(0.12, 2.0, 0.12), "#4d2c17", {
      x: 0.82,
      y: 1.0,
      cast: true,
    }),
  );
  scene.add(signG);

  // Retro standing thermometer — FULLY INSIDE 9:16 RIGHT MARGIN, NO CROPPING
  const thermG = new T.Group();
  thermG.position.set(1.55, 0, -1.9);
  thermG.rotation.y = -0.18;
  scene.add(thermG);
  thermG.add(
    mkMesh(new T.BoxGeometry(0.88, 3.1, 0.22), "#f2eadc", {
      y: 2.1,
      rough: 0.55,
      cast: true,
    }),
  );
  thermG.add(
    mkMesh(new T.BoxGeometry(0.22, 2.45, 0.08), "#2b1b16", {
      y: 2.1,
      z: 0.12,
      basic: true,
    }),
  );
  const mercury = mkMesh(new T.BoxGeometry(0.16, 1.0, 0.09), "#ff2a1f", {
    y: 1.3,
    z: 0.13,
    emissive: 0xff2200,
    ei: 1.3,
    basic: true,
  });
  thermG.add(mercury);
  thermG.add(
    mkMesh(new T.SphereGeometry(0.32, 18, 14), "#ff2a1f", {
      y: 0.72,
      z: 0.12,
      emissive: 0xff2200,
      ei: 1.2,
    }),
  );
  const badge48Tex = makeCanvasTex(256, 110, (g) => {
    g.fillStyle = "#1d1212";
    g.beginPath();
    g.roundRect(6, 6, 244, 98, 18);
    g.fill();
    g.strokeStyle = "#ff4b33";
    g.lineWidth = 8;
    g.stroke();
    g.fillStyle = "#ffe55c";
    g.font = "900 62px InterLocal, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("48°C", 128, 56);
  });
  const badge48 = mkMesh(new T.PlaneGeometry(1.42, 0.61), "#ffffff", {
    x: 0,
    y: 4.12,
    z: 0.18,
    map: badge48Tex,
    basic: true,
  });
  thermG.add(badge48);

  // Detailed dusty Outback pickup truck sitting firmly on the road
  const truck = new T.Group();
  truck.position.set(-0.25, 0.02, 0.65);
  truck.rotation.y = 0.28;
  scene.add(truck);
  addContactShadow(truck, 0, 0.01, 0, 1.85);
  // Chassis & body
  truck.add(
    mkMesh(new T.BoxGeometry(2.85, 0.56, 1.32), "#667b82", {
      y: 0.58,
      rough: 0.72,
      metal: 0.25,
      cast: true,
    }),
  );
  // Cab
  truck.add(
    mkMesh(new T.BoxGeometry(1.22, 0.66, 1.24), "#7b9299", {
      x: 0.05,
      y: 1.15,
      rough: 0.7,
      metal: 0.25,
      cast: true,
    }),
  );
  // Windshield & side windows
  truck.add(
    mkMesh(new T.BoxGeometry(1.06, 0.44, 1.27), "#233540", {
      x: 0.05,
      y: 1.18,
      rough: 0.22,
      metal: 0.65,
    }),
  );
  // Truck bed recess
  truck.add(
    mkMesh(new T.BoxGeometry(1.02, 0.22, 1.12), "#3c494f", {
      x: -0.92,
      y: 0.84,
      rough: 0.9,
    }),
  );
  // Chrome bumper & headlights
  truck.add(
    mkMesh(new T.BoxGeometry(0.14, 0.2, 1.36), "#c9cdd1", {
      x: 1.46,
      y: 0.42,
      rough: 0.35,
      metal: 0.8,
    }),
  );
  truck.add(
    mkMesh(new T.BoxGeometry(0.06, 0.14, 0.26), "#fff4c4", {
      x: 1.45,
      y: 0.68,
      z: 0.44,
      emissive: 0xffd27a,
      ei: 0.6,
    }),
  );
  truck.add(
    mkMesh(new T.BoxGeometry(0.06, 0.14, 0.26), "#fff4c4", {
      x: 1.45,
      y: 0.68,
      z: -0.44,
      emissive: 0xffd27a,
      ei: 0.6,
    }),
  );
  // 4 detailed wheels with rims touching y = 0
  for (const [wx, wz] of [
    [-0.88, 0.68],
    [0.88, 0.68],
    [-0.88, -0.68],
    [0.88, -0.68],
  ]) {
    truck.add(
      mkMesh(new T.CylinderGeometry(0.32, 0.32, 0.22, 18), "#1c1a1a", {
        x: wx,
        y: 0.32,
        z: wz,
        rx: PI * 0.5,
        rough: 0.92,
      }),
    );
    truck.add(
      mkMesh(new T.CylinderGeometry(0.16, 0.16, 0.24, 14), "#aeb6bd", {
        x: wx,
        y: 0.32,
        z: wz,
        rx: PI * 0.5,
        rough: 0.3,
        metal: 0.8,
      }),
    );
  }
  // Frying pan + sizzling egg sitting RIGHT on truck hood!
  truck.add(
    mkMesh(new T.CylinderGeometry(0.28, 0.22, 0.06, 16), "#1f2124", {
      x: 1.0,
      y: 0.89,
      z: 0.0,
      rough: 0.45,
      metal: 0.7,
    }),
  );
  truck.add(
    mkMesh(new T.BoxGeometry(0.34, 0.03, 0.06), "#1f2124", {
      x: 1.0,
      y: 0.9,
      z: 0.34,
      rough: 0.45,
      metal: 0.7,
    }),
  );
  truck.add(
    mkMesh(new T.CylinderGeometry(0.2, 0.21, 0.025, 14), "#fffdf5", {
      x: 1.0,
      y: 0.93,
      z: 0.0,
      rough: 0.35,
    }),
  );
  truck.add(
    mkMesh(new T.SphereGeometry(0.085, 12, 10), "#ffaa00", {
      x: 1.0,
      y: 0.96,
      z: 0.0,
      rough: 0.2,
    }),
  );

  return {
    render(u: number, dur: number) {
      const q = smooth(clamp(u / dur));
      // Pull camera far enough back so SIGN + THERMOMETER + TRUCK are ALL 100% INSIDE FRAME!
      cam.position.set(
        lerp(-0.9, 0.95, q),
        lerp(2.15, 2.35, q),
        lerp(11.6, 9.8, q),
      );
      cam.lookAt(0.05, 1.9, -1.2);

      // Spike mercury smoothly up to 48°C
      const rise = smooth(clamp((u - 0.5) / 2.2));
      const mH = lerp(0.55, 2.25, rise);
      mercury.scale.y = mH;
      mercury.position.y = 0.82 + mH * 0.5;
      badge48.scale.setScalar(
        0.85 + 0.15 * easeOutBack(clamp((u - 1.2) / 0.4)),
      );

      renderer.render(scene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);

      // Subtle rising heat shimmer ripples over desert road
      ctx.save();
      ctx.strokeStyle = "rgba(255, 232, 165, 0.22)";
      ctx.lineWidth = 4;
      for (let i = 0; i < 6; i++) {
        const y0 = 620 + i * 115;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 48) {
          const y = y0 + sin(x * 0.012 + u * 9 + i * 1.4) * 11;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    },
  };
}

// =========================================================================
// SHOT 3 (9.40 - 15.50s): REAL FURNISHED DUGOUT HOME + MINER DIGS PICKAXE & ROCKS FALL
// =========================================================================
function buildShot3() {
  const scene = new T.Scene();
  scene.background = new T.Color("#1a1210");
  const cam = new T.PerspectiveCamera(44, W / H, 0.1, 80);

  scene.add(new T.HemisphereLight(0xffe0b2, 0x3b2a22, 0.85));
  const lampLight = new T.PointLight(0xffcb80, 22, 14, 1.3);
  lampLight.position.set(-0.6, 2.05, 0.3);
  lampLight.castShadow = true;
  scene.add(lampLight);
  const coolFill = new T.PointLight(0x7dd8ff, 8, 12, 1.3);
  coolFill.position.set(-2.5, 0.9, 1.8);
  scene.add(coolFill);

  // Carved organic sandstone cavern room (floor at y = -1.6)
  const floorY = -1.6;
  scene.add(
    mkMesh(new T.BoxGeometry(9.2, 0.3, 6.2), "#8c6244", {
      y: floorY - 0.15,
      z: -0.6,
      map: woodFloorTex,
      rough: 0.72,
      recv: true,
    }),
  );
  // Woven rug on the floor
  scene.add(
    mkMesh(new T.BoxGeometry(3.4, 0.03, 2.0), "#b5563b", {
      x: -1.1,
      y: floorY + 0.015,
      z: -0.8,
      rough: 0.96,
      recv: true,
    }),
  );
  scene.add(
    mkMesh(
      roughenGeo(new T.BoxGeometry(9.2, 5.2, 0.5, 16, 10, 2), 0.16, 21),
      "#b5835e",
      {
        y: 0.9,
        z: -2.6,
        map: cavernMaps.map,
        bumpMap: cavernMaps.bumpMap,
        bumpScale: 0.16,
        recv: true,
      },
    ),
  );
  scene.add(
    mkMesh(
      roughenGeo(new T.BoxGeometry(0.6, 5.2, 6.2, 2, 8, 10), 0.16, 33),
      "#9e6f4c",
      {
        x: -4.2,
        y: 0.9,
        z: -0.6,
        map: cavernMaps.map,
        bumpMap: cavernMaps.bumpMap,
      },
    ),
  );
  // Carved right wall that miner is actively digging into!
  scene.add(
    mkMesh(
      roughenGeo(new T.BoxGeometry(0.8, 5.2, 6.2, 2, 10, 10), 0.18, 44),
      "#a87651",
      {
        x: 2.35,
        y: 0.9,
        z: -0.6,
        map: cavernMaps.map,
        bumpMap: cavernMaps.bumpMap,
      },
    ),
  );
  // Arched rock ceiling
  scene.add(
    mkMesh(new T.BoxGeometry(9.4, 0.8, 6.4), "#855a3b", {
      y: 3.3,
      z: -0.6,
      map: cavernMaps.map,
    }),
  );

  // Plush sofa + pillows + wooden coffee table + ceramic mug
  scene.add(
    mkMesh(new T.BoxGeometry(2.6, 0.52, 0.95), "#3c7078", {
      x: -1.3,
      y: floorY + 0.26,
      z: -1.75,
      rough: 0.9,
      cast: true,
    }),
  );
  scene.add(
    mkMesh(new T.BoxGeometry(2.6, 0.78, 0.26), "#2d5860", {
      x: -1.3,
      y: floorY + 0.68,
      z: -2.14,
      rough: 0.9,
    }),
  );
  scene.add(
    mkMesh(new T.BoxGeometry(0.28, 0.64, 0.95), "#2d5860", {
      x: -2.48,
      y: floorY + 0.42,
      z: -1.75,
      rough: 0.9,
    }),
  );
  scene.add(
    mkMesh(new T.BoxGeometry(0.28, 0.64, 0.95), "#2d5860", {
      x: -0.12,
      y: floorY + 0.42,
      z: -1.75,
      rough: 0.9,
    }),
  );
  scene.add(
    mkMesh(new T.BoxGeometry(0.42, 0.42, 0.16), "#e0a94c", {
      x: -2.0,
      y: floorY + 0.65,
      z: -1.88,
      rz: 0.16,
    }),
  );
  scene.add(
    mkMesh(new T.BoxGeometry(0.42, 0.42, 0.16), "#d96b43", {
      x: -0.58,
      y: floorY + 0.65,
      z: -1.88,
      rz: -0.14,
    }),
  );
  // Coffee table + ceramic mug
  scene.add(
    mkMesh(new T.BoxGeometry(1.3, 0.08, 0.72), "#6e472b", {
      x: -1.25,
      y: floorY + 0.42,
      z: -0.65,
      rough: 0.65,
    }),
  );
  scene.add(
    mkMesh(new T.BoxGeometry(0.1, 0.4, 0.1), "#4d2e19", {
      x: -1.78,
      y: floorY + 0.2,
      z: -0.88,
    }),
  );
  scene.add(
    mkMesh(new T.BoxGeometry(0.1, 0.4, 0.1), "#4d2e19", {
      x: -0.72,
      y: floorY + 0.2,
      z: -0.88,
    }),
  );
  scene.add(
    mkMesh(new T.CylinderGeometry(0.11, 0.09, 0.2, 12), "#f2ece1", {
      x: -1.1,
      y: floorY + 0.56,
      z: -0.65,
      rough: 0.35,
    }),
  );
  // Hanging Edison pendant lamp
  scene.add(
    mkMesh(new T.CylinderGeometry(0.02, 0.02, 1.0, 8), "#1c1816", {
      x: -0.6,
      y: 2.7,
      z: -0.4,
      basic: true,
    }),
  );
  scene.add(
    mkMesh(new T.ConeGeometry(0.32, 0.28, 16), "#2d2826", {
      x: -0.6,
      y: 2.18,
      z: -0.4,
      rough: 0.4,
      metal: 0.7,
    }),
  );
  scene.add(
    mkMesh(new T.SphereGeometry(0.14, 14, 10), "#fff2b8", {
      x: -0.6,
      y: 2.04,
      z: -0.4,
      emissive: 0xffbf57,
      ei: 2.0,
    }),
  );

  // Subtle wall digital thermostat badge showing 24°C (cool interior!)
  const thermo24Tex = makeCanvasTex(256, 128, (g) => {
    g.fillStyle = "#0e2433";
    g.beginPath();
    g.roundRect(8, 8, 240, 112, 18);
    g.fill();
    g.strokeStyle = "#6be2ff";
    g.lineWidth = 8;
    g.stroke();
    g.fillStyle = "#b0f4ff";
    g.font = "900 58px InterLocal, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("24°C", 128, 66);
  });
  scene.add(
    mkMesh(new T.PlaneGeometry(1.15, 0.57), "#ffffff", {
      x: -1.3,
      y: 1.08,
      z: -2.28,
      map: thermo24Tex,
      basic: true,
    }),
  );

  // Unplugged dusty AC unit pushed aside in back-left corner
  scene.add(
    mkMesh(new T.BoxGeometry(0.95, 0.62, 0.55), "#bcc4c7", {
      x: -3.2,
      y: floorY + 0.31,
      z: -1.9,
      rough: 0.85,
    }),
  );
  scene.add(
    mkMesh(new T.BoxGeometry(0.75, 0.34, 0.05), "#465057", {
      x: -3.2,
      y: floorY + 0.32,
      z: -1.6,
      basic: true,
    }),
  );

  // Physical falling sandstone rocks knocked loose by pickaxe!
  const rockDefs = Array.from({ length: 16 }, (_, i) => ({
    mesh: mkMesh(
      new T.DodecahedronGeometry(0.11 + (i % 4) * 0.045, 0),
      i % 2 === 0 ? "#bf8a62" : "#8f5e3e",
      { x: 1.9, y: -0.2, z: -0.8, rough: 0.94, cast: true },
    ),
    hitT: 0.55 + Math.floor(i / 5) * 0.72,
    vx: -0.8 - (i % 5) * 0.28,
    vy: 0.9 + (i % 3) * 0.55,
    vz: ((i % 4) - 1.5) * 0.35,
  }));
  rockDefs.forEach((r) => scene.add(r.mesh));

  addContactShadow(scene, 0.95, floorY, -0.85, 0.55);

  return {
    render(u: number, dur: number) {
      const q = smooth(clamp(u / dur));
      // Smooth dolly-orbit revealing digging miner + falling rocks + cool cozy living room
      cam.position.set(
        lerp(0.8, -0.35, q),
        lerp(0.15, 0.35, q),
        lerp(6.8, 7.6, q),
      );
      cam.lookAt(lerp(0.25, -0.25, q), -0.35, -1.2);

      // Animate falling rock chunks bouncing on the real oak floor!
      for (const r of rockDefs) {
        if (u < r.hitT) {
          r.mesh.visible = false;
        } else {
          r.mesh.visible = true;
          const dt = u - r.hitT;
          let y = -0.2 + r.vy * dt - 4.8 * dt * dt;
          if (y < floorY + 0.14) y = floorY + 0.14;
          const slide = Math.min(dt, 0.85);
          r.mesh.position.set(1.92 + r.vx * slide, y, -0.8 + r.vz * slide);
          r.mesh.rotation.set(dt * 4.2, dt * 3.1, 0);
        }
      }

      renderer.render(scene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);

      // Grounded miner actively swinging pickaxe into right rock wall!
      const swingPhase =
        u < 2.2 ? Math.max(0, sin((u - 0.3) * 4.35)) : 0.12 * sin(u * 2.5);
      drawGroundedChar(
        cam,
        new T.Vector3(0.95, floorY, -0.85),
        MINER,
        {
          armR: 0.85 + swingPhase * 1.4,
          bendR: 28 + swingPhase * 24,
          armL: 0.55 + 0.1 * sin(u * 3),
          lean: 0.08 * swingPhase,
          eyes: "dot",
          mouth: u > 2.4 ? "smile" : "line",
          headRot: 0.08 * sin(u * 2.2),
          look: u > 2.4 ? -0.3 : 0.85,
          propR: "hammer",
          handFront: true,
        },
        0.92,
      );
    },
  };
}

// =========================================================================
// SHOT 4 (15.50 - 21.33s): REAL HOTEL LOBBY -> CHURCH -> DIRT GOLF COURSE (NO GRASS!)
// =========================================================================
function buildShot4() {
  // --- Sub-scene A: Underground Hotel Lobby (0.0 -> 1.50s) ---
  const hotelScene = new T.Scene();
  hotelScene.background = new T.Color("#1d1410");
  hotelScene.add(new T.HemisphereLight(0xffe1b5, 0x3b261c, 0.9));
  const hl = new T.PointLight(0xffcb80, 22, 16, 1.3);
  hl.position.set(0, 2.2, 0.8);
  hotelScene.add(hl);

  const floorY = -1.6;
  hotelScene.add(
    mkMesh(new T.BoxGeometry(9.0, 0.3, 9.0), "#b88f6a", {
      y: floorY - 0.15,
      z: -2.0,
      map: woodFloorTex,
      recv: true,
    }),
  );
  // Vaulted stone arches receding into depth
  for (const az of [-0.5, -2.5, -4.5]) {
    const ar = makeArchFrame(4.8, 3.8, 0.55, 0.55, "#9c6e4d");
    ar.position.set(0, 0.4, az);
    hotelScene.add(ar);
  }
  hotelScene.add(
    mkMesh(new T.BoxGeometry(9.0, 5.2, 0.4), "#8a5d40", {
      y: 0.8,
      z: -5.4,
      map: cavernMaps.map,
      bumpMap: cavernMaps.bumpMap,
    }),
  );
  // Rich walnut hotel reception desk + cream marble top + brass lamp + check-in bell
  hotelScene.add(
    mkMesh(new T.BoxGeometry(3.2, 0.98, 0.88), "#3b2418", {
      x: 0.15,
      y: floorY + 0.49,
      z: -2.25,
      rough: 0.55,
    }),
  );
  hotelScene.add(
    mkMesh(new T.BoxGeometry(2.85, 0.66, 0.08), "#5c3b27", {
      x: 0.15,
      y: floorY + 0.49,
      z: -1.79,
      rough: 0.5,
    }),
  );
  hotelScene.add(
    mkMesh(new T.BoxGeometry(3.38, 0.1, 1.02), "#efe6d5", {
      x: 0.15,
      y: floorY + 1.02,
      z: -2.25,
      rough: 0.28,
    }),
  );
  hotelScene.add(
    mkMesh(new T.SphereGeometry(0.11, 12, 8), "#f0c44d", {
      x: 0.85,
      y: floorY + 1.13,
      z: -1.95,
      rough: 0.18,
      metal: 0.88,
    }),
  );
  hotelScene.add(
    mkMesh(new T.CylinderGeometry(0.06, 0.12, 0.34, 10), "#d9ad3c", {
      x: -0.75,
      y: floorY + 1.24,
      z: -2.1,
      metal: 0.8,
      rough: 0.25,
    }),
  );
  hotelScene.add(
    mkMesh(new T.ConeGeometry(0.24, 0.18, 12), "#2e7d55", {
      x: -0.75,
      y: floorY + 1.44,
      z: -2.1,
      emissive: 0x38b878,
      ei: 0.9,
    }),
  );
  // Framed Outback landscape art behind reception
  hotelScene.add(
    mkMesh(new T.BoxGeometry(1.75, 1.15, 0.08), "#c99c48", {
      x: 0.15,
      y: 0.9,
      z: -5.1,
      rough: 0.35,
      metal: 0.65,
    }),
  );
  hotelScene.add(
    mkMesh(new T.PlaneGeometry(1.5, 0.92), "#d97a41", {
      x: 0.15,
      y: 0.9,
      z: -5.04,
      map: desertMaps.map,
    }),
  );
  // Stacked leather luggage cart on right
  hotelScene.add(
    mkMesh(new T.BoxGeometry(0.85, 0.12, 0.65), "#c99c38", {
      x: 1.55,
      y: floorY + 0.16,
      z: -1.1,
      rough: 0.35,
      metal: 0.75,
    }),
  );
  hotelScene.add(
    mkMesh(new T.BoxGeometry(0.68, 0.42, 0.42), "#8c2d23", {
      x: 1.55,
      y: floorY + 0.43,
      z: -1.1,
      rough: 0.65,
    }),
  );
  hotelScene.add(
    mkMesh(new T.BoxGeometry(0.52, 0.32, 0.36), "#325a70", {
      x: 1.55,
      y: floorY + 0.8,
      z: -1.1,
      rough: 0.65,
    }),
  );
  // Potted palm
  hotelScene.add(
    mkMesh(new T.CylinderGeometry(0.24, 0.18, 0.42, 12), "#944a30", {
      x: -1.7,
      y: floorY + 0.21,
      z: -1.5,
    }),
  );
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * PI * 2;
    hotelScene.add(
      mkMesh(new T.ConeGeometry(0.18, 0.85, 5), "#3e6e42", {
        x: -1.7 + cos(a) * 0.2,
        y: floorY + 0.78,
        z: -1.5 + sin(a) * 0.2,
        rz: -cos(a) * 0.65,
        rx: sin(a) * 0.65,
      }),
    );
  }
  addContactShadow(hotelScene, -0.55, floorY, -1.0, 0.5);

  // --- Sub-scene B: Underground Church (1.50 -> 2.95s) ---
  const churchScene = new T.Scene();
  churchScene.background = new T.Color("#14121f");
  churchScene.add(new T.HemisphereLight(0xa3d8ff, 0x3b261e, 0.85));
  const cl = new T.PointLight(0xffcb80, 16, 16, 1.3);
  cl.position.set(0, 1.8, -1.5);
  churchScene.add(cl);

  churchScene.add(
    mkMesh(new T.BoxGeometry(8.8, 0.3, 12.0), "#7a5942", {
      y: floorY - 0.15,
      z: -3.2,
      map: cavernMaps.map,
    }),
  );
  for (const az of [-0.6, -2.5, -4.4, -6.2]) {
    const ar = makeArchFrame(4.4, 4.4, 0.5, 0.52, "#ad7b56");
    ar.position.set(0, 0.7, az);
    churchScene.add(ar);
  }
  // Wooden pews with center aisle
  for (const pz of [-0.9, -2.0, -3.1]) {
    for (const px of [-1.25, 1.25]) {
      churchScene.add(
        mkMesh(new T.BoxGeometry(1.5, 0.42, 0.38), "#593722", {
          x: px,
          y: floorY + 0.21,
          z: pz,
          rough: 0.72,
        }),
      );
      churchScene.add(
        mkMesh(new T.BoxGeometry(1.5, 0.46, 0.1), "#472a19", {
          x: px,
          y: floorY + 0.6,
          z: pz + 0.14,
          rough: 0.72,
        }),
      );
    }
  }
  // Stained-glass mosaic texture with dark lead mullions
  const makeGlass = (top: string, mid: string, bot: string) =>
    makeCanvasTex(160, 320, (g) => {
      const gr = g.createLinearGradient(0, 0, 0, 320);
      gr.addColorStop(0, top);
      gr.addColorStop(0.5, mid);
      gr.addColorStop(1, bot);
      g.fillStyle = gr;
      g.fillRect(0, 0, 160, 320);
      g.strokeStyle = "#1b141a";
      g.lineWidth = 8;
      g.strokeRect(4, 4, 152, 312);
      for (let y = 64; y < 320; y += 64) {
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(160, y);
        g.stroke();
      }
      g.beginPath();
      g.moveTo(80, 0);
      g.lineTo(80, 320);
      g.stroke();
      g.beginPath();
      g.moveTo(0, 96);
      g.lineTo(160, 224);
      g.moveTo(160, 96);
      g.lineTo(0, 224);
      g.stroke();
    });
  // Carved sandstone altar + cross + glowing brass candles + stained glass lancets
  churchScene.add(
    mkMesh(new T.BoxGeometry(1.75, 0.88, 0.88), "#c99c75", {
      x: 0,
      y: floorY + 0.44,
      z: -5.1,
      map: cavernMaps.map,
    }),
  );
  churchScene.add(
    mkMesh(new T.BoxGeometry(1.88, 0.08, 0.96), "#f0e6d2", {
      x: 0,
      y: floorY + 0.9,
      z: -5.1,
    }),
  );
  for (const cx of [-0.62, 0.62]) {
    churchScene.add(
      mkMesh(new T.CylinderGeometry(0.05, 0.06, 0.34, 8), "#fff5e0", {
        x: cx,
        y: floorY + 1.11,
        z: -5.1,
      }),
    );
    churchScene.add(
      mkMesh(new T.SphereGeometry(0.07, 8, 8), "#ffcf5c", {
        x: cx,
        y: floorY + 1.32,
        z: -5.1,
        emissive: 0xffaa00,
        ei: 2.2,
        basic: true,
      }),
    );
  }
  churchScene.add(
    mkMesh(new T.BoxGeometry(0.14, 0.92, 0.1), "#e6bd5c", {
      x: 0,
      y: floorY + 1.38,
      z: -5.1,
      metal: 0.78,
      rough: 0.25,
    }),
  );
  churchScene.add(
    mkMesh(new T.BoxGeometry(0.56, 0.13, 0.1), "#e6bd5c", {
      x: 0,
      y: floorY + 1.56,
      z: -5.1,
      metal: 0.78,
      rough: 0.25,
    }),
  );
  churchScene.add(
    mkMesh(new T.PlaneGeometry(0.95, 2.35), "#ffffff", {
      x: 0,
      y: 1.0,
      z: -6.4,
      map: makeGlass("#22d3ee", "#818cf8", "#fbbf24"),
      basic: true,
    }),
  );
  churchScene.add(
    mkMesh(new T.PlaneGeometry(0.58, 1.8), "#ffffff", {
      x: -1.15,
      y: 0.75,
      z: -6.4,
      map: makeGlass("#fb7185", "#c084fc", "#38bdf8"),
      basic: true,
    }),
  );
  churchScene.add(
    mkMesh(new T.PlaneGeometry(0.58, 1.8), "#ffffff", {
      x: 1.15,
      y: 0.75,
      z: -6.4,
      map: makeGlass("#facc15", "#fb923c", "#f43f5e"),
      basic: true,
    }),
  );
  // Volumetric tinted light shafts streaming across pews
  churchScene.add(
    mkMesh(new T.ConeGeometry(1.4, 5.2, 16, 1, true), "#5ce1ff", {
      x: 0,
      y: 0.4,
      z: -4.2,
      rx: 1.15,
      basic: true,
      opacity: 0.11,
      side: T.DoubleSide,
    }),
  );

  // --- Sub-scene C: Coober Pedy Dirt Golf Course — ZERO GRASS (2.95 -> 5.83s) ---
  const golfScene = new T.Scene();
  golfScene.background = skyBackdrop(
    [
      [0, "#4482ba"],
      [0.45, "#e8b382"],
      [0.75, "#f5d29c"],
      [1, "#d9955e"],
    ],
    true,
  );
  golfScene.fog = new T.FogExp2("#dca273", 0.02);
  golfScene.add(new T.HemisphereLight(0xfff0d4, 0x8a5234, 1.4));
  const gsun = new T.DirectionalLight(0xffe0ad, 2.3);
  gsun.position.set(8, 12, 4);
  golfScene.add(gsun);

  // Completely barren dirt/ochre fairway (NO GREEN GRASS!)
  golfScene.add(
    mkMesh(new T.BoxGeometry(50, 0.5, 50), "#cc8654", {
      y: -0.25,
      map: desertMaps.map,
      bumpMap: desertMaps.bumpMap,
      bumpScale: 0.16,
      recv: true,
    }),
  );
  // Oiled dark-sand "green" patch & cup
  golfScene.add(
    mkMesh(new T.CylinderGeometry(1.65, 1.65, 0.04, 24), "#6b5342", {
      x: 0.5,
      y: 0.02,
      z: -1.8,
      rough: 0.96,
    }),
  );
  golfScene.add(
    mkMesh(new T.CylinderGeometry(0.08, 0.08, 0.06, 12), "#171310", {
      x: 0.5,
      y: 0.03,
      z: -1.8,
      basic: true,
    }),
  );
  // Flagstick + red flapping pennant
  golfScene.add(
    mkMesh(new T.CylinderGeometry(0.03, 0.03, 2.35, 8), "#f5f0e6", {
      x: 0.5,
      y: 1.18,
      z: -1.8,
    }),
  );
  const flag = mkMesh(new T.BoxGeometry(0.72, 0.42, 0.03), "#d9362b", {
    x: 0.88,
    y: 2.08,
    z: -1.8,
    basic: true,
  });
  golfScene.add(flag);
  const ball = mkMesh(new T.SphereGeometry(0.08, 12, 10), "#ffffff", {
    x: -1.1,
    y: 0.09,
    z: -0.6,
    rough: 0.28,
  });
  golfScene.add(ball);
  // Distant pale mining spoil heaps & desert ridges
  for (const [hx, hz, hr] of [
    [-4.5, -9, 2.2],
    [4.2, -10.5, 2.7],
    [0.5, -13, 3.1],
  ]) {
    golfScene.add(
      mkMesh(
        roughenGeo(new T.SphereGeometry(hr, 12, 8), 0.25, hx * 11),
        "#cfa982",
        { x: hx, y: -0.15, z: hz, sx: 1.35, sy: 0.42, sz: 0.9, rough: 0.96 },
      ),
    );
  }
  addContactShadow(golfScene, -0.78, 0.02, -0.35, 0.5);

  const cam = new T.PerspectiveCamera(44, W / H, 0.1, 120);

  return {
    render(u: number, dur: number) {
      if (u < 1.5) {
        const q = smooth(u / 1.5);
        cam.position.set(
          lerp(-0.95, 0.45, q),
          lerp(0.25, 0.45, q),
          lerp(6.8, 5.6, q),
        );
        cam.lookAt(0.1, -0.35, -2.1);
        renderer.render(hotelScene, cam);
        ctx.drawImage(glCanvas, 0, 0, W, H);
        drawGroundedChar(
          cam,
          new T.Vector3(-0.55, floorY, -1.0),
          BELLHOP,
          {
            armR: 1.05 + 0.1 * sin(u * 6),
            armL: 0.45,
            eyes: "dot",
            mouth: "smile",
            headDY: 2 * sin(u * 5),
          },
          0.9,
        );
      } else if (u < 2.95) {
        const q = smooth((u - 1.5) / 1.45);
        cam.position.set(
          lerp(-0.4, 0.35, q),
          lerp(0.1, 0.55, q),
          lerp(5.8, 3.4, q),
        );
        cam.lookAt(0, 0.15, -5.2);
        renderer.render(churchScene, cam);
        ctx.drawImage(glCanvas, 0, 0, W, H);
      } else {
        const gU = u - 2.95;
        const q = smooth(clamp(gU / Math.max(0.1, dur - 2.95)));
        cam.position.set(
          lerp(-1.1, 0.85, q),
          lerp(1.65, 1.35, q),
          lerp(8.6, 6.9, q),
        );
        cam.lookAt(lerp(-0.15, 0.2, q), 0.75, -1.35);
        // Roll golf ball smoothly into cup!
        const roll = smooth(clamp(gU / 1.8));
        ball.position.set(
          lerp(-1.05, 0.46, roll),
          roll > 0.94 ? -0.02 : 0.09,
          lerp(-0.55, -1.78, roll),
        );
        flag.rotation.y = sin(u * 8) * 0.2;
        renderer.render(golfScene, cam);
        ctx.drawImage(glCanvas, 0, 0, W, H);
        drawGroundedChar(
          cam,
          new T.Vector3(-0.78, 0.02, -0.35),
          GOLFER,
          {
            armR: 0.7 + sin(clamp(gU / 0.5) * PI) * 0.85,
            armL: 0.65,
            eyes: "dot",
            mouth: gU > 1.6 ? "grin" : "line",
            look: 0.85,
          },
          0.9,
        );
      }
    },
  };
}

// =========================================================================
// SHOT 5 (21.33 - 26.65s): MACRO IRIDESCENT OPAL VEIN EMBEDDED IN ROCK WALL
// =========================================================================
function buildShot5() {
  const scene = new T.Scene();
  scene.background = new T.Color("#0c0c14");
  const cam = new T.PerspectiveCamera(40, W / H, 0.1, 60);

  scene.add(new T.HemisphereLight(0x4a6b8c, 0x241612, 0.65));
  const headlamp = new T.SpotLight(0xfff1cc, 26, 14, 0.62, 0.55, 1.3);
  headlamp.position.set(-1.2, 0.8, 3.8);
  headlamp.target.position.set(0.2, 0.0, -1.2);
  scene.add(headlamp, headlamp.target);

  // Dark carved sandstone wall matrix with recessed horizontal seam for the opal vein
  const wallBack = mkMesh(
    roughenGeo(new T.BoxGeometry(7.2, 6.2, 0.7, 22, 18, 2), 0.24, 91),
    "#3d2b22",
    {
      z: -1.45,
      map: cavernMaps.map,
      bumpMap: cavernMaps.bumpMap,
      bumpScale: 0.22,
      rough: 0.96,
    },
  );
  scene.add(wallBack);
  // Overhanging upper & lower rock lips framing the vein naturally
  scene.add(
    mkMesh(
      roughenGeo(new T.BoxGeometry(6.8, 1.5, 1.2, 18, 5, 4), 0.22, 55),
      "#4a3226",
      { y: 1.55, z: -1.05, map: cavernMaps.map, bumpMap: cavernMaps.bumpMap },
    ),
  );
  scene.add(
    mkMesh(
      roughenGeo(new T.BoxGeometry(6.8, 1.6, 1.2, 18, 5, 4), 0.22, 66),
      "#402b20",
      { y: -1.55, z: -1.05, map: cavernMaps.map, bumpMap: cavernMaps.bumpMap },
    ),
  );

  // Natural glowing iridescent opal seam EMBEDDED INSIDE the rock pocket!
  const rand = mulberry32(42);
  const opalGroup = new T.Group();
  scene.add(opalGroup);
  const opalSegs: T.Mesh[] = [];
  for (let i = 0; i < 22; i++) {
    const x = -1.6 + (i / 21) * 3.2 + (rand() - 0.5) * 0.14;
    const y = sin(x * 1.45) * 0.28 + (rand() - 0.5) * 0.24;
    const rx = 0.14 + rand() * 0.18;
    const ry = 0.09 + rand() * 0.15;
    const rz = 0.08 + rand() * 0.1;
    const m = mkMesh(new T.DodecahedronGeometry(1, 1), "#ffffff", {
      x,
      y,
      z: -1.1 + rand() * 0.12,
      sx: rx,
      sy: ry,
      sz: rz,
      map: opalTex,
      rough: 0.12,
      metal: 0.45,
      emissive: i % 3 === 0 ? 0x00e5ff : i % 3 === 1 ? 0x8b5cf6 : 0x10b981,
      ei: 0.85,
    });
    m.rotation.set(rand() * 2, rand() * 2, rand() * 2);
    opalGroup.add(m);
    opalSegs.push(m);
  }
  const cyanPt = new T.PointLight(0x00f2ff, 12, 6, 1.4);
  cyanPt.position.set(-0.4, 0.1, -0.35);
  scene.add(cyanPt);
  const vioPt = new T.PointLight(0xa855f7, 10, 6, 1.4);
  vioPt.position.set(0.6, -0.1, -0.35);
  scene.add(vioPt);

  // Drifting golden dust motes in headlamp beam
  const dust = Array.from({ length: 24 }, (_, i) => {
    const dm = mkMesh(new T.SphereGeometry(0.018, 6, 6), "#ffe8a8", {
      x: (rand() - 0.5) * 3.0,
      y: (rand() - 0.5) * 2.2,
      z: -0.4 + rand() * 2.2,
      basic: true,
      opacity: 0.55,
    });
    scene.add(dm);
    return { m: dm, phase: i * 1.37 };
  });

  return {
    render(u: number, dur: number) {
      const q = smooth(clamp(u / dur));
      // Macro orbiting camera gliding tightly across the glowing opal vein
      cam.position.set(
        lerp(-1.15, 1.15, q),
        lerp(0.18, -0.14, q),
        lerp(3.45, 2.55, q),
      );
      cam.lookAt(lerp(-0.35, 0.35, q), 0.0, -1.05);
      headlamp.position.set(
        cam.position.x + 0.3,
        cam.position.y + 0.4,
        cam.position.z,
      );

      // Subtle living play-of-color shimmer inside the rock seam
      opalSegs.forEach((m, i) => {
        const mat = m.material as T.MeshStandardMaterial;
        mat.emissiveIntensity =
          0.65 + 0.65 * Math.pow(0.5 + 0.5 * sin(u * 3.8 + i * 0.9), 2);
      });
      cyanPt.intensity = 10 + 5 * sin(u * 4.2);
      vioPt.intensity = 9 + 4 * cos(u * 3.5);
      dust.forEach((d) => {
        d.m.position.y += sin(u * 0.8 + d.phase) * 0.002;
      });

      renderer.render(scene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);
    },
  };
}

// =========================================================================
// SHOT 6 (26.65 - 31.74s): VENT PIPES BREATHING FROM TOWN TO DESERT SURFACE
// =========================================================================
function buildShot6() {
  const scene = new T.Scene();
  scene.background = skyBackdrop(
    [
      [0, "#4f6d99"],
      [0.36, "#e39662"],
      [0.62, "#ffd08a"],
      [1, "#261712"],
    ],
    true,
  );
  scene.fog = new T.FogExp2("#c98e62", 0.018);
  const cam = new T.PerspectiveCamera(44, W / H, 0.1, 120);

  scene.add(new T.HemisphereLight(0xffe6ba, 0x4f3020, 1.25));
  const sun = new T.DirectionalLight(0xffcf87, 2.2);
  sun.position.set(-7, 11, 5);
  scene.add(sun);

  const surfY = 1.4;
  // Desert plateau surface above
  scene.add(
    mkMesh(
      roughenGeo(new T.BoxGeometry(18, 0.65, 10, 14, 2, 6), 0.14, 88),
      "#c98659",
      { y: surfY, z: -2.0, map: desertMaps.map, bumpMap: desertMaps.bumpMap },
    ),
  );
  // Stratified cutaway earth slab below
  scene.add(
    mkMesh(new T.BoxGeometry(18, 6.4, 1.2), "#75533e", {
      y: -1.9,
      z: -2.2,
      map: strataMaps.map,
      bumpMap: strataMaps.bumpMap,
      bumpScale: 0.16,
    }),
  );

  // Cluster of tall white chimney vent pipes extending FROM underground rooms UP to surface!
  const pipes = [-1.9, -0.3, 1.35, 2.65];
  const airPuffs: { m: T.Mesh; x: number; speed: number; offset: number }[] =
    [];
  for (let i = 0; i < pipes.length; i++) {
    const px = pipes[i];
    // Underground bore shaft
    scene.add(
      mkMesh(new T.CylinderGeometry(0.18, 0.18, 4.4, 14), "#ded7c8", {
        x: px,
        y: -0.7,
        z: -1.35,
        rough: 0.55,
      }),
    );
    // Above-ground chimney with wind cowl
    const vp = makeVentPipe(1.15 + (i % 2) * 0.48, 0.19);
    vp.position.set(px, surfY + 0.25, -1.35);
    scene.add(vp);
    // Rising translucent cool-to-warm airflow wisps emerging from chimney tops
    for (let k = 0; k < 5; k++) {
      const pf = mkMesh(
        new T.SphereGeometry(0.14 + k * 0.03, 10, 8),
        "#e0f7ff",
        {
          x: px,
          y: surfY + 1.5,
          z: -1.35,
          basic: true,
          opacity: 0.32,
        },
      );
      scene.add(pf);
      airPuffs.push({
        m: pf,
        x: px,
        speed: 1.05 + (i % 2) * 0.22,
        offset: k * 0.22 + i * 0.3,
      });
    }
  }
  // Glowing cozy room pocket visible at base of pipes
  const roomPt = new T.PointLight(0xffcb80, 16, 8, 1.4);
  roomPt.position.set(-0.3, -3.2, -0.8);
  scene.add(roomPt);
  const arch = makeArchFrame(4.4, 2.2, 0.5, 0.38, "#8f593b");
  arch.position.set(-0.3, -3.2, -0.85);
  scene.add(arch);
  scene.add(
    mkMesh(new T.PlaneGeometry(4.4, 2.2), "#b8835a", {
      x: -0.3,
      y: -3.2,
      z: -1.55,
      map: cavernMaps.map,
    }),
  );

  return {
    render(u: number, dur: number) {
      const q = smooth(clamp(u / dur));
      // Smooth upward tracking glide following the breathing air pipes straight onto golden desert roof
      cam.position.set(
        lerp(-0.9, 0.65, q),
        lerp(-1.5, 2.95, q),
        lerp(9.2, 7.6, q),
      );
      cam.lookAt(0.0, lerp(-1.1, 2.05, q), -1.35);

      for (const p of airPuffs) {
        const ph = (u * p.speed + p.offset) % 1;
        p.m.position.set(
          p.x + sin(u * 4 + p.offset * 6) * 0.08,
          surfY + 1.4 + ph * 2.1,
          -1.35,
        );
        p.m.scale.setScalar(0.65 + ph * 1.1);
        (p.m.material as T.MeshBasicMaterial).opacity = (1 - ph) * 0.42;
      }

      renderer.render(scene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);
    },
  };
}

// =========================================================================
// SHOT 7 (31.74 - 36.40s): TWILIGHT LOOP & CTA — COMMENT "PACK" • Rs999 • pack.revoltz.cc
// =========================================================================
function buildShot7() {
  const scene = new T.Scene();
  scene.background = skyBackdrop(
    [
      [0, "#11162e"],
      [0.32, "#4c2142"],
      [0.58, "#c95638"],
      [0.78, "#f09c54"],
      [1, "#1a110e"],
    ],
    false,
    true,
  );
  const cam = new T.PerspectiveCamera(44, W / H, 0.1, 120);

  scene.add(new T.HemisphereLight(0xffb580, 0x22192e, 1.0));
  const rim = new T.DirectionalLight(0xff945c, 1.4);
  rim.position.set(0, 10, -8);
  scene.add(rim);

  // Dusk desert hill + white vent silhouettes
  scene.add(
    mkMesh(new T.BoxGeometry(24, 0.7, 10), "#7d3a28", {
      y: 1.55,
      z: -2.0,
      map: desertMaps.map,
    }),
  );
  for (let i = -3; i <= 3; i++) {
    const vp = makeVentPipe(0.95 + (Math.abs(i) % 2) * 0.35, 0.12);
    vp.position.set(i * 1.5, 1.85, -1.8);
    scene.add(vp);
  }

  // Deep cliff cutaway glowing like a warm subterranean jewel box
  scene.add(
    mkMesh(new T.BoxGeometry(24, 7.2, 1.0), "#3b2019", {
      y: -2.3,
      z: -2.6,
      map: strataMaps.map,
    }),
  );
  const grid: [number, number, number][] = [
    [-2.1, 0.05, 0xffcc73],
    [0.0, 0.05, 0xffdf99],
    [2.1, 0.05, 0x80e8ff],
    [-1.1, -2.05, 0xffb85c],
    [1.1, -2.05, 0xffd178],
  ];
  for (const [cx, cy, col] of grid) {
    const ar = makeArchFrame(1.45, 1.25, 0.45, 0.24, "#6e422e");
    ar.position.set(cx, cy, -1.75);
    scene.add(ar);
    scene.add(
      mkMesh(new T.PlaneGeometry(1.4, 1.25), col, {
        x: cx,
        y: cy,
        z: -2.05,
        emissive: col,
        ei: 1.2,
        basic: true,
      }),
    );
  }
  const glowPt = new T.PointLight(0xffcb80, 18, 12, 1.3);
  glowPt.position.set(0, -0.5, -0.2);
  scene.add(glowPt);

  return {
    render(u: number, dur: number) {
      const q = smooth(clamp(u / dur));
      cam.position.set(
        lerp(-0.4, 0.4, q),
        lerp(0.5, 0.75, q),
        lerp(9.2, 11.4, q),
      );
      cam.lookAt(0, -0.25, -1.9);
      renderer.render(scene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);

      // Clean bold high-contrast CTA card held cleanly in safe lower-middle zone!
      const pop = easeOutBack(clamp((u - 1.15) / 0.35));
      if (u > 1.12) {
        ctx.save();
        ctx.translate(W * 0.5, 1345);
        ctx.scale(lerp(0.84, 1.0, pop), lerp(0.84, 1.0, pop));
        ctx.fillStyle = "rgba(12, 14, 26, 0.9)";
        ctx.strokeStyle = "#ffdf4d";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.roundRect(-410, -145, 820, 290, 34);
        ctx.fill();
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#ffffff";
        ctx.font = "900 54px InterLocal, sans-serif";
        ctx.fillText("COMMENT", -145, -62);
        ctx.fillStyle = "#ffdf4d";
        ctx.font = "900 72px InterLocal, sans-serif";
        ctx.fillText('"PACK"', 165, -62);

        ctx.fillStyle = "#d7e2ec";
        ctx.font = "900 44px InterLocal, sans-serif";
        ctx.fillText("Full 3D Reel Pack  •  Rs999", 0, 24);
        ctx.fillStyle = "#6be2ff";
        ctx.font = "900 46px InterLocal, sans-serif";
        ctx.fillText("pack.revoltz.cc", 0, 95);
        ctx.restore();
      }
    },
  };
}

const sceneBuilders = [
  buildShot1(),
  buildShot2(),
  buildShot3(),
  buildShot4(),
  buildShot5(),
  buildShot6(),
  buildShot7(),
];

// Bold safe-margin 2-4 word captions (lower-third, clear of IG UI & CTA card)
function drawCaptions(t: number) {
  // Hide captions during Shot 7 CTA card so zero text overlaps
  if (t >= SHOTS[6].start + 1.12) return;
  let beat: CaptionBeat | null = null;
  for (let i = 0; i < BEATS.length; i++) {
    if (t >= BEATS[i].s - 0.04 && t <= BEATS[i].e + 0.28) {
      beat = BEATS[i];
      if (i + 1 < BEATS.length && t >= BEATS[i + 1].s - 0.04) continue;
      break;
    }
  }
  if (!beat) return;
  const pop = easeOutBack(clamp((t - beat.s + 0.04) / 0.14));
  const y = 1440;
  ctx.save();
  ctx.translate(W * 0.5, y);
  ctx.scale(lerp(0.86, 1.0, pop), lerp(0.86, 1.0, pop));
  ctx.font = "900 74px InterLocal, sans-serif";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.lineJoin = "round";
  ctx.miterLimit = 2;

  const gap = 24;
  const widths = beat.tokens.map((tok) => ctx.measureText(tok.text).width);
  const totalW =
    widths.reduce((a, b) => a + b, 0) + gap * (beat.tokens.length - 1);
  const fit = Math.min(1, 860 / Math.max(1, totalW));
  ctx.scale(fit, fit);

  let cx = -totalW * 0.5;
  for (let i = 0; i < beat.tokens.length; i++) {
    const tok = beat.tokens[i];
    ctx.lineWidth = 20;
    ctx.strokeStyle = "rgba(0,0,0,0.48)";
    ctx.strokeText(tok.text, cx, 7);
    ctx.lineWidth = 16;
    ctx.strokeStyle = "#0e0b14";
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
    H * 0.46,
    460,
    W * 0.5,
    H * 0.5,
    1180,
  );
  v.addColorStop(0, "rgba(10,6,20,0)");
  v.addColorStop(1, "rgba(10,6,20,0.34)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}

const win = window as unknown as Record<string, unknown>;
win.__renderFrame = (frameIdx: number) => {
  const t = Math.min(TOTAL_DUR - 0.001, frameIdx / FPS);
  let si = 0;
  for (let i = 0; i < SHOTS.length; i++) {
    if (t >= SHOTS[i].start) si = i;
  }
  const s = SHOTS[si];
  const u = t - s.start;
  const dur = Math.max(0.1, s.end - s.start);

  ctx.clearRect(0, 0, W, H);
  sceneBuilders[si].render(u, dur);
  drawVignette();
  drawCaptions(t);
};

win.__frameDataUrl = (frameIdx: number) => {
  (win.__renderFrame as (n: number) => void)(frameIdx);
  return outCanvas.toDataURL("image/jpeg", 0.94);
};

win.__totalFrames = Math.round(TOTAL_DUR * FPS);

(async () => {
  try {
    const f = new FontFace(
      "InterLocal",
      'url("inter-latin-900-normal.woff2")',
      { weight: "900" },
    );
    await f.load();
    document.fonts.add(f);
  } catch (e) {
    console.warn("font load warning", e);
  }
  await document.fonts.ready;
  win.__ready = true;
})();
