// src/draw.ts
var FEET = 300 + 128 + 4;

// src/presets.ts
var keywords = ["lighthouses", "height", "candy", "noon", "useless", "identical", "pattern", "exactly"];
var presets = {
  atlantic: {
    coat: "#F3AC20",
    hat: "#FFC134",
    uniform: "#183450",
    highlight: "#FFDB60",
    keywords,
    day: { sea: "#096A80", seaFar: "#58A5B1", zen: "#235CB4", hor: "#FFEBCF", sun: "#FFE3B9", cover: 0.41, exp: 1.74 }
  },
  classic: {
    coat: "#E9B52C",
    hat: "#F0B82A",
    uniform: "#202A46",
    highlight: "#FFFFFF",
    keywords,
    day: {}
  }
};
var theme = presets.atlantic;

// src/chars.ts
var BASE = { eyes: "half", mouth: "line", brow: 0, armL: 0.3, armR: 0.3, legL: 0.05, legR: -0.05, bendL: 20, bendR: 20 };
var SAILOR = {
  ...BASE,
  coat: theme.coat,
  trousers: "#2E3440",
  accent: "#26304A",
  outfit: "oilskin",
  hat: "souwester",
  hatCol: theme.hat,
  boots: true,
  headShape: "squircle",
  headTilt: 0.05,
  bodyShape: "barrel",
  mustache: true,
  beard: "#6A4128",
  beardStyle: "stache"
};
var KEEPER = {
  ...BASE,
  coat: theme.uniform,
  trousers: "#202A46",
  accent: "#C9A23A",
  outfit: "uniform",
  hat: "peaked",
  hatCol: "#1A2036",
  boots: true,
  headShape: "egg",
  headTilt: -0.04,
  bodyShape: "bean",
  mustache: true,
  beard: "#9A9A98",
  beardStyle: "stache"
};

// src/words.json
var words_default = [{ w: "Two", s: 0.062, e: 0.237 }, { w: "lighthouses.", s: 0.287, e: 1.362 }, { w: "Same", s: 1.537, e: 1.812 }, { w: "brick,", s: 1.887, e: 2.162 }, { w: "same", s: 2.262, e: 2.512 }, { w: "lamp,", s: 2.562, e: 2.862 }, { w: "same", s: 2.962, e: 3.212 }, { w: "height.", s: 3.287, e: 3.912 }, { w: "So", s: 4.062, e: 4.187 }, { w: "why", s: 4.262, e: 4.462 }, { w: "is", s: 4.512, e: 4.612 }, { w: "one", s: 4.662, e: 4.837 }, { w: "painted", s: 4.912, e: 5.337 }, { w: "like", s: 5.362, e: 5.512 }, { w: "a", s: 5.537, e: 5.587 }, { w: "candy", s: 5.662, e: 6.037 }, { w: "cane?", s: 6.112, e: 6.812 }, { w: "You", s: 6.987, e: 7.087 }, { w: "see,", s: 7.187, e: 7.437 }, { w: "at", s: 7.512, e: 7.612 }, { w: "noon,", s: 7.687, e: 8.062 }, { w: "a", s: 8.137, e: 8.187 }, { w: "lamp", s: 8.262, e: 8.562 }, { w: "is", s: 8.612, e: 8.712 }, { w: "useless.", s: 8.787, e: 9.587 }, { w: "Without", s: 9.737, e: 10.062 }, { w: "paint,", s: 10.137, e: 10.412 }, { w: "they", s: 10.462, e: 10.562 }, { w: "look", s: 10.612, e: 10.762 }, { w: "identical.", s: 10.837, e: 11.612 }, { w: "So", s: 11.762, e: 11.887 }, { w: "each", s: 11.962, e: 12.187 }, { w: "one", s: 12.237, e: 12.412 }, { w: "wears", s: 12.462, e: 12.712 }, { w: "a", s: 12.737, e: 12.787 }, { w: "pattern.", s: 12.862, e: 13.712 }, { w: "One", s: 13.937, e: 14.187 }, { w: "look,", s: 14.262, e: 14.537 }, { w: "and", s: 14.612, e: 14.687 }, { w: "a", s: 14.712, e: 14.762 }, { w: "sailor", s: 14.862, e: 15.237 }, { w: "knows", s: 15.287, e: 15.612 }, { w: "exactly", s: 15.662, e: 16.212 }, { w: "where", s: 16.262, e: 16.437 }, { w: "he", s: 16.487, e: 16.637 }, { w: "is.", s: 16.737, e: 17.088 }];

// src/cues.ts
var FPS = 30;
var WD = words_default;
var s = (i) => WD[i].s;
var e = (i) => WD[i].e;
var DURATION = Math.round((e(WD.length - 1) + 0.6) * FPS) / FPS;
var T = {
  height: s(7),
  candy: s(15),
  noon: s(20),
  useless: s(24),
  identical: s(29),
  pattern: s(35),
  look: s(37),
  knows: s(41),
  exactly: s(42)
};
var SHOT_WORDS = [0, 8, 17, 25, 30, 36];
var clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
var lerp = (a, b, u) => a + (b - a) * u;
var cutAt = (t) => (Math.floor(t * FPS) + 0.5) / FPS;
var CUTS_ = null;
var CUTS = () => CUTS_ ??= SHOT_WORDS.map((i) => i === 0 ? 0 : cutAt(s(i) - 0.08));
var shotNo = (t) => {
  const c = CUTS();
  let n = 1;
  for (let i = 0; i < c.length; i++) if (t >= c[i]) n = i + 1;
  return n;
};
var cutOf = (n) => n > CUTS().length ? DURATION : CUTS()[n - 1];
var TOWER = { h: 48, r0: 4.3, r1: 2.8, base: 4.6 };
var TOWER_B = [16, 0, -102];
var PLAIN_Y = 2.6;
var swell = (x, z, t) => 0.06 * Math.sin(0.35 * x + 0.9 * t) + 0.05 * Math.sin(0.27 * z - 0.7 * t + 1) + 0.03 * Math.sin(0.5 * (x + z) + 1.3 * t);
var BOAT_YAW = Math.atan2(-(TOWER_B[0] - 4), -(TOWER_B[2] - 10));
var boatAt = (t) => {
  const d = 0.5 * t;
  const x = 4 - Math.sin(BOAT_YAW) * d, z = 10 - Math.cos(BOAT_YAW) * d;
  const y = swell(x, z, t);
  const pitch = (swell(x - Math.sin(BOAT_YAW) * 2, z - Math.cos(BOAT_YAW) * 2, t) - swell(x + Math.sin(BOAT_YAW) * 2, z + Math.cos(BOAT_YAW) * 2, t)) / 4;
  const roll = (swell(x + Math.cos(BOAT_YAW) * 0.8, z - Math.sin(BOAT_YAW) * 0.8, t) - swell(x - Math.cos(BOAT_YAW) * 0.8, z + Math.sin(BOAT_YAW) * 0.8, t)) / 1.6;
  return { p: [x, y, z], yaw: BOAT_YAW, pitch, roll };
};
var boatPt = (t, l) => {
  const b = boatAt(t), c = Math.cos(b.yaw), sn = Math.sin(b.yaw);
  const y = b.p[1] + l[1] - b.pitch * l[2] + b.roll * l[0];
  return [b.p[0] + c * l[0] + sn * l[2], y, b.p[2] - sn * l[0] + c * l[2]];
};
var FLOOR_Y = 0.04;
var PALS = {
  day: { sun: "#FFF0D2", sunI: 3.1, hemiTop: "#8C9CFF", hemiBot: "#6A5A8C", hemi: 1.05, zen: "#2E62C2", hor: "#D8E6F0", fog: "#C4D4E0", elev: 0.78, az: 1.05, exp: 1.85, fogNear: 60, fogFar: 520, cover: 0.32, belly: "#C8CCDC", cloud: "#F6F4F0", amb: "#DCDCFF", ambI: 0.5, sea: "#1E6E8E", seaFar: "#6FA4BE" },
  backlit: { sun: "#FFE6B8", sunI: 3, hemiTop: "#6A74C8", hemiBot: "#3A3058", hemi: 0.55, zen: "#3A5AA8", hor: "#F0D8B4", fog: "#A8A0A8", elev: 0.16, az: Math.PI - 0.1, exp: 1.3, fogNear: 60, fogFar: 640, cover: 0.25, belly: "#D8C8B4", cloud: "#F8E8D0", amb: "#C4BCFF", ambI: 0.4, sea: "#2A5A78", seaFar: "#C8C4B8" }
};
var GALLERY_Y = PLAIN_Y + TOWER.base + TOWER.h;
var GALLERY_DECK = GALLERY_Y + 0.17;
var LENS = [TOWER_B[0], GALLERY_Y + 1.9, TOWER_B[2]];
var KEEPER_ANG = 0.55;
var KEEPER_R = 3.15;
var keeperPos = () => [TOWER_B[0] + Math.sin(KEEPER_ANG) * KEEPER_R, GALLERY_DECK, TOWER_B[2] + Math.cos(KEEPER_ANG) * KEEPER_R];
var K = () => {
  const c = (n) => cutOf(n), end = (n) => cutOf(n + 1);
  const B = (t, l) => boatPt(t, l);
  const lensOf = (ang, r, dy) => [LENS[0] + Math.sin(ang) * r, LENS[1] + dy, LENS[2] + Math.cos(ang) * r];
  return [
    // S1 the hook: low over the water behind the dory, both towers across the cape; the lens rises and pushes in
    { t: c(1), p: [2.2, 1.6, 26], l: [1, 17, -96], f: 52, cut: true, ap: 6, fd: 70 },
    { t: end(1), p: [3, 3.4, 20.5], l: [1.5, 19, -96], f: 48, ap: 6, fd: 70 },
    // S2 "So why is one painted like a candy cane?": behind the stern, the sailor big in front, tower B over his shoulder
    { t: c(2), p: B(c(2), [1.05, 1.2, 5.3]), l: B(c(2), [0.05, 1.5, -1]), f: 44, cut: true, ap: 12, fd: 3.9 },
    { t: T.candy, p: B(T.candy, [0.95, 1.12, 4.85]), l: B(T.candy, [-0.15, 1.6, -1]), f: 42, ap: 12, fd: 3.5 },
    { t: end(2), p: B(end(2), [0.85, 1.06, 4.5]), l: B(end(2), [-0.25, 1.7, -1]), f: 40, ap: 12, fd: 3.2 },
    // S3 "at noon, a lamp is useless": round the lantern of tower B against the bright sky; the keeper polishing the glass
    { t: c(3), p: lensOf(0.15, 9.5, 1.2), l: [LENS[0] + 1, LENS[1] - 0.6, LENS[2] + 1.6], f: 50, cut: true, ap: 10, fd: 8.6 },
    { t: end(3), p: lensOf(0.62, 8.2, 0.4), l: [LENS[0] + 1.4, LENS[1] - 0.7, LENS[2] + 1.4], f: 48, ap: 10, fd: 7.6 },
    // S4 "Without paint, they look identical." (tower B drawn bare): long lens from far out, the sun behind the towers: two dark shapes in the glare
    { t: c(4), p: [-2.5, 2.4, 236], l: [0.5, 25, -98], f: 17.5, cut: true, ap: 6, fd: 330 },
    { t: end(4), p: [-1, 2.8, 230], l: [0.5, 26, -98], f: 16, ap: 6, fd: 325 },
    // S5 "So each one wears a pattern.": a fast swoop across the plain, past tower A to tower B, front-lit, the spiral huge
    { t: c(5), p: [-26, 7, -58], l: [-15, 22, -94], f: 58, cut: true, ap: 8, fd: 38 },
    { t: c(5) + 0.55, p: [-6, 11, -66], l: [12, 30, -102], f: 58, ap: 8, fd: 38 },
    { t: end(5), p: [2, 13, -70], l: [16, 34, -102], f: 56, ap: 8, fd: 35 },
    // S6 "One look, and a sailor knows exactly where he is.": behind the stern again; he grins and sculls for the striped tower
    { t: c(6), p: B(c(6), [0.95, 1.3, 5.1]), l: B(c(6), [-0.3, 1.4, -0.5]), f: 44, cut: true, ap: 12, fd: 3.7 },
    { t: DURATION, p: B(DURATION, [0.7, 1.2, 4.45]), l: B(DURATION, [-0.35, 1.55, -0.5]), f: 40, ap: 12, fd: 3 }
  ];
};
var KEYS = null;
var keys = () => KEYS ??= K();
var herm = (ks, t, get) => {
  if (t <= ks[0].t) return get(ks[0]);
  if (t >= ks[ks.length - 1].t) return get(ks[ks.length - 1]);
  let i = 0;
  while (i < ks.length - 2 && t > ks[i + 1].t) i++;
  const k0 = ks[i], k1 = ks[i + 1], h = k1.t - k0.t, u = (t - k0.t) / h;
  const d = (j) => {
    if (j <= 0 || j >= ks.length - 1) return 0;
    const a = (get(ks[j]) - get(ks[j - 1])) / (ks[j].t - ks[j - 1].t), b = (get(ks[j + 1]) - get(ks[j])) / (ks[j + 1].t - ks[j].t);
    return a * b <= 0 ? 0 : 2 * a * b / (a + b);
  };
  const m0 = d(i) * h, m1 = d(i + 1) * h, u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * get(k0) + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * get(k1) + (u3 - u2) * m1;
};
var shotOf = (t) => {
  const ks = keys();
  let a = 0;
  for (let i = 0; i < ks.length; i++) if (ks[i].cut && ks[i].t <= t) a = i;
  let b = ks.length;
  for (let i = a + 1; i < ks.length; i++) {
    if (ks[i].cut) {
      b = i;
      break;
    }
  }
  return ks.slice(a, b);
};
var camAt = (t) => {
  const ks = shotOf(t);
  const gg = (f) => herm(ks, t, f);
  const p = [gg((k) => k.p[0]), gg((k) => k.p[1]), gg((k) => k.p[2])];
  const l = [gg((k) => k.l[0]), gg((k) => k.l[1]), gg((k) => k.l[2])];
  const n = shotNo(t);
  if (n === 2 || n === 6) {
    const dy = boatAt(t).p[1] - herm(ks, t, (k) => boatAt(k.t).p[1]);
    p[1] += dy * 0.85;
    l[1] += dy;
  }
  const dist = Math.hypot(l[0] - p[0], l[1] - p[1], l[2] - p[2]);
  return { p, l, f: gg((k) => k.f), r: gg((k) => k.r ?? 0), ap: gg((k) => k.ap ?? 10), fd: gg((k) => k.fd ?? dist), near: ks[0].near ?? 0.05 };
};

// src/acting.ts
var MOOD = {
  deadpan: { eyes: "half", mouth: "line", brow: 0.05, headRot: 0.12, headDY: 2, look: 0 },
  intent: { eyes: "half", mouth: "line", brow: 0.5, headRot: 0.05, headDY: 3, look: 0.6 },
  puzzled: { eyes: "dot", mouth: "squiggle", brow: -0.45, headRot: 0.2, headDY: 4, look: 0 },
  grin: { eyes: "arc", mouth: "grin", brow: -0.3, headRot: -0.14, headDY: -3, look: 0 },
  smug: { eyes: "half", mouth: "smirk", brow: 0.25, headRot: -0.16, headDY: -2, look: 0.45 },
  bored: { eyes: "line", mouth: "line", brow: -0.1, headRot: 0.16, headDY: 3, look: 0 }
};
var face = (m, extra = {}) => ({ ...MOOD[m], ...extra });
var life = (t, ph, k = 1) => ({ __life: true, headDY: k * 1 * Math.sin(t * 2.1 + ph) });
var mix = (base, ...fs) => {
  const out = { ...base };
  const adds = [];
  for (const f of fs) {
    if (f.__life) {
      adds.push(f);
      continue;
    }
    for (const [k, v] of Object.entries(f)) out[k] = v;
  }
  for (const f of adds) for (const [k, v] of Object.entries(f)) if (k !== "__life") out[k] = (out[k] ?? 0) + v;
  return out;
};
var beats = (t, list) => {
  let cur = {};
  for (const [a, m, x] of list) if (t >= a) cur = face(m, x ?? {});
  return cur;
};
var ease = (x) => {
  const u = clamp(x);
  return u * u * (3 - 2 * u);
};
var act = (t, at, wind = 0.3, hit = 0.14) => t < at - wind ? 0 : t < at ? -0.18 * ease((t - (at - wind)) / wind) : -0.18 + 1.18 * (1 - (1 - clamp((t - at) / hit)) ** 3);
function nod(t, at, depth = 6) {
  const pulse = (offset, width) => Math.exp(-(((t - at - offset) / width) ** 2));
  return { __life: true, headDY: depth * (pulse(0.1, 0.09) - 0.42 * pulse(0.26, 0.13)) };
}

// src/cast.ts
var SCULL = (u) => ({ armR: lerp(0.95, 1.35, u), bendR: lerp(30, 12, u), armL: lerp(0.55, 0.75, u), bendL: 30, lean: lerp(0.04, 0.1, u) });
var scullU = (t) => {
  const c = t % 1.7 / 1.7;
  return c < 0.5 ? ease(c / 0.5) : 1 - ease((c - 0.5) / 0.5);
};
function castAt(t, _cam) {
  const n = shotNo(t);
  const out = [];
  const id = (s2) => s2 + n;
  const onBoat = (l) => boatPt(t, [l[0], FLOOR_Y, l[1]]);
  switch (n) {
    case 1: {
      out.push({ id: id("sailor"), pos: onBoat([0, 1.45]), facing: 1, deck: "boat", spec: mix(
        SAILOR,
        // he glances up at the towers on "height" (the face first, a one-frame change, then held)
        beats(t, [[0, "intent", { look: -0.3 }], [T.height, "intent", { look: -0.55, headRot: 0.14, headDY: -3 }]]),
        SCULL(scullU(t)),
        life(t, 0.3)
      ) });
      break;
    }
    case 2: {
      const sc = act(t, T.candy + 0.34, 0.3, 0.16);
      out.push({ id: id("sailor"), pos: onBoat([0.15, 1.4]), facing: 1, deck: "boat", spec: mix(
        SAILOR,
        beats(t, [[0, "deadpan", { look: -0.5, brow: 0.2 }], [T.candy, "puzzled", { look: -0.6 }]]),
        { armR: lerp(0.25, 2.75, sc), bendR: lerp(20, 95, sc), armL: 0.3 },
        life(t, 0.3),
        nod(t, T.candy, 8)
      ) });
      break;
    }
    case 3: {
      const w = t * 0.9 % 1, wipe = w < 0.5 ? ease(w / 0.5) : 1 - ease((w - 0.5) / 0.5);
      out.push({ id: id("keeper"), pos: keeperPos(), facing: 1, deck: "gallery", spec: mix(
        KEEPER,
        // bored at the glass, then a flat look out to sea on "noon"
        beats(t, [[0, "bored", { look: -0.6 }], [T.noon, "bored", { look: 0.5, headRot: -0.12 }]]),
        { propR: "towel", armR: lerp(1.9, 2.3, wipe), bendR: 40, armL: 0.3 },
        life(t, 1.1),
        nod(t, T.useless, 9)
      ) });
      break;
    }
    case 6: {
      const st = act(t, T.exactly, 0.32, 0.18);
      out.push({ id: id("sailor"), pos: onBoat([0, 1.5]), facing: 1, deck: "boat", spec: mix(
        SAILOR,
        beats(t, [[0, "intent", { look: -0.4 }], [T.knows, "grin", { look: -0.2 }]]),
        SCULL(st),
        life(t, 0.3),
        nod(t, T.knows, 8)
      ) });
      break;
    }
  }
  return out;
}
export {
  DURATION,
  FPS,
  camAt,
  castAt
};
