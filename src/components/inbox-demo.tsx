"use client";

import { useState } from "react";
import { Globe, Instagram, MessageCircle, PhoneMissed, Plus } from "lucide-react";

/*
 * Demo of lead automation: requests from the site, Instagram, WhatsApp and missed calls
 * land in one table, and the owner gets a short morning report in Telegram.
 * All rows are invented sample data, generated in the browser.
 */

type Lang = "ro" | "ru";
type Source = "site" | "insta" | "wa" | "call";
type Status = 0 | 1 | 2; // new, in progress, measured / booked
type Row = { id: number; time: string; source: Source; who: string; what: string; status: Status };

const ICON = { site: Globe, insta: Instagram, wa: MessageCircle, call: PhoneMissed };

const T = {
  ru: {
    sources: { site: "Сайт", insta: "Instagram", wa: "WhatsApp", call: "Пропущенный звонок" },
    statuses: ["Новая", "В работе", "Замер назначен"],
    cols: ["Время", "Откуда", "Клиент", "Запрос", "Статус"],
    add: "Пришла новая заявка",
    hint: "Нажмите на статус, чтобы сменить его. Пропущенному звонку бот сам пишет в WhatsApp: «Вы звонили, чем помочь?»",
    report: "Отчёт владельцу · 9:00",
    total: "Заявок за сутки",
    unanswered: "Ещё ждут ответа",
    bySource: "По каналам",
    note: "Демо: все заявки и имена придуманы. В вашей версии подключаются ваши формы, Instagram, WhatsApp и телефония, а таблица — в Google Sheets или CRM.",
    names: ["Ольга", "Сергей", "Наталья", "Игорь", "Анна", "Дмитрий", "Елена"],
    asks: ["Кухня 3,2 м, МДФ", "Ремонт двушки 54 м²", "Шкаф-купе в прихожую", "Сколько стоит замер?", "Ванная под ключ", "Кухня с островом"],
  },
  ro: {
    sources: { site: "Site", insta: "Instagram", wa: "WhatsApp", call: "Apel pierdut" },
    statuses: ["Nouă", "În lucru", "Măsurare stabilită"],
    cols: ["Ora", "Sursa", "Client", "Cerere", "Status"],
    add: "A venit o cerere nouă",
    hint: "Apăsați pe status ca să-l schimbați. La apelul pierdut botul scrie singur pe WhatsApp: „Ne-ați sunat, cu ce vă putem ajuta?”",
    report: "Raport pentru proprietar · 9:00",
    total: "Cereri în 24 de ore",
    unanswered: "Încă așteaptă răspuns",
    bySource: "Pe canale",
    note: "Demo: toate cererile și numele sunt inventate. În versiunea voastră se conectează formularele, Instagram, WhatsApp și telefonia voastră, iar tabelul e în Google Sheets sau CRM.",
    names: ["Olga", "Sergiu", "Natalia", "Igor", "Ana", "Dumitru", "Elena"],
    asks: ["Bucătărie 3,2 m, MDF", "Renovare 2 camere, 54 m²", "Dulap cupe pe hol", "Cât costă măsurarea?", "Baie la cheie", "Bucătărie cu insulă"],
  },
};

const ORDER: Source[] = ["site", "wa", "insta", "call", "site", "wa", "insta"];

const seed = (lang: Lang): Row[] => {
  const t = T[lang];
  return [
    { id: 1, time: "08:12", source: "site", who: t.names[0], what: t.asks[0], status: 1 },
    { id: 2, time: "08:47", source: "call", who: "+373 69 ••• 214", what: "—", status: 0 },
    { id: 3, time: "09:30", source: "insta", who: t.names[1], what: t.asks[2], status: 2 },
  ];
};

export function InboxDemo({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [rows, setRows] = useState<Row[]>(() => seed(lang));

  const add = () =>
    setRows((r) => {
      const n = Math.max(...r.map((x) => x.id));
      const source = ORDER[n % ORDER.length];
      const minutes = 9 * 60 + 30 + n * 23;
      const time = `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
      const row: Row = {
        id: n + 1,
        time,
        source,
        who: source === "call" ? `+373 6${n % 10} ••• ${100 + ((n * 137) % 900)}` : t.names[n % t.names.length],
        what: source === "call" ? "—" : t.asks[n % t.asks.length],
        status: 0,
      };
      return [row, ...r].slice(0, 8);
    });

  const cycle = (id: number) =>
    setRows((r) => r.map((x) => (x.id === id ? { ...x, status: (((x.status + 1) % 3) as Status) } : x)));

  const counts = (Object.keys(t.sources) as Source[]).map((s) => [s, rows.filter((r) => r.source === s).length] as const);
  const waiting = rows.filter((r) => r.status === 0).length;

  return (
    <div className="calc">
      <div className="calc-form">
        <div className="ib-top">
          <div className="ib-sources">
            {(Object.keys(t.sources) as Source[]).map((s) => {
              const I = ICON[s];
              return (
                <span key={s}>
                  <I size={15} /> {t.sources[s]}
                </span>
              );
            })}
          </div>
          <button type="button" className="calc-send" onClick={add}>
            <Plus size={17} /> {t.add}
          </button>
        </div>
        <div className="ib-table" role="table">
          <div className="ib-row ib-head" role="row">
            {t.cols.map((c) => (
              <span key={c} role="columnheader">
                {c}
              </span>
            ))}
          </div>
          {rows.map((r) => {
            const I = ICON[r.source];
            return (
              <div className="ib-row" role="row" key={r.id}>
                <span role="cell">{r.time}</span>
                <span role="cell" className="ib-src">
                  <I size={14} /> {t.sources[r.source]}
                </span>
                <span role="cell">{r.who}</span>
                <span role="cell">{r.what}</span>
                <span role="cell">
                  <button type="button" className={`ib-status s${r.status}`} onClick={() => cycle(r.id)}>
                    {t.statuses[r.status]}
                  </button>
                </span>
              </div>
            );
          })}
        </div>
        <p className="calc-note">{t.hint}</p>
        <p className="calc-note">{t.note}</p>
      </div>

      <div className="tg" aria-label={t.report}>
        <div className="tg-head">
          <span className="tg-avatar">📊</span>
          <span>{t.report}</span>
        </div>
        <div className="tg-body">
          <div className="tg-msg arrived">
            <b>📊 {t.report}</b>
            <span>
              📥 {t.total}: {rows.length}
            </span>
            <span>
              ⏳ {t.unanswered}: {waiting}
            </span>
            <span>📍 {t.bySource}:</span>
            {counts
              .filter(([, c]) => c > 0)
              .map(([s, c]) => (
                <span key={s}>
                  · {t.sources[s]} — {c}
                </span>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
