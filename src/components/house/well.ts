import { clamp, lerp, out, rng, seg, sheet, TAU, type Env, type Pt, type Scene } from "./kit";

/* A drawing, no photo: the ground cut open, rings go down until there is water. */
const N = 6;
const INK = "#1e2528";
const LAY: [number, string, string, string][] = [
  [0, "#4a3428", "#33231b", "#7b5c48"],
  [0.15, "#d29a42", "#b57d2c", "#e8bd70"],
  [0.4, "#a94c2c", "#8b3a20", "#c8704c"],
  [0.64, "#dcc08a", "#c2a269", "#f0dcb0"],
  [0.83, "#64797f", "#4b5f65", "#9db0b4"],
];
const wob = (x: number, i: number) => Math.sin(x * 0.011 + i * 2.1) * 7 + Math.sin(x * 0.027 + i * 4.7) * 4;

type Clod = { x: number; y: number; vx: number; vy: number; r: number; c: string; a: number; t: number };
type Plan = { gy: number; low: number; x: number; w: number; rh: number; hx: number; hw: number; hh: number; tri: number };

export class Well implements Scene {
  panel = "#2b1b13";
  private bg!: HTMLCanvasElement;
  private g!: Plan;
  private rings = Array.from({ length: N }, () => 0);
  private depth = 0;
  private wet = 0;
  private clods: Clod[] = [];
  private moving = false;

  /** `alone`: the scene has the picture to itself, without captions around it. */
  constructor(private alone = false) {}

  async load() {}

  size(e: Env) {
    const { win, W, H } = e;
    const top = e.wide ? 146 : 66;
    const gy = e.wide ? H * 0.42 : win.h * 0.42;
    const low = e.wide ? H : win.h;
    const w = clamp(win.w * 0.18, 74, 160);
    const hw = Math.min(win.w * 0.4, (gy - top) * 1.25);
    if (this.alone && low < 480) {
      // A low picture on a phone: more sky for the tripod, a narrower shaft.
      const y = low * 0.5;
      const h = Math.min(win.w * 0.3, y * 0.66);
      this.g = { gy: y, low, x: win.x + win.w * 0.5, w: clamp(low * 0.19, 40, 90), rh: (low - y - 14) / N, hw: h * 1.25, hh: h, hx: win.x + win.w * 0.96 - h * 1.25, tri: y * 0.88 };
      this.bg = this.soil(W, H, y, low, Math.min(e.dpr, 1.5));
      return;
    }
    this.g = {
      gy,
      low,
      x: win.x + win.w * (e.wide ? 0.27 : 0.25),
      w,
      rh: (low - gy - (e.wide ? 34 : 18)) / N,
      hw,
      hh: hw / 1.25,
      hx: win.x + win.w * (e.wide ? 0.93 : 0.95) - hw,
      tri: (gy - top) * 0.92,
    };
    this.bg = this.soil(W, H, gy, low, Math.min(e.dpr, 1.5));
  }

  private soil(W: number, H: number, gy: number, low: number, d: number) {
    const [cv, c] = sheet(W * d, H * d);
    c.scale(d, d);
    const R = rng(77);
    const D = low - gy;
    const sky = c.createLinearGradient(0, 0, 0, gy);
    sky.addColorStop(0, "#8fc9e2");
    sky.addColorStop(1, "#dcf0f2");
    c.fillStyle = sky;
    c.fillRect(0, 0, W, gy + 2);
    ([["#a9cfbd", 34, 0.006, 0], ["#86b795", 18, 0.01, 2]] as const).forEach(([k, h, f, p]) => {
      c.fillStyle = k;
      c.beginPath();
      c.moveTo(0, gy);
      for (let x = 0; x <= W + 8; x += 8) c.lineTo(x, gy - h - Math.sin(x * f + p) * h * 0.55);
      c.lineTo(W + 8, gy);
      c.fill();
    });
    LAY.forEach((l, i) => {
      const y0 = gy + l[0] * D;
      const y1 = gy + (LAY[i + 1]?.[0] ?? 1) * D;
      c.save();
      c.beginPath();
      c.moveTo(0, H);
      for (let x = 0; x <= W + 6; x += 6) c.lineTo(x, i ? y0 + wob(x, i) : gy);
      c.lineTo(W + 6, H);
      c.closePath();
      c.fillStyle = l[1];
      c.fill();
      c.clip();
      c.lineWidth = 1.5;
      for (let k = 0; k < (W * (y1 - y0)) / 1700; k++) {
        const x = R() * W;
        const y = lerp(y0, y1 + 8, R());
        const w = 14 + R() * 50;
        c.strokeStyle = R() > 0.5 ? l[2] : l[3];
        c.globalAlpha = 0.32;
        c.beginPath();
        c.moveTo(x, y);
        c.quadraticCurveTo(x + w / 2, y + R() * 6 - 3, x + w, y + R() * 4 - 2);
        c.stroke();
      }
      for (let k = 0; k < (W * (y1 - y0)) / (i === 4 ? 700 : i === 3 ? 1300 : 2600); k++) {
        const x = R() * W;
        const y = lerp(y0 + 6, y1 + 8, R());
        const r = (i === 4 ? 3 : 1.5) + R() * (i === 4 ? 7 : i ? 4.5 : 2.5);
        c.fillStyle = R() > 0.45 ? l[3] : l[2];
        c.globalAlpha = 0.75;
        c.beginPath();
        c.ellipse(x, y, r * 1.3, r, R() * 3, 0, 7);
        c.fill();
      }
      c.restore();
    });
    c.fillStyle = "#5f9c3b";
    c.beginPath();
    c.moveTo(0, gy + 7);
    for (let x = 0; x <= W + 6; x += 6) c.lineTo(x, gy - 3 - Math.sin(x * 0.05) * 1.5);
    for (let x = W + 6; x >= 0; x -= 6) c.lineTo(x, gy + 7 + R() * 5);
    c.fill();
    c.strokeStyle = "#4b8330";
    c.lineWidth = 1.6;
    for (let x = 2; x < W; x += 5 + R() * 7) {
      c.beginPath();
      c.moveTo(x, gy);
      c.lineTo(x + R() * 6 - 3, gy - 5 - R() * 6);
      c.stroke();
    }
    return cv;
  }

  private ring(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
    const t = Math.max(5, w * 0.1);
    const l = x - w / 2;
    const g = c.createLinearGradient(l, 0, l + w, 0);
    [[0, "#77827f"], [0.32, "#c3cac6"], [0.6, "#aeb7b3"], [1, "#6d7876"]].forEach(([a, k]) => g.addColorStop(a as number, k as string));
    c.fillStyle = g;
    c.fillRect(l, y, w, h);
    c.fillStyle = "#eef0ec";
    c.fillRect(l, y, t, h);
    c.fillRect(l + w - t, y, t, h);
    c.strokeStyle = INK;
    c.lineWidth = 1.6;
    c.strokeRect(l, y, t, h);
    c.strokeRect(l + w - t, y, t, h);
    c.strokeStyle = "rgba(30,37,40,.75)";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(l + t, y + h);
    c.lineTo(l + w - t, y + h);
    c.stroke();
  }

  /** The house gets light and running water once the well is ready. */
  private house(c: CanvasRenderingContext2D, on: number, T: number): Pt {
    const { hx: x, hw: w, hh: h, gy } = this.g;
    const rh = h * 0.4;
    const wy = gy - h + rh;
    const t = Math.max(4, w * 0.035);
    const ih = gy - 4 - wy;
    c.lineWidth = 2;
    c.strokeStyle = INK;
    const rect = (fill: string, a: number, b: number, cw: number, ch: number) => {
      c.fillStyle = fill;
      c.fillRect(a, b, cw, ch);
      c.strokeRect(a, b, cw, ch);
    };
    rect("#8d9693", x - 3, gy - 4, w + 6, Math.max(10, h * 0.1));
    rect("#fbfcfb", x, wy, w, ih);
    c.fillStyle = `rgb(${lerp(196, 255, on) | 0},${lerp(208, 233, on) | 0},${lerp(206, 170, on) | 0})`;
    c.fillRect(x + t, wy + t, w - 2 * t, ih - t);
    c.fillStyle = "#0f5340";
    c.beginPath();
    c.moveTo(x - w * 0.08, wy + 2);
    c.lineTo(x + w / 2, gy - h);
    c.lineTo(x + w * 1.08, wy + 2);
    c.closePath();
    c.fill();
    c.stroke();
    rect("#0f5340", x + w * 0.7, gy - h + rh * 0.05, w * 0.09, rh * 0.45);
    rect("#b9713a", x + w * 0.72, gy - 4 - ih * 0.68, w * 0.17, ih * 0.68);
    rect("#a9dcec", x + w * 0.45, wy + ih * 0.24, w * 0.18, ih * 0.3);
    const sx = x + w * 0.13;
    const sy = gy - 4 - ih * 0.36;
    const sw = w * 0.24;
    const sh = ih * 0.17;
    c.fillStyle = "#fff";
    c.beginPath();
    c.moveTo(sx, sy);
    c.lineTo(sx + sw, sy);
    c.quadraticCurveTo(sx + sw * 0.95, sy + sh, sx + sw / 2, sy + sh);
    c.quadraticCurveTo(sx + sw * 0.05, sy + sh, sx, sy);
    c.fill();
    c.stroke();
    rect("#fff", sx + sw * 0.4, sy + sh, sw * 0.2, gy - 4 - sy - sh);
    c.strokeStyle = "#5b6a6f";
    c.lineWidth = Math.max(2.5, w * 0.018);
    c.beginPath();
    c.moveTo(sx + 2, sy);
    c.lineTo(sx + 2, sy - ih * 0.2);
    c.lineTo(sx + sw * 0.5, sy - ih * 0.2);
    c.lineTo(sx + sw * 0.5, sy - ih * 0.14);
    c.stroke();
    if (on > 0) {
      c.strokeStyle = "#22b3e6";
      c.lineWidth = Math.max(3, w * 0.026);
      c.beginPath();
      c.moveTo(sx + sw * 0.5, sy - ih * 0.13);
      c.lineTo(sx + sw * 0.5 + Math.sin(T * 20) * 0.4, lerp(sy - ih * 0.13, sy + sh * 0.5, on));
      c.stroke();
    }
    return [sx + 2, sy - ih * 0.2];
  }

  busy(p: number) {
    return this.moving || p > 0.7;
  }

  /** The mouth of the well, for the flood that follows. */
  mouth(): Pt {
    return [this.g.x, this.g.gy];
  }

  draw(e: Env, p: number) {
    const { c } = e;
    if (!this.g) return;
    const { gy, x, w, rh, tri, low } = this.g;
    const T = e.now / 1000;
    c.drawImage(this.bg, 0, 0, e.W, e.H);
    if (e.wide) {
      // Quiet dark ground behind the caption.
      const g = c.createLinearGradient(0, 0, e.win.x + e.win.w * 0.12, 0);
      g.addColorStop(0, "rgba(36,22,15,.93)");
      g.addColorStop(0.75, "rgba(36,22,15,.86)");
      g.addColorStop(1, "rgba(36,22,15,0)");
      c.fillStyle = g;
      c.fillRect(0, gy + 8, e.win.x + e.win.w * 0.12, e.H);
    } else {
      c.fillStyle = this.panel;
      c.fillRect(0, low, e.W, e.H - low);
    }

    const dig = seg(p, 0.02, 0.62) * N;
    const was = this.depth;
    this.depth = lerp(this.depth, dig, 1 - Math.exp(-e.dt * 9));
    if (Math.abs(dig - this.depth) < 0.003) this.depth = dig;
    const holeY = gy + this.depth * rh;
    if (this.depth - was > 0.004 && this.clods.length < 60)
      for (let i = 0; i < 2; i++) {
        const f = (this.depth * rh) / (low - gy);
        const l = LAY.reduce((a, b) => (f >= b[0] ? b : a));
        this.clods.push({ x: x + (Math.random() - 0.5) * w * 0.7, y: holeY - 4, vx: (Math.random() - 0.5) * 250, vy: -190 - Math.random() * 300, r: 2.5 + Math.random() * (e.wide ? 8 : 5), c: Math.random() > 0.4 ? l[1] : l[2], a: Math.random() * 6, t: 0 });
      }
    const full = Math.floor(this.depth + 0.02);
    this.moving = this.depth !== dig || this.clods.length > 0;
    this.rings = this.rings.map((t, i) => {
      if (i >= full) return 0;
      if (t < 1) this.moving = true;
      return Math.min(1, t + e.dt / 0.42);
    });
    const goal = seg(p, 0.64, 0.8);
    this.wet = lerp(this.wet, goal, 1 - Math.exp(-e.dt * 6));
    const flow = seg(p, 0.78, 0.9);
    const on = seg(p, 0.88, 0.96);
    const tap = this.house(c, on, T);

    // The shaft.
    if (this.depth > 0.01) {
      const g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
      g.addColorStop(0, "rgba(24,13,8,.88)");
      g.addColorStop(0.5, "rgba(24,13,8,.66)");
      g.addColorStop(1, "rgba(24,13,8,.88)");
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(x - w / 2 - 4, gy - 2);
      for (let y = gy; y < holeY; y += 9) c.lineTo(x - w / 2 - 4 - Math.sin(y * 0.35) * 2.5, y);
      c.quadraticCurveTo(x, holeY + 10, x + w / 2 + 4, holeY - 4);
      for (let y = holeY - 4; y > gy; y -= 9) c.lineTo(x + w / 2 + 4 + Math.sin(y * 0.4) * 2.5, y);
      c.lineTo(x + w / 2 + 4, gy - 2);
      c.fill();
    }
    const hang = gy - tri * 0.52;
    this.rings.forEach((t, i) => {
      if (t <= 0) return;
      let y = lerp(hang, gy + i * rh, t * t);
      if (t > 0.98 && i === full - 1) y += Math.sin(T * 60) * 0.2;
      this.ring(c, x, y, w, rh);
    });

    const bottom = gy + N * rh;
    if (this.wet > 0.01) {
      const y = bottom - this.wet * rh * 2.2;
      const iw = w - 2 * Math.max(5, w * 0.1);
      const l = x - iw / 2;
      const g = c.createLinearGradient(0, y, 0, bottom);
      g.addColorStop(0, "#5bd0f5");
      g.addColorStop(1, "#0a78b0");
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(l, bottom);
      for (let i = 0; i <= iw; i += 4) c.lineTo(l + i, y + Math.sin(i * 0.14 + T * 3) * 1.8);
      c.lineTo(l + iw, bottom);
      c.fill();
      c.strokeStyle = "#e9fbff";
      c.lineWidth = 2;
      c.beginPath();
      for (let i = 0; i <= iw; i += 4) c.lineTo(l + i, y + Math.sin(i * 0.14 + T * 3) * 1.8);
      c.stroke();
    }
    if (flow > 0) {
      const ty = gy + (e.wide ? 34 : 20);
      const pts: Pt[] = [[x, bottom - rh * 0.5], [x, ty], [tap[0], ty], tap];
      const len = pts.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0);
      const pw = e.wide ? 9 : 6;
      c.save();
      c.lineJoin = "round";
      const line = (k: string, lw: number) => {
        c.strokeStyle = k;
        c.lineWidth = lw;
        c.beginPath();
        pts.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
        c.stroke();
      };
      c.setLineDash([len * flow, len * 2]);
      line(INK, pw + 3);
      line("#1d78c9", pw);
      if (flow >= 1) {
        c.setLineDash([6, 14]);
        c.lineDashOffset = -T * 60;
        line("#bdf0ff", pw * 0.4);
      }
      c.restore();
    }

    // Tripod with the next ring; it leaves when the work is done.
    const stay = 1 - out(seg(p, 0.64, 0.76));
    if (stay > 0.01) {
      c.save();
      c.globalAlpha *= stay;
      c.lineCap = "round";
      const ty = gy - tri;
      ([[INK, e.wide ? 13 : 9], ["#c98744", e.wide ? 9 : 6]] as const).forEach(([k, lw]) => {
        c.strokeStyle = k;
        c.lineWidth = lw;
        c.beginPath();
        c.moveTo(x, ty);
        c.lineTo(x - w * 0.78, gy);
        c.moveTo(x, ty);
        c.lineTo(x + w * 0.78, gy);
        c.stroke();
      });
      if (full < N && (full === 0 || this.rings[full - 1] >= 1)) {
        const rw = w * 0.62;
        c.strokeStyle = "#3b4144";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(x, ty + 4);
        c.lineTo(x, hang - 12);
        c.lineTo(x - rw * 0.4, hang);
        c.moveTo(x, hang - 12);
        c.lineTo(x + rw * 0.4, hang);
        c.stroke();
        this.ring(c, x, hang, rw, rh * 0.62);
      }
      c.fillStyle = "#ffc928";
      c.strokeStyle = INK;
      c.lineWidth = 2;
      c.beginPath();
      c.arc(x, ty + 2, e.wide ? 11 : 7, 0, TAU);
      c.fill();
      c.stroke();
      c.restore();
    }
    this.clods = this.clods.filter((q) => {
      q.t += e.dt;
      q.vy += 820 * e.dt;
      q.x += q.vx * e.dt;
      q.y += q.vy * e.dt;
      q.a += e.dt * 5;
      // They land beside the hole or on its bottom, never behind the rings.
      return q.t < 1.3 && !(q.vy > 0 && q.y > gy - 2 && (Math.abs(q.x - x) > w * 0.5 || q.y < gy + full * rh || q.y > holeY));
    });
    for (const q of this.clods) {
      c.save();
      c.translate(q.x, q.y);
      c.rotate(q.a);
      c.globalAlpha *= clamp((1.3 - q.t) * 4);
      c.fillStyle = q.c;
      c.fillRect(-q.r, -q.r * 0.8, q.r * 2, q.r * 1.6);
      c.restore();
    }
  }
}

/** The last picture: under water, light from above, quiet background for the final words. */
export class Deep implements Scene {
  panel = "#0a3f3c";
  private bubbles = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), r: 1.5 + Math.random() * 5, v: 0.03 + Math.random() * 0.06 }));

  async load() {}
  busy() {
    return true;
  }

  draw(e: Env) {
    const { c, W, H } = e;
    const T = e.now / 1000;
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#1a8f9d");
    g.addColorStop(0.5, "#0d5a5f");
    g.addColorStop(1, "#07301f");
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
    c.save();
    c.globalCompositeOperation = "lighter";
    for (let i = 0; i < 6; i++) {
      const x = W * (0.12 + i * 0.17) + Math.sin(T * 0.25 + i * 1.7) * W * 0.05;
      const w = W * (0.05 + 0.03 * Math.sin(T * 0.4 + i * 2.3));
      const r = c.createLinearGradient(0, 0, 0, H * 0.85);
      r.addColorStop(0, `rgba(190,245,235,${0.17 + 0.05 * Math.sin(T * 0.6 + i)})`);
      r.addColorStop(1, "rgba(190,245,235,0)");
      c.fillStyle = r;
      c.beginPath();
      c.moveTo(x - w, -10);
      c.lineTo(x + w, -10);
      c.lineTo(x + w * 2.6 + H * 0.16, H);
      c.lineTo(x - w * 1.2 + H * 0.16, H);
      c.fill();
    }
    c.restore();
    c.strokeStyle = "rgba(225,255,250,.5)";
    c.lineWidth = 1.4;
    for (const b of this.bubbles) {
      const y = (((b.y - T * b.v) % 1) + 1) % 1;
      c.beginPath();
      c.arc(b.x * W + Math.sin(T * 1.4 + b.y * 20) * 6, y * H, b.r, 0, TAU);
      c.stroke();
    }
  }
}
