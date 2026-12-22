import { clamp, inOut, leaf, lerp, out, rng, seg, sheet, smooth, TAU, type Env, type Pt, type Rect } from "./kit";
import type { Breakers } from "./breakers";
import type { Drywall } from "./drywall";
import { PAINT } from "./roof";
import type { Shower } from "./shower";
import type { Tiles } from "./tiles";
import { between, type Wardrobe } from "./wardrobe";
import type { Well } from "./well";

type Draw = (e: Env) => void;
/** `q` runs 0..1; `a` draws the scene we leave, `b` the one we enter. */
export type Passage = (e: Env, q: number, a: Draw, b: Draw, spare: () => Env) => void;

/* Roof → room: the paint runs down over everything and off the window. */
const RUNS = (() => {
  const r = rng(12);
  return Array.from({ length: 64 }, () => ({ w: 0.6 + r() * 1.1, l: r() ** 1.6, s: r() }));
})();

/** Paint above `front` with runs hanging down, or with `up` paint below it with streaks left behind. */
function curtain(e: Env, front: number, path: Path2D, up = false) {
  const unit = e.wide ? 34 : 25;
  let x = -10;
  if (up) path.rect(0, front, e.W, Math.max(0, e.H - front + 10));
  else path.rect(0, -10, e.W, Math.max(0, front + 10));
  for (let i = 0; x < e.W; i++) {
    const r = RUNS[i % RUNS.length];
    const w = r.w * unit;
    const len = (0.05 + r.l * 0.34) * e.H * clamp(front / (e.H * 0.3) + 0.1);
    if (up) path.roundRect(x, front - len * 1.5, w, len * 1.5 + w, w / 2);
    else if (front + len > -w) path.roundRect(x, front - w, w, len + w, w / 2);
    x += w * 0.94;
    if (r.s < 0.35) continue;
    // Between two runs the paint hangs in a small arch.
    const g = unit * (0.3 + r.s * 0.7);
    const d = up ? -1 : 1;
    const y = front + (d * g) / 2;
    path.moveTo(x - 2, front - d);
    path.lineTo(x - 2, y);
    path.lineTo(x, y);
    path.arc(x + g / 2, y, g / 2, Math.PI, 0, up);
    path.lineTo(x + g + 2, y);
    path.lineTo(x + g + 2, front - d);
    path.closePath();
    x += g;
  }
}

export const drips: Passage = (e, q, a, b) => {
  const { c, H } = e;
  const f1 = lerp(-H * 0.06, H * 1.02, seg(q, 0, 0.56) ** 1.25);
  const f2 = lerp(-20, H * 1.6, smooth(seg(q, 0.5, 1)));
  if (q < 0.5) {
    a(e);
    const p = new Path2D();
    curtain(e, f1, p);
    c.save();
    c.shadowColor = "rgba(0,0,0,.4)";
    c.shadowBlur = 16;
    c.shadowOffsetY = 6;
    c.fillStyle = PAINT;
    c.fill(p, "nonzero");
    c.restore();
    c.save();
    c.clip(p, "nonzero");
    const g = c.createLinearGradient(0, f1 - 60, 0, f1 + H * 0.4);
    g.addColorStop(0, "rgba(255,255,255,0)");
    g.addColorStop(0.5, "rgba(140,230,190,.22)");
    g.addColorStop(1, "rgba(140,230,190,0)");
    c.fillStyle = g;
    c.fillRect(0, f1 - 60, e.W, H * 0.5);
    c.restore();
    return;
  }
  b(e);
  const p = new Path2D();
  curtain(e, f2, p, true);
  c.fillStyle = PAINT;
  c.fill(p, "nonzero");
};

/* Room → wardrobe: two doors shut in front of us, then we step back. */
export const doors =
  (w: Wardrobe): Passage =>
  (e, q, a) => {
    const { c, W, H } = e;
    if (!w.loaded) return a(e);
    if (q < 0.5) {
      a(e);
      const t = inOut(q / 0.5);
      const angle = (1 - t) * 1.5;
      const { img, l, r } = w.halves(e);
      const eye: Pt = [W / 2, H / 2];
      const far = W * 1.1;
      c.fillStyle = `rgba(20,12,6,${0.55 * t})`;
      c.fillRect(0, 0, W, H);
      leaf(c, img, l, { x: 0, y: 0, w: W / 2, h: H }, "l", angle, eye, far, 0.5 * Math.sin(angle));
      leaf(c, img, r, { x: W / 2, y: 0, w: W / 2, h: H }, "r", angle, eye, far, 0.5 * Math.sin(angle));
      return;
    }
    const t = inOut(seg(q, 0.54, 1));
    const { win } = e;
    const box: Rect = { x: lerp(0, win.x, t), y: lerp(0, win.y, t), w: lerp(W, win.w, t), h: lerp(H, win.h, t) };
    w.shot(e, 0, false, between(w.near(e), w.home(e), t), box);
  };

/** Moves the camera towards a point without ever showing what is beyond the edges of the stage. */
function dive(e: Env, [x, y]: Pt, s: number, k: number): Pt {
  const { W, H } = e;
  const cx = clamp(lerp(x, W / 2, k), W - (W - x) * s, x * s);
  const cy = clamp(lerp(y, H / 2, k), H - (H - y) * s, y * s);
  return [cx, cy];
}

/* Wardrobe → bare wall: into a shelf and out on the other side. */
export const niche =
  (w: Wardrobe): Passage =>
  (e, q, a, b) => {
    const { c, W, H } = e;
    const n = w.niche(e);
    const end = Math.max(W / n.w, H / n.h) * 1.03;
    const t = inOut(q);
    const s = end ** t;
    const k = (s - 1) / (end - 1);
    const mid: Pt = [n.x + n.w / 2, n.y + n.h / 2];
    // Camera at t: scale s, the niche's middle glides to the middle of the stage.
    const [cx, cy] = dive(e, mid, s, k ** 0.4);
    c.save();
    c.translate(cx, cy);
    c.scale(s, s);
    c.translate(-mid[0], -mid[1]);
    a(e);
    c.restore();

    const box: Rect = { x: cx - (n.w * s) / 2, y: cy - (n.h * s) / 2, w: n.w * s, h: n.h * s };
    const show = seg(q, 0.12, 0.42);
    if (show <= 0) return;
    c.save();
    c.beginPath();
    c.rect(box.x, box.y, box.w, box.h);
    c.clip();
    c.globalAlpha = show;
    // Just large enough for the part of the shelf that is on the stage.
    const z = Math.max(
      (cx - Math.max(0, box.x)) / (W / 2),
      (Math.min(W, box.x + box.w) - cx) / (W / 2),
      (cy - Math.max(0, box.y)) / (H / 2),
      (Math.min(H, box.y + box.h) - cy) / (H / 2),
    );
    c.save();
    c.translate(cx, cy);
    c.scale(z, z);
    c.translate(-W / 2, -H / 2);
    b(e);
    c.restore();
    const deep = 1 - seg(q, 0.6, 1);
    if (deep > 0) {
      const d = Math.min(box.w, box.h) * 0.3;
      const shade = (x0: number, y0: number, x1: number, y1: number) => {
        const g = c.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, `rgba(20,12,6,${0.75 * deep})`);
        g.addColorStop(1, "rgba(20,12,6,0)");
        c.fillStyle = g;
        c.fillRect(box.x, box.y, box.w, box.h);
      };
      shade(box.x, 0, box.x + d, 0);
      shade(0, box.y, 0, box.y + d);
      shade(box.x + box.w, 0, box.x + box.w - d * 0.6, 0);
    }
    c.restore();
  };

/* Bare wall → breaker panel: head first into the black cables. */
export const cables =
  (d: Drywall): Passage =>
  (e, q, a, b) => {
    const { c, W, H } = e;
    const t = inOut(q) ** 1.15;
    const s = 16 ** t;
    const k = (s - 1) / 15;
    const [x, y] = d.cables(e);
    const dark = seg(q, 0.42, 0.74);
    if (dark < 1) {
      c.save();
      const [cx, cy] = dive(e, [x, y], s, k ** 0.4);
      c.translate(cx, cy);
      c.scale(s, s);
      c.translate(-x, -y);
      a(e);
      c.restore();
      c.fillStyle = `rgba(13,16,19,${smooth(dark)})`;
      c.fillRect(0, 0, W, H);
    }
    if (dark > 0.98) {
      const show = seg(q, 0.74, 1);
      c.fillStyle = "#0d1013";
      c.fillRect(0, 0, W, H);
      c.save();
      c.globalAlpha = 1;
      const z = lerp(1.18, 1, out(show));
      c.translate(W / 2, H / 2);
      c.scale(z, z);
      c.translate(-W / 2, -H / 2);
      b(e);
      c.restore();
      c.fillStyle = `rgba(13,16,19,${1 - show})`;
      c.fillRect(0, 0, W, H);
    }
  };

/* Breaker panel → plaster: the last lever switches the lamp on. */
export const light =
  (p: Breakers): Passage =>
  (e, q, a, b) => {
    const { c, W, H } = e;
    a(e);
    const [x, y] = p.source(e);
    const far = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) * 1.05;
    const r = far * inOut(q) ** 1.2;
    if (r < 1) return;
    c.save();
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    c.clip();
    b(e);
    c.restore();
    const rim = Math.min(r, 60 + r * 0.22);
    const fade = 1 - seg(q, 0.72, 1);
    const g = c.createRadialGradient(x, y, r - rim, x, y, r + rim * 0.7);
    g.addColorStop(0, "rgba(255,214,140,0)");
    g.addColorStop(0.58, `rgba(255,226,170,${0.85 * fade})`);
    g.addColorStop(1, "rgba(255,190,100,0)");
    c.save();
    c.globalCompositeOperation = "lighter";
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
    c.restore();
  };

/** The blurred shadow of a square, drawn once: a live blur for every flying tile is too slow for phones. */
let shade: HTMLCanvasElement | null = null;
function square() {
  if (shade) return shade;
  const [cv, c] = sheet(160, 160);
  c.shadowColor = "#000";
  c.shadowBlur = 26;
  c.shadowOffsetX = 200;
  c.fillRect(-170, 30, 100, 100);
  return (shade = cv);
}

/* Plaster → tiles: laid row by row from the floor up. */
export const laying =
  (t: Tiles): Passage =>
  (e, q, a) => {
    const { c, H } = e;
    if (q < 0.98) a(e);
    const span = 0.24;
    for (const k of t.list) {
      const up = clamp(1 - (k.y + t.T) / (H + t.T));
      const at = (up * 0.82 + k.roll * 0.18) * (1 - span);
      const f = seg(q, at, at + span);
      if (f <= 0) continue;
      const land = out(f);
      if (f < 1) {
        const big = 1 + 0.45 * (1 - land);
        const w = t.T * big * 1.6;
        c.globalAlpha = 0.6 * (1 - land);
        c.drawImage(square(), k.x + (t.T - w) / 2, k.y + (t.T - w) / 2 + 24 * (1 - land), w, w);
        c.globalAlpha = 1;
        t.one(c, k, 0, 1, big, clamp(f * 4));
      } else {
        c.fillStyle = k.plain ? "#13294c" : "#8b98ab";
        c.fillRect(k.x - 0.5, k.y - 0.5, t.T + 1, t.T + 1);
        t.one(c, k, 0);
      }
    }
  };

/* Tiles → shower: every tile turns over, the bathroom is on the back. */
export const flips =
  (t: Tiles): Passage =>
  (e, q, a, b, spare) => {
    const { c, W, H } = e;
    const back = spare();
    back.c.save();
    b(back);
    back.c.restore();
    c.fillStyle = "#13294c";
    c.fillRect(0, 0, W, H);
    const span = 0.36;
    const d = e.dpr;
    for (const k of t.list) {
      const at = clamp((k.x + t.T) / (W + t.T) * 0.62 + (k.y + t.T) / (H + t.T) * 0.3 + k.roll * 0.08) * (1 - span);
      const f = inOut(seg(q, at, at + span));
      const sx = Math.abs(Math.cos(f * Math.PI));
      if (f < 0.5) {
        t.one(c, k, 1, sx);
        continue;
      }
      // Only the part of the tile that is on the stage has a picture behind it.
      const x0 = Math.max(0, k.x);
      const y0 = Math.max(0, k.y);
      const w = Math.min(W, k.x + t.T) - x0;
      const h = Math.min(H, k.y + t.T) - y0;
      if (w <= 0 || h <= 0) continue;
      const mx = k.x + t.T / 2;
      const gap = f >= 1 ? 0 : 1.2;
      const left = mx + (x0 - mx) * sx;
      const wide = w * sx;
      c.drawImage(back.c.canvas, x0 * d, y0 * d, w * d, h * d, left + gap, y0 + gap, Math.max(0.5, wide - gap * 2) + (f >= 1 ? 0.6 : 0), h - gap * 2 + (f >= 1 ? 0.6 : 0));
      if (f < 1) {
        c.fillStyle = `rgba(8,18,38,${(1 - sx) * 0.5})`;
        c.fillRect(left, y0, wide, h);
      }
    }
  };

/* Shower → yard: one drop leaves the shower head with the next picture inside. */
export const drop =
  (s: Shower): Passage =>
  (e, q, a, b) => {
    const { c, W, H } = e;
    a(e);
    const [x0, y0] = s.head(e);
    const t = inOut(q);
    const r = lerp(0, 1, seg(q, 0, 0.22)) * 16 + (Math.hypot(W, H) * 0.62) * t ** 2.4;
    const x = lerp(x0, W / 2, smooth(seg(q, 0.25, 0.9)));
    const y = lerp(y0 + r * 0.8, H / 2, smooth(seg(q, 0.2, 0.9)));
    const tail = lerp(1.9, 1, smooth(seg(q, 0.2, 0.7)));
    const p = new Path2D();
    p.moveTo(x, y - r * tail);
    p.bezierCurveTo(x + r * 0.32, y - r * lerp(0.95, 1, seg(q, 0.2, 0.7)), x + r, y - r * 0.55, x + r, y);
    p.arc(x, y, r, 0, Math.PI);
    p.bezierCurveTo(x - r, y - r * 0.55, x - r * 0.32, y - r * lerp(0.95, 1, seg(q, 0.2, 0.7)), x, y - r * tail);
    c.save();
    c.shadowColor = "rgba(10,40,50,.45)";
    c.shadowBlur = Math.min(60, r * 0.3);
    c.shadowOffsetY = Math.min(30, r * 0.1);
    c.fillStyle = "#bfe6ee";
    c.fill(p);
    c.restore();
    c.save();
    c.clip(p);
    // The picture inside is always just large enough for the part of the drop that is on the stage.
    const z = Math.max(
      (x - Math.max(0, x - r)) / (W / 2),
      (Math.min(W, x + r) - x) / (W / 2),
      (y - Math.max(0, y - r * tail)) / (H / 2),
      (Math.min(H, y + r) - y) / (H / 2),
    );
    c.save();
    c.translate(x, y);
    c.scale(z, z);
    c.translate(-W / 2, -H / 2);
    b(e);
    c.restore();
    const glass = 1 - seg(q, 0.7, 0.98);
    if (glass > 0) {
      const g = c.createRadialGradient(x - r * 0.2, y - r * 0.25, r * 0.35, x, y, r * 1.12);
      g.addColorStop(0, "rgba(210,245,255,0)");
      g.addColorStop(0.72, `rgba(150,220,240,${0.22 * glass})`);
      g.addColorStop(1, `rgba(12,70,96,${0.75 * glass})`);
      c.fillStyle = g;
      c.fillRect(x - r * 2, y - r * 3, r * 4, r * 5);
      c.strokeStyle = `rgba(255,255,255,${0.85 * glass})`;
      c.lineWidth = Math.max(1.5, r * 0.05);
      c.lineCap = "round";
      c.beginPath();
      c.arc(x, y, r * 0.82, Math.PI * 1.08, Math.PI * 1.36);
      c.stroke();
    }
    c.restore();
  };

/* Well → the end: the water comes up and takes the whole stage. */
export const flood =
  (w: Well): Passage =>
  (e, q, a, b) => {
    const { c, W, H } = e;
    const T = e.now / 1000;
    a(e);
    const [mx, my] = w.mouth();
    const jet = Math.sin(clamp(q / 0.62) * Math.PI) ** 0.7;
    if (q > 0 && q < 0.62) {
      const top = my - jet * Math.min(my * 0.8, H * 0.3);
      const bw = e.win.w * 0.055;
      c.fillStyle = "#4cc3ea";
      c.beginPath();
      c.moveTo(mx - bw, my + 4);
      c.quadraticCurveTo(mx - bw * 0.7, lerp(my, top, 0.6), mx - bw * 1.9, top + 14);
      c.quadraticCurveTo(mx, top - 34, mx + bw * 1.9, top + 14);
      c.quadraticCurveTo(mx + bw * 0.7, lerp(my, top, 0.6), mx + bw, my + 4);
      c.fill();
      c.fillStyle = "#c9f1fb";
      for (let i = 0; i < 34; i++) {
        const f = (T * 1.1 + i / 34) % 1;
        const side = i % 2 ? 1 : -1;
        const vx = side * (0.3 + ((i * 37) % 10) / 10) * e.win.w * 0.3;
        c.beginPath();
        c.arc(mx + vx * f, top + 6 - 60 * f * jet + 520 * f * f, 2 + ((i * 13) % 5), 0, TAU);
        c.fill();
      }
    }
    const level = lerp(H * 1.06, -H * 0.08, inOut(seg(q, 0.18, 1)));
    const wave = (x: number, k: number) => level + Math.sin(x * 0.008 + T * 1.7 + k) * 11 + Math.sin(x * 0.019 - T * 2.3 + k * 2) * 6;
    const body = (k: number, lift: number) => {
      const p = new Path2D();
      p.moveTo(0, H + 20);
      for (let x = 0; x <= W + 12; x += 12) p.lineTo(x, wave(x, k) - lift);
      p.lineTo(W + 12, H + 20);
      p.closePath();
      return p;
    };
    c.fillStyle = "rgba(76,195,234,.5)";
    c.fill(body(2, 18));
    c.save();
    c.clip(body(0, 0));
    b(e);
    c.restore();
    c.strokeStyle = "rgba(233,251,255,.85)";
    c.lineWidth = 3;
    c.beginPath();
    for (let x = 0; x <= W + 12; x += 12) c.lineTo(x, wave(x, 0));
    c.stroke();
  };
