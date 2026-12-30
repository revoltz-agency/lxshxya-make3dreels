import * as T from "../../../references/source/node_modules/three/build/three.module.js";
import { EffectComposer } from "../../../references/source/node_modules/three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "../../../references/source/node_modules/three/examples/jsm/postprocessing/RenderPass.js";
import { OutputPass } from "../../../references/source/node_modules/three/examples/jsm/postprocessing/OutputPass.js";
import { drawChar, setLook } from "../../../references/source/src/draw";
import { SAILOR } from "../../../references/source/src/chars";
import {
  applyTransformCommand,
  buildBrakeHoseCoupler,
  buildTripleValveCutaway,
  captureTransformState,
  createDestructionSet,
  createHeightfieldTerrain,
  createMotionBlurPass,
  createParticleEmitter,
  createPostPipeline,
  createWaterSurface,
  getExpressionPose,
  loadGltfModel,
  loadHdriEnv,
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

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const smooth = (x: number) => {
  const k = clamp(x);
  return k * k * (3 - 2 * k);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutBack = (x: number) => {
  const c = clamp(x);
  return 1 + 2.70158 * Math.pow(c - 1, 3) + 1.70158 * Math.pow(c - 1, 2);
};

// Original Inspector character on locked flat-paint body plan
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
  "STOPS",
  "TRAIN",
  "BREAKS",
  "BUILT",
  "CANYON",
  "WINTER",
  "ICE",
  "FREEZES",
  "CRACKS",
  "SNAPS",
  "HOSE",
  "90",
  "0",
  "VALVE",
  "LOCK",
  "WHEEL",
  "SURVIVE",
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
      if (/[.?!,]$/.test(raw[i + k].w)) {
        take = k + 1;
        break;
      }
    }
    take = Math.max(1, Math.min(take, raw.length - i));
    const sl = raw.slice(i, i + take);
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

function drawDangerRing(
  x: number,
  y: number,
  r: number,
  pulse: number,
  label: string,
) {
  const cx = clamp(x, r + 26, W - r - 26);
  const cy = clamp(y, 260, 910);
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
  const tw = Math.max(150, ctx.measureText(label).width + 30);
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

// Build layered multi-tier evergreen trees (trunk + 3 stacked pine cones) kept out of foreground camera corridor
function buildLayeredPineForest(
  terrain: ReturnType<typeof createHeightfieldTerrain>,
  seed = 77,
) {
  const group = new T.Group();
  const trunkMat = new T.MeshStandardMaterial({
    color: 0x4b3626,
    roughness: 0.96,
  });
  const foliageMat = new T.MeshStandardMaterial({
    color: 0x264628,
    roughness: 0.9,
  });

  const positions: {
    x: number;
    y: number;
    z: number;
    s: number;
    rot: number;
  }[] = [];
  for (let i = 0; i < 650 && positions.length < 72; i++) {
    const x = (hash2(i, 1, seed) - 0.5) * 62;
    const z = -6.5 - hash2(i, 2, seed) * 26; // strictly behind the bridge so camera view is 100% clear!
    if (Math.abs(x) < 6.5 && z > -13) continue; // keep gorge river opening visible behind bridge
    // Terrain mesh is rotated PI/2 around Y: world (x, z) samples local (z, -x)
    const y = terrain.sampleHeight(z, -x);
    if (y < -0.5) continue;
    const s = 0.72 + hash2(i, 3, seed) * 0.75;
    positions.push({ x, y, z, s, rot: hash2(i, 4, seed) * PI * 2 });
  }
  // Distant framing pines on far-left & far-right canyon rims
  for (let i = 0; i < 180 && positions.length < 96; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * (16 + hash2(i, 11, seed) * 14);
    const z = 2 + (hash2(i, 12, seed) - 0.5) * 16;
    if (z > 6 && Math.abs(x) < 22) continue;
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
  return { group, foliageMat };
}

// Add angled structural steel diagonal brace between two 3D points
function makeBrace(
  a: T.Vector3,
  b: T.Vector3,
  thickness: number,
  mat: T.Material,
) {
  const dir = new T.Vector3().subVectors(b, a);
  const len = dir.length();
  const mesh = new T.Mesh(new T.BoxGeometry(len, thickness, thickness), mat);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  const xAxis = new T.Vector3(1, 0, 0);
  mesh.quaternion.setFromUnitVectors(xAxis, dir.normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// Articulated steel & concrete Warren trestle bridge spanning canyon gorge along X (deck top y = 2.6)
function buildTrestleBridge(
  concrete: Awaited<ReturnType<typeof loadPbrSet>>,
  iron: Awaited<ReturnType<typeof loadPbrSet>>,
) {
  const outerBridge = new T.Group();
  const centerSpan = new T.Group();
  const deckY = 2.6;

  const pierMat = pbrMaterial(concrete, {
    color: 0x9b9284,
    roughness: 0.92,
    metalness: 0.04,
  });
  const trussMat = pbrMaterial(iron, {
    color: 0x454e58,
    roughness: 0.54,
    metalness: 0.74,
  });
  const deckMat = pbrMaterial(iron, {
    color: 0x353b42,
    roughness: 0.64,
    metalness: 0.62,
  });
  const sleeperMat = new T.MeshStandardMaterial({
    color: 0x4a3525,
    roughness: 0.95,
  });
  const railMat = new T.MeshStandardMaterial({
    color: 0xd0d8e2,
    metalness: 0.92,
    roughness: 0.22,
  });

  // 4 concrete river piers + wider bevel caps seated into canyon bed
  for (const px of [-14.5, -5.2, 5.2, 14.5]) {
    const pier = new T.Mesh(new T.BoxGeometry(1.75, 5.9, 3.35), pierMat);
    pier.position.set(px, -0.45, 0);
    pier.castShadow = true;
    pier.receiveShadow = true;
    const cap = new T.Mesh(new T.BoxGeometry(2.3, 0.42, 3.85), pierMat);
    cap.position.set(px, deckY - 0.65, 0);
    cap.castShadow = true;
    outerBridge.add(pier, cap);
  }

  // Left & right approach steel box girders (leave x in [-4.8, 4.8] open for breakable center span!)
  for (const dx of [-13.55, 13.55]) {
    const span = new T.Mesh(new T.BoxGeometry(17.5, 0.78, 3.6), deckMat);
    span.position.set(dx, deckY - 0.39, 0);
    span.castShadow = true;
    span.receiveShadow = true;
    outerBridge.add(span);

    // Side walkway railing posts + top rail on outer spans
    for (const side of [-1, 1]) {
      const z = side * 1.72;
      const topBar = new T.Mesh(new T.BoxGeometry(17.5, 0.12, 0.12), trussMat);
      topBar.position.set(dx, deckY + 0.95, z);
      outerBridge.add(topBar);
      for (let i = -3; i <= 3; i++) {
        const post = new T.Mesh(new T.BoxGeometry(0.12, 1.0, 0.12), trussMat);
        post.position.set(dx + i * 2.5, deckY + 0.45, z);
        outerBridge.add(post);
      }
    }
  }

  // Timber sleepers + twin polished steel rails on outer spans only (so center span cleanly opens when broken!)
  for (const side of [-1, 1]) {
    const dx = side * 13.55;
    for (const rz of [-0.72, 0.72]) {
      const r = new T.Mesh(new T.BoxGeometry(17.5, 0.16, 0.12), railMat);
      r.position.set(dx, deckY + 0.08, rz);
      outerBridge.add(r);
    }
    for (let sx = -8.2; sx <= 8.2; sx += 0.95) {
      const sl = new T.Mesh(new T.BoxGeometry(0.28, 0.09, 2.35), sleeperMat);
      sl.position.set(dx + sx, deckY + 0.02, 0);
      outerBridge.add(sl);
    }
  }

  // --- Hero BREAKABLE center Warren truss span (x in [-4.8, 4.8]) ---
  const cDeckL = new T.Mesh(new T.BoxGeometry(4.85, 0.78, 3.62), deckMat);
  cDeckL.position.set(-2.42, deckY - 0.39, 0);
  cDeckL.castShadow = true;
  const cDeckR = new T.Mesh(new T.BoxGeometry(4.85, 0.78, 3.62), deckMat);
  cDeckR.position.set(2.42, deckY - 0.39, 0);
  cDeckR.castShadow = true;
  centerSpan.add(cDeckL, cDeckR);

  // Under-deck steel arch ribs supporting the center span
  for (const side of [-1, 1]) {
    const z = side * 1.55;
    centerSpan.add(
      makeBrace(
        new T.Vector3(-4.9, deckY - 2.3, z),
        new T.Vector3(0, deckY - 0.55, z),
        0.34,
        trussMat,
      ),
      makeBrace(
        new T.Vector3(4.9, deckY - 2.3, z),
        new T.Vector3(0, deckY - 0.55, z),
        0.34,
        trussMat,
      ),
    );
  }
  // Low side Warren X-truss parapet (kept low so train wheels/side stay visible!)
  for (const side of [-1, 1]) {
    const z = side * 1.72;
    centerSpan.add(
      makeBrace(
        new T.Vector3(-4.75, deckY, z),
        new T.Vector3(-2.4, deckY + 0.92, z),
        0.16,
        trussMat,
      ),
      makeBrace(
        new T.Vector3(-2.4, deckY + 0.92, z),
        new T.Vector3(0, deckY, z),
        0.16,
        trussMat,
      ),
      makeBrace(
        new T.Vector3(0, deckY, z),
        new T.Vector3(2.4, deckY + 0.92, z),
        0.16,
        trussMat,
      ),
      makeBrace(
        new T.Vector3(2.4, deckY + 0.92, z),
        new T.Vector3(4.75, deckY, z),
        0.16,
        trussMat,
      ),
    );
  }
  // Center span steel rails & sleepers
  for (const rz of [-0.72, 0.72]) {
    const rL = new T.Mesh(new T.BoxGeometry(4.8, 0.16, 0.12), railMat);
    rL.position.set(-2.4, deckY + 0.08, rz);
    const rR = new T.Mesh(new T.BoxGeometry(4.8, 0.16, 0.12), railMat);
    rR.position.set(2.4, deckY + 0.08, rz);
    centerSpan.add(rL, rR);
  }
  for (let sx = -4.2; sx <= 4.2; sx += 0.95) {
    const sl = new T.Mesh(new T.BoxGeometry(0.28, 0.09, 2.35), sleeperMat);
    sl.position.set(sx, deckY + 0.02, 0);
    centerSpan.add(sl);
  }

  return { outerBridge, centerSpan, deckY };
}

const win = window as unknown as Record<string, unknown>;

async function init() {
  const A = "/assets";
  const [hdri, concrete, iron, dieselLoco, tankWagon] = await Promise.all([
    loadHdriEnv(renderer, `${A}/hdri/kloppenheim_06_puresky_2k.hdr`),
    loadPbrSet(`${A}/textures/depot_concrete`, 2, 2),
    loadPbrSet(`${A}/textures/weathered_iron`, 2, 2),
    loadGltfModel(`${A}/models/vehicles/diesel-locomotive.glb`),
    loadGltfModel(`${A}/models/vehicles/tank-wagon.glb`),
  ]);

  // --- CANYON BRIDGE WORLD ---
  const scene = new T.Scene();
  scene.environment = hdri.envMap;
  scene.background = hdri.rawBg;
  scene.fog = new T.FogExp2(0xd8c1a3, 0.0095);

  const cam = new T.PerspectiveCamera(46, W / H, 0.1, 220);

  const sun = new T.DirectionalLight(0xffd28c, 3.2);
  sun.position.set(-16, 24, 18);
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
  const hemi = new T.HemisphereLight(0xffe7c7, 0x324554, 0.9);
  scene.add(hemi);

  // Heightfield canyon rotated 90° so the river channel winds UNDER the bridge (along Z axis)!
  const terrain = createHeightfieldTerrain({
    width: 72,
    depth: 72,
    segments: 76,
    heightScale: 6.2,
    freq: 0.06,
    riverChannel: true,
    seed: 29,
  });
  terrain.mesh.rotation.y = PI * 0.5;
  scene.add(terrain.mesh);

  // Multi-tier pine forest kept strictly behind bridge / far canyon rims (zero camera occlusion!)
  const forest = buildLayeredPineForest(terrain, 77);
  scene.add(forest.group);

  // Shimmering deep teal river running straight under the bridge span
  const water = createWaterSurface({
    width: 72,
    depth: 18,
    y: -1.15,
    segments: 40,
    color: 0x0f5e7d,
  });
  water.mesh.rotation.y = PI * 0.5;
  scene.add(water.mesh);

  // Separate outerBridge & centerSpan so transform commands NEVER fight each other!
  const { outerBridge, centerSpan, deckY } = buildTrestleBridge(concrete, iron);
  scene.add(outerBridge, centerSpan);
  const outerState = captureTransformState(outerBridge);
  const centerState = captureTransformState(centerSpan);

  // Real CC0 diesel locomotive + tank wagon coupled on bridge deck
  const trainGroup = new T.Group();
  trainGroup.position.set(0, deckY + 0.16, 0);
  // diesel-locomotive.glb is ~19.7m long centered at 0 -> nose at local +9.85m
  dieselLoco.position.set(-10.0, 0, 0);
  dieselLoco.rotation.y = PI; // nose facing +X toward center bridge span!
  tankWagon.position.set(-29.3, 0, 0);
  trainGroup.add(dieselLoco, tankWagon);
  scene.add(trainGroup);

  // Glowing brake shoe right on the locomotive's front bogie wheel for s5 wheel-lock payoff
  const glowShoe = new T.Mesh(
    new T.BoxGeometry(0.45, 0.36, 0.24),
    new T.MeshStandardMaterial({
      color: 0xff5500,
      emissive: 0xff3b00,
      emissiveIntensity: 3.8,
      roughness: 0.4,
    }),
  );
  // Front bogie axle facing +Z camera
  glowShoe.position.set(-5.2, 0.62, 0.92);
  trainGroup.add(glowShoe);

  // Trackside concrete inspection balcony anchored into canyon floor (never floats!)
  const walkPad = new T.Group();
  const padSlab = new T.Mesh(
    new T.BoxGeometry(2.8, 0.42, 1.9),
    pbrMaterial(concrete, { color: 0x8f887d, roughness: 0.9 }),
  );
  padSlab.position.set(-4.35, deckY - 0.18, 2.55);
  padSlab.receiveShadow = true;
  const padPillar = new T.Mesh(
    new T.BoxGeometry(1.1, 6.2, 1.1),
    pbrMaterial(concrete, { color: 0x7a7368, roughness: 0.95 }),
  );
  padPillar.position.set(-4.35, deckY - 3.35, 2.55);
  padPillar.castShadow = true;
  padPillar.receiveShadow = true;
  walkPad.add(padSlab, padPillar);
  scene.add(walkPad);

  // Hero Westinghouse rubber brake hose spanning foreground in s4
  const hose = buildBrakeHoseCoupler(iron);
  hose.group.position.set(0.3, deckY + 1.05, 2.25);
  hose.group.scale.setScalar(1.25);
  scene.add(hose.group);

  // Particle emitters: diesel exhaust smoke, falling winter snow, wheel-lock sparks, high-pressure air blast
  const smoke = createParticleEmitter({
    count: 60,
    kind: "smoke",
    origin: [-10.0, deckY + 5.2, 0],
    spread: 1.5,
    riseSpeed: 2.3,
    size: 1.9,
  });
  const snow = createParticleEmitter({
    count: 240,
    kind: "dust",
    origin: [0, 3.8, 4],
    spread: 20,
    size: 0.44,
  });
  const sparks = createParticleEmitter({
    count: 160,
    kind: "sparks",
    origin: [-5.1, deckY + 0.42, 1.05],
    spread: 2.4,
    riseSpeed: 3.4,
    size: 0.6,
  });
  const airJet = createParticleEmitter({
    count: 90,
    kind: "smoke",
    origin: [0.3, deckY + 1.05, 2.4],
    spread: 1.4,
    riseSpeed: 1.8,
    size: 1.05,
  });
  scene.add(smoke.points, snow.points, sparks.points, airJet.points);

  // Ballistic rubble exploding beneath center bridge span in s4
  const debris = createDestructionSet({
    count: 30,
    origin: [0, deckY - 0.15, 0.2],
    floorY: -1.15,
    color: 0x6b6762,
    size: 0.28,
    spread: 4.8,
  });
  scene.add(debris.group);

  // Composer with GLSL directional motion blur pass on canyon scene
  const mainComposer = new EffectComposer(renderer);
  mainComposer.setSize(W, H);
  mainComposer.addPass(new RenderPass(scene, cam));
  const mbPass = createMotionBlurPass();
  mainComposer.addPass(mbPass.pass);
  mainComposer.addPass(new OutputPass());

  // --- DEDICATED CUTAWAY TRIPLE VALVE MACRO SCENE ---
  const valveScene = new T.Scene();
  valveScene.environment = hdri.envMap;
  valveScene.background = new T.Color(0x0c1322);
  const vKey = new T.DirectionalLight(0xffefd0, 2.9);
  vKey.position.set(3, 5, 5);
  valveScene.add(vKey);
  const vRim = new T.DirectionalLight(0x38bdf8, 1.6);
  vRim.position.set(-4, -2, -4);
  valveScene.add(vRim);
  const tripleValve = buildTripleValveCutaway();
  valveScene.add(tripleValve.group);
  const valvePost = createPostPipeline(renderer, valveScene, cam, W, H);

  // Bake shadows after full scene load and refresh when shot changes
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
    smoke.update(t);
    snow.points.visible = false;
    sparks.points.visible = false;
    airJet.points.visible = false;
    debris.group.visible = false;
    glowShoe.visible = false;
    mbPass.setVelocity(0);
    trainGroup.visible = true;
    hose.group.visible = false;
    hose.setRupture(0, 0);
    walkPad.visible = true;
    cam.fov = 46;
    cam.updateProjectionMatrix();

    // Reset atmosphere & pine tint to warm golden hour
    (scene.fog as T.FogExp2).color.setHex(0xd8c1a3);
    (scene.fog as T.FogExp2).density = 0.0095;
    forest.foliageMat.color.setHex(0x264628);
    sun.color.setHex(0xffd28c);
    sun.intensity = 3.2;

    let overlay: (() => void) | null = null;

    if (si === 0) {
      // s1: FRAME 1 GAME DANGER HOOK — full diesel loco barreling toward cracking center span!
      applyTransformCommand(outerState, "build", 1);
      applyTransformCommand(centerState, "break", 0.14 + 0.06 * sin(t * 14));
      trainGroup.position.x = lerp(-2.5, -0.3, q);
      smoke.points.position.x = trainGroup.position.x;
      cam.position.set(
        lerp(5.2, 2.2, q),
        lerp(7.4, 5.8, q),
        lerp(23.5, 19.5, q),
      );
      cam.lookAt(-3.6, 2.8, 0);
      mbPass.setVelocity(0.16 * (1 - q), 1, 0.04);
      mainComposer.render();
      ctx.drawImage(glCanvas, 0, 0, W, H);
      const dp = projectScreen(cam, new T.Vector3(1.2, deckY + 0.1, 1.7));
      overlay = () => {
        if (dp.ok) drawDangerRing(dp.x, dp.y, 70, t, "BRIDGE BREAK!");
        drawHookBanner("GUESS WHAT", "STOPS THIS!");
      };
    } else if (si === 1) {
      // s2: TRANSFORMATION — BUILD (staggered piers, girders, & truss lock together over the river!)
      trainGroup.visible = false;
      walkPad.visible = false;
      const b = clamp(u / (dur * 0.8));
      applyTransformCommand(outerState, "build", b);
      applyTransformCommand(centerState, "build", clamp((b - 0.18) / 0.82));
      cam.position.set(
        lerp(-14.5, 12.5, q),
        lerp(8.8, 6.2, q),
        lerp(22.5, 19.5, q),
      );
      cam.lookAt(0, 1.6, 0);
      renderer.render(scene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);
      overlay = () => {
        drawStageTag("BUILD", "#22c55e");
      };
    } else if (si === 2) {
      // s3: TRANSFORMATION — WINTER (frost sweeps steel + pine forest turns icy + crisp snowfall!)
      const w = clamp(u / (dur * 0.85));
      applyTransformCommand(outerState, "season", w);
      applyTransformCommand(centerState, "season", w);
      (scene.fog as T.FogExp2).color.setHex(0xcbe0f2);
      (scene.fog as T.FogExp2).density = 0.014;
      forest.foliageMat.color.setHex(0x88a4be);
      sun.color.setHex(0xd6ecff);
      sun.intensity = 2.6;
      snow.points.visible = true;
      snow.update(t * 0.9);
      trainGroup.position.x = lerp(-1.5, -0.2, q);
      smoke.points.position.x = trainGroup.position.x;
      cam.position.set(
        lerp(6.0, 2.0, q),
        lerp(7.0, 5.6, q),
        lerp(22.5, 18.8, q),
      );
      cam.lookAt(-3.2, 2.8, 0);
      renderer.render(scene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);
      overlay = () => {
        drawStageTag("WINTER", "#38bdf8");
      };
    } else if (si === 3) {
      // s4: TRANSFORMATION — BREAK (center span snaps + rubble + foreground rubber hose rupture + shocked inspector!)
      applyTransformCommand(outerState, "season", 0.85);
      const breakT = smooth(clamp((u - 0.35) / 0.65));
      applyTransformCommand(centerState, "break", breakT * 0.54);
      (scene.fog as T.FogExp2).color.setHex(0xc4d5e6);
      (scene.fog as T.FogExp2).density = 0.012;
      forest.foliageMat.color.setHex(0x7c97ad);
      sun.color.setHex(0xdcebff);
      trainGroup.position.x = lerp(-0.2, 0.3, q);
      smoke.points.position.x = trainGroup.position.x;
      const shake = breakT > 0.05 && breakT < 0.88 ? sin(t * 68) * 0.14 : 0;

      if (u > 0.35) {
        debris.group.visible = true;
        debris.update((u - 0.35) * 1.1);
      }
      hose.group.visible = true;
      const snap = smooth(clamp((u - 1.15) / 0.28));
      hose.setRupture(snap, Math.max(0, u - 1.15));
      if (snap > 0.1) {
        airJet.points.visible = true;
        airJet.update(t * 1.8);
      }

      cam.position.set(
        lerp(2.2, -0.6, q) + shake,
        lerp(5.8, 4.6, q) + shake * 0.4,
        lerp(16.8, 13.8, q),
      );
      cam.lookAt(-1.8, 2.6, 0.9);
      mbPass.setVelocity(breakT > 0 ? (1 - q) * 0.18 : 0, 1, 0.12);
      mainComposer.render();
      ctx.drawImage(glCanvas, 0, 0, W, H);
      const hp = projectScreen(cam, new T.Vector3(0.3, deckY + 1.05, 2.25));
      overlay = () => {
        if (hp.ok) {
          drawDangerRing(
            hp.x,
            hp.y,
            66,
            t,
            snap > 0.2 ? "HOSE SNAPPED!" : "SPAN CRACK!",
          );
        }
        drawStageTag("BREAK", "#ef4444");
        drawGroundedChar(
          cam,
          new T.Vector3(-4.35, deckY + 0.03, 2.55),
          getExpressionPose("shock", t),
          0.62,
        );
      };
    } else if (si === 4) {
      // s5: CUT-OPEN VALVE MACRO (90 -> 0 PSI brass slam + bloom!) + WHEEL LOCK SPARKS PAYOFF
      if (u < 3.6) {
        const drop = smooth(clamp((u - 0.5) / 1.55));
        tripleValve.setPressure(lerp(90, 0, drop));
        cam.fov = 42;
        cam.updateProjectionMatrix();
        cam.position.set(
          lerp(-0.4, 0.4, u / 3.6),
          0.52,
          lerp(4.85, 4.45, u / 3.6),
        );
        cam.lookAt(0, 0.35, 0);
        valvePost.composer.render();
        ctx.drawImage(glCanvas, 0, 0, W, H);
        overlay = () => {
          drawStageTag("CUT-OPEN VALVE", "#f59e0b");
        };
      } else {
        // Trackside close-up of locked locomotive bogie wheels on intact outer span (unobstructed!)
        walkPad.visible = false;
        applyTransformCommand(outerState, "season", 0.72);
        applyTransformCommand(centerState, "break", 0.5);
        trainGroup.position.x = -0.8;
        glowShoe.visible = true;
        sparks.points.visible = true;
        sparks.points.position.x = trainGroup.position.x;
        sparks.update(t * 2.0);
        cam.fov = 40;
        cam.updateProjectionMatrix();
        cam.position.set(lerp(-3.6, -4.8, (u - 3.6) / 2.1), deckY + 1.0, 6.2);
        cam.lookAt(-6.0, deckY + 0.72, 0.5);
        renderer.render(scene, cam);
        ctx.drawImage(glCanvas, 0, 0, W, H);
        overlay = () => {
          drawStageTag("WHEELS LOCKED!", "#ef4444");
        };
      }
    } else {
      // s6: REBUILD & SAVE + ENDING HOOK ONLY ("Comment PACK, I will send setup" — NO price, NO URL!)
      const reb = clamp(u / 1.65);
      applyTransformCommand(outerState, "rebuild", 1);
      applyTransformCommand(centerState, "rebuild", reb);
      trainGroup.position.x = -0.8;
      smoke.points.position.x = trainGroup.position.x;
      cam.position.set(
        lerp(4.2, -5.5, q),
        lerp(5.8, 6.9, q),
        lerp(18.5, 22.0, q),
      );
      cam.lookAt(-2.6, 2.6, 0);
      renderer.render(scene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);
      overlay = () => {
        if (u < 2.15) {
          drawStageTag("REBUILD", "#22c55e");
          drawGroundedChar(
            cam,
            new T.Vector3(-4.35, deckY + 0.03, 2.55),
            getExpressionPose("wave", t),
            0.62,
          );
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

          ctx.textAlign = "center";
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
  ctx.font = "900 84px InterLocal, sans-serif";
  ctx.lineWidth = 16;
  ctx.strokeStyle = "#0c0d14";
  ctx.strokeText(big, W * 0.5, 176);
  ctx.fillStyle = "#ffdf4d";
  ctx.fillText(big, W * 0.5, 176);
  ctx.font = "900 62px InterLocal, sans-serif";
  ctx.lineWidth = 14;
  ctx.strokeText(sub, W * 0.5, 254);
  ctx.fillStyle = "#ffffff";
  ctx.fillText(sub, W * 0.5, 254);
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
  ctx.translate(W * 0.5, 1020);
  ctx.scale(lerp(0.86, 1.0, pop), lerp(0.86, 1.0, pop));
  ctx.font = "900 52px InterLocal, sans-serif";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.lineJoin = "round";
  const gap = 16;
  const widths = beat.tokens.map((tok) => ctx.measureText(tok.text).width);
  const totalW =
    widths.reduce((a, b) => a + b, 0) + gap * (beat.tokens.length - 1);
  const fit = Math.min(1, 610 / Math.max(1, totalW));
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
