import { clamp, cover, image, inOut, lerp, out, seg, sheet, trace, working, type Env, type Fit, type Pt, type Scene } from "./kit";
import { PAINT } from "./roof";

/* Photo units: 720 × 960, the pictures are 1.5 times larger. */
const CX = 284.3;
const topY = (x: number) => (x < CX ? lerp(305, 390, x / CX) : x < 679 ? lerp(389.5, 365.5, (x - CX) / (679 - CX)) : lerp(365.5, 298, (x - 679) / 41));
const botY = (x: number) => (x < CX ? lerp(882, 697, x / CX) : x < 679 ? lerp(698, 743, (x - CX) / (679 - CX)) : lerp(743, 876, (x - 679) / 41));
const M = [286.04933, -285, 285, -74.60817, -234.80388, 712, -0.16022157, -0.47445361, 1];
const floor = (u: number, v: number): Pt => {
  const w = M[6] * u + M[7] * v + M[8];
  return [(M[0] * u + M[1] * v + M[2]) / w, (M[3] * u + M[4] * v + M[5]) / w];
};
const ENDS = [[0.42, 0.9], [0.24, 0.72], [0.36, 0.68], [0.52, 0.95], [0.3, 0.68], [0.12, 0.55, 0.91], [0.4, 0.82], [0.22, 0.66], [0.5, 0.9], [0.34, 0.91], [0.16, 0.6], [0.44, 0.8], [0.3, 0.68], [0.54], [0.2, 0.6], [0.42], [0.28, 0.66]];
const PASSES = 3;

type Board = { path: Path2D; dir: Pt };

export class Room implements Scene {
  panel = PAINT;
  private base!: HTMLImageElement;
  private wood!: HTMLImageElement;
  private green!: HTMLCanvasElement;
  private mine!: CanvasRenderingContext2D;
  private boards: Board[] = [];
  private roller: Pt = [0, 380];
  private last: number | null = null;
  private ready = false;

  async load() {
    const [base, a, b, wood] = await Promise.all(["room", "room-a", "room-b", "room-floor"].map((n) => image(`/house/${n}.webp`)));
    this.base = base;
    this.wood = wood;
    const [cv, k] = sheet(1080, 1440);
    k.drawImage(a, 0, 0);
    k.drawImage(b, 0, 0);
    k.globalCompositeOperation = "multiply";
    k.fillStyle = "#1f6b50";
    k.fillRect(0, 0, 1080, 1440);
    k.globalCompositeOperation = "destination-in";
    const [both, m] = sheet(1080, 1440);
    m.drawImage(a, 0, 0);
    m.drawImage(b, 0, 0);
    k.drawImage(both, 0, 0);
    this.green = cv;
    this.mine = sheet(720, 960)[1];
    for (let k0 = 0; k0 < 17; k0++) {
      const u0 = k0 ? 0.05 + 0.0625 * (k0 - 1) : -0.02;
      const u1 = k0 === 16 ? 1.03 : 0.05 + 0.0625 * k0;
      const vs = [-0.02, ...ENDS[k0], 1.16];
      for (let i = 0; i < vs.length - 1; i++) {
        const q: Pt[] = [floor(u0, vs[i]), floor(u1, vs[i]), floor(u1, vs[i + 1]), floor(u0, vs[i + 1])];
        if (Math.min(...q.map((r) => r[1])) > 965) continue;
        const path = new Path2D();
        trace(path, q);
        const a0 = floor((u0 + u1) / 2, (vs[i] + vs[i + 1]) / 2);
        const b0 = floor((u0 + u1) / 2, vs[i + 1]);
        const l = Math.hypot(b0[0] - a0[0], b0[1] - a0[1]) || 1;
        this.boards.push({ path, dir: [(b0[0] - a0[0]) / l, (b0[1] - a0[1]) / l] });
      }
    }
    this.ready = true;
  }

  fit(e: Env): Fit {
    return cover(e.win, 720, 960, 0.45, e.wide ? 0.72 : 0.62);
  }

  /** A stretch of one roller pass between two x, as a polygon that follows the walls. */
  private strip(c: CanvasRenderingContext2D | Path2D, a: number, b: number, f0: number, f1: number) {
    const xs = [a, CX, 679, b].filter((x) => x >= Math.min(a, b) && x <= Math.max(a, b)).sort((p, q) => p - q);
    const y = (x: number, f: number) => lerp(topY(x), botY(x), f);
    trace(c, [...xs.map((x): Pt => [x, y(x, f0)]), ...xs.reverse().map((x): Pt => [x, y(x, f1)])]);
  }

  draw(e: Env, p: number, on: boolean) {
    const { c } = e;
    c.fillStyle = this.panel;
    c.fillRect(0, 0, e.W, e.H);
    if (!this.ready) return;
    const f = this.fit(e);
    c.save();
    c.beginPath();
    c.rect(e.win.x, e.win.y, e.win.w, e.win.h);
    c.clip();
    c.translate(f.x, f.y);
    c.scale(f.s, f.s);
    c.drawImage(this.base, 0, 0, 720, 960);

    // Floor: boards slide in one after another.
    const n = this.boards.length;
    const laid = seg(p, 0.34, 0.92) * (n + 3);
    const done = new Path2D();
    for (let i = 0; i < n; i++) if (laid >= i + 3) done.addPath(this.boards[i].path);
    if (laid >= 3) {
      c.save();
      c.clip(done);
      c.drawImage(this.wood, 0, 0, 720, 960);
      c.restore();
    }
    for (let i = Math.max(0, Math.floor(laid) - 3); i < Math.min(n, laid); i++) {
      const t = clamp((laid - i) / 3);
      if (t >= 1) continue;
      const b = this.boards[i];
      const far = (1 - out(t)) * 150;
      c.save();
      c.globalAlpha = clamp(t * 3);
      c.translate(b.dir[0] * far, b.dir[1] * far - (1 - out(t)) * 26);
      c.shadowColor = "rgba(20,12,6,.45)";
      c.shadowBlur = 16 * (1 - t);
      c.fillStyle = "#b08a6a";
      c.fill(b.path);
      c.shadowColor = "transparent";
      c.clip(b.path);
      c.drawImage(this.wood, 0, 0, 720, 960);
      c.restore();
    }

    // Walls: three passes of the roller, there and back.
    const roll = inOut(seg(p, 0.02, 0.6)) * PASSES;
    const wet = new Path2D();
    let x = 0;
    let band = 0;
    for (let k = 0; k < PASSES; k++) {
      const t = clamp(roll - k);
      if (t <= 0) break;
      const back = k % 2 === 1;
      x = back ? 720 * (1 - t) : 720 * t;
      band = k;
      this.strip(wet, back ? 720 : 0, x, k / PASSES - 0.012, (k + 1) / PASSES + 0.012);
    }
    if (roll > 0) {
      c.save();
      c.clip(wet, "nonzero");
      c.drawImage(this.green, 0, 0, 720, 960);
      c.restore();
    }

    // The visitor can take the roller.
    const hx = (e.hand.x - f.x) / f.s;
    const hy = (e.hand.y - f.y) / f.s;
    const wall = hx > 0 && hx < 720 && hy > topY(hx) && hy < botY(hx);
    if (on && working(e) && wall) {
      const h = (botY(hx) - topY(hx)) * 0.15;
      const fy = (clamp(hy, topY(hx) + h, botY(hx) - h) - topY(hx)) / (botY(hx) - topY(hx));
      const from = this.last ?? hx;
      const m = this.mine;
      m.save();
      m.beginPath();
      this.strip(m, Math.min(from, hx) - 7, Math.max(from, hx) + 7, fy - 0.15, fy + 0.15);
      m.clip();
      m.drawImage(this.green, 0, 0, 720, 960);
      m.restore();
      this.last = hx;
      this.roller = [hx, lerp(topY(hx), botY(hx), fy)];
      c.drawImage(this.mine.canvas, 0, 0, 720, 960);
      this.tool(c, this.roller, h * 2);
    } else {
      this.last = null;
      if (p < 0.01) this.mine.clearRect(0, 0, 720, 960);
      c.drawImage(this.mine.canvas, 0, 0, 720, 960);
      if (roll > 0 && roll < PASSES) {
        const h = (botY(x) - topY(x)) / PASSES;
        this.tool(c, [x, topY(x) + h * (band + 0.5)], h);
      }
    }
    c.restore();
  }

  private tool(c: CanvasRenderingContext2D, [x, y]: Pt, h: number) {
    const w = clamp(h * 0.24, 18, 40);
    c.save();
    c.translate(x, y);
    c.lineCap = c.lineJoin = "round";
    c.strokeStyle = "rgba(0,0,0,.28)";
    c.lineWidth = 5;
    const frame = (dx: number) => {
      c.beginPath();
      c.moveTo(dx, h / 2 - 4);
      c.lineTo(dx, h / 2 + 12);
      c.lineTo(w * 1.5 + dx, h / 2 + 12);
      c.lineTo(w * 1.5 + dx, h * 0.12);
      c.lineTo(w * 2.5 + dx, h * 0.12);
      c.stroke();
    };
    frame(5);
    c.strokeStyle = "#c9d0d3";
    c.lineWidth = 4;
    frame(0);
    c.strokeStyle = "#ffc928";
    c.lineWidth = 15;
    c.beginPath();
    c.moveTo(w * 2.7, h * 0.12);
    c.lineTo(w * 5.2, h * 0.12);
    c.stroke();
    const g = c.createLinearGradient(-w / 2, 0, w / 2, 0);
    g.addColorStop(0, "#0f3f2e");
    g.addColorStop(0.35, "#37a07a");
    g.addColorStop(1, "#123f2f");
    c.fillStyle = g;
    c.beginPath();
    c.roundRect(-w / 2, -h / 2, w, h, 5);
    c.fill();
    c.restore();
  }
}

