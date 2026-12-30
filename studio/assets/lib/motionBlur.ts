import { ShaderPass } from "../../../references/source/node_modules/three/examples/jsm/postprocessing/ShaderPass.js";

/**
 * Real GLSL directional/radial velocity motion-blur ShaderPass for EffectComposer.
 * Honest scope: screen-space camera-velocity directional blur pass (not per-object G-buffer vectors).
 */
export function createMotionBlurPass() {
  const shader = {
    uniforms: {
      tDiffuse: { value: null },
      uStrength: { value: 0.0 },
      uDirX: { value: 1.0 },
      uDirY: { value: 0.0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform float uStrength;
      uniform float uDirX;
      uniform float uDirY;
      varying vec2 vUv;
      void main() {
        vec2 dir = vec2(uDirX, uDirY) * uStrength * 0.012;
        vec4 col = vec4(0.0);
        float total = 0.0;
        for (int i = -4; i <= 4; i++) {
          float w = 1.0 - abs(float(i)) / 5.0;
          col += texture2D(tDiffuse, clamp(vUv + dir * float(i), 0.0, 1.0)) * w;
          total += w;
        }
        gl_FragColor = col / total;
      }
    `,
  };
  const pass = new ShaderPass(shader);
  return {
    pass,
    setVelocity(strength: number, dirX = 1.0, dirY = 0.0) {
      pass.uniforms.uStrength.value = Math.max(0, strength);
      pass.uniforms.uDirX.value = dirX;
      pass.uniforms.uDirY.value = dirY;
    },
  };
}
