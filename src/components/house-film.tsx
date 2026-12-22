"use client";

import { useEffect, useRef, useState } from "react";
import { HOLD, LENGTH, MOVE, SCENES, sceneAt } from "@/components/house/timeline";

export type FilmScene = { id: string; url: string; title: string; text: string; image: string };

/** Scenes with a light background take dark lettering. */
const LIGHT = new Set([2, 3, 7]);

/*
 * One house from the roof down to the well: nine demo sites as one continuous picture.
 * Every scene does what that site does, and the work itself turns into the next scene.
 * All words are ordinary HTML; the picture is drawn by house/film.ts, loaded after them.
 * With reduced motion, or without JavaScript, this is a normal list with pictures.
 */
export function HouseFilm({ hero, final, scenes, labels, prices }: { hero: React.ReactNode; final: React.ReactNode; scenes: FilmScene[]; labels: { open: string; skip: string; scenes: string }; prices: string }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const ui = useRef<HTMLDivElement>(null);
  const bars = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"wait" | "film" | "plain">("wait");
  const [step, setStep] = useState(0);
  const [scene, setScene] = useState(0);
  const [drawn, setDrawn] = useState(false);
  const [live, setLive] = useState(true);

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    const box = ui.current;
    if (!el || !cv || !box) return;
    let dead = false;
    let cleanup = () => {};
    const start = async () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setMode("plain");
      setMode("film");
      const { createFilm } = await import("@/components/house/film");
      if (dead) return;
      let film: ReturnType<typeof createFilm>;
      let shown = -2;
      let now = -1;
      try {
        film = createFilm({
          canvas: cv,
          ui: box,
          track: el,
          onFirst: () => setDrawn(true),
          onFrame: ({ i, p, q }) => {
            const caption = q < 0.14 ? i : q > 0.84 ? i + 1 : -1;
            if (caption !== shown) setStep((shown = caption));
            const main = q > 0.5 ? i + 1 : i;
            if (main !== now) setScene((now = main));
            const list = bars.current?.children;
            if (list) for (let k = 0; k < list.length; k++) (list[k] as HTMLElement).style.setProperty("--f", String(k < i ? 1 : k > i ? 0 : (p * HOLD[i] + q * (MOVE[i] ?? 0)) / (HOLD[i] + (MOVE[i] ?? 0))));
          },
        });
      } catch {
        return setMode("plain");
      }
      const io = new IntersectionObserver(([entry]) => film.run(entry.isIntersecting));
      // The header is see-through only while the film is right behind it.
      const top = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), { rootMargin: "-40px 0px -90% 0px" });
      io.observe(el);
      top.observe(el);
      cleanup = () => {
        io.disconnect();
        top.disconnect();
        film.dispose();
      };
    };
    start();
    return () => {
      dead = true;
      cleanup();
    };
  }, []);

  const go = (i: number) => {
    const el = root.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const top = el.getBoundingClientRect().top + scrollY;
    const y = top + (sceneAt(i) / LENGTH) * (el.offsetHeight - cv.clientHeight);
    scrollTo({ top: y, behavior: Math.abs(i - scene) < 2 ? "smooth" : "instant" });
  };

  const film = mode !== "plain";
  const now = scenes[Math.min(scene, scenes.length - 1)];
  return (
    <section
      ref={root}
      className={`film${film ? "" : " is-plain"}${film && live ? " is-live" : ""}${drawn ? " is-drawn" : ""}`}
      data-tone={LIGHT.has(scene) ? "light" : "dark"}
      data-scene={scene}
      style={{ "--len": LENGTH } as React.CSSProperties}
    >
      <div className="film-stage">
        <div className="film-poster" aria-hidden="true" />
        <canvas ref={canvas} className="film-canvas" aria-hidden="true" />
        <div className="film-scrim" aria-hidden="true" />
        <div className="film-ui" ref={ui}>
          <div className={`film-hero${step === 0 ? " on" : ""}`} inert={film && step !== 0}>
            {hero}
          </div>
          <ol className="film-text">
            {scenes.slice(1).map((s, k) => (
              <li key={s.id} className={step === k + 1 ? "on" : undefined} inert={film && step !== k + 1}>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
                {!film && (
                  <a href={s.url} data-demo={s.id} target="_blank" rel="noopener noreferrer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.image} alt={labels.open} width={1280} height={800} loading="lazy" />
                  </a>
                )}
              </li>
            ))}
          </ol>
          <div className={`film-final${step === SCENES - 1 ? " on" : ""}`} inert={film && step !== SCENES - 1}>
            {final}
          </div>
          {film && (
            <>
              <a className={`film-bar${scene < scenes.length ? " on" : ""}`} href={now.url} data-demo={now.id} target="_blank" rel="noopener noreferrer" inert={scene >= scenes.length}>
                <span key={now.id}>
                  {now.url.slice(8).split(".")[0]}
                  <i>.vercel.app</i>
                </span>
                <b>{labels.open}</b>
              </a>
              <div className="film-foot">
                <div className="film-ticks" ref={bars} role="group" aria-label={labels.scenes}>
                  {scenes.map((s, i) => (
                    <button key={s.id} type="button" onClick={() => go(i)} aria-label={s.title} aria-current={scene === i || undefined} />
                  ))}
                </div>
                <a className="film-skip" href={prices}>
                  {labels.skip}
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
