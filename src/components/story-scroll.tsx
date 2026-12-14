"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { StoryScene } from "@/components/story-scene";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import type { BizCopy } from "@/data/business";

/*
 * "What I do so no enquiry gets lost": a scroll-driven story.
 *   1. An open laptop, seen from above at an angle, with green 0/1 falling on its screen.
 *   2. While you scroll it turns to face you and the screen grows until it fills the viewport.
 *   3. The full-screen rain wipes away to a workspace: the programmer calls a client, slowly puts
 *      the phone down, builds the site, adds a calculator and a bot, enquiries arrive in WhatsApp,
 *      and at the end the client walks in and they shake hands.
 *
 * Performance: one rAF-throttled scroll handler writes transforms straight to the DOM (no React
 * state), the laptop is plain CSS 3D, the rain canvases run at ~24 fps with DPR capped and only
 * while visible, and everything stops when the section is off-screen. Reduced motion gets a static
 * final frame.
 */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Timeline, as fractions of the section's scroll distance.
const T = { intro: [0.02, 0.09], turn: [0, 0.2], zoom: [0.1, 0.29], handoff: [0.27, 0.31], wipe: [0.31, 0.38], steps: [0.38, 0.84], final: [0.84, 0.93] } as const;

// Laptop geometry in CSS px (see .lt rules in globals.css).
const LID_W = 632;
const LID_H = 407;
const SCREEN_W = 600;
const SCREEN_H = 375;
/** Opening pose: seen from above-left, lid leaning back. [assembly rotateX, rotateY, lid tilt] */
const POSE = [-22, -30, 14] as const;

/** Matrix-style rain of 0 and 1. */
function makeRain(canvas: HTMLCanvasElement, fontSize: number, fixedDpr?: number) {
  const ctx = canvas.getContext("2d", { alpha: false });
  let w = 0;
  let h = 0;
  let drops: number[] = [];
  let speed: number[] = [];
  const resize = () => {
    // Layout size, not the transformed one: the laptop canvas is measured before its 3D scale.
    w = canvas.offsetWidth;
    h = canvas.offsetHeight;
    const dpr = fixedDpr ?? Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#040a06";
    ctx.fillRect(0, 0, w, h);
    const cols = Math.ceil(w / fontSize);
    drops = Array.from({ length: cols }, () => Math.random() * (h / fontSize) - 6);
    speed = Array.from({ length: cols }, () => 0.45 + Math.random() * 0.6);
    // Pre-warm so the first visible frame already has trails, not an empty black screen.
    for (let i = 0; i < 36; i++) draw();
  };
  function draw() {
    if (!ctx) return;
    ctx.fillStyle = "rgba(4,10,6,0.14)";
    ctx.fillRect(0, 0, w, h);
    ctx.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    ctx.textBaseline = "top";
    for (let i = 0; i < drops.length; i++) {
      const y = Math.floor(drops[i]) * fontSize;
      const x = i * fontSize;
      if (y >= 0) {
        ctx.fillStyle = "#2fd36a";
        ctx.fillText(Math.random() < 0.5 ? "0" : "1", x, y - fontSize);
        ctx.fillStyle = "#d8ffe0";
        ctx.fillText(Math.random() < 0.5 ? "0" : "1", x, y);
      }
      drops[i] += speed[i];
      if (y > h && Math.random() > 0.97) drops[i] = -Math.random() * 8;
    }
  }
  return { resize, draw };
}

type Props = { s: BizCopy["story"]; waHref: string; pricesHref: string };

export function StoryScroll({ s, waHref, pricesHref }: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = <T extends Element>(sel: string) => el.querySelector<T>(sel);
    const stage = q<HTMLElement>(".story-stage")!;
    const lt = q<HTMLElement>(".lt")!;
    const lid = q<HTMLElement>(".lt-lid")!;
    const base = q<HTMLElement>(".lt-base")!;
    const front = q<HTMLElement>(".lt-front")!;
    const deck = q<HTMLElement>(".lt-deck")!;
    const baseFront = q<HTMLElement>(".lt-bf")!;
    const glow = q<HTMLElement>(".story-glow")!;
    const intro = q<HTMLElement>(".story-intro")!;
    const bigRain = q<HTMLCanvasElement>(".story-rain")!;
    const smallRain = q<HTMLCanvasElement>(".lt-screen canvas")!;
    const work = q<HTMLElement>(".story-work")!;
    const scan = q<HTMLElement>(".story-scan")!;
    const bar = q<HTMLElement>(".story-progress i")!;
    const steps = Array.from(el.querySelectorAll<HTMLElement>(".story-steps li"));
    const svg = (sel: string) => q<SVGElement>(sel)!;
    const pa1 = svg(".sc-pa1");
    const pa2 = svg(".sc-pa2");
    const ph = svg(".sc-ph");
    const phone = svg(".sc-phone");
    const client = svg(".sc-client");
    const clientShadow = svg(".sc-client-shadow");
    const ca1 = svg(".sc-ca1");
    const ca2 = svg(".sc-ca2");
    const ch = svg(".sc-ch");
    const knob = svg(".sc-knob");
    const track = svg(".sc-track");
    const set = (node: SVGElement, attrs: Record<string, number | string>) => {
      for (const k in attrs) node.setAttribute(k, String(attrs[k]));
    };

    // Phone arm, forward kinematics between two poses: [upper arm angle, length, forearm angle, length].
    const SHOULDER = [160, 290];
    const POSE_EAR = [215, 52.4, -25.2, 56.4];
    const POSE_DESK = [133.4, 49.5, 26.6, 26.8];
    const rad = Math.PI / 180;
    const phoneArm = (k: number) => {
      const a1 = lerp(POSE_EAR[0], POSE_DESK[0], k) * rad;
      const l1 = lerp(POSE_EAR[1], POSE_DESK[1], k);
      const a2 = lerp(POSE_EAR[2], POSE_DESK[2], k) * rad;
      const l2 = lerp(POSE_EAR[3], POSE_DESK[3], k);
      const ex = SHOULDER[0] + Math.cos(a1) * l1;
      const ey = SHOULDER[1] + Math.sin(a1) * l1;
      const hx = ex + Math.cos(a2) * l2;
      const hy = ey + Math.sin(a2) * l2;
      set(pa1, { x2: ex.toFixed(1), y2: ey.toFixed(1) });
      set(pa2, { x1: ex.toFixed(1), y1: ey.toFixed(1), x2: hx.toFixed(1), y2: hy.toFixed(1) });
      set(ph, { cx: hx.toFixed(1), cy: hy.toFixed(1) });
      // Upright at the ear; lying flat on the desk.
      set(phone, { transform: `translate(${hx.toFixed(1)} ${(hy + k * 4).toFixed(1)}) rotate(${lerp(-12, 90, k).toFixed(1)}) scale(${lerp(1, 0.42, k).toFixed(2)} 1)` });
    };
    const clientArm = (k: number) => {
      // Hangs at his side, then reaches out to meet the programmer's hand at (341, 302).
      const ex = lerp(410, 388, k);
      const ey = lerp(304, 294, k);
      const hx = lerp(408, 341, k);
      const hy = lerp(338, 302, k);
      set(ca1, { x2: ex.toFixed(1), y2: ey.toFixed(1) });
      set(ca2, { x1: ex.toFixed(1), y1: ey.toFixed(1), x2: hx.toFixed(1), y2: hy.toFixed(1) });
      set(ch, { cx: hx.toFixed(1), cy: hy.toFixed(1) });
    };

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setStep = (n: number) => {
      if (el.dataset.step === String(n)) return;
      el.dataset.step = String(n);
      for (let i = 1; i <= 5; i++) el.classList.toggle(`is-${i}`, n >= i);
      steps.forEach((li, i) => li.classList.toggle("on", n === i + 1 || (n === 0 && i === 0)));
    };

    if (reduce) {
      el.classList.add("is-static");
      setStep(5);
      el.classList.add("deal");
      phoneArm(1);
      clientArm(1);
      set(client, { transform: "translate(0 0)" });
      return;
    }

    // Rain loops. Each runs only while its canvas can be seen.
    const big = makeRain(bigRain, 18);
    const small = makeRain(smallRain, 14, 2);
    let bigOn = false;
    let smallOn = true;
    let inView = false;
    let raf = 0;
    let last = 0;
    const loop = (t: number) => {
      raf = 0;
      if (!inView || (!bigOn && !smallOn)) return;
      if (t - last > 41) {
        last = t;
        if (smallOn) small.draw();
        if (bigOn) big.draw();
      }
      raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf && inView && (bigOn || smallOn)) raf = requestAnimationFrame(loop);
    };

    let vw = 0;
    let vh = 0;
    let s0 = 1;
    let s1 = 2;
    let ty0 = 0;
    let tx0 = 0;
    const measure = () => {
      vw = stage.clientWidth;
      vh = stage.clientHeight;
      // First frame: measure the laptop's projected outline at scale 1 in its opening pose, then
      // scale it to fit between the heading and the bottom edge, lid starting under the heading.
      lt.style.transform = `rotateX(${POSE[0]}deg) rotateY(${POSE[1]}deg)`;
      lid.style.transform = `rotateX(${POSE[2]}deg)`;
      const sr = stage.getBoundingClientRect();
      const boxes = [front.getBoundingClientRect(), deck.getBoundingClientRect(), baseFront.getBoundingClientRect()];
      const top = Math.min(...boxes.map((b) => b.top)) - sr.top;
      const bottom = Math.max(...boxes.map((b) => b.bottom)) - sr.top;
      const left = Math.min(...boxes.map((b) => b.left)) - sr.left;
      const right = Math.max(...boxes.map((b) => b.right)) - sr.left;
      const width = right - left;
      const introBottom = intro.offsetTop + intro.offsetHeight + 18;
      s0 = clamp(Math.min((vh - introBottom - 22) / (bottom - top), (vw * 0.84) / width), 0.25, 1);
      // Turned to the side, the laptop's outline is off-centre: shift it back to the middle.
      tx0 = -((left + right) / 2 - vw / 2) * s0;
      s1 = Math.max(vw / SCREEN_W, vh / SCREEN_H) * 1.03;
      // Centre it in the room left under the heading (on phones the width, not the height, limits it).
      ty0 = (introBottom + vh - 22) / 2 - vh / 2 - ((top + bottom) / 2 - vh / 2) * s0;
      big.resize();
      small.resize();
    };

    let step = -1;
    const update = () => {
      const r = el.getBoundingClientRect();
      const dist = r.height - vh;
      const p = dist > 0 ? clamp(-r.top / dist) : 0;

      // 1–2. Laptop turns to face us and grows into the screen.
      const turn = ease(span(p, ...T.turn));
      const zoom = ease(span(p, ...T.zoom));
      const s = s0 * Math.pow(s1 / s0, zoom);
      const ty = lerp(ty0, 0, zoom);
      const tx = lerp(tx0, 0, Math.max(zoom, turn));
      lt.style.transform = `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) scale3d(${s.toFixed(4)},${s.toFixed(4)},${s.toFixed(4)}) rotateX(${lerp(POSE[0], 0, turn).toFixed(2)}deg) rotateY(${lerp(POSE[1], 0, turn).toFixed(2)}deg)`;
      lid.style.transform = `rotateX(${lerp(POSE[2], 0, turn).toFixed(2)}deg)`;
      base.style.setProperty("--bo", (1 - span(zoom, 0.45, 0.85)).toFixed(3));
      glow.style.opacity = (1 - zoom).toFixed(3);
      const io = span(p, ...T.intro);
      intro.style.opacity = (1 - io).toFixed(3);
      intro.style.transform = `translate3d(0,${(-40 * io).toFixed(1)}px,0)`;

      // 3. Full-screen rain takes over from the laptop, then wipes away to the workspace.
      const hand = span(p, ...T.handoff);
      const wipe = smooth(span(p, ...T.wipe));
      bigRain.style.opacity = hand.toFixed(3);
      lt.style.visibility = hand >= 1 ? "hidden" : "visible";
      work.style.clipPath = wipe >= 1 ? "none" : `inset(${((1 - wipe) * 100).toFixed(2)}% 0 0 0)`;
      scan.style.opacity = wipe > 0 && wipe < 1 ? "1" : "0";
      scan.style.transform = `translate3d(0,${((1 - wipe) * vh).toFixed(1)}px,0)`;
      smallOn = hand < 1;
      bigOn = hand > 0 && wipe < 1;
      kick();

      // 4. Chapters: call → site → calculator and bot → enquiries; then the handshake.
      const cp = clamp((p - T.steps[0]) / (T.steps[1] - T.steps[0])) * 4;
      const fp = span(p, ...T.final);
      const next = wipe <= 0 ? 0 : fp > 0.02 ? 5 : Math.min(4, Math.floor(cp) + 1);
      if (next !== step) {
        step = next;
        setStep(next);
      }
      el.classList.toggle("talk", next <= 1 && cp < 0.6);
      phoneArm(smooth(clamp((cp - 0.55) / 0.95)));
      const kx = smooth(clamp((cp - 2.1) / 0.8));
      set(knob, { cx: (262 + 150 * kx).toFixed(1) });
      set(track, { width: (150 * kx).toFixed(1) });
      const walk = ease(clamp(fp / 0.65));
      set(client, { transform: `translate(${(300 * (1 - walk)).toFixed(1)} 0)` });
      set(clientShadow, { opacity: (0.08 * walk).toFixed(3) });
      const shake = smooth(clamp((fp - 0.6) / 0.3));
      clientArm(shake);
      el.classList.toggle("deal", shake >= 0.98);
      bar.style.transform = `scaleX(${(fp > 0 ? 1 : cp / 4).toFixed(4)})`;
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        update();
      });
    };
    const onResize = () => {
      measure();
      update();
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      el.classList.toggle("is-on", inView);
      kick();
    });
    io.observe(el);
    measure();
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="story" ref={root} data-step="0" aria-labelledby="story-title">
      <div className="story-stage">
        <div className="story-glow" aria-hidden="true" />
        <div className="story-intro">
          <span className="eyebrow sec-kicker">{s.kicker}</span>
          <h2 id="story-title">
            {s.title[0]} <em>{s.title[1]}</em>
          </h2>
          <p className="story-hint">
            <span aria-hidden="true" className="story-mouse" /> {s.intro}
          </p>
        </div>

        <div className="story-3d" aria-hidden="true">
          <div className="lt">
            <div className="lt-base">
              <div className="lt-shadow" />
              <div className="lt-face lt-deck">
                <div className="lt-keys" />
                <div className="lt-pad" />
              </div>
              <div className="lt-face lt-bf" />
              <div className="lt-face lt-bl" />
              <div className="lt-face lt-br" />
            </div>
            <div className="lt-lid">
              <div className="lt-face lt-back">
                <span>a.</span>
              </div>
              <div className="lt-face lt-top" />
              <div className="lt-face lt-sl" />
              <div className="lt-face lt-sr" />
              <div className="lt-face lt-front">
                <i className="lt-cam" />
                <div className="lt-screen">
                  <canvas width={LID_W} height={LID_H} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <canvas className="story-rain" aria-hidden="true" />

        <div className="story-work">
          <div className="container story-work-inner">
            <div className="story-copy">
              <span className="eyebrow sec-kicker">{s.kicker}</span>
              <p className="story-work-title" aria-hidden="true">
                {s.title[0]} <em>{s.title[1]}</em>
              </p>
              <div className="story-copy-body">
                <ol className="story-steps">
                  {s.chapters.map((c, i) => (
                    <li key={c.title} className={i === 0 ? "on" : undefined}>
                      <span className="story-n">0{i + 1}</span>
                      <div>
                        <small>{c.tag}</small>
                        <h3>{c.title}</h3>
                        <p>{c.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="story-final">
                  <h3>{s.finalTitle}</h3>
                  <p>{s.finalText}</p>
                  <div className="story-final-actions">
                    <a className="btn-wa" href={waHref} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon size={18} /> {s.cta}
                    </a>
                    <a className="btn-line" href={pricesHref}>
                      {s.cta2} <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
              <div className="story-progress" aria-hidden="true">
                <i />
              </div>
            </div>
            <div className="story-visual">
              <StoryScene s={s} />
            </div>
          </div>
        </div>
        <div className="story-scan" aria-hidden="true" />
      </div>
    </section>
  );
}

