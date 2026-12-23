"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { HouseDrawing } from "@/components/house-drawing";
import type { createStage } from "@/components/house/stage";
import type { CaseId } from "@/data/demos";
import { HOUSE_COPY, ROOMS, THINGS, type RoomId, type ThingId } from "@/data/house";
import type { PageLang } from "@/data/sites";

type Sites = Partial<Record<CaseId, { url: string; name: string }>>;

/*
 * The first screen: a house that answers to a press. Every place opens a scene from house/*,
 * the same ones as in the film, played by house/stage.ts. The open room is kept in the history,
 * so the phone's Back button returns to the house.
 */
export function HouseHome({ lang, sites, prices, children }: { lang: PageLang; sites: Sites; prices: string; children: React.ReactNode }) {
  const t = HOUSE_COPY[lang];
  const box = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<ReturnType<typeof createStage> | null>(null);
  const timer = useRef(0);
  const [room, setRoom] = useState<RoomId | null>(null);
  const [thing, setThing] = useState<ThingId>("roof");
  const [ready, setReady] = useState(false);
  const [colour, setColour] = useState(0);

  const stop = useCallback(() => {
    clearTimeout(timer.current);
    stage.current?.dispose();
    stage.current = null;
    if (dialog.current?.open) dialog.current.close();
    if (box.current) box.current.style.transform = "";
    setRoom(null);
  }, []);

  const play = useCallback(async (id: ThingId) => {
    setThing(id);
    setColour(0);
    const cv = canvas.current;
    if (!cv) return;
    if (!stage.current) {
      const { createStage } = await import("@/components/house/stage");
      if (!dialog.current?.open || stage.current) return;
      stage.current = createStage(cv, () => setReady(true));
    }
    stage.current.open(id).catch(() => {});
  }, []);

  useEffect(() => {
    // Coming back from another page: the house is shown whole, so the old mark must go.
    if (history.state?.house) history.replaceState({ ...history.state, house: undefined }, "");
    const back = () => {
      if (!history.state?.house) stop();
    };
    addEventListener("popstate", back);
    return () => {
      removeEventListener("popstate", back);
      clearTimeout(timer.current);
      stage.current?.dispose();
      stage.current = null;
    };
  }, [stop]);

  const enter = (id: RoomId) => {
    const el = box.current;
    const r = ROOMS.find((k) => k.id === id);
    if (!el || !r || room) return;
    setRoom(id);
    setReady(false);
    setThing(r.things[0]);
    import("@/components/house/stage");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still) {
      // The camera flies into the room: its place in the drawing grows to the whole window.
      const b = el.getBoundingClientRect();
      const k = b.width / 1000;
      const [x, y, w, h] = r.box;
      const s = Math.min(9, Math.max(innerWidth / (w * k), innerHeight / (h * k)));
      el.style.transform = `translate(${innerWidth / 2 - b.left - (x + w / 2) * k * s}px,${innerHeight / 2 - b.top - (y + h / 2) * k * s}px) scale(${s})`;
    }
    timer.current = window.setTimeout(
      () => {
        dialog.current?.showModal();
        history.pushState({ house: id }, "", location.href);
        play(r.things[0]);
      },
      still ? 0 : 480,
    );
  };

  /** Another room without going back to the house first. */
  const move = (id: RoomId) => {
    setReady(false);
    setRoom(id);
    play(ROOMS.find((k) => k.id === id)!.things[0]);
    dialog.current?.querySelector(".room-panel")?.scrollTo(0, 0);
  };
  const leave = () => {
    if (history.state?.house) history.back();
    else stop();
  };

  const at = ROOMS.findIndex((k) => k.id === room);
  const here = ROOMS[at];
  const next = ROOMS[(at + 1) % ROOMS.length];
  const { site, acts, colours } = THINGS[thing];
  const words = t.things[thing];
  const from = sites[site];
  return (
    <section className={`house${room ? " is-in" : ""}`}>
      <div className="house-say">
        <h1>{t.title}</h1>
        <p>{t.who}</p>
        <p className="house-how">{t.how}</p>
        <div className="acts">
          <a className="house-prices" href="#prices">
            {t.prices}
          </a>
          {children}
        </div>
      </div>
      <div className="house-box" ref={box}>
        <HouseDrawing />
        {ROOMS.map(({ id, box: [x, y, w, h], shape }) => (
          <button key={id} type="button" className="spot" data-room={id} onClick={() => enter(id)} style={{ left: `${x / 10}%`, top: `${y / 9.4}%`, width: `${w / 10}%`, height: `${h / 9.4}%` }}>
            <i style={{ clipPath: shape }} />
            <span>{t.rooms[id]}</span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="room"
        aria-label={words.title}
        onCancel={(e) => {
          e.preventDefault();
          leave();
        }}
      >
        {here && (
          <>
            <div className={`room-view${ready ? " is-ready" : ""}`}>
              <canvas ref={canvas} aria-hidden="true" />
              <button type="button" className="room-back" onClick={leave}>
                <svg viewBox="0 0 20 18" width="20" height="18" aria-hidden="true">
                  <path d="M10 0 0 9h3v9h5v-6h4v6h5V9h3z" fill="currentColor" />
                </svg>
                {t.back}
              </button>
            </div>
            <div className="room-panel">
              {here.things.length > 1 && (
                <div className="room-tabs" role="group" aria-label={t.rooms[here.id]}>
                  {here.things.map((id) => (
                    <button key={id} type="button" aria-pressed={thing === id} onClick={() => play(id)}>
                      {t.things[id].name}
                    </button>
                  ))}
                </div>
              )}
              <h2>{words.title}</h2>
              <p className="room-how">{words.how}</p>
              {colours && (
                <div className="room-colours" role="group" aria-label={t.colour}>
                  {colours.map((c, i) => (
                    <button
                      key={c}
                      type="button"
                      aria-label={words.colours?.[i]}
                      title={words.colours?.[i]}
                      aria-pressed={colour === i}
                      style={{ background: c }}
                      onClick={() => {
                        setColour(i);
                        stage.current?.colour(c);
                      }}
                    />
                  ))}
                </div>
              )}
              <div className="room-acts">
                {acts.map((a, i) => (
                  <button key={a} type="button" onClick={() => stage.current?.act(a)}>
                    {words.acts[i]}
                  </button>
                ))}
              </div>
              <p className="room-what">{words.what}</p>
              {from && (
                <a className="room-site" href={from.url} data-demo={site} target="_blank" rel="noopener noreferrer">
                  <span>
                    <small>{t.from}</small>
                    {from.name}
                  </span>
                  <b>{t.site}</b>
                </a>
              )}
              <div className="room-foot">
                <button type="button" onClick={() => move(next.id)}>
                  {t.next}: {t.rooms[next.id]}
                </button>
                <Link href={prices}>{t.prices}</Link>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
