import { clamp, cover, homography, image, sheet, TAU, trace, type Env, type Fit, type Pt, type Scene } from "./kit";

/* Photo 961 × 1280. The shower floor as a square: corner at the walls, right, front, left. */
const FLOOR = homography([[465, 797], [842, 944], [631, 1284], [183, 998]]);
const EDGE: Pt[] = [[489, 806], [803, 930], [797, 1010], [632, 1277], [245, 1031], [262, 944], [440, 817], [465, 800]];
/** Glass frames in front of the floor; drawn again above the water. */
const BARS: Pt[][] = [
  [[320, 780], [331, 780], [361, 1095], [371, 1112], [362, 1121], [349, 1113], [353, 1098]],
  [[624, 770], [634, 770], [625, 1150], [635, 1153], [636, 1175], [651, 1160], [657, 1164], [655, 1200], [642, 1224], [633, 1215], [633, 1205], [621, 1216], [619, 1280], [611, 1280]],
  [[649, 770], [656, 770], [642, 1180], [636, 1180]],
];
const HEAD: Pt = [386, 158];
const MAX = 210;

type Bit = { u: number; v: number; a: number; b: number; r: number; n: number; gone?: boolean };
type Fall = { x: number; y: number; ty: number; vy: number; u: number; v: number };

export class Shower implements Scene {
  panel = "#d3dedd";
  private photo!: HTMLImageElement;
  private lay!: CanvasRenderingContext2D;
  private edg!: CanvasRenderingContext2D;
  private k = 1;
  private P: Bit[] = [];
  private F: Fall[] = [];
  private rip: { u: number; v: number; t: number }[] = [];
  private ready = false;

  async load() {
    this.photo = await image("/house/shower.webp");
    this.ready = true;
  }

  fit(e: Env): Fit {
    return cover(e.win, 961, 1280, 0.5, e.wide ? 1 : 0.86);
  }

  size(e: Env) {
    this.k = Math.min(e.dpr, 760 / e.win.w);
    this.lay = sheet(e.win.w * this.k, e.win.h * this.k)[1];
    this.edg = sheet(e.win.w * this.k, e.win.h * this.k)[1];
    this.P = [];
    this.F = [];
  }

  /** Where the drop that leads outside starts. */
  head(e: Env): Pt {
    const f = this.fit(e);
    return [f.x + HEAD[0] * f.s, Math.max(e.win.y + 90, f.y + HEAD[1] * f.s)];
  }

  busy() {
    return this.P.length + this.F.length + this.rip.length > 0;
  }

  private drop(x: number, y: number, top: number) {
    const [u, v] = FLOOR.from(x, y);
    if (u < 0.02 || u > 0.97 || v < 0.02 || v > 0.97) return;
    this.F.push({ x, y: top, ty: y, vy: 500, u, v });
  }

  private step(e: Env, flow: number, pour: Pt | null) {
    const dt = Math.min(0.034, e.dt);
    if (flow > 0) for (let i = 0; i < 3; i++) if (Math.random() < dt * 44 * flow) this.drop(334 + Math.random() * 112, 900 + Math.random() * 120, HEAD[1]);
    if (pour && Math.random() < dt * 75) {
      const y = pour[1] + (Math.random() - 0.5) * 18;
      this.drop(pour[0] + (Math.random() - 0.5) * 26, y, y - 330);
    }
    this.F = this.F.filter((f) => {
      f.vy += 2600 * dt;
      f.y += f.vy * dt;
      if (f.y < f.ty) return true;
      if (this.rip.length < 14) this.rip.push({ u: f.u, v: f.v, t: 0 });
      if (this.P.length < MAX) {
        const a = Math.random() * TAU;
        const k = 0.1 + Math.random() * 0.22;
        this.P.push({ u: f.u, v: f.v, a: Math.cos(a) * k, b: Math.sin(a) * k, r: 0.017 + Math.random() * 0.013, n: Math.random() * TAU });
      }
      return false;
    });
    this.rip = this.rip.filter((r) => (r.t += dt * 2.2) < 1);
    const P = this.P;
    const R = 0.058;
    for (let i = 0; i < P.length; i++) {
      const p = P[i];
      for (let j = i + 1; j < P.length; j++) {
        const q = P[j];
        const dx = p.u - q.u;
        if (dx > R || dx < -R) continue;
        const dy = p.v - q.v;
        const d2 = dx * dx + dy * dy;
        if (d2 > R * R) continue;
        const d = Math.sqrt(d2) || 0.001;
        const k = ((1 - d / R) * 4 * dt) / d;
        p.a += dx * k;
        p.b += dy * k;
        q.a -= dx * k;
        q.b -= dy * k;
      }
    }
    // The floor slopes to the slot drain along the wall (v = 0).
    const fr = Math.exp(-dt * 2);
    for (const p of P) {
      p.b -= 1.55 * dt;
      p.a += dt * (0.55 * Math.sin(p.v * 13 + p.u * 9) + 0.35 * Math.sin(p.v * 31 + p.n));
      if (p.u < 0.09 && p.v < 0.1) p.a += 2 * dt;
      p.a *= fr;
      p.b *= fr;
      p.u += p.a * dt;
      p.v += p.b * dt;
      if (p.u < 0.03) { p.u = 0.03; p.a *= -0.2; }
      if (p.u > 0.965) { p.u = 0.965; p.a *= -0.2; }
      if (p.v > 0.965) { p.v = 0.965; p.b *= -0.2; }
      if (p.v < 0.022) { p.v = 0.022; p.b = 0; if (p.u > 0.06) p.gone = true; }
    }
    this.P = P.filter((p) => !p.gone);
  }

  private shape(c: CanvasRenderingContext2D, k: number) {
    const m = k * 0.62;
    const size = (p: Bit) => (0.72 + (0.55 * (p.v + p.u)) / 2) * 400 * p.r * m;
    c.beginPath();
    for (const p of this.P) {
      if (Math.abs(p.a) + Math.abs(p.b) > 0.22) continue;
      const [x, y] = FLOOR.to(p.u, p.v);
      const z = size(p);
      c.moveTo(x + z, y);
      c.ellipse(x, y, z, z * 0.62, 0, 0, TAU);
    }
    c.fill();
    c.lineCap = "round";
    for (const p of this.P) {
      if (Math.abs(p.a) + Math.abs(p.b) < 0.12) continue;
      const z = size(p);
      const a = FLOOR.to(p.u, p.v);
      for (const [q, w] of [[0.05, 1.35], [0.13, 0.95], [0.26, 0.5]]) {
        const b = FLOOR.to(clamp(p.u - p.a * q, 0.02, 0.97), clamp(p.v - p.b * q, 0.02, 0.97));
        c.lineWidth = z * w * (0.7 + 0.5 * Math.sin(p.n) ** 2);
        c.beginPath();
        c.moveTo(a[0], a[1]);
        c.lineTo(b[0], b[1]);
        c.stroke();
      }
    }
  }

  draw(e: Env, p: number, on: boolean) {
    const { c, win } = e;
    c.fillStyle = this.panel;
    c.fillRect(0, 0, e.W, e.H);
    if (!this.ready || !this.lay) return;
    const f = this.fit(e);
    const inside = on && e.hand.at > 0 && e.hand.x > win.x && e.hand.y < win.y + win.h && (e.hand.down || (e.hand.mouse && e.now - e.hand.at < 250));
    const flow = on ? (p < 0.86 ? 1 : 0) : 0;
    this.step(e, flow, inside ? [(e.hand.x - f.x) / f.s, (e.hand.y - f.y) / f.s] : null);

    c.save();
    c.beginPath();
    c.rect(win.x, win.y, win.w, win.h);
    c.clip();
    c.translate(f.x, f.y);
    c.scale(f.s, f.s);
    c.drawImage(this.photo, 0, 0, 961, 1280);
    if (this.P.length) this.water(e, f);
    c.lineWidth = 1.4 / f.s;
    c.save();
    c.beginPath();
    trace(c, EDGE);
    c.clip();
    for (const r of this.rip) {
      const [x, y] = FLOOR.to(r.u, r.v);
      const z = 34 * (0.2 + r.t);
      c.strokeStyle = `rgba(255,255,255,${0.75 * (1 - r.t)})`;
      c.beginPath();
      c.ellipse(x, y, z, z * 0.55, 0, 0, TAU);
      c.stroke();
    }
    c.restore();
    c.strokeStyle = "rgba(240,249,248,.8)";
    c.lineWidth = 2.4;
    c.lineCap = "round";
    c.beginPath();
    for (const d of this.F) {
      c.moveTo(d.x, d.y - Math.min(42, d.vy * 0.024));
      c.lineTo(d.x, d.y);
    }
    c.stroke();
    for (const b of BARS) {
      c.save();
      c.beginPath();
      trace(c, b);
      c.clip();
      c.drawImage(this.photo, 0, 0, 961, 1280);
      c.restore();
    }
    c.restore();
  }

  /** Water with a lit upper edge, a dark lower edge and the wall reflected in it. */
  private water(e: Env, f: Fit) {
    const { c, win } = e;
    const L = this.lay;
    const E = this.edg;
    const w = L.canvas.width;
    const h = L.canvas.height;
    const k = this.k;
    const world = (g: CanvasRenderingContext2D) => g.setTransform(k * f.s, 0, 0, k * f.s, (f.x - win.x) * k, (f.y - win.y) * k);
    const flat = (g: CanvasRenderingContext2D) => g.setTransform(1, 0, 0, 1, 0, 0);
    flat(L);
    L.globalCompositeOperation = "source-over";
    L.clearRect(0, 0, w, h);
    world(L);
    L.fillStyle = L.strokeStyle = "#5d6f69";
    this.shape(L, 1);
    const put = (cv: HTMLCanvasElement, alpha: number) => {
      c.globalAlpha = alpha;
      c.drawImage(cv, (win.x - f.x) / f.s, (win.y - f.y) / f.s, win.w / f.s, win.h / f.s);
      c.globalAlpha = 1;
    };
    c.save();
    c.beginPath();
    trace(c, EDGE);
    c.clip();
    const edge = (col: string, dx: number, dy: number, alpha: number) => {
      flat(E);
      E.globalCompositeOperation = "copy";
      E.drawImage(L.canvas, 0, 0);
      E.globalCompositeOperation = "destination-out";
      E.drawImage(L.canvas, dx * k, dy * k);
      E.globalCompositeOperation = "source-in";
      E.fillStyle = col;
      E.fillRect(0, 0, w, h);
      put(E.canvas, alpha);
    };
    edge("#1c1712", -0.8, -1.1, 0.4);
    edge("#ffffff", 0.8, 1, 0.7);
    L.globalCompositeOperation = "source-atop";
    L.globalAlpha = 0.8;
    L.save();
    L.translate(0, 797 + 480);
    L.scale(1, -1);
    L.drawImage(this.photo, 0, 330, 961, 480, 0, 0, 961, 480);
    L.restore();
    const g = L.createLinearGradient(420, 850, 640, 1240);
    [[0, 0.05], [0.42, 0.5], [0.56, 0.12], [0.8, 0.34], [1, 0.05]].forEach(([at, a]) => g.addColorStop(at, `rgba(230,245,243,${a})`));
    L.fillStyle = g;
    L.fillRect(0, 700, 961, 600);
    L.globalAlpha = 1;
    put(L.canvas, 0.62);
    c.restore();
  }
}
