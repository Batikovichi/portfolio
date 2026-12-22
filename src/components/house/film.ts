import { Breakers } from "./breakers";
import { Drywall } from "./drywall";
import { clamp, sheet, type Env, type Scene } from "./kit";
import { cables, doors, drips, drop, flips, flood, laying, light, niche, type Passage } from "./passages";
import { Plaster } from "./plaster";
import { Roof } from "./roof";
import { Room } from "./room";
import { Shower } from "./shower";
import { Tiles } from "./tiles";
import { LENGTH, locate, SCENES } from "./timeline";
import { Wardrobe } from "./wardrobe";
import { Deep, Well } from "./well";

export type FilmState = { i: number; p: number; q: number; at: number };

/** Runs the film: loads scenes as they come near, follows the scroll, draws only when something moves. */
export function createFilm(o: { canvas: HTMLCanvasElement; ui: HTMLElement; track: HTMLElement; onFirst: () => void; onFrame: (s: FilmState) => void }) {
  const ctx = o.canvas.getContext("2d", { alpha: false });
  if (!ctx) throw new Error("no canvas");

  const roof = new Roof();
  const room = new Room();
  const wardrobe = new Wardrobe();
  const drywall = new Drywall();
  const breakers = new Breakers();
  const plaster = new Plaster();
  const tiles = new Tiles();
  const shower = new Shower();
  const well = new Well();
  const scenes: Scene[] = [roof, room, wardrobe, drywall, breakers, plaster, tiles, shower, well, new Deep()];
  const passages: Passage[] = [drips, doors(wardrobe), niche(wardrobe), cables(drywall), light(breakers), laying(tiles), flips(tiles), drop(shower), flood(well)];

  const e: Env = {
    c: ctx, W: 0, H: 0, S: 0, dpr: 1, wide: true, win: { x: 0, y: 0, w: 0, h: 0 }, now: 0, dt: 0,
    hand: { x: 0, y: 0, inside: false, down: false, mouse: true, at: 0 },
  };
  const loaded = scenes.map(() => 0); // 0 not asked, 1 loading, 2 ready
  const sized = scenes.map(() => false);
  let cap = 1.5;
  let slow = 0;
  let raf = 0;
  let running = false;
  let dirty = true;
  let target = 0;
  let at = 0;
  let last = 0;
  let first = true;
  let dead = false;
  let spareCtx: CanvasRenderingContext2D | null = null;

  const need = (i: number) => {
    if (i < 0 || i >= SCENES || loaded[i]) return;
    loaded[i] = 1;
    scenes[i]
      .load(e.wide)
      .then(() => {
        if (dead) return;
        loaded[i] = 2;
        sized[i] = false;
        dirty = true;
        if (i === 0) [1, 2].forEach(need);
      })
      .catch(() => (loaded[i] = 0));
  };
  const ready = (i: number) => {
    if (loaded[i] === 2 && !sized[i]) {
      scenes[i].size?.(e);
      sized[i] = true;
    }
  };

  const measure = () => {
    const r = o.track.getBoundingClientRect();
    const dist = r.height - e.H;
    target = dist > 0 ? clamp(-r.top / dist) * LENGTH : 0;
  };
  const size = () => {
    const W = o.canvas.clientWidth;
    const H = o.canvas.clientHeight;
    if (!W || !H) return;
    const wide = W > H * 1.1;
    if (wide !== e.wide && loaded[0]) {
      loaded[0] = 0; // the roof has its own picture for each layout
    }
    e.W = W;
    e.H = H;
    e.S = o.ui.clientHeight || H;
    e.wide = wide;
    e.dpr = Math.min(devicePixelRatio || 1, wide ? cap : cap + 0.5);
    e.win = wide ? { x: Math.round(W * 0.44), y: 0, w: W - Math.round(W * 0.44), h: H } : { x: 0, y: 0, w: W, h: Math.round(e.S * 0.58) };
    o.canvas.width = Math.round(W * e.dpr);
    o.canvas.height = Math.round(H * e.dpr);
    spareCtx = null;
    sized.fill(false);
    need(0);
    measure();
    dirty = true;
  };

  const spare = () => {
    if (!spareCtx) spareCtx = sheet(e.W * e.dpr, e.H * e.dpr)[1];
    spareCtx.setTransform(e.dpr, 0, 0, e.dpr, 0, 0);
    return { ...e, c: spareCtx };
  };

  const frame = (now: number) => {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const gap = now - last;
    last = now;
    e.now = now;
    e.dt = Math.min(0.05, gap / 1000);
    const d = target - at;
    // Follows the page with a little weight. A jump through the menu skips the way.
    at = Math.abs(d) > 2.6 || Math.abs(d) < 0.0004 ? target : at + d * (1 - Math.exp(-e.dt * 10));
    const { i, p, q } = locate(at);
    for (let k = i; k <= i + 2; k++) need(k);
    ready(i);
    if (i + 1 < SCENES) ready(i + 1);
    const awake = dirty || d !== 0 || now - e.hand.at < 2200 || scenes[i].busy?.(p) || (q > 0 && scenes[i + 1]?.busy?.(0));
    if (!awake || loaded[i] !== 2) return;
    dirty = false;

    const t0 = performance.now();
    ctx.setTransform(e.dpr, 0, 0, e.dpr, 0, 0);
    ctx.save();
    if (q <= 0) scenes[i].draw(e, p, true);
    else if (q >= 1) scenes[i + 1].draw(e, 0, false);
    else passages[i](e, q, (v) => scenes[i].draw(v, 1, false), (v) => scenes[i + 1].draw(v, 0, false), spare);
    ctx.restore();
    o.onFrame({ i, p, q, at });
    if (first && i === 0) {
      first = false;
      o.onFirst();
    } else if (first && loaded[i] === 2) {
      first = false;
      o.onFirst();
    }

    // A slow phone gets fewer pixels instead of fewer frames.
    slow = clamp(slow + (gap > 26 && gap < 200 && performance.now() - t0 > 5 ? 1 : -0.6), 0, 40);
    if (slow > 24 && cap > 0.9) {
      cap -= 0.35;
      slow = 0;
      size();
    }
  };

  const spot = (ev: PointerEvent) => {
    const r = o.canvas.getBoundingClientRect();
    e.hand.x = ev.clientX - r.left;
    e.hand.y = ev.clientY - r.top;
    e.hand.mouse = ev.pointerType === "mouse";
    e.hand.at = performance.now();
  };
  let start = { x: 0, y: 0, t: 0 };
  const down = (ev: PointerEvent) => {
    if (ev.button) return;
    spot(ev);
    e.hand.down = true;
    start = { x: ev.clientX, y: ev.clientY, t: performance.now() };
  };
  const move = (ev: PointerEvent) => {
    if (ev.pointerType !== "mouse" && !e.hand.down) return;
    spot(ev);
  };
  const up = (ev: PointerEvent) => {
    if (!e.hand.down) return;
    e.hand.down = false;
    const { i, q } = locate(at);
    if (ev.type === "pointerup" && q <= 0 && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 9 && performance.now() - start.t < 500)
      if (scenes[i].tap?.(e.hand.x, e.hand.y, e)) dirty = true;
  };
  o.canvas.addEventListener("pointerdown", down);
  o.canvas.addEventListener("pointermove", move);
  addEventListener("pointerup", up);
  addEventListener("pointercancel", up);
  addEventListener("scroll", measure, { passive: true });
  const ro = new ResizeObserver(size);
  ro.observe(o.canvas);
  size();
  at = target;

  return {
    run(on: boolean) {
      if (on === running) return;
      running = on;
      cancelAnimationFrame(raf);
      if (on) {
        last = performance.now();
        dirty = true;
        raf = requestAnimationFrame(frame);
      }
    },
    dispose() {
      dead = true;
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      o.canvas.removeEventListener("pointerdown", down);
      o.canvas.removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
      removeEventListener("scroll", measure);
    },
  };
}
