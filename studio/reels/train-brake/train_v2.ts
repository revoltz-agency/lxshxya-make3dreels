import * as T from "../../../references/source/node_modules/three/build/three.module.js";
import { drawChar, setLook } from "../../../references/source/src/draw";
import { SAILOR } from "../../../references/source/src/chars";
import {
  createPostPipeline,
  loadGltfModel,
  loadHdriEnv,
  loadPbrSet,
  pbrMaterial,
} from "../../assets/lib/pbr";
import {
  buildBrakeHoseCoupler,
  buildTripleValveCutaway,
} from "../../assets/lib/mechanisms";
import { buildDepotShed } from "../../assets/lib/environment";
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

// Original Railway Inspector character (locked flat-paint body plan)
const INSPECTOR = {
  ...SAILOR,
  headShape: "squircle",
  bodyShape: "barrel",
  coat: "#f59e0b",
  accent: "#1e293b",
  hat: "hardhat",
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
  "RUBBER",
  "HOSE",
  "TEN-THOUSAND-TON",
  "AIR",
  "JUST",
  "90",
  "PSI",
  "SEALED",
  "RIP",
  "ZERO",
  "INSTANTLY",
  "TRIPLE",
  "VALVE",
  "LOCKING",
  "IRON",
  "FAIL-SAFE",
  "LEAK",
  "COMMENT",
  "PACK",
]);

function buildBeats(raw: WordTok[]): Beat[] {
  const norm: WordTok[] = [];
  for (let i = 0; i < raw.length; i++) {
    const t = raw[i];
    if (t.w === "P" && raw[i + 1]?.w === "S" && raw[i + 2]?.w.startsWith("I")) {
      norm.push({ w: "PSI", s: t.s, e: raw[i + 2].e, shot: t.shot });
      i += 2;
    } else if (t.w.toLowerCase() === "ninety") {
      norm.push({ ...t, w: "90" });
    } else {
      norm.push(t);
    }
  }
  const beats: Beat[] = [];
  let i = 0;
  while (i < norm.length) {
    const shot = norm[i].shot;
    let take = 3;
    for (let k = 0; k < 3 && i + k < norm.length; k++) {
      if (norm[i + k].shot !== shot) {
        take = k;
        break;
      }
      if (/[.?!,]$/.test(norm[i + k].w)) {
        take = k + 1;
        break;
      }
    }
    take = Math.max(1, Math.min(take, norm.length - i));
    const sl = norm.slice(i, i + take);
    const tokens = sl
      .map((x) => {
        const up = x.w
          .replace(/^["'“”]+|[.,!?;:"'“”]+$/g, "")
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
renderer.toneMappingExposure = 1.08;
renderer.outputColorSpace = T.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;

const outCanvas = document.createElement("canvas");
outCanvas.width = W;
outCanvas.height = H;
outCanvas.style.width = "360px";
outCanvas.style.height = "640px";
document.body.appendChild(outCanvas);
const ctx = outCanvas.getContext("2d")!;

function drawGroundedChar(
  cam: T.PerspectiveCamera,
  footWorld: T.Vector3,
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
  drawChar(ctx, { ...INSPECTOR, ...pose });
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

function drawRedHighlightCircle(
  x: number,
  y: number,
  r: number,
  pulse: number,
  label?: string,
) {
  ctx.save();
  ctx.strokeStyle = "rgba(255, 42, 42, 0.96)";
  ctx.lineWidth = 10;
  ctx.shadowColor = "rgba(255, 0, 0, 0.65)";
  ctx.shadowBlur = 18;
  ctx.beginPath();
  ctx.arc(x, y, r * (1 + 0.07 * sin(pulse * 9)), 0, PI * 2);
  ctx.stroke();
  if (label) {
    ctx.shadowBlur = 8;
    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.roundRect(x - 110, y - r - 66, 220, 48, 12);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 26px InterLocal, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, x, y - r - 41);
  }
  ctx.restore();
}

// Radial/directional motion-blur speed streaks during fast dollies & snap shock!
function drawMotionStreaks(intensity: number) {
  if (intensity <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = clamp(intensity) * 0.34;
  ctx.strokeStyle = "#fff3d6";
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * PI * 2 + sin(i * 5.7) * 0.14;
    const r0 = 360 + ((i * 73) % 210);
    const len = 180 + ((i * 59) % 240);
    ctx.lineWidth = 3 + (i % 3) * 2.5;
    ctx.beginPath();
    ctx.moveTo(W * 0.5 + cos(a) * r0, H * 0.48 + sin(a) * r0 * 1.45);
    ctx.lineTo(
      W * 0.5 + cos(a) * (r0 + len),
      H * 0.48 + sin(a) * (r0 + len) * 1.45,
    );
    ctx.stroke();
  }
  ctx.restore();
}

// Build a single multi-track rail bed with extruded I-profile rails & instanced sleepers
function buildMultiTrackYard(
  ballast: Awaited<ReturnType<typeof loadPbrSet>>,
  sleeperWood: Awaited<ReturnType<typeof loadPbrSet>>,
  iron: Awaited<ReturnType<typeof loadPbrSet>>,
) {
  const g = new T.Group();
  const trackZs = [0, -6.2, -12.4]; // 3 parallel real railway tracks!
  const length = 110;
  const railGauge = 1.435;

  // Vast warm gravel yard ground plane
  const ground = new T.Mesh(
    new T.PlaneGeometry(160, 140),
    pbrMaterial(ballast, {
      color: 0xa68d75,
      roughness: 0.98,
      metalness: 0.01,
      normalScale: 1.1,
    }),
  );
  ground.rotation.x = -PI * 0.5;
  ground.position.y = -0.34;
  ground.receiveShadow = true;
  g.add(ground);

  const sleeperGeo = new T.BoxGeometry(0.24, 0.14, 2.45);
  const sleeperMat = pbrMaterial(sleeperWood, {
    color: 0x5c4435,
    roughness: 0.94,
    metalness: 0.02,
    normalScale: 1.25,
  });
  const plateGeo = new T.BoxGeometry(0.24, 0.03, 0.24);
  const plateMat = pbrMaterial(iron, {
    color: 0x453a34,
    metalness: 0.72,
    roughness: 0.65,
  });

  // Extruded steel rail profile
  const rs = new T.Shape();
  rs.moveTo(-0.075, 0);
  rs.lineTo(0.075, 0);
  rs.lineTo(0.025, 0.035);
  rs.lineTo(0.02, 0.115);
  rs.lineTo(0.045, 0.145);
  rs.lineTo(0.045, 0.175);
  rs.lineTo(-0.045, 0.175);
  rs.lineTo(-0.045, 0.145);
  rs.lineTo(-0.02, 0.115);
  rs.lineTo(-0.025, 0.035);
  rs.closePath();
  const railGeo = new T.ExtrudeGeometry(rs, {
    depth: length,
    bevelEnabled: false,
  });
  railGeo.rotateY(PI * 0.5);
  railGeo.translate(-length * 0.5, -0.175, 0);
  const steelMat = new T.MeshStandardMaterial({
    color: 0xc2cbd4,
    metalness: 0.92,
    roughness: 0.22,
    envMapIntensity: 1.5,
  });

  const perTrack = Math.floor(length / 0.68);
  const totalSleepers = perTrack * trackZs.length;
  const inst = new T.InstancedMesh(sleeperGeo, sleeperMat, totalSleepers);
  inst.receiveShadow = true;
  inst.castShadow = true;
  const plates = new T.InstancedMesh(plateGeo, plateMat, totalSleepers * 2);
  const dummy = new T.Object3D();
  let idx = 0;

  for (const tz of trackZs) {
    // Raised gravel ballast embankment per track
    const bed = new T.Mesh(
      new T.BoxGeometry(length, 0.28, 4.3),
      pbrMaterial(ballast, {
        color: 0x8f7e6e,
        roughness: 0.96,
        normalScale: 1.5,
      }),
    );
    bed.position.set(0, -0.26, tz);
    bed.receiveShadow = true;
    g.add(bed);

    for (let i = 0; i < perTrack; i++) {
      const x = -length * 0.5 + i * 0.68;
      dummy.position.set(x, -0.14, tz);
      dummy.updateMatrix();
      inst.setMatrixAt(idx, dummy.matrix);
      dummy.position.set(x, -0.06, tz - railGauge * 0.5);
      dummy.updateMatrix();
      plates.setMatrixAt(idx * 2, dummy.matrix);
      dummy.position.set(x, -0.06, tz + railGauge * 0.5);
      dummy.updateMatrix();
      plates.setMatrixAt(idx * 2 + 1, dummy.matrix);
      idx++;
    }

    for (const s of [-1, 1]) {
      const r = new T.Mesh(railGeo, steelMat);
      r.position.z = tz + s * (railGauge * 0.5);
      r.castShadow = true;
      r.receiveShadow = true;
      g.add(r);
    }
  }
  inst.instanceMatrix.needsUpdate = true;
  plates.instanceMatrix.needsUpdate = true;
  g.add(inst, plates);

  // Foreground ballast pebble scattering via InstancedMesh (lightweight, crisp depth!)
  const pebGeo = new T.DodecahedronGeometry(0.06, 0);
  const pebMat = pbrMaterial(ballast, { color: 0x998574, roughness: 0.95 });
  const pebs = new T.InstancedMesh(pebGeo, pebMat, 220);
  let seed = 42;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 220; i++) {
    dummy.position.set(
      (rand() - 0.5) * 18,
      -0.16 + rand() * 0.04,
      1.3 + rand() * 3.8,
    );
    const sc = 0.55 + rand() * 1.15;
    dummy.scale.set(sc, sc * 0.55, sc);
    dummy.rotation.set(rand() * 3, rand() * 3, rand() * 3);
    dummy.updateMatrix();
    pebs.setMatrixAt(i, dummy.matrix);
  }
  pebs.instanceMatrix.needsUpdate = true;
  g.add(pebs);

  // Low-poly stylized foreground weeds/grass tufts via InstancedMesh (blazing fast!)
  const bladeGeo = new T.ConeGeometry(0.025, 0.19, 4);
  bladeGeo.translate(0, 0.095, 0);
  const bladeMat = new T.MeshStandardMaterial({
    color: 0x5c6e3b,
    roughness: 0.9,
  });
  const weeds = new T.InstancedMesh(bladeGeo, bladeMat, 280);
  for (let i = 0; i < 280; i++) {
    let clusterX = -9 + (i % 14) * 1.45 + (rand() - 0.5) * 0.45;
    if (Math.abs(clusterX) < 1.1) clusterX += clusterX >= 0 ? 1.5 : -1.5;
    const clusterZ = i % 2 === 0 ? 1.8 + rand() * 2.2 : -2.6 - rand() * 1.8;
    dummy.position.set(clusterX, -0.22, clusterZ);
    dummy.rotation.set(
      (rand() - 0.5) * 0.35,
      rand() * PI,
      (rand() - 0.5) * 0.45,
    );
    dummy.scale.set(0.8 + rand() * 0.9, 0.6 + rand() * 1.25, 0.8);
    dummy.updateMatrix();
    weeds.setMatrixAt(i, dummy.matrix);
  }
  weeds.instanceMatrix.needsUpdate = true;
  g.add(weeds);

  return g;
}

// Telegraph poles with sagging catenary overhead wires stretching into golden horizon
function buildTelegraphLine(iron: Awaited<ReturnType<typeof loadPbrSet>>) {
  const g = new T.Group();
  const woodMat = new T.MeshStandardMaterial({
    color: 0x4d3a2c,
    roughness: 0.95,
  });
  const wireMat = new T.LineBasicMaterial({
    color: 0x1e2024,
    transparent: true,
    opacity: 0.75,
  });
  const insMat = pbrMaterial(iron, { color: 0xc2d4d8, roughness: 0.3 });

  const xs = [-28, -14, 0, 14, 28, 42];
  const z = -15.8;
  for (const x of xs) {
    const pole = new T.Mesh(
      new T.CylinderGeometry(0.11, 0.16, 7.6, 8),
      woodMat,
    );
    pole.position.set(x, 3.45, z);
    pole.castShadow = true;
    g.add(pole);
    const arm = new T.Mesh(new T.BoxGeometry(0.14, 0.14, 2.2), woodMat);
    arm.position.set(x, 6.75, z);
    g.add(arm);
    for (const dz of [-0.9, 0, 0.9]) {
      const ins = new T.Mesh(
        new T.CylinderGeometry(0.06, 0.06, 0.16, 6),
        insMat,
      );
      ins.position.set(x, 6.9, z + dz);
      g.add(ins);
    }
  }
  for (let i = 0; i < xs.length - 1; i++) {
    for (const dz of [-0.9, 0, 0.9]) {
      const pts: T.Vector3[] = [];
      for (let s = 0; s <= 12; s++) {
        const t = s / 12;
        pts.push(
          new T.Vector3(
            lerp(xs[i], xs[i + 1], t),
            6.92 - sin(t * PI) * 0.58,
            z + dz,
          ),
        );
      }
      g.add(new T.Line(new T.BufferGeometry().setFromPoints(pts), wireMat));
    }
  }
  return g;
}

// Distant rolling golden-mist hills + instanced pine silhouettes (fast, atmospheric!)
function buildBackdropHillsAndTrees() {
  const g = new T.Group();
  const hillMat = new T.MeshStandardMaterial({
    color: 0x6b604e,
    roughness: 0.98,
  });
  for (const [hx, hz, sx, sy, sz] of [
    [-26, -42, 28, 9, 14],
    [4, -48, 36, 12, 16],
    [34, -40, 26, 8.5, 13],
  ]) {
    const h = new T.Mesh(new T.SphereGeometry(1, 18, 10), hillMat);
    h.position.set(hx, -0.5, hz);
    h.scale.set(sx, sy, sz);
    g.add(h);
  }
  const treeCount = 46;
  const trunkGeo = new T.CylinderGeometry(0.14, 0.22, 1.8, 6);
  const crownGeo = new T.ConeGeometry(1.15, 3.6, 7);
  const trunks = new T.InstancedMesh(
    trunkGeo,
    new T.MeshStandardMaterial({ color: 0x423022, roughness: 0.96 }),
    treeCount,
  );
  const crowns = new T.InstancedMesh(
    crownGeo,
    new T.MeshStandardMaterial({ color: 0x3b4d32, roughness: 0.92 }),
    treeCount,
  );
  const d = new T.Object3D();
  let s = 91;
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < treeCount; i++) {
    const x = -34 + i * 1.55 + (rand() - 0.5) * 1.1;
    const z = -22 - rand() * 14;
    const sc = 0.8 + rand() * 1.1;
    d.position.set(x, 0.6 * sc, z);
    d.scale.setScalar(sc);
    d.updateMatrix();
    trunks.setMatrixAt(i, d.matrix);
    d.position.set(x, 2.8 * sc, z);
    d.updateMatrix();
    crowns.setMatrixAt(i, d.matrix);
  }
  trunks.instanceMatrix.needsUpdate = true;
  crowns.instanceMatrix.needsUpdate = true;
  g.add(trunks, crowns);
  return g;
}

const win = window as unknown as Record<string, unknown>;

async function init() {
  const A = "/assets";
  const [
    hdri,
    ballast,
    sleeperWood,
    iron,
    corrugated,
    concrete,
    dieselLoco,
    tankWagon,
    boxcar,
    hopper,
    steamLoco,
    caboose,
    signalGantry,
    semaphore,
    stationPlatform,
    platformCanopy,
    bufferStop,
    crate1,
    crate2,
    utilityBox,
    barrel,
  ] = await Promise.all([
    loadHdriEnv(renderer, `${A}/hdri/kloppenheim_06_puresky_2k.hdr`), // GOLDEN HOUR SUN!
    loadPbrSet(`${A}/textures/railway_ballast`, 16, 12),
    loadPbrSet(`${A}/textures/railway_sleeper`, 2, 1),
    loadPbrSet(`${A}/textures/weathered_iron`, 2, 2),
    loadPbrSet(`${A}/textures/corrugated_iron`, 3, 2),
    loadPbrSet(`${A}/textures/depot_concrete`, 2, 2),
    loadGltfModel(`${A}/models/vehicles/diesel-locomotive.glb`),
    loadGltfModel(`${A}/models/vehicles/tank-wagon.glb`),
    loadGltfModel(`${A}/models/vehicles/freight-boxcar.glb`),
    loadGltfModel(`${A}/models/vehicles/hopper-wagon.glb`),
    loadGltfModel(`${A}/models/railway/steam-locomotive.glb`),
    loadGltfModel(`${A}/models/railway/caboose.glb`),
    loadGltfModel(`${A}/models/railway/signal-gantry.glb`),
    loadGltfModel(`${A}/models/railway/semaphore-signal.glb`),
    loadGltfModel(`${A}/models/railway/station-platform.glb`),
    loadGltfModel(`${A}/models/railway/platform-canopy.glb`),
    loadGltfModel(`${A}/models/railway/buffer-stop.glb`),
    loadGltfModel(`${A}/models/props/wooden_crate_01/wooden_crate_01_1k.gltf`),
    loadGltfModel(`${A}/models/props/wooden_crate_02/wooden_crate_02_1k.gltf`),
    loadGltfModel(`${A}/models/props/utility_box_01/utility_box_01_1k.gltf`),
    loadGltfModel(`${A}/models/props/Barrel_01/Barrel_01_1k.gltf`),
  ]);

  // --- MAIN GOLDEN-HOUR DENSE RAILWAY YARD SCENE ---
  const yardScene = new T.Scene();
  yardScene.environment = hdri.envMap;
  yardScene.background = hdri.rawBg;
  yardScene.fog = new T.FogExp2(0xd8b896, 0.0145);

  const cam = new T.PerspectiveCamera(42, W / H, 0.1, 220);

  // Warm golden-hour key sun + crisp cool sky rim!
  const sun = new T.DirectionalLight(0xffcb80, 3.2);
  sun.position.set(-22, 14, 16);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -20,
    right: 20,
    top: 16,
    bottom: -16,
    near: 1,
    far: 80,
  });
  sun.shadow.bias = -0.0005;
  yardScene.add(sun);
  const skyFill = new T.HemisphereLight(0xffe0b5, 0x4f4338, 0.75);
  yardScene.add(skyFill);

  // 3-Track yard + sleepers + ballast + weeds + telegraph lines + distant hills & pines
  yardScene.add(buildMultiTrackYard(ballast, sleeperWood, iron));
  yardScene.add(buildTelegraphLine(iron));
  yardScene.add(buildBackdropHillsAndTrees());

  // --- HERO TRACK 1 (z = 0): Real CC0 Diesel Locomotive + Weathered Tank Wagon ---
  dieselLoco.position.set(10.65, 0.0, 0);
  dieselLoco.scale.setScalar(1.0);
  yardScene.add(dieselLoco);

  // Add glowing twin headlights onto hero diesel loco coupling end
  const headGlowMat = new T.MeshBasicMaterial({ color: 0xfff3c4 });
  for (const dz of [-0.28, 0.28]) {
    const hl = new T.Mesh(new T.SphereGeometry(0.14, 10, 8), headGlowMat);
    hl.position.set(0.85, 3.55, dz);
    yardScene.add(hl);
  }

  tankWagon.position.set(-10.15, 0.0, 0);
  yardScene.add(tankWagon);

  // Hero Westinghouse Air Brake Hose & Gladhand Coupler spanning the REAL gap (x = 0)
  const hose = buildBrakeHoseCoupler(iron);
  hose.group.position.set(0.0, 0.56, 0.52);
  hose.group.scale.setScalar(1.18);
  yardScene.add(hose.group);

  // --- TRACK 2 (z = -6.2): Freight Boxcar + Hopper Wagon + Caboose ---
  boxcar.position.set(-4.5, 0.0, -6.2);
  boxcar.scale.setScalar(7.4);
  yardScene.add(boxcar);

  hopper.position.set(9.2, 0.0, -6.2);
  hopper.scale.setScalar(7.8);
  yardScene.add(hopper);

  caboose.position.set(-17.8, 0.0, -6.2);
  yardScene.add(caboose);

  // --- TRACK 3 (z = -12.4): Steaming Historic Steam Locomotive ---
  steamLoco.position.set(1.5, 0.0, -12.4);
  yardScene.add(steamLoco);

  // --- Yard Structures: Signal Gantry, Semaphore, Platform, Canopy, Relay Shed, Buffer Stop ---
  signalGantry.position.set(-5.8, -0.32, -3.1);
  signalGantry.scale.setScalar(7.8);
  yardScene.add(signalGantry);

  // Glowing gantry signal aspect lens switching GREEN -> RED on rupture!
  const sigGreen = new T.Mesh(
    new T.SphereGeometry(0.24, 12, 10),
    new T.MeshBasicMaterial({ color: 0x22c55e }),
  );
  sigGreen.position.set(-5.7, 6.2, -1.6);
  const sigRed = new T.Mesh(
    new T.SphereGeometry(0.24, 12, 10),
    new T.MeshBasicMaterial({ color: 0xff2e2e }),
  );
  sigRed.position.set(-5.7, 6.85, -1.6);
  yardScene.add(sigGreen, sigRed);

  semaphore.position.set(6.4, -0.32, -3.3);
  semaphore.scale.setScalar(6.0);
  yardScene.add(semaphore);

  stationPlatform.position.set(-1.5, -0.32, -18.2);
  stationPlatform.scale.setScalar(8.5);
  yardScene.add(stationPlatform);

  platformCanopy.position.set(-1.5, 2.05, -18.2);
  platformCanopy.scale.setScalar(8.5);
  yardScene.add(platformCanopy);

  const depot = buildDepotShed(corrugated, concrete);
  depot.position.set(14.5, -0.3, -10.5);
  depot.rotation.y = -0.32;
  depot.scale.setScalar(1.25);
  yardScene.add(depot);

  bufferStop.position.set(-22.5, 0.0, 0);
  bufferStop.scale.setScalar(5.2);
  yardScene.add(bufferStop);

  // Poly Haven CC0 Crates, Barrels & Utility Box grounded along foreground edge
  crate1.position.set(-3.2, -0.34, 2.6);
  crate1.scale.setScalar(1.05);
  crate1.rotation.y = 0.28;
  crate2.position.set(-4.1, -0.34, 2.45);
  crate2.scale.setScalar(0.95);
  utilityBox.position.set(3.8, -0.34, -2.9);
  utilityBox.scale.setScalar(1.1);
  barrel.position.set(6.1, -0.34, 2.55);
  barrel.scale.setScalar(1.0);
  const barrel2 = barrel.clone();
  barrel2.position.set(7.05, -0.34, 2.8);
  yardScene.add(crate1, crate2, utilityBox, barrel, barrel2);

  // --- Rich Particle Systems: Compressed-Air Jet, Steam Plume, Dust Motes, BIG Sparks, Hose Debris ---
  const airPuffs = Array.from({ length: 34 }, (_, i) => {
    const m = new T.Mesh(
      new T.SphereGeometry(0.065 + (i % 4) * 0.028, 7, 7),
      new T.MeshBasicMaterial({
        color: 0xeaf8ff,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    );
    yardScene.add(m);
    return {
      m,
      vx: ((i % 7) - 3) * 0.35,
      vy: -0.65 - (i % 4) * 0.25,
      vz: 1.0 + (i % 5) * 0.4,
      phase: i / 34,
    };
  });

  // Locomotive exhaust + distant steam locomotive billowing golden-lit steam plumes!
  const steamPuffs = Array.from({ length: 24 }, (_, i) => {
    const m = new T.Mesh(
      new T.IcosahedronGeometry(0.55 + (i % 4) * 0.22, 1),
      new T.MeshBasicMaterial({
        color: 0xfff0db,
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
      }),
    );
    yardScene.add(m);
    return {
      m,
      srcX: i < 12 ? 9.4 : -2.6,
      srcZ: i < 12 ? 0.0 : -12.4,
      phase: (i % 12) / 12,
    };
  });

  // Golden floating yard dust motes
  const dust = Array.from({ length: 30 }, (_, i) => {
    const m = new T.Mesh(
      new T.SphereGeometry(0.025, 5, 5),
      new T.MeshBasicMaterial({
        color: 0xffe0a3,
        transparent: true,
        opacity: 0.55,
      }),
    );
    m.position.set(
      ((i * 1.9) % 10) - 5,
      0.3 + (i % 6) * 0.5,
      1.2 + (i % 4) * 0.8,
    );
    yardScene.add(m);
    return { m, p: i * 1.13 };
  });

  // Physical black rubber gasket debris flung outward when hose snaps!
  const debris = Array.from({ length: 14 }, (_, i) => {
    const m = new T.Mesh(
      new T.DodecahedronGeometry(0.032 + (i % 3) * 0.014, 0),
      new T.MeshStandardMaterial({ color: 0x1b1c20, roughness: 0.92 }),
    );
    m.visible = false;
    yardScene.add(m);
    return {
      m,
      vx: ((i % 7) - 3) * 0.65,
      vy: 1.4 + (i % 4) * 0.55,
      vz: 0.9 + (i % 3) * 0.65,
    };
  });

  const glowBrakeShoe = new T.Mesh(
    new T.BoxGeometry(0.18, 0.48, 0.22),
    new T.MeshStandardMaterial({
      color: 0xff5a1f,
      emissive: 0xff4500,
      emissiveIntensity: 2.2,
      roughness: 0.45,
    }),
  );
  glowBrakeShoe.position.set(4.15, 0.52, 0.88);
  glowBrakeShoe.rotation.z = -0.22;
  glowBrakeShoe.visible = false;
  yardScene.add(glowBrakeShoe);

  // BIGGER glowing friction sparks shooting off locked steel wheel on s5!
  const sparks = Array.from({ length: 28 }, (_, i) => {
    const m = new T.Mesh(
      new T.BoxGeometry(0.038, 0.038, 0.36),
      new T.MeshBasicMaterial({ color: i % 2 === 0 ? 0xffe066 : 0xff6b1a }),
    );
    m.visible = false;
    yardScene.add(m);
    return {
      m,
      vx: -0.9 - (i % 6) * 0.42,
      vy: 0.7 + (i % 5) * 0.38,
      vz: ((i % 3) - 1) * 0.35,
      phase: i * 0.11,
    };
  });

  // --- DEDICATED CUTAWAY TRIPLE VALVE MACRO SCENE ---
  const valveScene = new T.Scene();
  valveScene.environment = hdri.envMap;
  valveScene.background = new T.Color(0x0c1322);
  const vKey = new T.DirectionalLight(0xffefd0, 2.9);
  vKey.position.set(3, 5, 5);
  valveScene.add(vKey);
  const vRim = new T.DirectionalLight(0x38bdf8, 1.5);
  vRim.position.set(-4, -2, -4);
  valveScene.add(vRim);
  const tripleValve = buildTripleValveCutaway();
  valveScene.add(tripleValve.group);
  const valvePost = createPostPipeline(renderer, valveScene, cam, W, H);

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

    // Animate billowing golden-hour steam plumes & yard dust
    steamPuffs.forEach((sp) => {
      const ph = (t * 0.22 + sp.phase) % 1;
      sp.m.position.set(
        sp.srcX + ph * 3.8 + sin(t + sp.phase * 6) * 0.3,
        4.6 + ph * 5.2,
        sp.srcZ,
      );
      sp.m.scale.setScalar(0.55 + ph * 2.1);
      (sp.m.material as T.MeshBasicMaterial).opacity = (1 - ph) * 0.38;
    });
    dust.forEach((d) => {
      d.m.position.y += sin(t * 1.4 + d.p) * 0.0015;
    });

    // Reset transient effects
    airPuffs.forEach((p) => {
      (p.m.material as T.MeshBasicMaterial).opacity = 0;
    });
    glowBrakeShoe.visible = false;
    sparks.forEach((s) => (s.m.visible = false));
    debris.forEach((d) => (d.m.visible = false));

    let overlay: (() => void) | null = null;
    let streaks = 0;

    if (si === 0) {
      // s1: Low-angle dramatic dolly showing FULL multi-track CC0 diesel loco + tank wagon + gantry + golden sky!
      cam.position.set(
        lerp(-4.8, -1.0, q),
        lerp(1.6, 1.15, q),
        lerp(9.2, 5.2, q),
      );
      cam.lookAt(0.2, 1.15, -0.6);
      streaks = (1 - q) * 0.55;
      hose.setRupture(0, 0);
      sigGreen.visible = true;
      sigRed.visible = false;
      renderer.render(yardScene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);
      const hp = projectScreen(cam, new T.Vector3(0.0, 0.58, 0.85));
      overlay = () => {
        if (hp.ok) drawRedHighlightCircle(hp.x, hp.y, 118, t, "AIR BRAKE HOSE");
        drawThumbnailTitle("JUST AIR.", "10,000 TONS", 320);
      };
    } else if (si === 1) {
      // s2: Balanced macro push on gladhand seal + grounded inspector cleanly left (NO overlap!)
      cam.position.set(
        lerp(-2.2, -0.5, q),
        lerp(1.12, 0.98, q),
        lerp(6.2, 5.2, q),
      );
      cam.lookAt(-0.32, 0.78, 0.45);
      hose.setRupture(0, 0);
      sigGreen.visible = true;
      sigRed.visible = false;
      renderer.render(yardScene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);
      const hp = projectScreen(cam, new T.Vector3(0.0, 0.56, 0.85));
      overlay = () => {
        if (hp.ok && u > 1.0)
          drawRedHighlightCircle(hp.x, hp.y, 108, t, "90 PSI SEAL");
        drawGroundedChar(
          cam,
          new T.Vector3(-0.92, -0.22, 1.55),
          {
            armR: 1.45 + 0.14 * sin(u * 4.5),
            armL: 0.45,
            eyes: "dot",
            mouth: "smirk",
            headRot: 0.05 * sin(u * 2.5),
            look: 0.8,
            propR: "wrench",
            handFront: true,
          },
          0.66,
        );
      };
    } else if (si === 2) {
      // s3: Cutaway Brass Triple Valve (90 PSI holding brake open)
      cam.position.set(
        lerp(-0.4, 0.4, q),
        lerp(0.45, 0.36, q),
        lerp(4.9, 4.45, q),
      );
      cam.lookAt(0, 0.25, 0);
      tripleValve.setPressure(90);
      valvePost.composer.render();
      ctx.drawImage(glCanvas, 0, 0, W, H);
    } else if (si === 3) {
      // s4: VIOLENT HOSE SNAP + DAMPED WHIP + RUBBER DEBRIS + AIR JET + CAMERA SHAKE!
      const snapStart = 1.25;
      const dt = Math.max(0, u - snapStart);
      const snap = smooth(clamp(dt / 0.2));
      const shake = dt > 0 && dt < 0.55 ? Math.exp(-dt * 6) * 0.18 : 0;
      streaks = dt > 0 && dt < 0.65 ? Math.exp(-dt * 4) * 0.95 : 0;
      hose.setRupture(snap, dt);
      sigGreen.visible = snap < 0.35;
      sigRed.visible = snap >= 0.35;

      cam.position.set(
        lerp(-2.1, -0.25, q) + sin(t * 70) * shake,
        lerp(1.1, 1.12, q) + cos(t * 60) * shake,
        lerp(6.0, 5.25, q),
      );
      cam.lookAt(-0.3, 0.76, 0.45);

      if (dt > 0) {
        airPuffs.forEach((p) => {
          const ph = (dt * 1.65 + p.phase) % 1;
          p.m.position.set(
            p.vx * ph * 1.6,
            0.52 + p.vy * ph * 0.85,
            0.82 + p.vz * ph * 1.15,
          );
          p.m.scale.setScalar(0.35 + ph * 1.2);
          (p.m.material as T.MeshBasicMaterial).opacity =
            (1 - ph) * 0.42 * snap;
        });
        debris.forEach((d) => {
          if (dt < 1.8) {
            d.m.visible = true;
            d.m.position.set(
              d.vx * dt,
              Math.max(-0.2, 0.55 + d.vy * dt - 4.5 * dt * dt),
              0.82 + d.vz * dt,
            );
            d.m.rotation.set(dt * 8, dt * 6, 0);
          }
        });
      }
      renderer.render(yardScene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);
      const hp = projectScreen(cam, new T.Vector3(0.0, 0.6, 0.85));
      overlay = () => {
        if (hp.ok)
          drawRedHighlightCircle(
            hp.x,
            hp.y,
            122,
            t,
            snap > 0.35 ? "0 PSI LEAK!" : "SNAP POINT",
          );
        drawGroundedChar(
          cam,
          new T.Vector3(-0.95, -0.22, 1.55),
          {
            eyes: snap > 0.25 ? "ring" : "dot",
            mouth: snap > 0.25 ? "o" : "line",
            armR: snap > 0.25 ? 2.15 : 1.0,
            armL: snap > 0.25 ? 1.95 : 0.4,
            lean: snap > 0.25 ? -0.15 : 0,
          },
          0.66,
        );
      };
    } else if (si === 4) {
      // s5: Triple valve slams shut (90->0 PSI) -> cut to BIG SPARKS on real locomotive wheel!
      if (u < 3.1) {
        const drop = smooth(clamp(u / 1.35));
        tripleValve.setPressure(lerp(90, 0, drop));
        cam.position.set(
          lerp(0.35, -0.35, u / 3.1),
          0.42,
          lerp(4.7, 4.25, u / 3.1),
        );
        cam.lookAt(0, 0.25, 0);
        valvePost.composer.render();
        ctx.drawImage(glCanvas, 0, 0, W, H);
      } else {
        const su = u - 3.1;
        hose.setRupture(1, 2.5);
        sigGreen.visible = false;
        sigRed.visible = true;
        // Frame real CC0 diesel loco front bogie steel wheel + glowing brake shoe + BIG sparks!
        cam.position.set(
          lerp(3.6, 4.9, su / Math.max(0.1, dur - 3.1)),
          0.96,
          4.55,
        );
        cam.lookAt(4.55, 0.62, 0.55);
        glowBrakeShoe.visible = true;
        sparks.forEach((s) => {
          s.m.visible = true;
          const ph = (su * 2.4 + s.phase) % 0.6;
          s.m.position.set(
            4.15 + s.vx * ph * 1.65,
            0.52 + s.vy * ph * 1.15 - 2.5 * ph * ph,
            1.02 + s.vz * ph,
          );
          s.m.rotation.z = -0.35 + ph * 0.6;
        });
        renderer.render(yardScene, cam);
        ctx.drawImage(glCanvas, 0, 0, W, H);
        const sp = projectScreen(cam, new T.Vector3(4.15, 0.52, 0.95));
        overlay = () => {
          if (sp.ok) drawRedHighlightCircle(sp.x, sp.y, 114, t, "LOCKED!");
        };
      }
    } else {
      // s6: Sweeping golden-hour wide pull-back across the ENTIRE dense 3-track CC0 yard + Comment PACK CTA
      hose.setRupture(1, 3.0);
      sigGreen.visible = false;
      sigRed.visible = true;
      cam.position.set(
        lerp(-2.5, -7.8, q),
        lerp(1.65, 3.6, q),
        lerp(7.2, 16.5, q),
      );
      cam.lookAt(0.5, 1.4, -3.2);
      renderer.render(yardScene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);

      if (u > 3.2) {
        const pop = easeOutBack(clamp((u - 3.2) / 0.35));
        overlay = () => {
          ctx.save();
          ctx.translate(W * 0.5, 1340);
          ctx.scale(lerp(0.84, 1.0, pop), lerp(0.84, 1.0, pop));
          ctx.fillStyle = "rgba(12, 16, 28, 0.92)";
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
          ctx.fillStyle = "#e2e8f0";
          ctx.font = "900 42px InterLocal, sans-serif";
          ctx.fillText("Full 3D Reel Pack  •  Rs999", 0, 24);
          ctx.fillStyle = "#38bdf8";
          ctx.font = "900 44px InterLocal, sans-serif";
          ctx.fillText("pack.revoltz.cc", 0, 95);
          ctx.restore();
        };
      }
    }

    drawMotionStreaks(streaks);
    if (overlay) overlay();
    drawVignette();
    if (t < SHOTS[5].start + 3.2) drawCaptions(t);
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

function drawThumbnailTitle(big: string, sub: string, y: number) {
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.font = "900 132px InterLocal, sans-serif";
  ctx.lineWidth = 22;
  ctx.strokeStyle = "#0c0d14";
  ctx.strokeText(big, W * 0.5, y);
  ctx.fillStyle = "#ffdf4d";
  ctx.fillText(big, W * 0.5, y);
  ctx.font = "900 62px InterLocal, sans-serif";
  ctx.lineWidth = 14;
  ctx.strokeText(sub, W * 0.5, y + 108);
  ctx.fillStyle = "#ffffff";
  ctx.fillText(sub, W * 0.5, y + 108);
  ctx.restore();
}

function drawCaptions(t: number) {
  let beat: Beat | null = null;
  for (let i = 0; i < BEATS.length; i++) {
    if (t >= BEATS[i].s - 0.04 && t <= BEATS[i].e + 0.28) {
      beat = BEATS[i];
      if (i + 1 < BEATS.length && t >= BEATS[i + 1].s - 0.04) continue;
      break;
    }
  }
  if (!beat) return;
  const pop = easeOutBack(clamp((t - beat.s + 0.04) / 0.14));
  ctx.save();
  ctx.translate(W * 0.5, 1520);
  ctx.scale(lerp(0.86, 1.0, pop), lerp(0.86, 1.0, pop));
  ctx.font = "900 76px InterLocal, sans-serif";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.lineJoin = "round";
  const gap = 24;
  const widths = beat.tokens.map((tok) => ctx.measureText(tok.text).width);
  const totalW =
    widths.reduce((a, b) => a + b, 0) + gap * (beat.tokens.length - 1);
  const fit = Math.min(1, 860 / Math.max(1, totalW));
  ctx.scale(fit, fit);
  let cx = -totalW * 0.5;
  for (let i = 0; i < beat.tokens.length; i++) {
    const tok = beat.tokens[i];
    ctx.lineWidth = 22;
    ctx.strokeStyle = "rgba(0,0,0,0.5)";
    ctx.strokeText(tok.text, cx, 7);
    ctx.lineWidth = 17;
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
    460,
    W * 0.5,
    H * 0.5,
    1220,
  );
  v.addColorStop(0, "rgba(10,8,14,0)");
  v.addColorStop(1, "rgba(10,8,14,0.36)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}

init().catch((err) => {
  console.error("INIT FAILED:", err);
  win.__error = String(err);
});
