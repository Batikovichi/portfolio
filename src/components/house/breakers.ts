import { clamp, cover, image, Spring, type Env, type Pt, type Rect, type Scene } from "./kit";

const N = 5;
const AT = [0.08, 0.24, 0.4, 0.56, 0.74];

export class Breakers implements Scene {
  panel = "#0d1013";
  private photo!: HTMLImageElement;
  private levers = AT.map(() => new Spring(0, 0, 420, 24));
  private light = AT.map(() => new Spring(0, 0, 90, 13));
  private own: (boolean | null)[] = AT.map(() => null);
  private moving = false;
  private ready = false;

  async load() {
    this.photo = await image("/house/breakers.webp");
    this.ready = true;
  }

  private row(e: Env) {
    const { win } = e;
    const h = Math.min(win.h * 0.27, e.wide ? 210 : 132);
    const w = Math.min(win.w * 0.92, h * 0.62 * N);
    const m = w / N;
    const y = win.y + win.h - h - (e.wide ? Math.max(26, win.h * 0.04) : 14);
    return Array.from({ length: N }, (_, i): Rect => ({ x: win.x + (win.w - w) / 2 + i * m + m * 0.03, y, w: m * 0.94, h }));
  }

  /** The light of the next scene starts from the last lever. */
  source(e: Env): Pt {
    const r = this.row(e)[N - 1];
    return [r.x + r.w / 2, r.y + r.h * 0.42];
  }

  /** Drops what the visitor switched by hand, so that a button can move everything. */
  forget() {
    this.own.fill(null);
  }

  busy() {
    return this.moving;
  }

  draw(e: Env, p: number, on: boolean) {
    const { c, win } = e;
    c.fillStyle = this.panel;
    c.fillRect(0, 0, e.W, e.H);
    if (!this.ready) return;
    this.moving = false;
    for (let i = 0; i < N; i++) {
      const auto = p > AT[i];
      if (this.own[i] === auto || (!on && p < 0.02)) this.own[i] = null;
      const lit = this.own[i] ?? auto;
      this.levers[i].goal = this.light[i].goal = lit ? 1 : 0;
      const a = this.levers[i].step(e.dt);
      const b = this.light[i].step(e.dt);
      if (a || b) this.moving = true;
    }
    const f = cover(win, 900, 1200, 0.6, 0.38);
    c.save();
    c.beginPath();
    c.rect(win.x, win.y, win.w, win.h);
    c.clip();
    c.globalAlpha = 0.13;
    c.drawImage(this.photo, f.x, f.y, 900 * f.s, 1200 * f.s);
    c.globalAlpha = 1;
    const bw = win.w / N;
    for (let i = 0; i < N; i++) {
      const t = this.light[i].t;
      if (t < 0.01) continue;
      c.save();
      c.beginPath();
      c.rect(win.x + bw * i - 0.5, win.y, bw + 1, win.h);
      c.clip();
      c.globalAlpha = clamp(t);
      c.drawImage(this.photo, f.x, f.y, 900 * f.s, 1200 * f.s);
      if (t > 1) {
        c.globalAlpha = clamp((t - 1) * 1.6);
        c.fillStyle = "#fff6df";
        c.fillRect(win.x + bw * i, win.y, bw, win.h);
      }
      c.restore();
    }
    const g = c.createLinearGradient(0, win.y + win.h * 0.55, 0, win.y + win.h);
    g.addColorStop(0, "rgba(13,16,19,0)");
    g.addColorStop(1, "rgba(13,16,19,.92)");
    c.fillStyle = g;
    c.fillRect(win.x, win.y + win.h * 0.55, win.w, win.h * 0.45 + 1);
    c.restore();
    this.row(e).forEach((r, i) => this.breaker(c, r, this.levers[i].t));
  }

  private breaker(c: CanvasRenderingContext2D, r: Rect, t: number) {
    const { x, y, w, h } = r;
    const box = (a: number, b: number, cw: number, ch: number, rad: number, fill: string | CanvasGradient) => {
      c.fillStyle = fill;
      c.beginPath();
      c.roundRect(x + a * w, y + b * h, cw * w, ch * h, rad * w);
      c.fill();
    };
    c.save();
    c.shadowColor = "rgba(0,0,0,.6)";
    c.shadowBlur = w * 0.18;
    c.shadowOffsetY = w * 0.06;
    const g = c.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, "#f7f8f7");
    g.addColorStop(0.8, "#e3e6e6");
    g.addColorStop(1, "#bfc5c6");
    box(0, 0, 1, 1, 0.05, g);
    c.restore();
    // terminals
    for (const v of [0.085, 0.915]) {
      c.fillStyle = "#22272a";
      c.beginPath();
      c.arc(x + w / 2, y + v * h, w * 0.105, 0, 7);
      c.fill();
      c.strokeStyle = "#8d9699";
      c.lineWidth = w * 0.035;
      c.beginPath();
      c.moveTo(x + w * 0.43, y + v * h);
      c.lineTo(x + w * 0.57, y + v * h);
      c.stroke();
    }
    box(0, 0.185, 1, 0.022, 0, "#e5281b");
    box(0.16, 0.26, 0.68, 0.42, 0.06, "#cfd4d5");
    box(0.22, 0.285, 0.56, 0.37, 0.04, "#14181b");
    // lever: down is off, up is on
    const k = clamp(t, -0.06, 1.08);
    const ly = 0.475 - 0.175 * k;
    const tall = 0.165;
    const lg = c.createLinearGradient(0, y + ly * h, 0, y + (ly + tall) * h);
    lg.addColorStop(0, k > 0.5 ? "#5b646a" : "#2c3337");
    lg.addColorStop(1, k > 0.5 ? "#23292d" : "#4d565c");
    box(0.27, ly, 0.46, tall, 0.05, lg);
    box(0.27, k > 0.5 ? ly : ly + tall - 0.026, 0.46, 0.026, 0.03, "#8b959a");
    box(0.33, 0.735, 0.34, 0.06, 0.03, k > 0.5 ? "#e5281b" : "#35c46a");
  }

  tap(x: number, y: number, e: Env) {
    const row = this.row(e);
    let i = row.findIndex((r) => x >= r.x && x <= r.x + r.w && y >= r.y - 12 && y <= r.y + r.h + 12);
    if (i < 0 && x > e.win.x && y < e.win.y + e.win.h) i = Math.min(N - 1, Math.floor(((x - e.win.x) / e.win.w) * N));
    if (i < 0) return false;
    this.own[i] = !(this.levers[i].goal > 0.5);
    return true;
  }
}
