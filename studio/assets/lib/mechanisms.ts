import * as T from "../../../references/source/node_modules/three/build/three.module.js";
import { PbrSet, pbrMaterial } from "./pbr";

/**
 * Detailed Westinghouse-style railway air brake hose assembly:
 * - Curved reinforced rubber brake hoses from both cars
 * - Interlocking cast-iron gladhand couplers + rubber gasket ring
 * - Red/brass angle cock shutoff valve handles
 * - Spring-loaded coupling break state (0 = sealed, 1 = ruptured/open)
 */
export function buildBrakeHoseCoupler(ironPbr: PbrSet) {
  const group = new T.Group();
  const rubberMat = new T.MeshStandardMaterial({
    color: 0x1e2024,
    roughness: 0.88,
    metalness: 0.08,
    envMapIntensity: 0.6,
  });
  const castIronMat = pbrMaterial(ironPbr, {
    color: 0x5c6066,
    metalness: 0.72,
    roughness: 0.62,
    normalScale: 1.2,
  });
  const brassMat = new T.MeshStandardMaterial({
    color: 0xd4a44a,
    metalness: 0.86,
    roughness: 0.28,
    envMapIntensity: 1.25,
  });
  const redValveMat = new T.MeshStandardMaterial({
    color: 0xb92b27,
    roughness: 0.42,
    metalness: 0.22,
  });

  // Steel air pipe stubs & angle cocks on both car ends
  for (const side of [-1, 1]) {
    const pipe = new T.Mesh(
      new T.CylinderGeometry(0.055, 0.055, 0.48, 16),
      castIronMat,
    );
    pipe.position.set(side * 0.72, 0.52, 0.26);
    pipe.rotation.z = side * 0.35;
    pipe.castShadow = true;
    group.add(pipe);

    // Hex union collar
    const collar = new T.Mesh(
      new T.CylinderGeometry(0.085, 0.085, 0.09, 6),
      brassMat,
    );
    collar.position.set(side * 0.62, 0.34, 0.26);
    group.add(collar);

    // Angle cock valve body + painted red lever handle
    const cock = new T.Mesh(
      new T.CylinderGeometry(0.072, 0.072, 0.16, 12),
      castIronMat,
    );
    cock.position.set(side * 0.66, 0.42, 0.26);
    group.add(cock);

    const handle = new T.Mesh(
      new T.BoxGeometry(0.24, 0.035, 0.045),
      redValveMat,
    );
    handle.position.set(side * 0.7, 0.53, 0.33);
    handle.rotation.z = side * 0.18;
    group.add(handle);
  }

  // Articulated left & right curved hoses meeting at the center gladhand
  const leftPivot = new T.Group();
  leftPivot.position.set(-0.62, 0.34, 0.26);
  group.add(leftPivot);

  const rightPivot = new T.Group();
  rightPivot.position.set(0.62, 0.34, 0.26);
  group.add(rightPivot);

  const buildHalf = (dir: number, pivot: T.Group) => {
    const curve = new T.CatmullRomCurve3([
      new T.Vector3(0, 0, 0),
      new T.Vector3(dir * 0.14, -0.26, 0.03),
      new T.Vector3(dir * 0.36, -0.4, 0.05),
      new T.Vector3(dir * 0.56, -0.32, 0.02),
    ]);
    const hoseGeo = new T.TubeGeometry(curve, 26, 0.044, 14, false);
    const hose = new T.Mesh(hoseGeo, rubberMat);
    hose.castShadow = true;
    pivot.add(hose);

    // Hose reinforcement crimp bands
    for (const t of [0.1, 0.88]) {
      const pt = curve.getPoint(t);
      const band = new T.Mesh(
        new T.TorusGeometry(0.047, 0.011, 8, 16),
        brassMat,
      );
      band.position.copy(pt);
      band.rotation.y = Math.PI * 0.5;
      pivot.add(band);
    }

    // Cast-iron gladhand head
    const head = new T.Group();
    head.position.set(dir * 0.6, -0.31, 0.02);
    const body = new T.Mesh(
      new T.CylinderGeometry(0.082, 0.072, 0.12, 16),
      castIronMat,
    );
    body.rotation.z = Math.PI * 0.5;
    body.castShadow = true;
    head.add(body);

    // Interlocking locking flange lip
    const jaw = new T.Mesh(new T.BoxGeometry(0.06, 0.16, 0.13), castIronMat);
    jaw.position.set(dir * 0.03, 0.02, 0.04);
    head.add(jaw);

    // Rubber gladhand face gasket ring (visible when hose separates!)
    const gasket = new T.Mesh(
      new T.TorusGeometry(0.052, 0.014, 10, 18),
      new T.MeshStandardMaterial({ color: 0x111114, roughness: 0.92 }),
    );
    gasket.position.set(dir * 0.062, 0, 0);
    gasket.rotation.y = Math.PI * 0.5;
    head.add(gasket);

    pivot.add(head);
    return head;
  };

  buildHalf(1, leftPivot);
  buildHalf(-1, rightPivot);

  return {
    group,
    setRupture(amount: number, whipTime = 0) {
      const k = Math.max(0, Math.min(1, amount));
      const whip =
        k > 0
          ? Math.sin(whipTime * 26) * Math.exp(-whipTime * 2.4) * 0.42 * k
          : 0;
      leftPivot.rotation.z = -k * 0.78 - whip;
      leftPivot.rotation.y = whip * 0.6;
      leftPivot.position.x = -0.62 - k * 0.16;
      rightPivot.rotation.z = k * 0.82 - whip * 0.85;
      rightPivot.rotation.y = -whip * 0.55;
      rightPivot.position.x = 0.62 + k * 0.16;
    },
  };
}

/**
 * Cutaway brass Westinghouse Triple Valve + Live Analog Pressure Gauge (90 -> 0 PSI)
 */
export function buildTripleValveCutaway() {
  const group = new T.Group();
  const housingMat = new T.MeshPhysicalMaterial({
    color: 0x455a64,
    metalness: 0.62,
    roughness: 0.32,
    transparent: true,
    opacity: 0.44,
    side: T.DoubleSide,
  });
  const solidIron = new T.MeshStandardMaterial({
    color: 0x3b444b,
    metalness: 0.78,
    roughness: 0.45,
  });
  const brassMat = new T.MeshStandardMaterial({
    color: 0xe3b14d,
    metalness: 0.88,
    roughness: 0.24,
  });
  const glowAirMat = new T.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.42,
  });

  // Main cylindrical machined chamber (translucent cutaway)
  const body = new T.Mesh(
    new T.CylinderGeometry(
      0.46,
      0.46,
      1.35,
      28,
      1,
      true,
      Math.PI * 0.35,
      Math.PI * 1.3,
    ),
    housingMat,
  );
  body.rotation.z = Math.PI * 0.5;
  body.renderOrder = 2;
  group.add(body);

  // Heavy bolted end flanges
  for (const sx of [-0.68, 0.68]) {
    const fl = new T.Mesh(
      new T.CylinderGeometry(0.56, 0.56, 0.11, 20),
      solidIron,
    );
    fl.position.x = sx;
    fl.rotation.z = Math.PI * 0.5;
    group.add(fl);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const bolt = new T.Mesh(
        new T.CylinderGeometry(0.04, 0.04, 0.16, 6),
        brassMat,
      );
      bolt.position.set(sx, Math.cos(a) * 0.48, Math.sin(a) * 0.48);
      bolt.rotation.z = Math.PI * 0.5;
      group.add(bolt);
    }
  }

  // Sliding brass piston + rubber O-ring seals
  const piston = new T.Group();
  const pCore = new T.Mesh(
    new T.CylinderGeometry(0.39, 0.39, 0.28, 22),
    brassMat,
  );
  pCore.rotation.z = Math.PI * 0.5;
  piston.add(pCore);
  for (const ox of [-0.09, 0.09]) {
    const oring = new T.Mesh(
      new T.TorusGeometry(0.39, 0.025, 8, 24),
      new T.MeshStandardMaterial({ color: 0x16181c, roughness: 0.9 }),
    );
    oring.position.x = ox;
    oring.rotation.y = Math.PI * 0.5;
    piston.add(oring);
  }
  const rod = new T.Mesh(
    new T.CylinderGeometry(0.075, 0.075, 0.72, 14),
    brassMat,
  );
  rod.position.x = 0.42;
  rod.rotation.z = Math.PI * 0.5;
  piston.add(rod);
  group.add(piston);

  // Coiled spring pushing piston into emergency lock when brake-pipe pressure drops!
  const springPts: T.Vector3[] = [];
  for (let i = 0; i <= 64; i++) {
    const t = i / 64;
    const ang = t * Math.PI * 2 * 6;
    springPts.push(
      new T.Vector3(0.0 + t * 0.48, Math.cos(ang) * 0.26, Math.sin(ang) * 0.26),
    );
  }
  const spring = new T.Mesh(
    new T.TubeGeometry(new T.CatmullRomCurve3(springPts), 64, 0.028, 8, false),
    new T.MeshStandardMaterial({
      color: 0xd1d5db,
      metalness: 0.92,
      roughness: 0.2,
    }),
  );
  spring.position.x = 0.14;
  group.add(spring);

  // Compressed air pocket volume inside left reservoir side
  const airVol = new T.Mesh(
    new T.CylinderGeometry(0.36, 0.36, 0.62, 24),
    new T.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    }),
  );
  airVol.rotation.z = Math.PI * 0.5;
  airVol.position.x = -0.34;
  group.add(airVol);

  // Analog PSI Gauge mounted above cutaway
  const gaugeCanvas = document.createElement("canvas");
  gaugeCanvas.width = 256;
  gaugeCanvas.height = 256;
  const g = gaugeCanvas.getContext("2d")!;
  const drawGauge = (psi: number) => {
    g.clearRect(0, 0, 256, 256);
    g.fillStyle = "#f5f1e6";
    g.beginPath();
    g.arc(128, 128, 118, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = "#24292f";
    g.lineWidth = 14;
    g.stroke();
    // Red danger zone (0 - 30 PSI)
    g.strokeStyle = "#dc2626";
    g.lineWidth = 18;
    g.beginPath();
    g.arc(128, 128, 88, Math.PI * 0.75, Math.PI * 1.15);
    g.stroke();
    // Normal operating zone (70 - 100 PSI)
    g.strokeStyle = "#16a34a";
    g.lineWidth = 14;
    g.beginPath();
    g.arc(128, 128, 88, Math.PI * 1.75, Math.PI * 2.25);
    g.stroke();
    g.fillStyle = "#18181b";
    g.font = "900 32px InterLocal, sans-serif";
    g.textAlign = "center";
    g.fillText(`${Math.round(psi)}`, 128, 190);
    g.font = "800 18px InterLocal, sans-serif";
    g.fillText("PSI", 128, 214);
    // Needle
    const frac = Math.max(0, Math.min(1, psi / 100));
    const ang = Math.PI * 0.75 + frac * Math.PI * 1.5;
    g.strokeStyle = "#b91c1c";
    g.lineWidth = 10;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(128, 128);
    g.lineTo(128 + Math.cos(ang) * 82, 128 + Math.sin(ang) * 82);
    g.stroke();
    g.fillStyle = "#18181b";
    g.beginPath();
    g.arc(128, 128, 12, 0, Math.PI * 2);
    g.fill();
  };
  drawGauge(90);
  const gTex = new T.CanvasTexture(gaugeCanvas);
  gTex.colorSpace = T.SRGBColorSpace;
  const gauge = new T.Mesh(
    new T.CircleGeometry(0.42, 32),
    new T.MeshBasicMaterial({ map: gTex }),
  );
  gauge.position.set(0, 0.96, 0.14);
  const rim = new T.Mesh(new T.TorusGeometry(0.43, 0.04, 10, 32), brassMat);
  rim.position.copy(gauge.position);
  group.add(gauge, rim);

  return {
    group,
    setPressure(psi: number) {
      const f = Math.max(0, Math.min(1, psi / 90));
      piston.position.x = -0.3 + f * 0.44;
      spring.scale.x = 1.0 - f * 0.35;
      spring.position.x = 0.0 + f * 0.25;
      const avm = airVol.material as T.MeshBasicMaterial;
      avm.opacity = 0.08 + f * 0.4;
      avm.color.setHex(psi < 35 ? 0xef4444 : 0x38bdf8);
      airVol.scale.y = Math.max(0.15, 0.35 + f * 0.75);
      airVol.position.x = -0.58 + airVol.scale.y * 0.31;
      drawGauge(psi);
      gTex.needsUpdate = true;
    },
  };
}
