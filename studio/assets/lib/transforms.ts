import * as T from "../../../references/source/node_modules/three/build/three.module.js";

export type TransformCommand = "build" | "season" | "break" | "rebuild";

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const easeOutBack = (x: number) => {
  const c = clamp01(x);
  return 1 + 2.70158 * Math.pow(c - 1, 3) + 1.70158 * Math.pow(c - 1, 2);
};

export interface TransformState {
  target: T.Group;
  parts: {
    obj: T.Object3D;
    homePos: T.Vector3;
    homeRot: T.Euler;
    homeScale: T.Vector3;
    dir: T.Vector3;
    baseColor?: T.Color;
  }[];
}

export function captureTransformState(target: T.Group): TransformState {
  const parts: TransformState["parts"] = [];
  target.children.forEach((obj: T.Object3D, idx: number) => {
    const a = (idx / Math.max(1, target.children.length)) * Math.PI * 2;
    const mat = (obj as T.Mesh).material as T.MeshStandardMaterial | undefined;
    parts.push({
      obj,
      homePos: obj.position.clone(),
      homeRot: obj.rotation.clone(),
      homeScale: obj.scale.clone(),
      dir: new T.Vector3(Math.cos(a), 0.6 + (idx % 3) * 0.35, Math.sin(a)),
      baseColor: mat?.color ? mat.color.clone() : undefined,
    });
  });
  return { target, parts };
}

/**
 * Declarative transformation command API: build | season | break | rebuild.
 */
export function applyTransformCommand(
  state: TransformState,
  command: TransformCommand,
  t01: number,
) {
  const p = clamp01(t01);
  const seasonTint = new T.Color(0xc96f32).lerp(
    new T.Color(0xd9e8f5),
    Math.max(0, (p - 0.5) * 2),
  );

  state.parts.forEach((part, idx) => {
    const stagger = (idx / Math.max(1, state.parts.length)) * 0.45;
    const local = clamp01((p - stagger) / Math.max(0.15, 1 - stagger));
    const mat = (part.obj as T.Mesh).material as
      T.MeshStandardMaterial | undefined;

    if (command === "build") {
      const k = easeOutBack(local);
      part.obj.position.set(
        part.homePos.x,
        part.homePos.y + (1 - clamp01(local)) * 2.2,
        part.homePos.z,
      );
      part.obj.scale.copy(part.homeScale).multiplyScalar(Math.max(0.01, k));
      part.obj.rotation.copy(part.homeRot);
      if (part.baseColor && mat?.color) mat.color.copy(part.baseColor);
    } else if (command === "season") {
      part.obj.position.copy(part.homePos);
      part.obj.scale.copy(part.homeScale);
      part.obj.rotation.copy(part.homeRot);
      if (part.baseColor && mat?.color) {
        mat.color.copy(part.baseColor).lerp(seasonTint, p * 0.72);
        mat.roughness = 0.55 + p * 0.4;
      }
    } else if (command === "break") {
      const k = p * p;
      part.obj.position.copy(part.homePos).addScaledVector(part.dir, k * 2.8);
      part.obj.rotation.set(
        part.homeRot.x + k * 2.2,
        part.homeRot.y + k * 1.6,
        part.homeRot.z + k * 2.6,
      );
      part.obj.scale.copy(part.homeScale);
    } else if (command === "rebuild") {
      const inv = 1 - easeOutBack(local);
      part.obj.position.copy(part.homePos).addScaledVector(part.dir, inv * 2.8);
      part.obj.rotation.set(
        part.homeRot.x + inv * 2.2,
        part.homeRot.y + inv * 1.6,
        part.homeRot.z + inv * 2.6,
      );
      part.obj.scale.copy(part.homeScale);
      if (part.baseColor && mat?.color) mat.color.copy(part.baseColor);
    }
  });
}
