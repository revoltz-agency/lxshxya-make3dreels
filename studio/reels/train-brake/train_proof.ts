import * as T from "../../../references/source/node_modules/three/build/three.module.js";
import { drawChar, setLook } from "../../../references/source/src/draw";
import { SAILOR } from "../../../references/source/src/chars";
import {
  createPostPipeline,
  loadGltfModel,
  loadHdriEnv,
  loadPbrSet,
} from "../../assets/lib/pbr";
import {
  buildBrakeHoseCoupler,
  buildTripleValveCutaway,
} from "../../assets/lib/mechanisms";
import { buildFreightWagon, buildLocomotive } from "../../assets/lib/vehicles";
import {
  buildDepotShed,
  buildSignalMast,
  buildTrackSection,
  buildVolumetricCloud,
} from "../../assets/lib/environment";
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

// Original Railway Inspector character built on locked body plan
const INSPECTOR = {
  ...SAILOR,
  headShape: "squircle",
  bodyShape: "barrel",
  coat: "#f59e0b", // High-vis safety vest orange-amber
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
  "NINETY",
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
  // Collapse "P S I" -> "PSI" and "Ninety" -> "90"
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
renderer.toneMappingExposure = 1.05;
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
  ctx.arc(x, y, r * (1 + 0.08 * sin(pulse * 9)), 0, PI * 2);
  ctx.stroke();

  if (label) {
    ctx.shadowBlur = 8;
    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.roundRect(x - 105, y - r - 66, 210, 48, 12);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 28px InterLocal, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, x, y - r - 41);
  }
  ctx.restore();
}

const win = window as unknown as Record<string, unknown>;

async function init() {
  const ASSETS = "/assets";
  const [
    hdri,
    ballast,
    sleeperWood,
    iron,
    corrugated,
    paint,
    concrete,
    boulderModel,
    grassModel,
    lanternModel,
    barrelModel,
  ] = await Promise.all([
    loadHdriEnv(
      renderer,
      `${ASSETS}/hdri/kloofendal_48d_partly_cloudy_puresky_2k.hdr`,
    ),
    loadPbrSet(`${ASSETS}/textures/railway_ballast`, 18, 4),
    loadPbrSet(`${ASSETS}/textures/railway_sleeper`, 2, 1),
    loadPbrSet(`${ASSETS}/textures/weathered_iron`, 2, 2),
    loadPbrSet(`${ASSETS}/textures/corrugated_iron`, 3, 2),
    loadPbrSet(`${ASSETS}/textures/loco_paint`, 2, 2),
    loadPbrSet(`${ASSETS}/textures/depot_concrete`, 2, 2),
    loadGltfModel(`${ASSETS}/models/nature/boulder_01/boulder_01_1k.gltf`),
    loadGltfModel(
      `${ASSETS}/models/nature/grass_medium_01/grass_medium_01_1k.gltf`,
    ),
    loadGltfModel(`${ASSETS}/models/props/Lantern_01/Lantern_01_1k.gltf`),
    loadGltfModel(`${ASSETS}/models/props/Barrel_01/Barrel_01_1k.gltf`),
  ]);

  // --- MAIN RAILWAY YARD SCENE (HDRI + PBR + Postprocessing) ---
  const yardScene = new T.Scene();
  yardScene.environment = hdri.envMap;
  yardScene.background = hdri.rawBg;
  yardScene.fog = new T.FogExp2(0xd6cfc2, 0.014);

  const cam = new T.PerspectiveCamera(42, W / H, 0.1, 180);

  // Crisp golden afternoon key light casting soft shadows across rails & coupler
  const sun = new T.DirectionalLight(0xffe8c2, 2.8);
  sun.position.set(-14, 18, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -14,
    right: 14,
    top: 14,
    bottom: -14,
    near: 1,
    far: 55,
  });
  sun.shadow.bias = -0.0005;
  yardScene.add(sun);

  const rim = new T.DirectionalLight(0x9bd2ff, 0.9);
  rim.position.set(10, 6, -12);
  yardScene.add(rim);

  // Dense Foreground / Midground / Background Environment
  yardScene.add(buildTrackSection(56, ballast, sleeperWood, iron));

  // Locomotive (right side, coupling facing left at x = 0.65)
  const loco = buildLocomotive({ iron, paint, corrugated });
  loco.group.position.set(4.2, 0.04, 0);
  yardScene.add(loco.group);

  // Coupled freight wagon (left side, coupling facing right at x = -0.65)
  const wagon = buildFreightWagon({ iron, paint, corrugated });
  wagon.position.set(-4.02, 0.04, 0);
  yardScene.add(wagon);

  // Hero articulated Westinghouse brake hose coupler between wagon & locomotive!
  const hose = buildBrakeHoseCoupler(iron);
  hose.group.position.set(0.08, 0.48, 0.42);
  yardScene.add(hose.group);

  // Midground signal mast switching GREEN -> RED on rupture
  const signal = buildSignalMast(iron);
  signal.group.position.set(-4.8, -0.35, -3.6);
  yardScene.add(signal.group);

  // Background corrugated-iron railway relay shed
  const depot = buildDepotShed(corrugated, concrete);
  depot.position.set(5.2, -0.25, -8.5);
  depot.rotation.y = -0.25;
  yardScene.add(depot);

  // CC0 photogrammetry yard props (boulders, grass tufts, oil barrels, brass lantern)
  for (const [bx, bz, bs, ry] of [[-2.4, 2.5, 0.55, 0.4]]) {
    const b = boulderModel.clone();
    b.position.set(bx, -0.34, bz);
    b.scale.setScalar(bs);
    b.rotation.y = ry;
    yardScene.add(b);
  }
  for (const [gx, gz, gs] of [
    [-1.4, 2.25, 1.1],
    [1.8, 2.4, 0.95],
  ]) {
    const gr = grassModel.clone();
    gr.position.set(gx, -0.35, gz);
    gr.scale.setScalar(gs);
    yardScene.add(gr);
  }
  for (const [ox, oz] of [
    [2.8, -6.2],
    [3.6, -6.5],
  ]) {
    const br = barrelModel.clone();
    br.position.set(ox, -0.32, oz);
    br.scale.setScalar(0.95);
    yardScene.add(br);
  }
  const lantern = lanternModel.clone();
  lantern.position.set(-0.62, -0.1, 1.95);
  lantern.scale.setScalar(1.35);
  yardScene.add(lantern);

  // Volumetric multi-lobe 3D cumulus clouds drifting high above horizon
  const clouds = [buildVolumetricCloud(11, 2.1), buildVolumetricCloud(29, 2.6)];
  clouds[0].position.set(-8, 12, -28);
  clouds[1].position.set(9, 14, -34);
  // Using real CC0 Poly Haven 2K HDRI clouds directly!

  // Compressed air hiss burst particles (erupting straight out of ruptured gladhand!)
  const airPuffs = Array.from({ length: 28 }, (_, i) => {
    const m = new T.Mesh(
      new T.SphereGeometry(0.08 + (i % 4) * 0.035, 8, 8),
      new T.MeshBasicMaterial({
        color: 0xe8f7ff,
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
      }),
    );
    yardScene.add(m);
    return {
      m,
      vx: ((i % 7) - 3) * 0.25,
      vy: 0.35 + (i % 5) * 0.22,
      vz: 1.2 + (i % 4) * 0.45,
      phase: (i / 28) * 1.0,
    };
  });

  // Glowing friction sparks flying off clamped brake shoe on s5!
  const sparks = Array.from({ length: 18 }, (_, i) => {
    const m = new T.Mesh(
      new T.BoxGeometry(0.02, 0.02, 0.14),
      new T.MeshBasicMaterial({ color: 0xffd166 }),
    );
    m.visible = false;
    yardScene.add(m);
    return {
      m,
      vx: -0.6 - (i % 5) * 0.28,
      vy: 0.6 + (i % 4) * 0.35,
      vz: ((i % 3) - 1) * 0.25,
      phase: i * 0.17,
    };
  });

  // --- DEDICATED CUTAWAY TRIPLE VALVE STUDIO SCENE (Macro Mechanism!) ---
  const valveScene = new T.Scene();
  valveScene.environment = hdri.envMap;
  valveScene.background = new T.Color(0x0f172a);
  const vKey = new T.DirectionalLight(0xfff1d6, 2.8);
  vKey.position.set(3, 5, 5);
  valveScene.add(vKey);
  const vRim = new T.DirectionalLight(0x38bdf8, 1.5);
  vRim.position.set(-4, -2, -4);
  valveScene.add(vRim);
  const tripleValve = buildTripleValveCutaway();
  valveScene.add(tripleValve.group);

  // Postprocessing pipeline for both scenes
  const yardPost = createPostPipeline(renderer, yardScene, cam, W, H);
  const valvePost = createPostPipeline(renderer, valveScene, cam, W, H);

  // --- Render function ---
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

    // Drift volumetric clouds
    clouds[0].position.x = -8 + t * 0.14;
    clouds[1].position.x = 9 + t * 0.11;

    // Reset dynamic particles
    airPuffs.forEach((p) => {
      (p.m.material as T.MeshBasicMaterial).opacity = 0;
    });
    sparks.forEach((s) => (s.m.visible = false));

    let overlay: (() => void) | null = null;

    if (si === 0) {
      // s1: Low-angle dramatic hero orbit showing locomotive, freight car, rails & gladhand brake hose
      cam.position.set(
        lerp(-3.2, -0.5, q),
        lerp(1.15, 0.92, q),
        lerp(6.6, 3.65, q),
      );
      cam.lookAt(0.2, 0.85, 0.25);
      hose.setRupture(0);
      loco.setBrakeClamp(0);
      signal.setDanger(false);
      renderer.render(yardScene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);

      const hp = projectScreen(cam, new T.Vector3(0.08, 0.56, 0.68));
      overlay = () => {
        if (hp.ok) drawRedHighlightCircle(hp.x, hp.y, 118, t, "AIR BRAKE HOSE");
        drawThumbnailTitle("JUST AIR.", "10,000 TONS", 320);
      };
    } else if (si === 1) {
      // s2: Tight macro push-in right onto rubber gladhand + inspector grounded beside tracks
      cam.position.set(
        lerp(-1.2, 0.25, q),
        lerp(0.88, 0.76, q),
        lerp(4.2, 3.6, q),
      );
      cam.lookAt(-0.12, 0.58, 0.52);
      hose.setRupture(0);
      loco.setBrakeClamp(0);
      signal.setDanger(false);
      renderer.render(yardScene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);

      const hp = projectScreen(cam, new T.Vector3(0.08, 0.52, 0.68));
      overlay = () => {
        if (hp.ok && u > 1.2)
          drawRedHighlightCircle(hp.x, hp.y, 112, t, "90 PSI SEAL");
        drawGroundedChar(
          cam,
          new T.Vector3(-0.32, -0.25, 1.55),
          {
            armR: 1.4 + 0.12 * sin(u * 4),
            armL: 0.45,
            eyes: "dot",
            mouth: "smirk",
            headRot: 0.06 * sin(u * 2.5),
            look: 0.75,
            propR: "wrench",
            handFront: true,
          },
          0.58,
        );
      };
    } else if (si === 2) {
      // s3: Cutaway Brass Triple Valve (90 PSI holding brake open!)
      cam.position.set(
        lerp(-0.45, 0.45, q),
        lerp(0.48, 0.38, q),
        lerp(4.95, 4.45, q),
      );
      cam.lookAt(0, 0.25, 0);
      tripleValve.setPressure(90);
      valvePost.composer.render();
      ctx.drawImage(glCanvas, 0, 0, W, H);
    } else if (si === 3) {
      // s4: HOSE RUPTURES -> VIOLENT COMPRESSED AIR HISS + SIGNAL TURNS RED!
      const snap = smooth(clamp((u - 1.3) / 0.25));
      hose.setRupture(snap);
      signal.setDanger(snap > 0.4);
      loco.setBrakeClamp(snap * 0.6);
      cam.position.set(
        lerp(-1.2, 0.45, q),
        lerp(0.85, 0.95, q),
        lerp(4.25, 4.65, q),
      );
      cam.lookAt(-0.14, 0.62, 0.45);

      if (snap > 0.05) {
        airPuffs.forEach((p) => {
          const ph = ((u - 1.3) * 1.4 + p.phase) % 1;
          if (ph >= 0) {
            p.m.position.set(
              0.08 + p.vx * ph * 1.4,
              0.48 - ph * 0.55 + p.vy * ph * 0.35,
              0.66 + p.vz * ph * 0.9,
            );
            p.m.scale.setScalar(0.28 + ph * 0.95);
            (p.m.material as T.MeshBasicMaterial).opacity =
              (1 - ph) * 0.34 * snap;
          }
        });
      }
      renderer.render(yardScene, cam);
      ctx.drawImage(glCanvas, 0, 0, W, H);

      const hp = projectScreen(cam, new T.Vector3(0.08, 0.56, 0.68));
      overlay = () => {
        if (hp.ok)
          drawRedHighlightCircle(
            hp.x,
            hp.y,
            130,
            t,
            snap > 0.4 ? "0 PSI LEAK!" : "SNAP POINT",
          );
        drawGroundedChar(
          cam,
          new T.Vector3(-0.38, -0.25, 1.55),
          {
            eyes: snap > 0.3 ? "ring" : "dot",
            mouth: snap > 0.3 ? "o" : "line",
            armR: snap > 0.3 ? 2.1 : 1.0,
            armL: snap > 0.3 ? 1.9 : 0.4,
            lean: snap > 0.3 ? -0.14 : 0,
          },
          0.58,
        );
      };
    } else if (si === 4) {
      // s5: Triple valve slams to 0 PSI -> cut to glowing clamped steel brake shoe sparks!
      if (u < 3.1) {
        const drop = smooth(clamp(u / 1.4));
        tripleValve.setPressure(lerp(90, 0, drop));
        cam.position.set(
          lerp(0.4, -0.35, u / 3.1),
          0.42,
          lerp(4.75, 4.25, u / 3.1),
        );
        cam.lookAt(0, 0.25, 0);
        valvePost.composer.render();
        ctx.drawImage(glCanvas, 0, 0, W, H);
      } else {
        const su = u - 3.1;
        hose.setRupture(1);
        signal.setDanger(true);
        loco.setBrakeClamp(1.0);
        cam.position.set(
          lerp(0.1, 0.85, su / Math.max(0.1, dur - 3.1)),
          0.82,
          4.15,
        );
        cam.lookAt(1.22, 0.58, 0.65);
        sparks.forEach((s) => {
          s.m.visible = true;
          const ph = (su * 2.1 + s.phase) % 0.65;
          s.m.position.set(
            1.18 + s.vx * ph,
            0.52 + s.vy * ph - 2.4 * ph * ph,
            0.76 + s.vz * ph,
          );
        });
        renderer.render(yardScene, cam);
        ctx.drawImage(glCanvas, 0, 0, W, H);
        const sp = projectScreen(cam, new T.Vector3(1.18, 0.52, 0.78));
        overlay = () => {
          if (sp.ok) drawRedHighlightCircle(sp.x, sp.y, 108, t, "LOCKED!");
        };
      }
    } else {
      // s6: Dramatic wide pullback showing full failed-safe stopped train + red signal + Comment PACK CTA
      hose.setRupture(1);
      signal.setDanger(true);
      loco.setBrakeClamp(1);
      cam.position.set(
        lerp(-1.2, -3.6, q),
        lerp(1.25, 2.15, q),
        lerp(5.8, 9.8, q),
      );
      cam.lookAt(0.4, 1.05, 0.0);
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

    if (overlay) overlay();
    drawVignette();
    if (t < SHOTS[5].start + 3.2) drawCaptions(t);
  };

  win.__renderFrame = renderFrame;
  win.__frameDataUrl = (f: number) => {
    renderFrame(f);
    return outCanvas.toDataURL("image/jpeg", 0.9);
  };
  win.__totalFrames = Math.round(TOTAL_DUR * FPS);

  // Warm up local Inter 900 font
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
  ctx.translate(W * 0.5, 1445);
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
    1200,
  );
  v.addColorStop(0, "rgba(8,10,18,0)");
  v.addColorStop(1, "rgba(8,10,18,0.34)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}

init().catch((err) => {
  console.error("INIT FAILED:", err);
  win.__error = String(err);
});
