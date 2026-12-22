"use client";

import { useState } from "react";
import type { BizCopy } from "@/data/business";
import { CASES, caseImage, type CaseCat } from "@/data/demos";

const CATS: CaseCat[] = ["interior", "furniture", "outside"];

/** Demo sites with a category filter. Every picture links to the live site. */
export function CaseGrid({ t, items }: { t: BizCopy["cases"]; items: BizCopy["caseItems"] }) {
  const [cat, setCat] = useState<CaseCat | "all">("all");
  const shown = CASES.filter((c) => cat === "all" || c.cat === cat);
  const count = (k: CaseCat | "all") => (k === "all" ? CASES.length : CASES.filter((c) => c.cat === k).length);

  return (
    <>
      <div className="case-filter" role="group" aria-label={t.kicker}>
        {(["all", ...CATS] as const).map((k) => (
          <button key={k} type="button" aria-pressed={cat === k} onClick={() => setCat(k)}>
            {k === "all" ? t.all : t.cats[k]} <span>{count(k)}</span>
          </button>
        ))}
      </div>
      <div className="works-grid">
        {shown.map((c) => {
          const item = items[c.id];
          return (
            <article key={c.id} className="work">
              <div className="work-pic">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={caseImage(c.id)} alt="" loading="lazy" width={1280} height={800} />
              </div>
              <h3>
                <a href={c.url} data-demo={c.id} target="_blank" rel="noopener noreferrer">
                  {item.niche}
                </a>
              </h3>
              <p>{item.text}</p>
            </article>
          );
        })}
      </div>
    </>
  );
}
