/* Shared drawing helpers for the house film. Plain Canvas 2D, no library. */

export type Rect = { x: number; y: number; w: number; h: number };
export type Pt = [number, number];
export type Fit = { s: number; x: number; y: number };

/** The visitor's finger or mouse, in stage pixels. `at` is when it last moved. */
export type Hand = { x: number; y: number; inside: boolean; down: boolean; mouse: boolean; at: number };

export type Env = {
  c: CanvasRenderingContext2D;
  W: number;
  H: number;
  /** Height that is visible even when the phone browser shows its bars. */
  S: number;
  dpr: number;
  /** Landscape layout: text column on the left, picture on the right. Otherwise the picture sits between two bands of text. */
  wide: boolean;
  /** Where the photo goes. */
  win: Rect;
  now: number;
  dt: number;
  hand: Hand;
};

export interface Scene {
  /** Colour around the photo; the headline and the caption plate use it too. */
  panel: string;
  load(wide: boolean): Promise<unknown>;
  size?(e: Env): void;
  /** Draws the whole stage. `p` runs 0..1 while the scene is held; `on` is false while it is only passing by. */
  draw(e: Env, p: number, on: boolean): void;
  tap?(x: number, y: number, e: Env): boolean;
  /** Keeps the frame loop awake although nothing scrolls. */
  busy?(p: number): boolean;
}

export const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export const out = (t: number) => 1 - (1 - clamp(t)) ** 3;
export const TAU = Math.PI * 2;

/** Seeded random, so that a scene looks the same every time. */
export function rng(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const image = (src: string) =>
  new Promise<HTMLImageElement>((ok, no) => {
    const i = new Image();
    i.decoding = "async";
    i.onload = () => i.decode().then(() => ok(i), () => ok(i));
    i.onerror = no;
    i.src = src;
  });

export function sheet(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const cv = document.createElement("canvas");
  cv.width = Math.max(1, Math.round(w));
  cv.height = Math.max(1, Math.round(h));
  return [cv, cv.getContext("2d")!];
}

/** Like `object-fit: cover` with a focus point: photo units → stage pixels. */
export function cover(r: Rect, iw: number, ih: number, fx = 0.5, fy = 0.5): Fit {
  const s = Math.max(r.w / iw, r.h / ih);
  return { s, x: r.x + (r.w - iw * s) * fx, y: r.y + (r.h - ih * s) * fy };
}

export function trace(c: CanvasRenderingContext2D | Path2D, pts: readonly (readonly [number, number])[]) {
  pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
  c.closePath();
}

/** A value that springs to its goal: doors, breakers, lamps. Returns true while it is still moving. */
export class Spring {
  v = 0;
  constructor(public t = 0, public goal = 0, private k = 46, private damp = 11.5) {}
  step(dt: number) {
    const d = Math.min(0.032, dt);
    this.v += ((this.goal - this.t) * this.k - this.v * this.damp) * d;
    this.t += this.v * d;
    if (Math.abs(this.goal - this.t) < 0.001 && Math.abs(this.v) < 0.01) {
      this.t = this.goal;
      this.v = 0;
      return false;
    }
    return true;
  }
}

/** The hand counts as working for a moment after it stops, so that a scene can fall back to its own show. */
export const working = (e: Env, ms = 1400) => e.hand.at > 0 && (e.hand.down || e.now - e.hand.at < ms);

/** Unit square → quadrilateral (top left, top right, bottom right, bottom left) and back. */
export function homography([[x0, y0], [x1, y1], [x2, y2], [x3, y3]]: readonly [Pt, Pt, Pt, Pt]) {
  const a = x1 - x2, b = x3 - x2, c = x0 - x1 + x2 - x3;
  const d = y1 - y2, e = y3 - y2, f = y0 - y1 + y2 - y3;
  const D = a * e - b * d;
  const g = (c * e - b * f) / D;
  const h = (a * f - c * d) / D;
  const M = [x1 - x0 + g * x1, x3 - x0 + h * x3, x0, y1 - y0 + g * y1, y3 - y0 + h * y3, y0, g, h, 1];
  const [m0, m1, m2, m3, m4, m5, m6, m7, m8] = M;
  const I = [m4 * m8 - m5 * m7, m2 * m7 - m1 * m8, m1 * m5 - m2 * m4, m5 * m6 - m3 * m8, m0 * m8 - m2 * m6, m2 * m3 - m0 * m5, m3 * m7 - m4 * m6, m1 * m6 - m0 * m7, m0 * m4 - m1 * m3];
  const run = (N: number[], x: number, y: number): Pt => {
    const w = N[6] * x + N[7] * y + N[8];
    return [(N[0] * x + N[1] * y + N[2]) / w, (N[3] * x + N[4] * y + N[5]) / w];
  };
  return { to: (u: number, v: number) => run(M, u, v), from: (x: number, y: number) => run(I, x, y) };
}

/**
 * A flat panel turning on a vertical hinge, drawn in thin slices because Canvas 2D has no perspective.
 * `src` is the part of `img` on the panel's face, `box` the closed panel in stage pixels,
 * `eye` the vanishing point and `far` the distance to it. The free edge swings towards the viewer.
 */
export function leaf(
  c: CanvasRenderingContext2D,
  img: CanvasImageSource,
  src: Rect,
  box: Rect,
  hinge: "l" | "r",
  angle: number,
  eye: Pt,
  far: number,
  shade = 0,
) {
  // Narrow enough on the screen for the slanted edges to look straight.
  const m = c.getTransform();
  const n = Math.max(8, Math.min(96, Math.round((box.w * Math.hypot(m.a, m.b)) / 9)));
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const at = (t: number) => {
    const d = box.w * t;
    const k = far / Math.max(far * 0.12, far - d * sin);
    const x = hinge === "l" ? box.x + d * cos : box.x + box.w - d * cos;
    return { x: eye[0] + (x - eye[0]) * k, y0: eye[1] + (box.y - eye[1]) * k, y1: eye[1] + (box.y + box.h - eye[1]) * k };
  };
  let a = at(0);
  for (let i = 0; i < n; i++) {
    const b = at((i + 1) / n);
    const u = hinge === "l" ? i / n : 1 - (i + 1) / n;
    const x = Math.min(a.x, b.x);
    const w = Math.abs(b.x - a.x);
    if (w > 0.02) {
      const y = (a.y0 + b.y0) / 2;
      const h = (a.y1 + b.y1 - a.y0 - b.y0) / 2;
      const turned = hinge === "l" ? b.x < a.x : b.x > a.x;
      if (turned) {
        // The inner face: the free edge has passed the hinge, so every strip is mirrored.
        c.save();
        c.translate(x + w, 0);
        c.scale(-1, 1);
        c.drawImage(img, src.x + src.w * u, src.y, src.w / n, src.h, -0.4, y, w + 0.8, h);
        c.restore();
      } else c.drawImage(img, src.x + src.w * u, src.y, src.w / n, src.h, x - 0.4, y, w + 0.8, h);
    }
    a = b;
  }
  if (shade > 0.01) {
    const p = at(0);
    const q = at(1);
    c.fillStyle = `rgba(18,12,7,${shade})`;
    c.beginPath();
    trace(c, [[p.x, p.y0], [q.x, q.y0], [q.x, q.y1], [p.x, p.y1]]);
    c.fill();
  }
}
