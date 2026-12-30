import * as T from "../../../references/source/node_modules/three/build/three.module.js";
import { loadGltfModel } from "./pbr";

/**
 * Load any CC0 GLB/GLTF model normalized cleanly to fit targetMaxExtent
 * horizontally centered with min.y grounded flush at y = 0.
 */
export async function loadNormalizedAsset(
  url: string,
  targetMaxExtent = 4.0,
): Promise<T.Group> {
  const raw = await loadGltfModel(url);
  const box = new T.Box3().setFromObject(raw);
  const size = new T.Vector3();
  const center = new T.Vector3();
  box.getSize(size);
  box.getCenter(center);
  const maxDim = Math.max(size.x, size.y, size.z, 1e-4);
  const scale = targetMaxExtent / maxDim;

  const wrapper = new T.Group();
  raw.scale.setScalar(scale);
  raw.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
  wrapper.add(raw);
  return wrapper;
}
