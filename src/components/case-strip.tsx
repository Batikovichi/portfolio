"use client";

import { useEffect, useRef } from "react";
import { CASES, caseImage, type BizCopy } from "@/data/business";

/*
 * Strip of demo-site screenshots under the hero. It drifts slowly on its own, and it is a real
 * scroller: swipe it with a finger, drag it with the mouse, or use a trackpad. Auto-drift pauses
 * while you touch or hover it and resumes a moment later. Two copies of the list make it endless.
 */
export function CaseStrip({ t }: { t: BizCopy }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = 0;
    let pausedUntil = 0;
    let hover = false;
    let pos = 0;
    let visible = false;
    const half = () => el.scrollWidth / 2;
    // Keep the position inside the first copy so it never runs out in either direction.
    const wrap = () => {
      const h = half();
      if (h <= 0) return;
      if (el.scrollLeft >= h) el.scrollLeft -= h;
      else if (el.scrollLeft <= 0) el.scrollLeft += h;
    };
    const pause = (ms = 2500) => (pausedUntil = performance.now() + ms);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(64, now - last);
      last = now;
      if (still || hover || dragging || now < pausedUntil) {
        pos = el.scrollLeft;
        return;
      }
      // Keep the position as a float: the browser rounds scrollLeft, which would swallow sub-pixel steps.
      pos += dt * 0.035; // ~35 px per second
      const h = half();
      if (h > 0 && pos >= h) pos -= h;
      el.scrollLeft = pos;
    };

    // Mouse drag (fingers and trackpads scroll natively).
    let dragging = false;
    let startX = 0;
    let startLeft = 0;
    let moved = 0;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = true;
      moved = 0;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.classList.add("dragging");
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      el.scrollLeft = startLeft - dx;
      wrap();
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("dragging");
      pause(1500);
    };
    // A drag must not open the site under the cursor.
    const click = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
      moved = 0;
    };
    const onScroll = () => {
      if (!dragging) wrap();
    };
    const touch = () => pause();
    const enter = () => (hover = true);
    const leave = () => {
      hover = false;
      pause(800);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    el.scrollLeft = 1;
    pos = 1;
    io.observe(el);
    el.addEventListener("pointerdown", down);
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
    el.addEventListener("click", click, true);
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("touchstart", touch, { passive: true });
    el.addEventListener("wheel", touch, { passive: true });
    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", down);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      el.removeEventListener("click", click, true);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("touchstart", touch);
      el.removeEventListener("wheel", touch);
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
    };
  }, []);

  const frame = (c: (typeof CASES)[number], copy: boolean) => (
    <a
      key={`${c.id}-${copy}`}
      className="strip-frame"
      href={c.url}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      tabIndex={copy ? -1 : undefined}
      aria-hidden={copy || undefined}
    >
      <span className="strip-bar">
        <i />
        <i />
        <i />
        <span>{c.url.replace("https://", "")}</span>
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={caseImage(c.id)} alt={copy ? "" : t.caseItems[c.id].niche} loading="lazy" width={960} height={600} draggable={false} />
      <span className="strip-caption">{t.caseItems[c.id].niche}</span>
    </a>
  );
  return (
    <div className="strip" ref={box} role="region" aria-label={t.hero.stripLabel}>
      <div className="strip-track">
        {CASES.map((c) => frame(c, false))}
        {CASES.map((c) => frame(c, true))}
      </div>
    </div>
  );
}
