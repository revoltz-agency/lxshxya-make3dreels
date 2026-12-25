// Who stands where, with which face, at time t.
// ACTING.md: one strong face per phrase, changed on its word and held, with a head tilt.
// LOOK_MOTION.md: dead still between accents; every action is a slow wind-up, a short fast move, then a hold (act()).
// Ids carry the shot number, so the motion filter never blends poses across a cut. Nobody speaks on screen: the narrator
// carries every line, so mouths stay shut.
import { CharSpec, FEET, PX } from './draw';
import { SAILOR, KEEPER } from './chars';
import { T, V3, shotNo, clamp, lerp, boatPt, FLOOR_Y, keeperPos } from './cues';

// air: off the ground; lie: fallen flat; ground: feet on the terrain; deck: feet on the dory's floorboards (checked by
// tools/overlap_check.ts)
export type Actor = { id: string; spec: CharSpec; pos: V3; facing: 1 | -1; roll?: number; s?: number; noShadow?: boolean; lie?: boolean; air?: boolean; ground?: boolean; pivot?: number; deck?: 'boat' | 'gallery' };

import { F, life, mix, beats, act, ease, nod } from './acting';
// where a card's mitten is in the world (the limb maths of draw.ts: shoulders at body x 90/166, y 220, arm 80 px; body x 128 is
// the card centre line, FEET the soles), on the card that faces the camera
export const handWorld = (a: Actor, cam: V3, side: 'L' | 'R', fwd = 0.03): V3 => {
  const sp = a.spec as unknown as { armL: number; armR: number; bodyY?: number };
  const [hx, hy] = side === 'L' ? [90 + Math.sin(-sp.armL) * 80, 220 + Math.cos(-sp.armL) * 80 + (sp.bodyY ?? 0)] : [166 + Math.sin(sp.armR) * 80, 220 + Math.cos(sp.armR) * 80 + (sp.bodyY ?? 0)];
  const yaw = Math.atan2(cam[0] - a.pos[0], cam[2] - a.pos[2]); const s = a.s ?? 1;
  const right = ((hx - 128) / PX) * s, up = ((FEET - hy) / PX) * s;
  return [a.pos[0] + Math.cos(yaw) * right + Math.sin(yaw) * fwd, a.pos[1] + up, a.pos[2] - Math.sin(yaw) * right + Math.cos(yaw) * fwd];
};

// sculling: the right hand works the oar handle across the stern, the left rests on the loom. A slow work cycle (S1), or one
// stroke on a word (S6); `u` 0..1 is where the handle is in its sweep.
const SCULL = (u: number): F => ({ armR: lerp(0.95, 1.35, u), bendR: lerp(30, 12, u), armL: lerp(0.55, 0.75, u), bendL: 30, lean: lerp(0.04, 0.1, u) });
export const scullU = (t: number) => { const c = (t % 1.7) / 1.7; return c < 0.5 ? ease(c / 0.5) : 1 - ease((c - 0.5) / 0.5); };

export function castAt(t: number, _cam: V3): Actor[] {
  const n = shotNo(t);
  const out: Actor[] = [];
  const id = (s: string) => s + n;
  const onBoat = (l: [number, number]): V3 => boatPt(t, [l[0], FLOOR_Y, l[1]]);
  switch (n) {
    case 1: { // the hook, wide: he sculls toward the striped tower, small in the frame
      out.push({ id: id('sailor'), pos: onBoat([0, 1.45]), facing: 1, deck: 'boat', spec: mix(SAILOR,
        // he glances up at the towers on "height" (the face first, a one-frame change, then held)
        beats(t, [[0, 'intent', { look: -0.3 }], [T.height, 'intent', { look: -0.55, headRot: 0.14, headDY: -3 }]]), SCULL(scullU(t)), life(t, 0.3)) });
      break;
    }
    case 2: { // "So why is one painted like a candy cane?": the oar shipped, he looks up at the tower; puzzled on "candy" (the face
      // first), then the hand goes up to scratch under the sou'wester 12 frames later
      const sc = act(t, T.candy + 0.34, 0.3, 0.16);
      out.push({ id: id('sailor'), pos: onBoat([0.15, 1.4]), facing: 1, deck: 'boat', spec: mix(SAILOR,
        beats(t, [[0, 'deadpan', { look: -0.5, brow: 0.2 }], [T.candy, 'puzzled', { look: -0.6 }]]),
        { armR: lerp(0.25, 2.75, sc), bendR: lerp(20, 95, sc), armL: 0.3 }, life(t, 0.3), nod(t,T.candy,8)) });
      break;
    }
    case 3: { // the keeper polishes the lantern glass at noon (by day the lamp is out and the curtains keep the sun off the lens)
      const w = (t * 0.9) % 1, wipe = w < 0.5 ? ease(w / 0.5) : 1 - ease((w - 0.5) / 0.5);
      out.push({ id: id('keeper'), pos: keeperPos(), facing: 1, deck: 'gallery', spec: mix(KEEPER,
        // bored at the glass, then a flat look out to sea on "noon"
        beats(t, [[0, 'bored', { look: -0.6 }], [T.noon, 'bored', { look: 0.5, headRot: -0.12 }]]),
        { propR: 'towel', armR: lerp(1.9, 2.3, wipe), bendR: 40, armL: 0.3 }, life(t, 1.1), nod(t,T.useless,9)) });
      break;
    }
    case 6: { // "One look, and a sailor knows exactly where he is.": still on "look", a grin on "knows", one stroke on "exactly"
      const st = act(t, T.exactly, 0.32, 0.18);
      out.push({ id: id('sailor'), pos: onBoat([0, 1.5]), facing: 1, deck: 'boat', spec: mix(SAILOR,
        beats(t, [[0, 'intent', { look: -0.4 }], [T.knows, 'grin', { look: -0.2 }]]), SCULL(st), life(t, 0.3), nod(t,T.knows,8)) });
      break;
    }
  }
  return out;
}
