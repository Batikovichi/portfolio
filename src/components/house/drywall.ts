import { clamp, cover, homography, image, inOut, lerp, seg, trace, working, type Env, type Fit, type Pt, type Scene } from "./kit";

/* Photo: 960 × 1280. Corners of the front wall: top left, top right, bottom right, bottom left. */
const WALL = homography([[338, 57], [755, 293], [722, 970], [314, 1235]]);
const V0 = 0.06;
const V1 = 0.955;
/** The black cables on the floor: the camera dives into them. */
const CABLES: Pt = [640, 962];

export class Drywall implements Scene {
  panel = "#b4dccd";
  private shut!: HTMLImageElement;
  private open!: HTMLImageElement;
  private u = 0.2;
  private own = 0;
  private ready = false;

  async load() {
    [this.shut, this.open] = await Promise.all(["wall-closed", "wall-open"].map((n) => image(`/house/${n}.webp`)));
    this.ready = true;
  }

  fit(e: Env): Fit {
    return cover(e.win, 960, 1280, 0.62, e.wide ? 0.55 : 0.6);
  }

  cables(e: Env): Pt {
    const f = this.fit(e);
    return [f.x + CABLES[0] * f.s, f.y + CABLES[1] * f.s];
  }

  busy() {
    return this.own > 0.01 && this.own < 0.99;
  }

  draw(e: Env, p: number, on: boolean) {
    const { c, win } = e;
    c.fillStyle = this.panel;
    c.fillRect(0, 0, e.W, e.H);
    if (!this.ready) return;
    const f = this.fit(e);
    c.save();
    c.beginPath();
    c.rect(win.x, win.y, win.w, win.h);
    c.clip();
    c.translate(f.x, f.y);
    c.scale(f.s, f.s);
    c.drawImage(this.shut, 0, 0, 960, 1280);

    // The slit walks along the wall, then the whole sheet comes off.
    const walk = seg(p, 0.06, 0.66);
    const auto = walk < 0.55 ? lerp(0.16, 0.82, inOut(walk / 0.55)) : lerp(0.82, 0.5, inOut((walk - 0.55) / 0.45));
    const hand = on && working(e, 1800) && e.hand.x > win.x && e.hand.y < win.y + win.h && p < 0.7;
    this.own = clamp(this.own + (hand ? 1 : -1) * e.dt * 4);
    let goal = auto;
    if (hand) {
      const x = (e.hand.x - f.x) / f.s;
      let lo = 0;
      let hi = 1;
      for (let i = 0; i < 16; i++) {
        const m = (lo + hi) / 2;
        if (WALL.to(m, 0.62)[0] < x) lo = m;
        else hi = m;
      }
      goal = clamp(lo, 0.1, 0.88);
    }
    this.u = this.own > 0 ? lerp(this.u, goal, 1 - Math.exp(-e.dt * 14)) : auto;
    const w = lerp(0.19 * inOut(seg(p, 0, 0.1)), 1.1, inOut(seg(p, 0.7, 0.96)));
    if (w > 0.004) {
      const a = clamp(this.u - w, 0.012, 1);
      const b = clamp(this.u + w, 0, 0.985);
      const P = WALL.to;
      const poly = (pts: Pt[]) => {
        c.beginPath();
        trace(c, pts);
      };
      const hole: Pt[] = [P(a, V0), P(b, V0), P(b, V1), P(a, V1)];
      c.save();
      poly(hole);
      c.clip();
      c.drawImage(this.open, 0, 0, 960, 1280);
      // Depth of the cut: shadow from the left and from above, plaster edge on the right and below.
      const s = Math.min(0.05, (b - a) / 4);
      c.fillStyle = "rgba(10,22,18,.34)";
      poly([P(a, V0), P(a + s, V0), P(a + s, V1), P(a, V1)]);
      c.fill();
      poly([P(a, V0), P(b, V0), P(b, V0 + 0.018), P(a, V0 + 0.018)]);
      c.fill();
      const t = Math.min(0.016, (b - a) / 6);
      c.fillStyle = "#eef3ee";
      poly([P(b - t, V0), P(b, V0), P(b, V1), P(b - t, V1)]);
      c.fill();
      c.fillStyle = "#d5ded8";
      poly([P(a, V1 - 0.008), P(b, V1 - 0.008), P(b, V1), P(a, V1)]);
      c.fill();
      c.restore();
      c.strokeStyle = "#e5281b";
      c.lineWidth = 2.6;
      poly(hole);
      c.stroke();
    }
    c.restore();
  }
}
