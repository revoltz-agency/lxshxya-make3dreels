import * as T from "../../../references/source/node_modules/three/build/three.module.js";
import { PbrSet, pbrMaterial } from "./pbr";

/** Build real I-profile steel railway track bed with instanced wooden sleepers, tie plates, and PBR ballast */
export function buildTrackSection(
  length: number,
  ballast: PbrSet,
  sleeperWood: PbrSet,
  iron: PbrSet,
) {
  const g = new T.Group();
  const railGauge = 1.435;

  // Raised sloped gravel ballast embankment (real CC0 PBR gravel_floor_02!)
  const bedGeo = new T.BoxGeometry(length, 0.34, 4.4);
  const bed = new T.Mesh(
    bedGeo,
    pbrMaterial(ballast, {
      roughness: 0.96,
      metalness: 0.02,
      normalScale: 1.5,
    }),
  );
  bed.position.set(0, -0.26, 0);
  bed.receiveShadow = true;
  g.add(bed);

  // Wider surrounding dusty yard ground
  const yard = new T.Mesh(
    new T.PlaneGeometry(length + 40, 80),
    pbrMaterial(ballast, {
      color: 0xb09982,
      roughness: 0.98,
      metalness: 0.01,
      normalScale: 0.9,
    }),
  );
  yard.rotation.x = -Math.PI * 0.5;
  yard.position.y = -0.36;
  yard.receiveShadow = true;
  g.add(yard);

  // Instanced weathered timber sleepers + steel tie plates
  const count = Math.floor(length / 0.62);
  const sleeperMat = pbrMaterial(sleeperWood, {
    color: 0x6b5344,
    roughness: 0.92,
    metalness: 0.02,
    normalScale: 1.2,
  });
  const sleeperGeo = new T.BoxGeometry(0.24, 0.14, 2.38);
  const inst = new T.InstancedMesh(sleeperGeo, sleeperMat, count);
  inst.castShadow = true;
  inst.receiveShadow = true;

  const plateMat = pbrMaterial(iron, {
    color: 0x453b36,
    metalness: 0.72,
    roughness: 0.65,
  });
  const plateGeo = new T.BoxGeometry(0.22, 0.03, 0.22);
  const plates = new T.InstancedMesh(plateGeo, plateMat, count * 2);

  const dummy = new T.Object3D();
  for (let i = 0; i < count; i++) {
    const x = -length * 0.5 + i * 0.62;
    dummy.position.set(x, -0.09, 0);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    inst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(x, -0.01, -railGauge * 0.5);
    dummy.updateMatrix();
    plates.setMatrixAt(i * 2, dummy.matrix);
    dummy.position.set(x, -0.01, railGauge * 0.5);
    dummy.updateMatrix();
    plates.setMatrixAt(i * 2 + 1, dummy.matrix);
  }
  inst.instanceMatrix.needsUpdate = true;
  plates.instanceMatrix.needsUpdate = true;
  g.add(inst, plates);

  // Extruded steel rail profile (shiny running crown + rusty web)
  const railShape = new T.Shape();
  railShape.moveTo(-0.075, 0);
  railShape.lineTo(0.075, 0);
  railShape.lineTo(0.025, 0.035);
  railShape.lineTo(0.02, 0.115);
  railShape.lineTo(0.045, 0.145);
  railShape.lineTo(0.045, 0.175);
  railShape.lineTo(-0.045, 0.175);
  railShape.lineTo(-0.045, 0.145);
  railShape.lineTo(-0.02, 0.115);
  railShape.lineTo(-0.025, 0.035);
  railShape.closePath();

  const railGeo = new T.ExtrudeGeometry(railShape, {
    depth: length,
    bevelEnabled: false,
  });
  railGeo.rotateY(Math.PI * 0.5);
  railGeo.translate(-length * 0.5, -0.15, 0);

  const steelMat = new T.MeshStandardMaterial({
    color: 0xb8c0c8,
    metalness: 0.9,
    roughness: 0.25,
    envMapIntensity: 1.4,
  });
  for (const s of [-1, 1]) {
    const r = new T.Mesh(railGeo, steelMat);
    r.position.z = s * (railGauge * 0.5);
    r.castShadow = true;
    r.receiveShadow = true;
    g.add(r);
  }

  return g;
}

/** Build trackside signal mast with glowing red/amber/green aspects */
export function buildSignalMast(iron: PbrSet) {
  const g = new T.Group();
  const mat = pbrMaterial(iron, {
    color: 0x3b4248,
    metalness: 0.78,
    roughness: 0.52,
  });
  const pole = new T.Mesh(new T.CylinderGeometry(0.08, 0.11, 5.2, 12), mat);
  pole.position.y = 2.6;
  pole.castShadow = true;
  g.add(pole);

  const head = new T.Mesh(
    new T.BoxGeometry(0.28, 1.05, 0.44),
    new T.MeshStandardMaterial({ color: 0x1a1d22, roughness: 0.6 }),
  );
  head.position.set(0, 4.75, 0);
  g.add(head);

  const redLens = new T.Mesh(
    new T.SphereGeometry(0.11, 12, 10),
    new T.MeshStandardMaterial({
      color: 0xff3b30,
      emissive: 0xff2200,
      emissiveIntensity: 0.2,
    }),
  );
  redLens.position.set(-0.14, 5.05, 0);
  const greenLens = new T.Mesh(
    new T.SphereGeometry(0.11, 12, 10),
    new T.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x22c55e,
      emissiveIntensity: 2.2,
    }),
  );
  greenLens.position.set(-0.14, 4.48, 0);
  g.add(redLens, greenLens);

  return {
    group: g,
    setDanger(danger: boolean) {
      (redLens.material as T.MeshStandardMaterial).emissiveIntensity = danger
        ? 3.2
        : 0.15;
      (greenLens.material as T.MeshStandardMaterial).emissiveIntensity = danger
        ? 0.1
        : 2.2;
    },
  };
}

/** Build corrugated-iron railway relay/depot shed for rich midground depth */
export function buildDepotShed(corrugated: PbrSet, concrete: PbrSet) {
  const g = new T.Group();
  const base = new T.Mesh(
    new T.BoxGeometry(5.8, 0.35, 3.6),
    pbrMaterial(concrete, { roughness: 0.92 }),
  );
  base.position.y = 0.05;
  base.receiveShadow = true;
  g.add(base);

  const walls = new T.Mesh(
    new T.BoxGeometry(5.2, 2.8, 3.1),
    pbrMaterial(corrugated, {
      color: 0x9aa3ab,
      metalness: 0.55,
      roughness: 0.62,
    }),
  );
  walls.position.y = 1.62;
  walls.castShadow = true;
  walls.receiveShadow = true;
  g.add(walls);

  const roof = new T.Mesh(
    new T.BoxGeometry(5.7, 0.18, 3.65),
    pbrMaterial(corrugated, {
      color: 0x6b3f35,
      metalness: 0.45,
      roughness: 0.7,
    }),
  );
  roof.position.y = 3.08;
  roof.rotation.x = 0.08;
  roof.castShadow = true;
  g.add(roof);

  // Warm lit depot window
  const win = new T.Mesh(
    new T.PlaneGeometry(1.1, 0.75),
    new T.MeshStandardMaterial({
      color: 0xffe4a8,
      emissive: 0xffb84d,
      emissiveIntensity: 1.4,
    }),
  );
  win.position.set(1.2, 1.85, 1.56);
  g.add(win);

  return g;
}

/** Build volumetric multi-lobe 3D cumulus cloud clusters (NO flat 2D ellipses!) */
export function buildVolumetricCloud(seed = 1, scale = 1.0) {
  const g = new T.Group();
  const mat = new T.MeshStandardMaterial({
    color: 0xfff8ed,
    roughness: 0.95,
    metalness: 0.0,
    emissive: 0xffdfb8,
    emissiveIntensity: 0.18,
  });
  let s = seed >>> 0;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < 8; i++) {
    const r = (0.9 + rand() * 0.9) * scale;
    const puff = new T.Mesh(new T.IcosahedronGeometry(r, 2), mat);
    puff.position.set(
      (i - 3.5) * 0.95 * scale,
      (rand() - 0.35) * 0.7 * scale,
      (rand() - 0.5) * 0.8 * scale,
    );
    puff.scale.y = 0.68 + rand() * 0.25;
    g.add(puff);
  }
  return g;
}
