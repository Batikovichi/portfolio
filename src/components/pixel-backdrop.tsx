"use client";

import { useEffect, useRef } from "react";

/*
 * Decorative pixel backdrop for the business pages: green pixels along the left and
 * right edges that thin out toward a clear centre and drift slowly upward, plus a small
 * pixel dragon flying across. Purely visual (aria-hidden), no pointer events, and it
 * stands still for visitors who ask for reduced motion.
 */

const CELL = 14;
const GREENS = ["#b9db9b", "#8fc074", "#6f9a63", "#4f7d45", "#d7ebc4"];

// Cheap deterministic hash, so every pixel keeps its colour and place between frames.
const hash = (x: number, y: number) => {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};

export function PixelBackdrop() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = 0;
    let drift = 0;

    const draw = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (el.width !== w || el.height !== h) {
        el.width = w;
        el.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / CELL);
      const rows = Math.ceil(h / CELL) + 1;
      // Edge band: wide on desktop, narrow on phones so text stays clean.
      const band = w < 700 ? 0.09 : Math.min(0.3, Math.max(0.12, 180 / w));
      const shift = Math.floor(drift / CELL);
      const sub = drift % CELL;
      for (let c = 0; c < cols; c++) {
        const t = (c + 0.5) / cols; // 0..1 across the screen
        const edge = Math.min(t, 1 - t); // 0 at the edges, 0.5 in the centre
        if (edge > band) continue;
        const density = Math.pow(1 - edge / band, 2.2) * 0.75;
        for (let r = 0; r < rows; r++) {
          const n = hash(c, r + shift);
          if (n > density) continue;
          ctx.globalAlpha = 0.25 + 0.6 * (1 - edge / band) * (0.6 + 0.4 * hash(r + shift, c));
          ctx.fillStyle = GREENS[Math.floor(hash(c + 7, r + shift) * GREENS.length)];
          ctx.fillRect(c * CELL, r * CELL - sub, CELL - 2, CELL - 2);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      // ~15 fps is plenty for a slow drift and keeps the CPU quiet.
      if (now - last > 66) {
        drift += 1.2;
        last = now;
        draw();
      }
      raf = requestAnimationFrame(tick);
    };

    draw();
    if (!still) raf = requestAnimationFrame(tick);
    const onResize = () => draw();
    addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="pixel-backdrop" aria-hidden="true">
      <canvas ref={canvas} />
      <div className="pixel-dragon">
        <PixelDragon />
      </div>
    </div>
  );
}

// 16 × 11 sprite, two frames (wings up / wings down). Letters map to colours below.
const FRAME_UP = [
  "....WW..........",
  "...WWWW.........",
  "..WWWWWW...GGG..",
  "...WWWWW..GGKGG.",
  "....WWGGGGGGGGGF",
  "D..GGGGGGGGGLL..",
  ".DGGGGGGGGGLL...",
  "..GGLLLLLGG.....",
  "...GGLLLGG......",
  "...G.G..G.G.....",
  "...D.D..D.D.....",
];
const FRAME_DOWN = [
  "................",
  "................",
  "...........GGG..",
  "..........GGKGG.",
  "...GGGGGGGGGGGGF",
  "D.GGWWWWWGGGLL..",
  ".DGWWWWWGGGLL...",
  "..GGWWWLLGG.....",
  "...GGLLLGG......",
  "...G.G..G.G.....",
  "...D.D..D.D.....",
];
const COLORS: Record<string, string> = { G: "#5d9b4a", D: "#2f5d2e", L: "#cfe8a8", W: "#8fc074", K: "#13231f", F: "#f2a65a" };

function Sprite({ rows, className }: { rows: string[]; className: string }) {
  return (
    <g className={className}>
      {rows.flatMap((row, y) =>
        [...row].map((ch, x) => (ch === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={COLORS[ch]} />)),
      )}
    </g>
  );
}

function PixelDragon() {
  return (
    <svg viewBox="0 0 16 11" width="64" height="44" shapeRendering="crispEdges">
      <Sprite rows={FRAME_UP} className="dragon-up" />
      <Sprite rows={FRAME_DOWN} className="dragon-down" />
    </svg>
  );
}
