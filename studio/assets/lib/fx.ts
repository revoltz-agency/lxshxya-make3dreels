import * as T from "../../../references/source/node_modules/three/build/three.module.js";

function makeSoftSpriteTex(inner: string, outer: string): T.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30);
  gr.addColorStop(0, inner);
  gr.addColorStop(0.45, outer);
  gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  const tx = new T.CanvasTexture(c);
  tx.colorSpace = T.SRGBColorSpace;
  return tx;
}

export interface ParticleEmitter {
  points: T.Points;
  update: (t: number) => void;
}

/**
 * Real GPU THREE.Points particle emitter (smoke, sparks, steam, dust).
 */
export function createParticleEmitter(opts: {
  count: number;
  kind: "smoke" | "sparks" | "dust";
  origin: [number, number, number];
  spread?: number;
  riseSpeed?: number;
  size?: number;
}): ParticleEmitter {
  const { count, kind, origin } = opts;
  const spread = opts.spread ?? (kind === "sparks" ? 2.2 : 1.4);
  const rise = opts.riseSpeed ?? (kind === "smoke" ? 2.4 : 3.2);
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    seeds[i * 3] = i / count;
    seeds[i * 3 + 1] = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    seeds[i * 3 + 2] = (Math.cos(i * 78.233) * 19341.234) % 1;
  }

  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.BufferAttribute(positions, 3));

  const tex =
    kind === "smoke"
      ? makeSoftSpriteTex("rgba(245,240,232,0.85)", "rgba(180,175,168,0.35)")
      : kind === "sparks"
        ? makeSoftSpriteTex("rgba(255,250,210,1.0)", "rgba(255,115,20,0.6)")
        : makeSoftSpriteTex("rgba(255,226,170,0.65)", "rgba(220,180,120,0.2)");

  const mat = new T.PointsMaterial({
    map: tex,
    size:
      opts.size ?? (kind === "smoke" ? 1.65 : kind === "sparks" ? 0.34 : 0.22),
    transparent: true,
    opacity: kind === "smoke" ? 0.72 : kind === "sparks" ? 0.95 : 0.5,
    depthWrite: false,
    blending: kind === "sparks" ? T.AdditiveBlending : T.NormalBlending,
  });

  const points = new T.Points(geo, mat);
  const update = (t: number) => {
    const pos = geo.attributes.position as T.BufferAttribute;
    for (let i = 0; i < count; i++) {
      const life = (t * (kind === "sparks" ? 1.6 : 0.42) + seeds[i * 3]) % 1;
      const sx = seeds[i * 3 + 1];
      const sz = seeds[i * 3 + 2];
      if (kind === "smoke") {
        pos.setXYZ(
          i,
          origin[0] + life * spread * 1.4 + sx * (0.4 + life * 1.6),
          origin[1] + life * rise * 2.2,
          origin[2] + sz * (0.4 + life * 1.6),
        );
      } else if (kind === "sparks") {
        pos.setXYZ(
          i,
          origin[0] + sx * spread * life,
          origin[1] + Math.abs(sz) * rise * life - 3.6 * life * life,
          origin[2] + Math.sin(i * 4.3) * spread * 0.6 * life,
        );
      } else {
        pos.setXYZ(
          i,
          origin[0] + sx * spread * 2.2,
          origin[1] + Math.sin(t + i) * 0.45 + Math.abs(sz) * 1.5,
          origin[2] + sz * spread * 2.2,
        );
      }
    }
    pos.needsUpdate = true;
  };
  update(0);
  return { points, update };
}

export interface WaterSurface {
  mesh: T.Mesh;
  update: (t: number) => void;
}

/**
 * Animated multi-wave reflective water surface (vertex wave displacement + glossy PBR shimmer).
 */
export function createWaterSurface(
  opts: {
    width?: number;
    depth?: number;
    y?: number;
    segments?: number;
    color?: number;
  } = {},
): WaterSurface {
  const geo = new T.PlaneGeometry(
    opts.width ?? 60,
    opts.depth ?? 22,
    opts.segments ?? 56,
    opts.segments ?? 24,
  );
  geo.rotateX(-Math.PI * 0.5);
  const base = new Float32Array(
    (geo.attributes.position as T.BufferAttribute).array,
  );

  const mat = new T.MeshStandardMaterial({
    color: opts.color ?? 0x1d6c8a,
    roughness: 0.14,
    metalness: 0.55,
    transparent: true,
    opacity: 0.84,
    envMapIntensity: 1.5,
  });
  const mesh = new T.Mesh(geo, mat);
  mesh.position.y = opts.y ?? -0.55;
  mesh.receiveShadow = true;

  const update = (t: number) => {
    const pos = geo.attributes.position as T.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const bx = base[i * 3];
      const bz = base[i * 3 + 2];
      const wave =
        Math.sin(bx * 0.55 + t * 2.1) * 0.08 +
        Math.cos(bz * 0.72 - t * 1.7) * 0.06 +
        Math.sin((bx + bz) * 0.35 + t * 2.9) * 0.04;
      pos.setY(i, wave);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
  };
  return { mesh, update };
}
