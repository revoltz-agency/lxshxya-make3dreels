/**
 * Reusable flat-paint character expression & acting preset library
 * wrapping the repository's locked drawChar system (original presets only).
 */
export type ExpressionName =
  | "neutral"
  | "curious"
  | "explain"
  | "shock"
  | "warn"
  | "proud"
  | "wave"
  | "dig"
  | "inspect";

export function getExpressionPose(
  name: ExpressionName,
  t = 0,
): Record<string, unknown> {
  const w = Math.sin(t * 3.2);
  const b = Math.sin(t * 6.0);
  switch (name) {
    case "curious":
      return {
        eyes: "dot",
        mouth: "o",
        brow: -0.35,
        headRot: 0.14 + 0.03 * w,
        armR: 1.55,
        bendR: 88,
        armL: 0.35,
        look: 0.65,
      };
    case "explain":
      return {
        eyes: "dot",
        mouth: "smile",
        armR: 1.45 + 0.18 * w,
        bendR: 35,
        armL: 0.72 - 0.14 * w,
        bendL: 42,
        headRot: 0.05 * w,
        look: 0.45,
      };
    case "shock":
      return {
        eyes: "ring",
        mouth: "o",
        brow: -0.55,
        armR: 2.25,
        armL: 2.1,
        lean: -0.14,
        headDY: -4,
      };
    case "warn":
      return {
        eyes: "half",
        mouth: "line",
        brow: 0.35,
        armR: 1.9 + 0.12 * b,
        bendR: 18,
        armL: 0.4,
        look: 0.0,
      };
    case "proud":
      return {
        eyes: "arc",
        mouth: "grin",
        armR: 0.55,
        armL: 0.55,
        lean: -0.06,
        headDY: -3,
      };
    case "wave":
      return {
        eyes: "arc",
        mouth: "smile",
        armR: 2.35 + 0.32 * Math.sin(t * 7.5),
        bendR: 42,
        armL: 0.35,
      };
    case "dig":
      return {
        eyes: "dot",
        mouth: "line",
        brow: 0.2,
        armR: 0.85 + Math.max(0, Math.sin(t * 5)) * 1.4,
        bendR: 32,
        armL: 0.55,
        lean: 0.12,
        propR: "hammer",
        handFront: true,
        look: 0.85,
      };
    case "inspect":
      return {
        eyes: "dot",
        mouth: "smirk",
        armR: 1.4 + 0.1 * w,
        armL: 0.45,
        headRot: 0.06,
        propR: "wrench",
        handFront: true,
        look: 0.75,
      };
    default:
      return {
        eyes: "dot",
        mouth: "smile",
        armR: 0.45 + 0.08 * w,
        armL: 0.45 - 0.08 * w,
      };
  }
}
