import * as T from "../../../references/source/node_modules/three/build/three.module.js";
import { RGBELoader } from "../../../references/source/node_modules/three/examples/jsm/loaders/RGBELoader.js";
import { GLTFLoader } from "../../../references/source/node_modules/three/examples/jsm/loaders/GLTFLoader.js";
import { EffectComposer } from "../../../references/source/node_modules/three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "../../../references/source/node_modules/three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "../../../references/source/node_modules/three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "../../../references/source/node_modules/three/examples/jsm/postprocessing/OutputPass.js";

export interface PbrSet {
  map: T.Texture;
  normalMap: T.Texture;
  roughnessMap: T.Texture;
}

const texLoader = new T.TextureLoader();
const gltfLoader = new GLTFLoader();
const rgbeLoader = new RGBELoader();

function configureTex(
  tx: T.Texture,
  repeatX: number,
  repeatY: number,
  isColor: boolean,
  aniso = 4,
): T.Texture {
  tx.wrapS = tx.wrapT = T.RepeatWrapping;
  tx.repeat.set(repeatX, repeatY);
  tx.anisotropy = aniso;
  tx.colorSpace = isColor ? T.SRGBColorSpace : T.NoColorSpace;
  tx.needsUpdate = true;
  return tx;
}

export async function loadPbrSet(
  baseUrl: string,
  repeatX = 1,
  repeatY = 1,
): Promise<PbrSet> {
  const [map, normalMap, roughnessMap] = await Promise.all([
    texLoader.loadAsync(`${baseUrl}/diff.jpg`),
    texLoader.loadAsync(`${baseUrl}/nor.jpg`),
    texLoader.loadAsync(`${baseUrl}/rough.jpg`),
  ]);
  return {
    map: configureTex(map, repeatX, repeatY, true),
    normalMap: configureTex(normalMap, repeatX, repeatY, false),
    roughnessMap: configureTex(roughnessMap, repeatX, repeatY, false),
  };
}

export function pbrMaterial(
  set: PbrSet,
  opts: {
    color?: number | string;
    roughness?: number;
    metalness?: number;
    normalScale?: number;
    envMapIntensity?: number;
  } = {},
): T.MeshStandardMaterial {
  return new T.MeshStandardMaterial({
    map: set.map,
    normalMap: set.normalMap,
    normalScale: new T.Vector2(
      opts.normalScale ?? 1.0,
      opts.normalScale ?? 1.0,
    ),
    roughnessMap: set.roughnessMap,
    color: opts.color ?? 0xffffff,
    roughness: opts.roughness ?? 1.0,
    metalness: opts.metalness ?? 0.05,
    envMapIntensity: opts.envMapIntensity ?? 1.0,
  });
}

export async function loadHdriEnv(
  renderer: T.WebGLRenderer,
  hdrUrl: string,
): Promise<{ envMap: T.Texture; rawBg: T.Texture }> {
  const pmrem = new T.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const hdr = await rgbeLoader.loadAsync(hdrUrl);
  hdr.mapping = T.EquirectangularReflectionMapping;
  const envMap = pmrem.fromEquirectangular(hdr).texture;
  pmrem.dispose();
  return { envMap, rawBg: hdr };
}

export async function loadGltfModel(url: string): Promise<T.Group> {
  const gltf = await gltfLoader.loadAsync(url);
  gltf.scene.traverse((obj: T.Object3D) => {
    if ((obj as T.Mesh).isMesh) {
      const m = obj as T.Mesh;
      m.castShadow = true;
      m.receiveShadow = true;
    }
  });
  return gltf.scene;
}

export function createPostPipeline(
  renderer: T.WebGLRenderer,
  scene: T.Scene,
  camera: T.PerspectiveCamera,
  width: number,
  height: number,
): { composer: EffectComposer; bloom: UnrealBloomPass } {
  const composer = new EffectComposer(renderer);
  composer.setSize(width, height);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(
    new T.Vector2(Math.floor(width / 2), Math.floor(height / 2)),
    0.26, // subtle cinematic highlight glow, never blown-white!
    0.45,
    0.88,
  );
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  return { composer, bloom };
}
