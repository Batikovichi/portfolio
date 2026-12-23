import { clamp, image, lerp, out, rng, seg, sheet, smooth, TAU, working, type Env, type Pt, type Scene } from "./kit";

/* The photo is 900 units wide and 1200 high; for landscape screens it is continued to the left by EXT units.
   The roof is its lower half. `dirt` and `shade` cover that half only. */
const EXT = 1100;
const RIDGE = 600;
/** End of the roofer's lance in photo units. */
const LANCE: Pt = [470, 652];
export const PAINT = "#1b5f47";
const COAT = "#2c9a6c";

type Drop = { x: number; y: number; vx: number; vy: number; t: number; s: number };

export class Roof implements Scene {
  panel = "#0b2f6b";
  private base!: HTMLImageElement;
  private dirtImg!: HTMLImageElement;
  private shadeImg!: HTMLImageElement;
  private ext = EXT;
  private ready = false;
  private s = 1;
  private x0 = 0;
  private y0 = 0;
  /** Layers in stage pixels times `q`, covering the roof half of the stage. */
  private q = 1;
  private top = 0;
  private dirt!: CanvasRenderingContext2D;
  private coat!: CanvasRenderingContext2D;
  private colour!: HTMLCanvasElement;
  private tmp = null as unknown as CanvasRenderingContext2D;
  private soft!: HTMLCanvasElement;
  private spray!: HTMLCanvasElement;
  private path: Pt[] = [];
  private washed = 0;
  private painted = 0;
  private born = 0;
  private last: Pt | null = null;
  private aim: Pt | null = null;
  private drops: Drop[] = [];
  private rand = rng(5);
  private hue = COAT;

  async load(wide: boolean) {
    const k = wide ? "d" : "m";
    [this.base, this.dirtImg, this.shadeImg] = await Promise.all(["roof", "dirt", "shade"].map((n) => image(`/house/${n}-${k}.webp`)));
    this.ext = wide ? EXT : 0;
    this.ready = true;
  }

  /** The same numbers are used by `.film-poster` in tile.css, so the poster and the canvas match. */
  size(e: Env) {
    if (!this.ready) return;
    if (e.wide) {
      this.s = Math.max(e.W / 2000, e.H / 1200);
      this.x0 = e.W - 2000 * this.s;
      this.y0 = e.H * 0.07;
    } else {
      this.s = e.W / 630;
      this.x0 = -90 * this.s;
      this.y0 = Math.max(e.S * 0.55, 216 + e.W * 0.3556) - RIDGE * this.s; // keeps the man's head below the words; same in tile.css
    }
    this.top = this.y0 + RIDGE * this.s;
    const h = e.H - this.top;
    this.q = Math.min(1, 1500 / e.W) * Math.min(e.dpr, 1.25);
    const w = e.W * this.q;
    const hh = h * this.q;
    this.dirt = sheet(w, hh)[1];
    this.coat = sheet(w, hh)[1];
    this.mix(w, hh);
    this.tmp = sheet(360, 360)[1];
    this.soft = this.stamp(0.62);
    this.spray = this.stamp(0.3);

    // Up and down the visible roof in columns, right to left.
    this.path = [];
    const step = (e.wide ? 104 : 88) * this.s;
    const n = Math.ceil(e.W / step) + 1;
    const lo = this.top + 78 * this.s;
    const hi = Math.min(e.H, this.y0 + 1190 * this.s);
    const per = Math.max(5, Math.ceil((hi - lo) / (46 * this.s)));
    for (let i = 0; i <= n; i++)
      for (let j = 0; j < per; j++) {
        const f = j / per;
        this.path.push([e.W + step * 0.3 - (i + smooth(clamp(f * 4 - 3))) * step, i % 2 ? lerp(hi, lo, f) : lerp(lo, hi, f)]);
      }
    this.reset();
  }

  private place(k: CanvasRenderingContext2D, img: HTMLImageElement) {
    const f = this.s * this.q;
    k.drawImage(img, this.x0 * this.q, 0, img.naturalWidth * f, img.naturalHeight * f);
  }

  /** The roof in the chosen colour, ready to be sprayed on. */
  private mix(w: number, h: number) {
    const [colour, k] = sheet(w, h);
    this.place(k, this.shadeImg);
    k.globalCompositeOperation = "multiply";
    k.fillStyle = this.hue;
    k.fillRect(0, 0, w, h);
    k.globalCompositeOperation = "destination-in";
    this.place(k, this.shadeImg);
    this.colour = colour;
  }

  /** Another coat may go over the first one. */
  again() {
    this.painted = 0;
  }

  tint(hex: string) {
    this.hue = hex;
    this.again();
    if (this.coat) this.mix(this.coat.canvas.width, this.coat.canvas.height);
  }

  private stamp(solid: number) {
    const [cv, k] = sheet(128, 128);
    const g = k.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "#000");
    g.addColorStop(solid, "#000");
    g.addColorStop(1, "transparent");
    k.fillStyle = g;
    k.fillRect(0, 0, 128, 128);
    return cv;
  }

  private reset() {
    const { canvas } = this.dirt;
    this.dirt.clearRect(0, 0, canvas.width, canvas.height);
    this.place(this.dirt, this.dirtImg);
    this.coat.clearRect(0, 0, canvas.width, canvas.height);
    this.washed = this.painted = 0;
  }

  private radius(y: number) {
    return (74 + 40 * clamp((y - this.top) / (600 * this.s))) * this.s;
  }

  private wash([x, y]: Pt) {
    const r = this.radius(y) * 1.12 * this.q;
    const k = this.dirt;
    k.globalCompositeOperation = "destination-out";
    k.globalAlpha = 0.85;
    k.drawImage(this.soft, x * this.q - r, (y - this.top) * this.q - r, r * 2, r * 2);
    k.globalAlpha = 1;
    k.globalCompositeOperation = "source-over";
  }

  private paint([x, y]: Pt) {
    const r = this.radius(y) * 1.2 * this.q;
    const d = Math.min(360, Math.ceil(r * 2));
    const x0 = Math.round(x * this.q - d / 2);
    const y0 = Math.round((y - this.top) * this.q - d / 2);
    const t = this.tmp;
    t.globalCompositeOperation = "copy";
    t.drawImage(this.spray, 0, 0, d, d);
    t.globalCompositeOperation = "source-in";
    t.drawImage(this.colour, -x0, -y0);
    this.coat.globalAlpha = 0.8;
    this.coat.drawImage(t.canvas, 0, 0, d, d, x0, y0, d, d);
    this.coat.globalAlpha = 1;
  }

  busy(p: number) {
    return p < 0.02 && this.ready && performance.now() - this.born < 4200;
  }

  draw(e: Env, p: number, on: boolean) {
    const { c, W, H } = e;
    c.fillStyle = this.panel;
    c.fillRect(0, 0, W, H);
    if (!this.ready || !this.dirt) return;
    if (!this.born) this.born = e.now;
    const n = this.path.length;

    // On arrival the roofer washes a strip by himself; scrolling does the rest.
    const intro = out((e.now - this.born - 300) / 3600) * 0.36;
    const wantWash = Math.round(Math.max(intro, seg(p, 0, 0.44)) * n);
    const wantPaint = Math.round(seg(p, 0.5, 0.95) * n);
    if (wantWash < this.washed - 3 || wantPaint < this.painted - 3) this.reset();
    for (; this.washed < wantWash; this.washed++) this.wash(this.path[this.washed]);
    for (; this.painted < wantPaint; this.painted++) this.paint(this.path[n - 1 - this.painted]);

    const painting = p > 0.47;
    let goal: Pt | null = null;
    if (on && working(e) && e.hand.y > this.top + 30 * this.s) {
      goal = [e.hand.x, e.hand.y];
      const from = this.last ?? goal;
      const m = Math.min(26, Math.ceil(Math.hypot(goal[0] - from[0], goal[1] - from[1]) / (this.radius(goal[1]) * 0.35)) || 1);
      for (let i = 1; i <= m; i++) {
        const at: Pt = [lerp(from[0], goal[0], i / m), lerp(from[1], goal[1], i / m)];
        if (painting) this.paint(at);
        else this.wash(at);
      }
      this.last = goal;
    } else {
      this.last = null;
      if (painting && this.painted > 0 && this.painted < n) goal = this.path[n - 1 - this.painted];
      else if (!painting && this.washed > 0 && this.washed < n && (p > 0.01 || e.now - this.born < 3900)) goal = this.path[this.washed];
    }

    // Sky above the photo: its first row, stretched.
    const iw = this.base.naturalWidth;
    if (this.y0 > 0) c.drawImage(this.base, 0, 0, iw, 2, this.x0, 0, iw * this.s, this.y0 + 1);
    c.drawImage(this.base, this.x0, this.y0, iw * this.s, 1200 * this.s);
    c.drawImage(this.dirt.canvas, 0, this.top, W, H - this.top);
    c.drawImage(this.coat.canvas, 0, this.top, W, H - this.top);
    this.jet(e, goal, painting);
  }

  private jet(e: Env, goal: Pt | null, painting: boolean) {
    const { c } = e;
    const s = this.s;
    const from: Pt = [this.x0 + (LANCE[0] + this.ext) * s, this.y0 + LANCE[1] * s];
    if (goal) {
      const k = this.aim ? 1 - Math.exp(-e.dt * 16) : 1;
      this.aim = this.aim ? [lerp(this.aim[0], goal[0], k), lerp(this.aim[1], goal[1], k)] : goal;
      const [x, y] = this.aim;
      const r = this.radius(y);
      const a = Math.atan2(y - from[1], x - from[0]);
      const nx = -Math.sin(a);
      const ny = Math.cos(a);
      const len = Math.hypot(x - from[0], y - from[1]);
      const mx = (from[0] + x) / 2;
      const my = (from[1] + y) / 2 - Math.min(90 * s, len * 0.14);
      const wide = r * 0.72;
      const col = painting ? [1, 3, 5].map((i) => parseInt(this.hue.slice(i, i + 2), 16)).join() : "255,255,255";
      const layers = [[1, 0.34], [0.62, 0.34], [0.26, 0.6]];
      for (const [w, alpha] of layers) {
        const g = c.createLinearGradient(from[0], from[1], x, y);
        g.addColorStop(0, `rgba(${col},${Math.min(1, alpha * 1.7)})`);
        g.addColorStop(1, `rgba(${col},${alpha * 0.45})`);
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(from[0] - nx * 2 * w, from[1] - ny * 2 * w);
        c.quadraticCurveTo(mx - nx * wide * 0.36 * w, my - ny * wide * 0.36 * w, x - nx * wide * w, y - ny * wide * w);
        c.quadraticCurveTo(x + Math.cos(a) * r * 0.4, y + Math.sin(a) * r * 0.4, x + nx * wide * w, y + ny * wide * w);
        c.quadraticCurveTo(mx + nx * wide * 0.36 * w, my + ny * wide * 0.36 * w, from[0] + nx * 2 * w, from[1] + ny * 2 * w);
        c.fill();
      }
      for (let i = 0; i < 4 && this.drops.length < 110; i++) {
        const b = this.rand() * TAU;
        const v = (60 + this.rand() * 210) * s;
        this.drops.push({ x: x + Math.cos(b) * r * 0.5, y: y + Math.sin(b) * r * 0.35, vx: Math.cos(b) * v, vy: Math.sin(b) * v - 110 * s, t: 1, s: (1.6 + this.rand() * 3.4) * s });
      }
    } else this.aim = null;
    c.fillStyle = painting ? this.hue : "#fff";
    this.drops = this.drops.filter((d) => (d.t -= e.dt * 1.9) > 0);
    for (const d of this.drops) {
      d.x += d.vx * e.dt;
      d.y += d.vy * e.dt;
      d.vy += 560 * s * e.dt;
      c.globalAlpha = smooth(d.t) * 0.9;
      c.fillRect(d.x, d.y, d.s, d.s * 1.6);
    }
    c.globalAlpha = 1;
  }

  get alive() {
    return this.drops.length > 0;
  }
}
