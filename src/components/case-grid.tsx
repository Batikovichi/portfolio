"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CASES, caseImage, type BizCopy, type CaseCat } from "@/data/business";

const CATS: CaseCat[] = ["furniture", "renovation", "leisure"];

/** Demo-site cards, optionally with a category filter. Every card links to the live demo site. */
export function CaseGrid({ t, items, limit, filter = true }: { t: BizCopy["cases"]; items: BizCopy["caseItems"]; limit?: number; filter?: boolean }) {
  const [cat, setCat] = useState<CaseCat | "all">("all");
  const shown = CASES.filter((c) => cat === "all" || c.cat === cat).slice(0, limit);
  const count = (k: CaseCat | "all") => (k === "all" ? CASES.length : CASES.filter((c) => c.cat === k).length);

  return (
    <>
      {filter && (
        <div className="case-filter" role="group" aria-label={t.kicker}>
          {(["all", ...CATS] as const).map((k) => (
            <button key={k} type="button" aria-pressed={cat === k} onClick={() => setCat(k)}>
              {k === "all" ? t.all : t.cats[k]} <span>{count(k)}</span>
            </button>
          ))}
        </div>
      )}
      <div className="case-grid">
        {shown.map((c) => {
          const item = items[c.id];
          return (
            <article key={c.id} className="case">
              <div className="case-media">
                <span className="strip-bar">
                  <i />
                  <i />
                  <i />
                  <span>{c.url.replace("https://", "")}</span>
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={caseImage(c.id)} alt={item.niche} loading="lazy" width={960} height={600} />
              </div>
              <div className="case-body">
                <div className="case-meta">
                  <span className="status-badge">{t.badge}</span>
                  <span className="case-lang">{c.siteLang}</span>
                </div>
                <h3>{item.niche}</h3>
                <p>{item.text}</p>
                <ul>
                  {item.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a className="biz-project-link" href={c.url} target="_blank" rel="noopener noreferrer">
                  {t.open} <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
