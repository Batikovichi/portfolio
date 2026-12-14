"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Bot, Calculator, CalendarCheck, FileSpreadsheet, Inbox } from "lucide-react";
import type { BizCopy, DemoId, Lang } from "@/data/business";
import { PriceCalculator } from "@/components/price-calculator";
import { LeadResponderDemo } from "@/components/lead-responder-demo";
import { BookingDemo } from "@/components/booking-demo";
import { CatalogBotDemo } from "@/components/catalog-bot-demo";
import { InboxDemo } from "@/components/inbox-demo";

const ICONS: Record<DemoId, typeof Calculator> = { calc: Calculator, responder: Bot, booking: CalendarCheck, catalog: FileSpreadsheet, inbox: Inbox };

type Props = { ids: readonly DemoId[]; demoLang: Lang; label: string; demos: BizCopy["demos"]; calc: BizCopy["calc"] };

/** Live demos as tabs. Outside Moldova only the calculator is shown: the bot and booking demos are Moldova-specific. */
export function DemoTabs({ ids: ORDER, demoLang, label, demos, calc }: Props) {
  const [active, setActive] = useState<DemoId>("calc");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const box = useRef<HTMLDivElement>(null);

  // Hero pills link to #demo-<id>: open that tab and scroll to the demo block.
  useEffect(() => {
    const open = () => {
      const id = location.hash.replace("#demo-", "") as DemoId;
      if (!ORDER.includes(id)) return;
      setActive(id);
      box.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    const first = setTimeout(open, 0); // a link from another page may already carry the hash
    addEventListener("hashchange", open);
    return () => {
      clearTimeout(first);
      removeEventListener("hashchange", open);
    };
  }, [ORDER]);

  // Arrow keys move between tabs, as in the WAI-ARIA tabs pattern.
  const onKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + ORDER.length) % ORDER.length;
    setActive(ORDER[next]);
    refs.current[next]?.focus();
  };

  return (
    <div className="demo-tabs" ref={box}>
      <div className="demo-tablist" role="tablist" aria-label={label} hidden={ORDER.length < 2}>
        {ORDER.map((id, i) => {
          const Icon = ICONS[id];
          const on = active === id;
          return (
            <button
              key={id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={on}
              aria-controls={`panel-${id}`}
              tabIndex={on ? 0 : -1}
              className={on ? "active" : ""}
              onClick={() => setActive(id)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <Icon size={18} />
              <span>{demos[id].tab}</span>
            </button>
          );
        })}
      </div>

      {ORDER.map((id) => (
        // Inactive panels stay mounted (hidden) so a half-finished demo keeps its state.
        <div key={id} role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} hidden={active !== id} className="demo-panel">
          <div className="demo-panel-head">
            <h3>{demos[id].title}</h3>
            <p>{demos[id].text}</p>
          </div>
          {id === "calc" && <PriceCalculator t={calc} />}
          {id === "responder" && <LeadResponderDemo lang={demoLang} />}
          {id === "booking" && <BookingDemo lang={demoLang} />}
          {id === "catalog" && <CatalogBotDemo lang={demoLang} />}
          {id === "inbox" && <InboxDemo lang={demoLang} />}
        </div>
      ))}
    </div>
  );
}
