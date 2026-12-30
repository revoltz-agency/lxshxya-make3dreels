import * as T from "../../../references/source/node_modules/three/build/three.module.js";
import { PbrSet, pbrMaterial } from "./pbr";

export interface LocoAssets {
  iron: PbrSet;
  paint: PbrSet;
  corrugated: PbrSet;
}

/** Build a real flanged steel railway wheelset + axle */
export function buildWheelset(
  radius = 0.5,
  railGauge = 1.435,
  ironPbr?: PbrSet,
) {
  const g = new T.Group();
  const steelMat = new T.MeshStandardMaterial({
    color: 0x9aa3ad,
    metalness: 0.9,
    roughness: 0.28,
    envMapIntensity: 1.35,
  });
  const rustyWebMat = ironPbr
    ? pbrMaterial(ironPbr, {
        color: 0x5c463c,
        metalness: 0.65,
        roughness: 0.68,
      })
    : new T.MeshStandardMaterial({
        color: 0x4a3d38,
        metalness: 0.65,
        roughness: 0.65,
      });

  // Solid axle
  const axle = new T.Mesh(
    new T.CylinderGeometry(0.11, 0.11, railGauge + 0.35, 16),
    rustyWebMat,
  );
  axle.rotation.x = Math.PI * 0.5;
  axle.castShadow = true;
  g.add(axle);

  for (const s of [-1, 1]) {
    const z = s * (railGauge * 0.5);
    // Wheel web
    const web = new T.Mesh(
      new T.CylinderGeometry(radius * 0.94, radius * 0.94, 0.11, 28),
      rustyWebMat,
    );
    web.position.z = z;
    web.rotation.x = Math.PI * 0.5;
    web.castShadow = true;
    g.add(web);
    // Shiny steel tread tire
    const tread = new T.Mesh(
      new T.CylinderGeometry(radius, radius, 0.135, 28),
      steelMat,
    );
    tread.position.z = z;
    tread.rotation.x = Math.PI * 0.5;
    g.add(tread);
    // Inner flange lip gripping inside edge of railhead
    const flange = new T.Mesh(
      new T.CylinderGeometry(radius + 0.055, radius + 0.055, 0.036, 28),
      steelMat,
    );
    flange.position.z = z - s * 0.068;
    flange.rotation.x = Math.PI * 0.5;
    g.add(flange);
  }
  return g;
}

/** Build a detailed heavy diesel-electric locomotive end with bogies, springs, brake shoe, coupler, and glowing headlights */
export function buildLocomotive(assets: LocoAssets) {
  const g = new T.Group();
  const bodyMat = pbrMaterial(assets.paint, {
    color: 0x2d5385,
    metalness: 0.42,
    roughness: 0.48,
    normalScale: 0.55,
  });
  const stripeMat = new T.MeshStandardMaterial({
    color: 0xf4b942,
    metalness: 0.25,
    roughness: 0.36,
  });
  const frameMat = pbrMaterial(assets.iron, {
    color: 0x5c646d,
    metalness: 0.72,
    roughness: 0.62,
  });
  const grilleMat = pbrMaterial(assets.corrugated, {
    color: 0x3b424d,
    metalness: 0.68,
    roughness: 0.5,
  });
  const glassMat = new T.MeshStandardMaterial({
    color: 0x172536,
    metalness: 0.85,
    roughness: 0.08,
    envMapIntensity: 1.8,
  });

  // Heavy underframe chassis (sits above wheel tops y = 1.1)
  const deck = new T.Mesh(new T.BoxGeometry(6.8, 0.34, 2.55), frameMat);
  deck.position.set(0, 1.32, 0);
  deck.castShadow = true;
  deck.receiveShadow = true;
  g.add(deck);

  // Yellow safety sill stripe
  const sill = new T.Mesh(new T.BoxGeometry(6.84, 0.1, 2.6), stripeMat);
  sill.position.set(0, 1.48, 0);
  g.add(sill);

  // Main long hood + radiator grilles + cab nose
  const hood = new T.Mesh(new T.BoxGeometry(4.4, 2.1, 2.05), bodyMat);
  hood.position.set(0.95, 2.52, 0);
  hood.castShadow = true;
  g.add(hood);

  const louver = new T.Mesh(new T.BoxGeometry(2.6, 0.85, 2.08), grilleMat);
  louver.position.set(1.45, 2.95, 0);
  g.add(louver);

  // Cab section at coupling end (left side -x)
  const cab = new T.Mesh(new T.BoxGeometry(1.85, 2.55, 2.38), bodyMat);
  cab.position.set(-1.55, 2.75, 0);
  cab.castShadow = true;
  g.add(cab);
  const cabBand = new T.Mesh(new T.BoxGeometry(1.88, 0.34, 2.41), stripeMat);
  cabBand.position.set(-1.55, 2.1, 0);
  g.add(cabBand);
  // Tinted windshield & side windows
  const sideWin = new T.Mesh(new T.BoxGeometry(1.15, 0.68, 2.42), glassMat);
  sideWin.position.set(-1.55, 3.22, 0);
  g.add(sideWin);
  // Twin glowing roof headlights
  for (const lz of [-0.22, 0.22]) {
    const lens = new T.Mesh(
      new T.CylinderGeometry(0.12, 0.12, 0.08, 16),
      new T.MeshStandardMaterial({
        color: 0xfff8d6,
        emissive: 0xffd166,
        emissiveIntensity: 2.2,
      }),
    );
    lens.position.set(-2.5, 3.62, lz);
    lens.rotation.z = Math.PI * 0.5;
    g.add(lens);
  }

  // Yellow safety handrails along deck walkway
  for (const side of [-1, 1]) {
    const rail = new T.Mesh(
      new T.CylinderGeometry(0.028, 0.028, 6.2, 8),
      stripeMat,
    );
    rail.position.set(0.1, 2.15, side * 1.18);
    rail.rotation.z = Math.PI * 0.5;
    g.add(rail);
    for (let x = -2.8; x <= 3.0; x += 1.45) {
      const post = new T.Mesh(
        new T.CylinderGeometry(0.024, 0.024, 0.72, 6),
        stripeMat,
      );
      post.position.set(x, 1.82, side * 1.18);
      g.add(post);
    }
  }

  // Two heavy steel bogie trucks with coil springs & clamping brake shoe!
  const brakeShoePivot = new T.Group();
  const wheelsets: T.Group[] = [];
  for (const bx of [-1.75, 1.65]) {
    const bogie = new T.Group();
    bogie.position.set(bx, 0, 0);
    // Side frames
    for (const side of [-1, 1]) {
      const sf = new T.Mesh(new T.BoxGeometry(2.35, 0.36, 0.16), frameMat);
      sf.position.set(0, 0.62, side * 0.96);
      sf.castShadow = true;
      bogie.add(sf);
      // Coil suspension springs
      for (const sx of [-0.14, 0.14]) {
        const sp = new T.Mesh(
          new T.CylinderGeometry(0.095, 0.095, 0.38, 12),
          stripeMat,
        );
        sp.position.set(sx, 0.88, side * 0.96);
        bogie.add(sp);
      }
    }
    for (const wx of [-0.72, 0.72]) {
      const ws = buildWheelset(0.5, 1.435, assets.iron);
      ws.position.set(wx, 0.49, 0);
      bogie.add(ws);
      wheelsets.push(ws);
    }
    g.add(bogie);
  }

  // Hero visible brake shoe mounted on the front outer wheel (-1.75 - 0.72 = -2.47)
  brakeShoePivot.position.set(-2.47, 0.49, 0.72);
  const shoeMat = new T.MeshStandardMaterial({
    color: 0xc2410c,
    roughness: 0.72,
    metalness: 0.55,
  });
  const shoe = new T.Mesh(new T.BoxGeometry(0.14, 0.42, 0.16), shoeMat);
  shoe.position.set(-0.56, 0.02, 0);
  shoe.rotation.z = -0.15;
  brakeShoePivot.add(shoe);
  g.add(brakeShoePivot);

  // Heavy knuckle coupler at left end (-3.45)
  const coupler = new T.Mesh(new T.BoxGeometry(0.65, 0.28, 0.34), frameMat);
  coupler.position.set(-3.55, 1.02, 0);
  g.add(coupler);

  return {
    group: g,
    setBrakeClamp(clamp: number) {
      // Moves brake shoe flush against steel wheel tread (0 = released, 1 = emergency lock!)
      const k = Math.max(0, Math.min(1, clamp));
      shoe.position.x = -0.62 + k * 0.115;
      shoeMat.emissive.setHex(0xff5500);
      shoeMat.emissiveIntensity = k > 0.7 ? (k - 0.7) * 4.5 : 0;
    },
    wheelsets,
  };
}

/** Build a coupled weathered steel freight wagon */
export function buildFreightWagon(assets: LocoAssets) {
  const g = new T.Group();
  const bodyMat = pbrMaterial(assets.corrugated, {
    color: 0x7c3a27,
    metalness: 0.38,
    roughness: 0.68,
    normalScale: 1.1,
  });
  const frameMat = pbrMaterial(assets.iron, {
    color: 0x5c646d,
    metalness: 0.72,
    roughness: 0.65,
  });

  const deck = new T.Mesh(new T.BoxGeometry(6.4, 0.28, 2.5), frameMat);
  deck.position.set(0, 1.24, 0);
  deck.castShadow = true;
  g.add(deck);

  const box = new T.Mesh(new T.BoxGeometry(6.1, 2.65, 2.42), bodyMat);
  box.position.set(0, 2.68, 0);
  box.castShadow = true;
  box.receiveShadow = true;
  g.add(box);

  // Structural vertical side ribs for genuine industrial silhouette
  for (let x = -2.7; x <= 2.7; x += 0.9) {
    const rib = new T.Mesh(new T.BoxGeometry(0.1, 2.68, 2.49), frameMat);
    rib.position.set(x, 2.68, 0);
    g.add(rib);
  }

  for (const bx of [-1.7, 1.7]) {
    for (const wx of [-0.62, 0.62]) {
      const ws = buildWheelset(0.46, 1.435, assets.iron);
      ws.position.set(bx + wx, 0.49, 0);
      g.add(ws);
    }
    for (const side of [-1, 1]) {
      const sf = new T.Mesh(new T.BoxGeometry(1.95, 0.3, 0.14), frameMat);
      sf.position.set(bx, 0.56, side * 0.94);
      g.add(sf);
    }
  }
  const coupler = new T.Mesh(new T.BoxGeometry(0.65, 0.28, 0.34), frameMat);
  coupler.position.set(3.38, 1.02, 0);
  g.add(coupler);

  return g;
}
