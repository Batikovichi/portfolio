"use client";

import { useEffect, useRef } from "react";
import { CASES, caseImage, type BizCopy } from "@/data/business";

const SPEED = 45; // px per second
const REST = 2200; // ms of stillness after the visitor lets go

/*
 * Demo sites as a ribbon of tiles. It travels sideways on its own and turns back at the ends.
 * Swipe it, drag it with the mouse, or pull the tape-measure slider: it waits while you do.
 */
export function CaseRibbon({ t }: { t: BizCopy }) {
  const box = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = box.current;
    const range = slider.current;
    if (!el || !range) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const max = () => el.scrollWidth - el.clientWidth;
    let raf = 0;
    let last = 0;
    let pos = 0;
    let dir = 1;
    let restUntil = 0;
    let hover = false;
    let touching = false;
    let drag: { x: number; left: number } | null = null;
    let moved = 0;

    const rest = () => (restUntil = performance.now() + REST);
    const sync = () => {
      const m = max();
      const v = m > 0 ? (el.scrollLeft / m) * 1000 : 0;
      range.value = String(v);
      range.style.setProperty("--at", `${v / 10}%`);
    };
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      if (still || hover || touching || drag || now < restUntil || el.querySelector(":focus-visible")) {
        pos = el.scrollLeft;
        return;
      }
      // Kept as a float: the browser may round scrollLeft and swallow sub-pixel steps.
      const m = max();
      pos += dir * SPEED * dt;
      if (pos >= m || pos <= 0) {
        pos = Math.min(m, Math.max(0, pos));
        dir = pos <= 0 ? 1 : -1;
        restUntil = now + 900;
      }
      el.scrollLeft = pos;
    };

    const down = (e: PointerEvent) => {
      moved = 0;
      if (e.pointerType === "mouse" && e.button === 0) drag = { x: e.clientX, left: el.scrollLeft };
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 4) el.classList.add("dragging");
      el.scrollLeft = drag.left - dx;
    };
    const up = () => {
      if (!drag) return;
      drag = null;
      el.classList.remove("dragging");
      rest();
    };
    // Letting go after a drag must not open the site under the cursor.
    const click = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
      moved = 0;
    };
    const enter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hover = true;
    };
    const leave = () => (hover = false);
    const touchStart = () => (touching = true);
    const touchEnd = () => {
      touching = false;
      rest();
    };
    const slide = () => {
      rest();
      el.scrollLeft = (Number(range.value) / 1000) * max();
    };

    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (!entry.isIntersecting) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("click", click, true);
    el.addEventListener("wheel", rest, { passive: true });
    el.addEventListener("touchstart", touchStart, { passive: true });
    el.addEventListener("touchend", touchEnd);
    el.addEventListener("touchcancel", touchEnd);
    range.addEventListener("input", slide);
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", sync);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("click", click, true);
      el.removeEventListener("wheel", rest);
      el.removeEventListener("touchstart", touchStart);
      el.removeEventListener("touchend", touchEnd);
      el.removeEventListener("touchcancel", touchEnd);
      range.removeEventListener("input", slide);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div className="ribbon">
      <div className="ribbon-track" ref={box} role="region" aria-label={t.hero.stripLabel}>
        {CASES.map((c) => (
          <a key={c.id} href={c.url} target="_blank" rel="noopener noreferrer" draggable={false}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={caseImage(c.id)} alt="" loading="lazy" width={1280} height={800} draggable={false} />
            <span>
              <b>{t.caseItems[c.id].niche}</b>
              <small>{t.caseItems[c.id].features[0]}</small>
            </span>
          </a>
        ))}
      </div>
      <div className="wrap">
        <input ref={slider} className="ribbon-slider" type="range" min={0} max={1000} step={1} defaultValue={0} aria-label={t.hero.stripLabel} />
      </div>
    </div>
  );
}
