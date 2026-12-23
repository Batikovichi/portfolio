import type { ActId, ThingId } from "@/data/house";
import { Breakers } from "./breakers";
import { Drywall } from "./drywall";
import { clamp, working, type Env, type Scene } from "./kit";
import { Plaster } from "./plaster";
import { Roof } from "./roof";
import { Room } from "./room";
import { Shower } from "./shower";
import { Tiles } from "./tiles";
import { Wardrobe } from "./wardrobe";
import { Well } from "./well";

/** Where a scene goes when a button is pressed: position 0..1 and seconds for the whole way. */
type Way = [to: number, secs: number];
/** What a scene does by itself when it opens: enough to show that it is alive, the rest is the visitor's. */
const START: Partial<Record<ThingId, Way>> = { drywall: [0.42, 7], wardrobe: [0.2, 3], plaster: [1, 9], shower: [0.2, 1], breakers: [0.3, 3], tiles: [0.02, 1] };
const WAYS: Partial<Record<ThingId, Partial<Record<ActId, Way>>>> = {
  roof: { wash: [0.46, 9], paint: [1, 10] },
  drywall: { off: [1, 4], on: [0.05, 2.5] },
  wardrobe: { open: [1, 3], shut: [0, 1] },
  plaster: { lamp: [1, 7] },
  shower: { on: [0.2, 0.3], off: [1, 0.3] },
  breakers: { on: [1, 2.2], off: [0, 1] },
  tiles: { pattern: [0.5, 4], other: [1, 4] },
  well: { dig: [1, 8], again: [0, 0.8] },
};

/** Plays one scene of the house on its own canvas; the visitor's hand always goes first. */
export function createStage(canvas: HTMLCanvasElement, onReady: () => void) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) throw new Error("no canvas");
  const e: Env = {
    c: ctx, W: 0, H: 0, S: 0, dpr: 1, wide: false, win: { x: 0, y: 0, w: 0, h: 0 }, now: 0, dt: 0,
    hand: { x: 0, y: 0, inside: false, down: false, mouse: true, at: 0 },
  };
  let thing: ThingId = "roof";
  let scene: Scene | null = null;
  let p = 0;
  let goal = 0;
  let speed = 0.2;
  let shown = false;
  let raf = 0;
  let last = 0;
  let turn = 0;
  let cap = 2;
  let slow = 0;

  const size = () => {
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    if (!W || !H) return;
    e.W = W;
    e.H = e.S = H;
    e.wide = thing === "roof" || (thing !== "well" && W > 620);
    e.dpr = Math.min(devicePixelRatio || 1, cap);
    e.win = { x: 0, y: 0, w: W, h: H };
    canvas.width = Math.round(W * e.dpr);
    canvas.height = Math.round(H * e.dpr);
    if (shown) scene?.size?.(e);
  };
  const go = ([to, secs]: Way) => {
    goal = to;
    speed = 1 / secs;
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const gap = now - last;
    last = now;
    e.now = now;
    e.dt = Math.min(0.05, gap / 1000);
    if (!scene || !shown || !e.W) return;
    // While the visitor washes or paints by hand, the scene waits.
    if (!((thing === "roof" || thing === "plaster" || thing === "drywall") && working(e, 700))) p = p < goal ? Math.min(goal, p + e.dt * speed) : Math.max(goal, p - e.dt * speed);
    const t0 = performance.now();
    ctx.setTransform(e.dpr, 0, 0, e.dpr, 0, 0);
    ctx.save();
    scene.draw(e, p, true);
    ctx.restore();
    // A slow phone gets fewer pixels instead of fewer frames.
    slow = clamp(slow + (gap > 26 && gap < 200 && performance.now() - t0 > 5 ? 1 : -0.6), 0, 40);
    if (slow > 24 && cap > 1) {
      cap -= 0.5;
      slow = 0;
      const k = Math.min(devicePixelRatio || 1, cap);
      canvas.width = Math.round(e.W * k);
      canvas.height = Math.round(e.H * k);
      e.dpr = k;
    }
  };

  const spot = (ev: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    e.hand.x = ev.clientX - r.left;
    e.hand.y = ev.clientY - r.top;
    e.hand.mouse = ev.pointerType === "mouse";
    e.hand.at = performance.now();
  };
  let from = { x: 0, y: 0 };
  const down = (ev: PointerEvent) => {
    if (ev.button) return;
    spot(ev);
    e.hand.down = true;
    from = { x: ev.clientX, y: ev.clientY };
    try {
      canvas.setPointerCapture(ev.pointerId);
    } catch {}
  };
  const move = (ev: PointerEvent) => {
    if (ev.pointerType === "mouse" || e.hand.down) spot(ev);
  };
  const up = (ev: PointerEvent) => {
    if (!e.hand.down) return;
    e.hand.down = false;
    if (ev.type !== "pointerup" || Math.hypot(ev.clientX - from.x, ev.clientY - from.y) > 12) return;
    if (scene instanceof Well) {
      // One ring per press; the sixth one reaches the water.
      const rings = Math.round((goal - 0.02) / 0.1 + 0.001);
      if (goal < 0.6) go(rings >= 5 ? [1, 6] : [0.02 + 0.1 * (Math.max(0, rings) + 1), 6]);
    } else scene?.tap?.(e.hand.x, e.hand.y, e);
  };
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  const ro = new ResizeObserver(size);
  ro.observe(canvas);
  raf = requestAnimationFrame(frame);

  const make = (id: ThingId): Scene => {
    switch (id) {
      case "roof": return new Roof();
      case "drywall": return new Drywall();
      case "wardrobe": return new Wardrobe();
      case "plaster": return new Plaster();
      case "shower": return new Shower();
      case "breakers": return new Breakers();
      case "tiles": return new Tiles();
      case "well": return new Well(true);
      default: return new Room(true);
    }
  };

  return {
    async open(id: ThingId) {
      const mine = ++turn;
      const same = scene instanceof Room && (id === "floor" || id === "walls");
      thing = id;
      e.hand.at = 0;
      if (!same) {
        shown = false;
        scene = make(id);
        p = goal = 0;
        await scene.load(true);
        if (mine !== turn) return;
        size();
        scene.size?.(e);
        shown = true;
      }
      const way = START[id];
      if (way) go(way);
      if (scene instanceof Room) {
        scene.brush = id === "walls";
        if (id === "floor" && !scene.paved) scene.pave("wood");
        if (id === "walls" && !scene.rolled) scene.roll(1 / 3);
      }
      onReady();
    },
    act(id: ActId) {
      e.hand.at = 0;
      if (scene instanceof Room) {
        if (id === "roll") scene.roll(1);
        else if (id === "wood" || id === "concrete") scene.pave(id);
        return;
      }
      if (scene instanceof Wardrobe || scene instanceof Breakers) scene.forget();
      if (id === "lamp") p = 0;
      if (scene instanceof Roof) {
        if (id === "wash" && p > 0.46) p = 0;
        if (id === "paint") {
          if (p >= 1) scene.again();
          p = Math.max(0.48, p >= 1 ? 0 : p);
        }
      }
      const way = WAYS[thing]?.[id];
      if (way) go(way);
    },
    colour(hex: string) {
      if (scene instanceof Room) scene.tint(hex);
      if (scene instanceof Roof) {
        scene.tint(hex);
        p = goal = 0.49;
      }
    },
    dispose() {
      turn++;
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    },
  };
}
