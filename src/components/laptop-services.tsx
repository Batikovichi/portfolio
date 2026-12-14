"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, Bot, Calculator, CalendarCheck, Inbox } from "lucide-react";
import type { BizCopy } from "@/data/business";

const ICONS = [Calculator, Bot, CalendarCheck, Inbox];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => (v < 0.5 ? 2 * v * v : 1 - (-2 * v + 2) ** 2 / 2);
/** Progress of `p` inside the window [a, b], eased. */
const span = (p: number, a: number, b: number) => ease(clamp((p - a) / (b - a)));

/**
 * Scroll-driven laptop: while the section is pinned, a closed laptop opens, then its
 * screen grows until it fills the viewport and the services appear on it.
 *
 * The screen element is viewport-sized from the start and scaled down, so the text on
 * it is rendered at its real size (sharp) once the zoom ends. All per-frame work is
 * transforms and opacity written straight to the DOM, no React state.
 */
export function LaptopServices({ t }: { t: BizCopy }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!;
    const rig = q(".lp-rig");
    const lid = q(".lp-lid");
    const cover = q(".lp-cover");
    const deck = q(".lp-deck");
    const screen = q(".lp-screen");
    const content = q(".lp-content");
    const hint = q(".lp-hint");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;
    const draw = () => {
      frame = 0;
      const vw = el.clientWidth;
      const vh = window.innerHeight;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - vh;
      const p = reduce ? 1 : clamp(-rect.top / travel);

      const opening = span(p, 0.06, 0.42); // cover lifts, then the lid rises
      const zoom = span(p, 0.46, 0.82);
      const show = span(p, 0.8, 0.9);

      // Laptop screen size before the zoom.
      const lw = Math.min(vw * (vw < 700 ? 0.8 : 0.56), 680);
      const lh = lw * 0.62;
      const sx = lw / vw + (1 - lw / vw) * zoom;
      const sy = lh / vh + (1 - lh / vh) * zoom;
      // Closed, the laptop is just its base, so centre the base; open, centre the whole laptop.
      const liftClosed = -lh / 2 - lh * 0.17;
      const liftOpen = -vh * 0.06;
      const lift = (1 - zoom) * (liftClosed + (liftOpen - liftClosed) * opening);

      rig.style.transform = `translateY(${lift}px) scale(${sx}, ${sy})`;
      // Lid: first half of the opening, the cover (closed lid seen from above) folds up
      // toward the hinge; second half, the screen rises from flat to upright.
      const coverK = clamp(1 - opening * 2);
      const lidK = clamp(opening * 2 - 1);
      cover.style.transform = `scaleY(${coverK})`;
      cover.style.opacity = coverK > 0.01 ? "1" : "0";
      lid.style.transform = `perspective(${vh * 3}px) rotateX(${(1 - lidK) * 89}deg)`;
      lid.style.opacity = lidK > 0.01 ? "1" : "0";
      // Bezel and corners shrink to nothing as the screen fills the viewport.
      screen.style.inset = `${(1 - zoom) * 16 / sy}px ${(1 - zoom) * 16 / sx}px`;
      lid.style.borderRadius = `${(1 - zoom) * 18 / sx}px / ${(1 - zoom) * 18 / sy}px`;

      // Deck (keyboard half) hangs under the hinge, scales with the width, fades on zoom.
      const hinge = vh / 2 + lift + (vh * sy) / 2;
      deck.style.width = `${lw * 1.2}px`;
      deck.style.height = `${lh * 0.34}px`;
      deck.style.transform = `translate(-50%, ${hinge}px) scale(${sx / (lw / vw)})`;
      deck.style.opacity = String(1 - zoom);

      // Text is on the screen as soon as the lid rises; it sharpens as the screen grows.
      content.style.opacity = String(Math.max(lidK, show));
      hint.style.opacity = String(1 - span(p, 0, 0.08));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="lp" ref={root} aria-labelledby="lp-title">
      <div className="lp-stick">
        <div className="lp-deck" aria-hidden="true">
          <div className="lp-cover">
            <span>a.</span>
          </div>
          <div className="lp-keys" />
          <div className="lp-floor" />
        </div>
        <div className="lp-rig">
          <div className="lp-lid">
            <i className="lp-cam" />
            <div className="lp-screen">
              <div className="lp-content container">
                <h2 id="lp-title" className="lp-title">
                  {t.servicesTitle[0]} <em>{t.servicesTitle[1]}</em>
                </h2>
                <div className="lp-grid">
                  {t.services.map((s, i) => {
                    const Icon = ICONS[i] ?? Calculator;
                    return (
                      <div key={s.title} className="lp-card">
                        <span className="capability-icon">
                          <Icon size={20} strokeWidth={1.5} />
                        </span>
                        <h3>{s.title}</h3>
                        <p>{s.text}</p>
                      </div>
                    );
                  })}
                </div>
                <div className="lp-actions">
                  <a className="lp-btn primary" href="#demo">
                    {t.servicesCta} <ArrowDown size={17} />
                  </a>
                  <a className="lp-btn" href="#prices">
                    {t.servicesCta2} <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <span className="lp-hint" aria-hidden="true">↓</span>
      </div>
    </section>
  );
}
