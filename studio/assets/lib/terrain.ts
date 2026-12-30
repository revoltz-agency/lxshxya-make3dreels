import * as T from "../../../references/source/node_modules/three/build/three.module.js";

function hash2(x: number, y: number, seed: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function valueNoise(x: number, y: number, seed: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, seed);
  const b = hash2(xi + 1, yi, seed);
  const c = hash2(xi, yi + 1, seed);
  const d = hash2(xi + 1, yi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export function fbm(x: number, y: number, seed = 13, octaves = 5): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise(x * freq, y * freq, seed + i * 19);
    norm += amp;
    amp *= 0.5;
    freq *= 2.02;
  }
  return sum / Math.max(1e-6, norm);
}

export interface HeightfieldTerrain {
  mesh: T.Mesh;
  sampleHeight: (x: number, z: number) => number;
}

/**
 * Procedural fBm heightfield terrain with slope/elevation biome vertex colors
 * and an exact sampleHeight(x, z) query so instanced trees/rocks sit flush.
 */
export function createHeightfieldTerrain(opts: {
  width?: number;
  depth?: number;
  segments?: number;
  heightScale?: number;
  freq?: number;
  seed?: number;
  riverChannel?: boolean;
  desert?: boolean;
}): HeightfieldTerrain {
  const width = opts.width ?? 60;
  const depth = opts.depth ?? 60;
  const seg = opts.segments ?? 96;
  const heightScale = opts.heightScale ?? 6.5;
  const freq = opts.freq ?? 0.065;
  const seed = opts.seed ?? 17;

  const sampleHeight = (x: number, z: number): number => {
    const raw = fbm(x * freq + 10, z * freq + 10, seed, 5);
    let h = (raw - 0.35) * heightScale;
    // Gently carve a central valley/river channel for water proof
    if (opts.riverChannel) {
      const dist = Math.abs(z - Math.sin(x * 0.12) * 3.5);
      const carve = Math.max(0, 1 - dist / 6.5);
      h -= carve * carve * 3.1;
    }
    return h;
  };

  const geo = new T.PlaneGeometry(width, depth, seg, seg);
  geo.rotateX(-Math.PI * 0.5);
  const pos = geo.attributes.position as T.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    pos.setY(i, sampleHeight(x, z));
  }
  geo.computeVertexNormals();

  // Elevation + slope vertex colors (sand/soil -> grass -> rock -> ridge highlight)
  const norm = geo.attributes.normal as T.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);
  const c = new T.Color();
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const slope = 1 - Math.abs(norm.getY(i));
    if (opts.desert) {
      if (y < -0.5) c.setHex(0x9e5630);
      else if (slope > 0.25) c.setHex(0x7d3d23);
      else if (y > 2.0) c.setHex(0xd48e58);
      else c.setHex(0xc46e3c);
    } else if (y < -0.15) {
      c.setHex(0x8a7558); // sandy bank
    } else if (slope > 0.28) {
      c.setHex(0x635d58); // cliff rock
    } else if (y > 2.3) {
      c.setHex(0xd8dfe6); // alpine ridge cap
    } else {
      c.setHex(y > 1.1 ? 0x56703d : 0x456334); // meadow -> upland
    }
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute("color", new T.BufferAttribute(colors, 3));

  const mat = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.94,
    metalness: 0.02,
  });
  const mesh = new T.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  return { mesh, sampleHeight };
}

/**
 * GPU InstancedMesh scatter grounded cleanly via terrain.sampleHeight(x, z).
 */
export function scatterInstancedOnTerrain(
  terrain: HeightfieldTerrain,
  geometry: T.BufferGeometry,
  material: T.Material,
  count: number,
  opts: {
    spreadX?: number;
    spreadZ?: number;
    minY?: number;
    minScale?: number;
    maxScale?: number;
    yOffset?: number;
    seed?: number;
  } = {},
): T.InstancedMesh {
  const spreadX = opts.spreadX ?? 42;
  const spreadZ = opts.spreadZ ?? 42;
  const minY = opts.minY ?? -0.05;
  const minScale = opts.minScale ?? 0.7;
  const maxScale = opts.maxScale ?? 1.45;
  const yOffset = opts.yOffset ?? 0;
  const seed = opts.seed ?? 99;

  const inst = new T.InstancedMesh(geometry, material, count);
  inst.castShadow = true;
  inst.receiveShadow = true;

  const dummy = new T.Object3D();
  let placed = 0;
  let attempts = 0;
  while (placed < count && attempts < count * 8) {
    attempts++;
    const x = (hash2(attempts, 1, seed) - 0.5) * spreadX;
    const z = (hash2(attempts, 2, seed) - 0.5) * spreadZ;
    const y = terrain.sampleHeight(x, z);
    if (y < minY) continue;
    const sc = minScale + hash2(attempts, 3, seed) * (maxScale - minScale);
    dummy.position.set(x, y + yOffset * sc, z);
    dummy.rotation.set(
      (hash2(attempts, 4, seed) - 0.5) * 0.08,
      hash2(attempts, 5, seed) * Math.PI * 2,
      (hash2(attempts, 6, seed) - 0.5) * 0.08,
    );
    dummy.scale.setScalar(sc);
    dummy.updateMatrix();
    inst.setMatrixAt(placed, dummy.matrix);
    placed++;
  }
  inst.count = placed;
  inst.instanceMatrix.needsUpdate = true;
  return inst;
}
