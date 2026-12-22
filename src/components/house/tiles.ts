import { clamp, image, inOut, rng, seg, sheet, Spring, type Env, type Pt, type Scene } from "./kit";
import { MOTIFS } from "./motifs";

const PALETTES = [
  ["#f3f3f1", "#cfd2d4", "#9a9fa4", "#575b60"],
  ["#f3f6f7", "#c3d3e2", "#6590bd", "#1d3f74"],
  ["#f6f4ea", "#ffc928", "#6590bd", "#1d3f74"],
];
const PLAIN = 99;
const SPRITE = 320;

export type Tile = { col: number; row: number; x: number; y: number; plain: boolean; far: number; roll: number };
type Look = { kind: number; pal: number; turn: number };

const wrap = (n: number, m: number) => ((n % m) + m) % m;

export class Tiles implements Scene {
  panel = "#1d3f74";
  T = 160;
  list: Tile[] = [];
  private art = new Map<number, HTMLCanvasElement>();
  private spin = new Map<string, Spring>();
  private under = "";
  private moving = false;
  private ready = false;

  async load() {
    const jobs: Promise<void>[] = [];
    PALETTES.forEach((pal, i) =>
      MOTIFS.forEach((m, k) => {
        const [a, b, cc, d] = pal;
        const css = `.a{fill:${a}}.b{fill:${b}}.c{fill:${cc}}.d{fill:${d}}.sa{fill:none;stroke:${a}}.sd{fill:none;stroke:${d}}`;
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${SPRITE}" height="${SPRITE}"><style>${css}</style>${m}</svg>`;
        jobs.push(
          image(`data:image/svg+xml,${encodeURIComponent(svg)}`).then((im) => {
            const [cv, c] = sheet(SPRITE, SPRITE);
            c.drawImage(im, 0, 0, SPRITE, SPRITE);
            this.gloss(c);
            this.art.set(i * 10 + k, cv);
          }),
        );
      }),
    );
    const [cv, c] = sheet(SPRITE, SPRITE);
    c.fillStyle = this.panel;
    c.fillRect(0, 0, SPRITE, SPRITE);
    this.gloss(c, 0.4);
    this.art.set(PLAIN, cv);
    await Promise.all(jobs);
    this.ready = true;
  }

  private gloss(c: CanvasRenderingContext2D, k = 1) {
    const g = c.createLinearGradient(0, 0, SPRITE, SPRITE);
    g.addColorStop(0, `rgba(255,255,255,${0.2 * k})`);
    g.addColorStop(0.45, "rgba(255,255,255,0)");
    g.addColorStop(1, `rgba(6,16,34,${0.16 * k})`);
    c.fillStyle = g;
    c.fillRect(0, 0, SPRITE, SPRITE);
  }

  size(e: Env) {
    const { win, W, H } = e;
    const T = e.wide ? win.w / Math.max(4, Math.round(win.w / 165)) : W / 4;
    this.T = T;
    const ox = e.wide ? wrap(win.x, T) - T : 0;
    const oy = e.wide ? (H % T) / 2 - T : wrap(win.y + win.h, T) - T;
    const r = rng(41);
    const cx = win.x + win.w / 2;
    const cy = win.y + win.h / 2;
    const reach = Math.hypot(win.w, win.h) / 2;
    this.list = [];
    this.spin.clear();
    const c0 = Math.round((win.x - ox) / T);
    for (let row = 0; oy + row * T < H; row++)
      for (let col = 0; ox + col * T < W - 0.5; col++) {
        const x = ox + col * T;
        const y = oy + row * T;
        const mx = x + T / 2;
        const my = y + T / 2;
        const plain = e.wide ? mx < win.x : my > win.y + win.h;
        this.list.push({ col: col - c0, row, x, y, plain, far: Math.hypot(mx - cx, my - cy) / reach, roll: r() });
      }
  }

  private look(t: Tile, state: number): Look {
    if (t.plain) return { kind: PLAIN, pal: 0, turn: 0 };
    const seed = Math.floor(t.roll * 997);
    if (state === 0) return { kind: seed % MOTIFS.length, pal: 0, turn: seed % 4 };
    const x = wrap(t.col, 2);
    const y = wrap(t.row, 2);
    const at = x ? (y ? 0 : 3) : y ? 1 : 2;
    // Motif 0 looks at a corner after three turns, motif 3 without any.
    if (state === 1) return { kind: 0, pal: 1, turn: (3 + at) % 4 };
    const big = (wrap(Math.floor(t.col / 2), 2) + wrap(Math.floor(t.row / 2), 2)) % 2;
    return { kind: big ? 0 : 4, pal: 2, turn: ((big ? 3 : 0) + at) % 4 };
  }

  busy() {
    return this.moving;
  }

  /** One tile in the state it has at `p`; `sx` squeezes it for a flip, `grow` lifts it off the wall. */
  one(c: CanvasRenderingContext2D, t: Tile, p: number, sx = 1, grow = 1, alpha = 1) {
    if (!this.ready) return;
    const T = this.T;
    const wave = (a: number) => inOut(clamp(seg(p, a, a + 0.36) * 2 - t.far));
    const f1 = wave(0.06);
    const f2 = wave(0.54);
    const f = f2 > 0 ? f2 : f1;
    const from = f2 > 0 ? 1 : 0;
    const look = this.look(t, f < 0.5 ? from : from + 1);
    const flip = t.plain ? 1 : Math.abs(Math.cos(f * Math.PI));
    const s = this.spin.get(`${t.col}_${t.row}`);
    c.save();
    c.globalAlpha *= alpha;
    c.translate(t.x + T / 2, t.y + T / 2);
    c.scale(grow * Math.max(0.01, sx * flip), grow);
    c.rotate(((look.turn + (s?.t ?? 0)) * Math.PI) / 2);
    const cv = this.art.get(look.kind === PLAIN ? PLAIN : look.pal * 10 + look.kind)!;
    const d = T - 2.5;
    c.drawImage(cv, -d / 2, -d / 2, d, d);
    const dim = 1 - Math.min(sx, flip);
    if (dim > 0.02) {
      c.fillStyle = `rgba(8,18,38,${dim * 0.5})`;
      c.fillRect(-d / 2, -d / 2, d, d);
    }
    c.restore();
  }

  draw(e: Env, p: number, on: boolean) {
    const { c } = e;
    c.fillStyle = "#13294c";
    c.fillRect(0, 0, e.W, e.H);
    if (!this.ready) return;
    this.moving = false;
    this.spin.forEach((s) => {
      if (s.step(e.dt)) this.moving = true;
    });
    if (on && e.hand.mouse && e.hand.at > 0 && e.now - e.hand.at < 200) this.touch(e.hand.x, e.hand.y);
    if (!e.wide) {
      // Joints between the photo part and the plain part differ in tone.
      c.fillStyle = "#8b98ab";
      c.fillRect(0, 0, e.W, e.win.y + e.win.h);
    } else {
      c.fillStyle = "#8b98ab";
      c.fillRect(e.win.x, 0, e.win.w, e.H);
    }
    for (const t of this.list) this.one(c, t, p);
  }

  private touch(x: number, y: number) {
    const t = this.list.find((k) => !k.plain && x >= k.x && x < k.x + this.T && y >= k.y && y < k.y + this.T);
    const id = t ? `${t.col}_${t.row}` : "";
    if (id === this.under) return false;
    this.under = id;
    return id ? this.turn(id) : false;
  }

  private turn(id: string) {
    const s = this.spin.get(id) ?? new Spring(0, 0, 120, 14);
    s.goal += 1;
    this.spin.set(id, s);
    this.moving = true;
    return true;
  }

  tap(x: number, y: number) {
    this.under = "";
    return this.touch(x, y);
  }

  centre(t: Tile): Pt {
    return [t.x + this.T / 2, t.y + this.T / 2];
  }
}
