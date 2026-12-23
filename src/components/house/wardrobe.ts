import { clamp, image, lerp, leaf, Spring, type Env, type Fit, type Rect, type Scene } from "./kit";

/* Units of the closed photo: 1025 × 1042, the wardrobe front starts at 110, 20 and measures 860 × 960. */
const FX = 110;
const FY = 20;
const K = 1.25;
const EYE = { x: 936, y: 476, far: 832 };
/** One shelf compartment, in front units: the camera leaves through it. */
export const NICHE: Rect = { x: 247, y: 286, w: 151, h: 136 };

type Part = Rect & { side: "l" | "r" | "d"; max: number; at: number; skin?: string };
const PARTS: Part[] = [
  { x: 238, y: 0, w: 172, h: 690, side: "l", max: 95, at: 0.08, skin: "2" },
  { x: 410, y: 0, w: 180, h: 690, side: "r", max: 101, at: 0.17 },
  { x: 0, y: 0, w: 238, h: 690, side: "l", max: 83, at: 0.3, skin: "1" },
  { x: 590, y: 0, w: 270, h: 690, side: "r", max: 93, at: 0.42 },
  { x: 238, y: 700, w: 352, h: 90, side: "d", max: 190, at: 0.54 },
  { x: 238, y: 790, w: 352, h: 87, side: "d", max: 190, at: 0.6 },
  { x: 238, y: 877, w: 352, h: 83, side: "d", max: 190, at: 0.66 },
];

export class Wardrobe implements Scene {
  panel = "#d9c3a6";
  private closed!: HTMLImageElement;
  private inside!: HTMLImageElement;
  private skins: Record<string, HTMLImageElement> = {};
  private springs = PARTS.map(() => new Spring(0, 0, 30, 9));
  private own: (boolean | null)[] = PARTS.map(() => null);
  private moving = false;
  private ready = false;

  async load() {
    const [closed, inside, one, two] = await Promise.all(
      ["wardrobe-closed", "wardrobe-inside", "wardrobe-door-1", "wardrobe-door-2"].map((n) => image(`/house/${n}.webp`)),
    );
    this.closed = closed;
    this.inside = inside;
    this.skins = { "1": one, "2": two };
    this.ready = true;
  }

  /** Normal view: the whole wardrobe in the window. */
  home(e: Env): Fit {
    const { win } = e;
    const s = Math.max(win.w / 1025, win.h / 1042, e.wide ? 0 : win.w / 940);
    return { s, x: win.x + (win.w - 1025 * s) * (e.wide ? 0.42 : 0.52), y: win.y + (win.h - 1042 * s) * 0.42 };
  }

  /** Close view: two doors fill the stage and their gap is in the middle. */
  near(e: Env): Fit {
    const s = Math.max(e.W / 340, e.H / 640);
    return { s, x: e.W / 2 - (FX + 410) * s, y: e.H / 2 - (FY + 350) * s };
  }

  /** The two doors that close over the previous scene, as parts of the photo. */
  halves(e: Env) {
    const f = this.near(e);
    const part = (x: number): Rect => ({ x: ((x - f.x) / f.s) * K, y: (-f.y / f.s) * K, w: (e.W / 2 / f.s) * K, h: (e.H / f.s) * K });
    return { img: this.closed, l: part(0), r: part(e.W / 2) };
  }

  get loaded() {
    return this.ready;
  }

  /** Drops what the visitor switched by hand, so that a button can move everything. */
  forget() {
    this.own.fill(null);
  }

  busy() {
    return this.moving;
  }

  draw(e: Env, p: number, on: boolean) {
    this.shot(e, p, on, this.home(e), e.win);
  }

  shot(e: Env, p: number, on: boolean, f: Fit, win: Rect) {
    const { c } = e;
    c.fillStyle = this.panel;
    c.fillRect(0, 0, e.W, e.H);
    if (!this.ready) return;
    this.moving = false;
    PARTS.forEach((d, i) => {
      const auto = p > d.at;
      if (this.own[i] === auto || (!on && p < 0.02)) this.own[i] = null;
      this.springs[i].goal = (this.own[i] ?? auto) ? 1 : 0;
      if (this.springs[i].step(e.dt)) this.moving = true;
    });

    c.save();
    c.beginPath();
    c.rect(win.x, win.y, win.w, win.h);
    c.clip();
    c.drawImage(this.closed, f.x, f.y, 1025 * f.s, 1042 * f.s);
    c.translate(f.x + FX * f.s, f.y + FY * f.s);
    c.scale(f.s, f.s);

    PARTS.forEach((d, i) => {
      const t = clamp(this.springs[i].t);
      if (t < 0.004) return;
      c.drawImage(this.inside, d.x * K, d.y * K, d.w * K, d.h * K, d.x, d.y, d.w, d.h);
      c.fillStyle = `rgba(23,18,13,${0.62 * (1 - t)})`;
      c.fillRect(d.x, d.y, d.w, d.h);
    });
    PARTS.forEach((d, i) => {
      const t = this.springs[i].t;
      if (t < 0.004) return;
      const src: Rect = { x: (FX + d.x) * K, y: (FY + d.y) * K, w: d.w * K, h: d.h * K };
      const eye = { x: EYE.x - FX, y: EYE.y - FY };
      if (d.side === "d") {
        const k = EYE.far / (EYE.far - d.max * t);
        c.globalAlpha = clamp((1 - t) * 2.2);
        c.drawImage(this.closed, src.x, src.y, src.w, src.h, eye.x + (d.x - eye.x) * k, eye.y + (d.y - eye.y) * k, d.w * k, d.h * k);
        c.globalAlpha = 1;
        return;
      }
      const a = ((d.max * Math.PI) / 180) * t;
      // Seen from the eye point, past this angle the inner face turns to us.
      const hinge = d.side === "l" ? d.x : d.x + d.w;
      const dir = d.side === "l" ? 1 : -1;
      const k = EYE.far / (EYE.far - d.w * Math.sin(a));
      const free = eye.x + (hinge + dir * d.w * Math.cos(a) - eye.x) * k;
      const front = (free - hinge) * dir > 0;
      const skin = d.skin ? this.skins[d.skin] : null;
      const dark = 0.1 + 0.32 * Math.sin(a);
      if (front || !skin) leaf(c, this.closed, src, d, d.side, a, [eye.x, eye.y], EYE.far, dark);
      else leaf(c, skin, { x: 0, y: 0, w: skin.naturalWidth, h: skin.naturalHeight }, d, d.side, a, [eye.x, eye.y], EYE.far, dark * 0.5);
    });
    c.restore();
  }

  /** Where the niche is on the stage in the normal view. */
  niche(e: Env): Rect {
    const f = this.home(e);
    return { x: f.x + (FX + NICHE.x) * f.s, y: f.y + (FY + NICHE.y) * f.s, w: NICHE.w * f.s, h: NICHE.h * f.s };
  }

  tap(x: number, y: number, e: Env) {
    const f = this.home(e);
    const u = (x - f.x) / f.s - FX;
    const v = (y - f.y) / f.s - FY;
    const i = PARTS.findIndex((d) => u >= d.x && u < d.x + d.w && v >= d.y && v < d.y + d.h);
    if (i < 0) return false;
    this.own[i] = !(this.springs[i].goal > 0.5);
    return true;
  }
}

export const between = (a: Fit, b: Fit, t: number): Fit => {
  // Scale changes evenly to the eye when its logarithm does.
  const s = a.s * (b.s / a.s) ** t;
  const k = Math.abs(b.s - a.s) < 1e-6 ? t : (s - a.s) / (b.s - a.s);
  return { s, x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) };
};
