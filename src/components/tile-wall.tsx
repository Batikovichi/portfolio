"use client";

import { useEffect, useRef, useState } from "react";
import { TIMELINE } from "@/components/tile-wall-timeline";

export type WallCase = { id: string; name: string; url: string };
type Chapter = { title: string; text: string };

/** Scroll position at which each caption takes over: 0 hero, 1..4 chapters, 5 final. */
const STEPS = [0.055, TIMELINE.level[1], TIMELINE.flips[1][0], TIMELINE.flips[2][0], 0.92];

/*
 * Hero and "how it works" in one pinned scene: see tile-wall-scene.ts for the 3D part.
 * All text is ordinary HTML rendered on the server; the 3D library loads after it.
 * Without WebGL, or with reduced motion, the section becomes a normal page with pictures.
 */
export function TileWall({ hero, final, chapters, cases, openLabel, toasts }: { hero: React.ReactNode; final: React.ReactNode; chapters: Chapter[]; cases: WallCase[]; openLabel: string; toasts: string[] }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0);
  const [plain, setPlain] = useState(false);
  const [live, setLive] = useState(false);
  const ids = cases.map((c) => c.id).join();

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    let dead = false;
    let cleanup = () => {};

    const start = async () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setPlain(true);
      const { createWall } = await import("@/components/tile-wall-scene");
      if (dead) return;
      let wall: ReturnType<typeof createWall>;
      try {
        wall = createWall({
          canvas: cv,
          images: ids.split(",").map((id) => ({ desktop: `/wall/${id}-d.webp`, mobile: `/wall/${id}-m.webp` })),
          onReady: () => (dirty = true),
        });
      } catch {
        return setPlain(true);
      }

      let raf = 0;
      let visible = false;
      let dirty = true;
      let target = 0;
      let p = 0;
      let born = 0;
      let last = 0;
      let current = -1;
      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

      const measure = () => {
        const r = el.getBoundingClientRect();
        const dist = r.height - cv.clientHeight;
        target = dist > 0 ? Math.min(1, Math.max(0, -r.top / dist)) : 0;
      };
      const size = () => {
        wall.resize(cv.clientWidth, cv.clientHeight);
        measure();
        dirty = true;
      };
      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        born ||= now;
        const dt = Math.min(0.25, (now - last) / 1000);
        last = now;
        const intro = Math.min(1, (now - born) / 1700);
        // Critically damped follow: the wall has weight, but the page itself scrolls natively.
        const k = 1 - Math.exp(-dt * 9);
        const move = Math.abs(target - p) > 0.00005;
        p = move ? p + (target - p) * k : target;
        const px = pointer.tx - pointer.x;
        const py = pointer.ty - pointer.y;
        pointer.x += px * k * 0.6;
        pointer.y += py * k * 0.6;
        // Nothing changed: skip the frame and let the phone rest.
        if (!dirty && !move && intro >= 1 && Math.abs(px) + Math.abs(py) < 0.002 && !wall.hasFloating(p)) return;
        dirty = false;
        wall.render(p, intro, now / 1000, pointer.x, pointer.y);
        const next = STEPS.filter((s) => p >= s).length;
        if (next !== current) {
          current = next;
          setStep(next);
        }
      };
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        pointer.tx = (e.clientX / innerWidth) * 2 - 1;
        pointer.ty = (e.clientY / innerHeight) * 2 - 1;
      };
      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting === visible) return;
        visible = entry.isIntersecting;
        setLive(visible); // the header is see-through while the wall is behind it
        cancelAnimationFrame(raf);
        if (visible) {
          last = performance.now();
          dirty = true;
          raf = requestAnimationFrame(tick);
        }
      });
      const ro = new ResizeObserver(size);
      size();
      p = target;
      ro.observe(cv);
      io.observe(el);
      addEventListener("scroll", measure, { passive: true });
      addEventListener("pointermove", onMove, { passive: true });
      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        removeEventListener("scroll", measure);
        removeEventListener("pointermove", onMove);
        wall.dispose();
      };
    };
    start();
    return () => {
      dead = true;
      cleanup();
    };
  }, [ids]);

  // Which demo site the wall shows right now.
  const shown = step >= 4 ? 2 : step === 3 ? 1 : step === 2 ? 0 : -1;

  return (
    <section ref={root} className={`wall${plain ? " is-plain" : ""}${live ? " is-live" : ""}`} data-step={step}>
      <div className="wall-stage">
        {!plain && <canvas ref={canvas} className="wall-canvas" aria-hidden="true" />}
        <div className="wall-inner">
          <div className="wall-hero" inert={!plain && step > 0}>{hero}</div>
          <ol className="wall-steps">
            {chapters.map((c, i) => (
              <li key={c.title} className={step === i + 1 ? "on" : undefined}>
                <h2>{c.title}</h2>
                <p>{c.text}</p>
                {/* Chapters 2–4 have a real site on the wall; the plain version shows it as a picture. */}
                {i > 0 && cases[i - 1] && (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {plain && <img src={`/wall/${cases[i - 1].id}-d.webp`} alt="" width={1600} height={1000} loading="lazy" />}
                    <a href={cases[i - 1].url} target="_blank" rel="noopener noreferrer" tabIndex={plain || shown === i - 1 ? undefined : -1}>
                      {openLabel}: {cases[i - 1].name}
                    </a>
                  </>
                )}
              </li>
            ))}
            <li className={`wall-final${step === 5 ? " on" : ""}`} inert={!plain && step !== 5}>{final}</li>
          </ol>
          <div className="wall-toasts" aria-hidden="true">
            {toasts.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
