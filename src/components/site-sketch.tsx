"use client";

import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { HOME_COPY, TRADES, type TradeId } from "@/data/home";
import { waLink, type PageLang } from "@/data/sites";

/** One flat picture per trade. All are drawings, so nobody takes them for real work. */
const ART: Record<TradeId, React.ReactNode> = {
  roof: (
    <>
      <rect width="340" height="200" fill="#9fd3ea" />
      <circle cx="286" cy="42" r="20" fill="#ffc928" />
      <rect x="66" y="112" width="208" height="88" fill="#f6f1e4" />
      <rect x="92" y="134" width="44" height="40" fill="#35607a" />
      <rect x="196" y="134" width="44" height="66" fill="#7a4a2b" />
      <path d="M36 118 92 40H248L304 118Z" fill="#b3402d" />
      <g stroke="#8d2e1f" strokeWidth="5">
        {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${96 + i * 15} 42L${50 + i * 24} 116`} />)}
      </g>
      <rect x="212" y="20" width="24" height="44" fill="#8a8f8c" />
    </>
  ),
  furniture: (
    <>
      <rect width="340" height="200" fill="#e9dcc6" />
      <rect y="180" width="340" height="20" fill="#b98b5b" />
      <rect x="54" y="18" width="232" height="164" fill="#8b5e38" />
      <rect x="134" y="26" width="72" height="148" fill="#4b301b" />
      <g fill="#c99a68">
        <rect x="60" y="26" width="70" height="148" />
        <rect x="210" y="26" width="70" height="148" />
        <rect x="134" y="66" width="72" height="6" />
        <rect x="134" y="112" width="72" height="6" />
      </g>
      <path d="M145 66V38H154V66M158 66V32H170V66M174 66V42H182V66" fill="#e5281b" />
      <circle cx="168" cy="98" r="14" fill="#2c9a6c" />
      <path className="sk-door" d="M134 26 104 14V186L134 174Z" fill="#dcb385" />
      <g fill="#4b301b"><rect x="120" y="92" width="4" height="22" /><rect x="216" y="92" width="4" height="22" /></g>
    </>
  ),
  tiles: (
    <>
      <rect width="340" height="200" fill="#dfe6ee" />
      {Array.from({ length: 28 }, (_, i) => {
        const x = (i % 7) * 50 - 5;
        const y = Math.floor(i / 7) * 50;
        return (
          <g key={i} className="sk-tile" style={{ animationDelay: `${i * 18}ms` }}>
            <rect x={x + 1} y={y + 1} width="48" height="48" fill={i % 2 ? "#f8fafb" : "#1f4482"} />
            <path d={`M${x + 25} ${y + 5}L${x + 45} ${y + 25} ${x + 25} ${y + 45} ${x + 5} ${y + 25}Z`} fill={i % 2 ? "#1f4482" : "#ffc928"} />
            <circle cx={x + 25} cy={y + 25} r="7" fill="#f8fafb" />
          </g>
        );
      })}
    </>
  ),
  rooms: (
    <>
      <rect width="340" height="200" fill="#f3f1ea" />
      <rect className="sk-paint" width="214" height="164" fill="#2f7d6b" />
      <rect y="164" width="340" height="36" fill="#c79a66" />
      <path d="M0 176H340M0 188H340M70 164V176M190 164V176M120 176V188M260 176V188" stroke="#a87b49" strokeWidth="2" />
      <rect x="236" y="26" width="76" height="86" fill="#fff" stroke="#c9c5b8" strokeWidth="5" />
      <path d="M241 31H307V107H241Z" fill="#a8d8ec" />
      <path d="M274 28V110" stroke="#c9c5b8" strokeWidth="5" />
      <rect x="196" y="58" width="26" height="70" rx="6" fill="#ffc928" />
      <path d="M209 128V142H176V190" fill="none" stroke="#33433d" strokeWidth="6" />
    </>
  ),
  electric: (
    <>
      <rect width="340" height="200" fill="#17212b" />
      <path d="M170 0V40" stroke="#8ea0ad" strokeWidth="4" />
      <circle className="sk-glow" cx="170" cy="66" r="74" fill="#ffc928" opacity=".22" />
      <circle cx="170" cy="66" r="26" fill="#ffe28a" />
      <rect x="157" y="34" width="26" height="14" fill="#8ea0ad" />
      <rect x="66" y="122" width="208" height="64" fill="#eef1f2" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={74 + i * 39} y="130" width="34" height="48" fill="#fff" stroke="#b7c0c5" />
          <rect x={83 + i * 39} y="138" width="16" height="18" fill="#17212b" />
          <rect x={83 + i * 39} y="164" width="16" height="6" fill={i < 4 ? "#e5281b" : "#2c9a6c"} />
        </g>
      ))}
    </>
  ),
};

/** The visitor names the business, picks a trade and sees a small site built for it. */
export function SiteSketch({ lang, price }: { lang: PageLang; price: React.ReactNode }) {
  const t = HOME_COPY[lang];
  const [name, setName] = useState("");
  const [trade, setTrade] = useState<TradeId>("roof");
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);
  const root = useRef<HTMLElement>(null);

  // Shows the other trades by itself until the visitor does something, and only while on screen.
  useEffect(() => {
    if (touched || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      const r = root.current?.getBoundingClientRect();
      if (r && r.bottom > 200) setTrade((v) => TRADES[(TRADES.indexOf(v) + 1) % TRADES.length]);
    }, 3800);
    return () => clearInterval(id);
  }, [touched]);

  const now = t.trades[trade];
  const clean = name.trim();
  const pick = (id: TradeId) => {
    setTouched(true);
    setSent(false);
    setTrade(id);
  };
  return (
    <section ref={root} className="sketch">
      <div className="wrap sketch-grid">
        <div className="sketch-say">
          <h1>{t.title}</h1>
          <p>{t.text}</p>
          <label htmlFor="sketch-name">{t.nameLabel}</label>
          <input
            id="sketch-name"
            type="text"
            value={name}
            maxLength={28}
            autoComplete="off"
            placeholder={t.yourName}
            onFocus={() => setTouched(true)}
            onChange={(e) => {
              setTouched(true);
              setName(e.target.value);
            }}
          />
          <fieldset>
            <legend>{t.tradeLabel}</legend>
            {TRADES.map((id) => (
              <button key={id} type="button" aria-pressed={trade === id} onClick={() => pick(id)}>
                {t.trades[id].name}
              </button>
            ))}
          </fieldset>
          <div className="acts">
            <a className="wa wa-big" href={waLink(t.wa(clean, now.name))} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={24} /> {t.cta}
            </a>
            {price}
          </div>
        </div>
        <div className="sketch-show">
          <div className="sketch-phone" data-trade={trade}>
            <div className="sk-top">
              <b>{clean || t.yourName}</b>
              <span aria-hidden="true" />
            </div>
            <div key={trade} className="sk-page">
              <svg viewBox="0 0 340 200" aria-hidden="true">{ART[trade]}</svg>
              <p className="sk-head">{now.headline}</p>
              <ul>
                {now.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <button
                type="button"
                className="sk-go"
                onClick={() => {
                  setTouched(true);
                  setSent(true);
                }}
              >
                <WhatsAppIcon size={18} /> {t.siteButton}
              </button>
            </div>
            <div className="sk-lead" role="status">
              {sent && (
                <div>
                  <b>{t.leadTitle}</b>
                  <p>{now.lead}</p>
                  <small>{t.leadNote}</small>
                </div>
              )}
            </div>
          </div>
          <p className="sketch-note">{t.sketch}</p>
        </div>
      </div>
    </section>
  );
}
