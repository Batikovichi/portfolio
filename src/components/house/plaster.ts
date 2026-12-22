import { clamp, cover, image, lerp, sheet, smooth, TAU, working, type Env, type Pt, type Scene } from "./kit";

const N = 6;
const BASE = "#0e0a11";

export class Plaster implements Scene {
  panel = "#17111c";
  private flat!: HTMLImageElement;
  private sides: HTMLImageElement[] = [];
  private L: HTMLCanvasElement[] = [];
  private B!: HTMLCanvasElement;
  private masks: HTMLCanvasElement[] = [];
  private glow!: HTMLCanvasElement;
  private out!: CanvasRenderingContext2D;
  private tmp!: CanvasRenderingContext2D;
  private lamp: Pt | null = null;
  private moving = false;
  private ready = false;

  async load() {
    [this.flat, ...this.sides] = await Promise.all(["plaster", ...Array.from({ length: N }, (_, i) => `plaster-${i}`)].map((n) => image(`/house/${n}.webp`)));
    // One soft wedge of light per direction; together they add up to a full circle.
    const S = 256;
    const mask = (alpha: (dx: number, dy: number, r: number) => number) => {
      const [cv, k] = sheet(S, S);
      const d = k.createImageData(S, S);
      for (let y = 0, j = 3; y < S; y++)
        for (let x = 0; x < S; x++, j += 4) {
          const dx = ((x + 0.5) / S) * 2 - 1;
          const dy = ((y + 0.5) / S) * 2 - 1;
          d.data[j] = 255 * clamp(alpha(dx, dy, Math.hypot(dx, dy)));
        }
      k.putImageData(d, 0, 0);
      return cv;
    };
    const fall = (r: number) => (1 / (1 + (r / 0.46) ** 2)) * (1 - smooth(clamp((r - 0.62) / 0.38)));
    this.masks = Array.from({ length: N }, (_, i) =>
      mask((dx, dy, r) => {
        let d = Math.abs(Math.atan2(dy, -dx) - (TAU * i) / N) % TAU;
        if (d > Math.PI) d = TAU - d;
        const m = r / (r + 0.05);
        return fall(r) * (Math.max(0, 1 - d / (TAU / N)) * m + (1 - m) / N);
      }),
    );
    this.glow = mask((_x, _y, r) => clamp(1 - r) ** 2.4);
    this.ready = true;
  }

  size(e: Env) {
    if (!this.ready) return;
    const k = Math.min(1, 720 / e.win.w) * Math.min(e.dpr, 1.5);
    const w = Math.round(e.win.w * Math.min(k, 720 / e.win.w));
    const h = Math.round((w * e.win.h) / e.win.w);
    const f = cover({ x: 0, y: 0, w, h }, 562, 1200, 0.5, 0.4);
    const fit = (i: HTMLImageElement) => {
      const [cv, c] = sheet(w, h);
      c.imageSmoothingQuality = "high";
      c.drawImage(i, f.x, f.y, 562 * f.s, 1200 * f.s);
      return cv;
    };
    this.L = this.sides.map(fit);
    this.B = fit(this.flat);
    this.out = sheet(w, h)[1];
    this.tmp = sheet(w, h)[1];
  }

  busy() {
    return this.moving;
  }

  draw(e: Env, p: number, on: boolean) {
    const { c, win } = e;
    c.fillStyle = this.panel;
    c.fillRect(0, 0, e.W, e.H);
    if (!this.ready || !this.out) return;
    const auto: Pt = [0.5 + 0.44 * Math.cos(0.5 + p * 5.6), 0.44 + 0.34 * Math.sin(0.9 + p * 5.6)];
    const hand = on && working(e, 1800) && e.hand.x > win.x && e.hand.y < win.y + win.h;
    const goal: Pt = hand ? [(e.hand.x - win.x) / win.w, (e.hand.y - win.y) / win.h] : auto;
    if (!this.lamp) this.lamp = goal;
    const k = 1 - Math.exp(-e.dt * 11);
    this.lamp = [lerp(this.lamp[0], goal[0], k), lerp(this.lamp[1], goal[1], k)];
    this.moving = Math.abs(goal[0] - this.lamp[0]) + Math.abs(goal[1] - this.lamp[1]) > 0.002;

    const { width: w, height: h } = this.out.canvas;
    const px = this.lamp[0] * w;
    const py = this.lamp[1] * h;
    const R = Math.max(w, h) * 0.95;
    const o = this.out;
    const t = this.tmp;
    o.globalCompositeOperation = "source-over";
    o.globalAlpha = 1;
    o.fillStyle = BASE;
    o.fillRect(0, 0, w, h);
    o.globalAlpha = 0.24;
    o.drawImage(this.B, 0, 0);
    o.globalCompositeOperation = "lighter";
    for (let i = 0; i <= N; i++) {
      const last = i === N;
      const r = last ? R * 0.6 : R;
      t.globalCompositeOperation = "copy";
      t.drawImage(last ? this.glow : this.masks[i], px - r, py - r, r * 2, r * 2);
      t.globalCompositeOperation = "source-in";
      t.drawImage(last ? this.B : this.L[i], 0, 0);
      o.globalAlpha = last ? 0.8 : 1;
      o.drawImage(t.canvas, 0, 0);
    }
    c.drawImage(o.canvas, win.x, win.y, win.w, win.h);

    // The lamp itself, and its glow on the plain wall next to the photo.
    const x = win.x + this.lamp[0] * win.w;
    const y = win.y + this.lamp[1] * win.h;
    const far = Math.max(e.W, e.H) * 0.62;
    const g = c.createRadialGradient(x, y, 0, x, y, far);
    g.addColorStop(0, "rgba(255,214,150,.3)");
    g.addColorStop(0.35, "rgba(255,190,120,.1)");
    g.addColorStop(1, "rgba(255,190,120,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, e.W, e.H);
    const r = e.wide ? 17 : 12;
    c.save();
    c.shadowColor = "#ffcf86";
    c.shadowBlur = r * 3;
    c.fillStyle = "#fff4dc";
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    c.fill();
    c.fill();
    c.restore();
  }
}
