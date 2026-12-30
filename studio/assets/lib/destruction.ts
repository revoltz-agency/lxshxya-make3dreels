import * as T from "../../../references/source/node_modules/three/build/three.module.js";

interface Frag {
  mesh: T.Mesh;
  initPos: T.Vector3;
  vel: T.Vector3;
  rotVel: T.Vector3;
}

export interface DestructionSet {
  group: T.Group;
  update: (breakTime: number) => void;
}

/**
 * Deterministic multi-fragment ballistic fracture solver (gravity + floor bounce restitution + drag).
 * Honest scope: scripted rigid-body-lite JS solver (no WASM Bullet/Rapier/Voronoi).
 */
export function createDestructionSet(opts: {
  count?: number;
  origin?: [number, number, number];
  floorY?: number;
  color?: number;
  size?: number;
  spread?: number;
}): DestructionSet {
  const count = opts.count ?? 22;
  const origin = new T.Vector3(...(opts.origin ?? [0, 1.4, 0]));
  const floorY = opts.floorY ?? 0.0;
  const size = opts.size ?? 0.18;
  const spread = opts.spread ?? 3.8;

  const group = new T.Group();
  const mat = new T.MeshStandardMaterial({
    color: opts.color ?? 0x8f6b4e,
    roughness: 0.88,
    metalness: 0.12,
  });

  const frags: Frag[] = [];
  for (let i = 0; i < count; i++) {
    const sc = size * (0.55 + ((i * 37) % 10) * 0.1);
    const mesh = new T.Mesh(new T.DodecahedronGeometry(sc, 0), mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const ang = (i / count) * Math.PI * 2;
    const r = 0.25 + ((i * 19) % 7) * 0.08;
    const initPos = origin
      .clone()
      .add(
        new T.Vector3(
          Math.cos(ang) * r,
          ((i % 5) - 2) * 0.16,
          Math.sin(ang) * r,
        ),
      );
    const vel = new T.Vector3(
      Math.cos(ang) * (spread * 0.55 + (i % 4) * 0.45),
      2.2 + (i % 5) * 0.85,
      Math.sin(ang) * (spread * 0.55 + (i % 3) * 0.5),
    );
    const rotVel = new T.Vector3(3 + (i % 4) * 2, 2 + (i % 5) * 1.6, 1.5);
    mesh.position.copy(initPos);
    group.add(mesh);
    frags.push({ mesh, initPos, vel, rotVel });
  }

  const g = -9.8;
  const restitution = 0.42;
  const stepDt = 1 / 60;

  const update = (breakTime: number) => {
    const steps = Math.max(0, Math.min(240, Math.round(breakTime / stepDt)));
    for (const f of frags) {
      let px = f.initPos.x;
      let py = f.initPos.y;
      let pz = f.initPos.z;
      let vx = f.vel.x;
      let vy = f.vel.y;
      let vz = f.vel.z;
      for (let s = 0; s < steps; s++) {
        vy += g * stepDt;
        px += vx * stepDt;
        py += vy * stepDt;
        pz += vz * stepDt;
        if (py < floorY + 0.08) {
          py = floorY + 0.08;
          vy = Math.abs(vy) * restitution;
          vx *= 0.72;
          vz *= 0.72;
        }
      }
      f.mesh.position.set(px, py, pz);
      f.mesh.rotation.set(
        f.rotVel.x * Math.max(0, breakTime),
        f.rotVel.y * Math.max(0, breakTime),
        f.rotVel.z * Math.max(0, breakTime),
      );
    }
  };

  return { group, update };
}
