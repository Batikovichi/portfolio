"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { CalendarCheck, Send } from "lucide-react";

/*
 * Demo of online booking for a dental clinic or a car service (BookFlow idea).
 * Services, prices and busy slots are sample data; nothing is stored or sent.
 */

type Lang = "ro" | "ru";
type Biz = "dent" | "auto";

const SERVICES: Record<Biz, { ro: string; ru: string; min: number; price: number }[]> = {
  dent: [
    { ro: "Consultație și plan de tratament", ru: "Консультация и план лечения", min: 30, price: 200 },
    { ro: "Igienizare profesională", ru: "Профессиональная чистка", min: 60, price: 700 },
    { ro: "Tratament carie", ru: "Лечение кариеса", min: 60, price: 900 },
    { ro: "Consultație implant", ru: "Консультация по имплантам", min: 30, price: 0 },
  ],
  auto: [
    { ro: "Schimb ulei și filtre", ru: "Замена масла и фильтров", min: 60, price: 350 },
    { ro: "Diagnostic computerizat", ru: "Компьютерная диагностика", min: 30, price: 300 },
    { ro: "Plăcuțe de frână", ru: "Замена тормозных колодок", min: 60, price: 450 },
    { ro: "Schimb anvelope", ru: "Шиномонтаж", min: 60, price: 400 },
  ],
};

const SLOTS = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];
// Deterministic "already booked" pattern so the demo looks like a real schedule.
const busy = (day: number, slot: number, biz: Biz) => (day * 7 + slot * 3 + (biz === "auto" ? 2 : 0)) % 5 < 2;

const noopSubscribe = () => () => {};

// The next five working days (closed on Sundays), starting tomorrow.
function nextDays(locale: string) {
  const out: { label: string; full: string }[] = [];
  const d = new Date();
  while (out.length < 5) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) continue;
    out.push({
      label: d.toLocaleDateString(locale, { weekday: "short", day: "numeric" }),
      full: d.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" }),
    });
  }
  return out;
}

const T = {
  ru: {
    biz: { dent: "Стоматология", auto: "Автосервис" },
    service: "Услуга",
    day: "День",
    time: "Время",
    busyHint: "Зачёркнутое время уже занято: двоих на один слот система не запишет.",
    name: "Имя",
    namePh: "Мария",
    phone: "Телефон",
    book: "Записаться",
    free: "бесплатно",
    from: "от",
    lei: "лей",
    min: "мин",
    pick: "Выберите день и время",
    okTitle: "Вы записаны",
    okText: "Подтверждение придёт в Viber, напоминание — за день и за 2 часа.",
    admin: "Telegram администратора",
    adminEmpty: "Здесь появится новая запись, а утром — список визитов на день.",
    newBooking: "Новая запись с сайта",
    reminder: "Напоминание клиенту отправится автоматически",
    note: "Демо: услуги, цены и занятые слоты условные, ничего не сохраняется. В вашей версии — ваши врачи или мастера и ваш график.",
    locale: "ru-RU",
  },
  ro: {
    biz: { dent: "Stomatologie", auto: "Service auto" },
    service: "Serviciul",
    day: "Ziua",
    time: "Ora",
    busyHint: "Orele tăiate sunt deja ocupate: sistemul nu programează doi clienți pe aceeași oră.",
    name: "Nume",
    namePh: "Maria",
    phone: "Telefon",
    book: "Programează-mă",
    free: "gratuit",
    from: "de la",
    lei: "lei",
    min: "min",
    pick: "Alegeți ziua și ora",
    okTitle: "Sunteți programat",
    okText: "Confirmarea vine pe Viber, iar mementoul — cu o zi și cu 2 ore înainte.",
    admin: "Telegram-ul administratorului",
    adminEmpty: "Aici apare programarea nouă, iar dimineața — lista vizitelor pe zi.",
    newBooking: "Programare nouă de pe site",
    reminder: "Mementoul pentru client pleacă automat",
    note: "Demo: serviciile, prețurile și orele ocupate sunt exemple, nimic nu se salvează. În versiunea voastră — medicii sau meșterii voștri și programul vostru.",
    locale: "ro-RO",
  },
};

export function BookingDemo({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [biz, setBiz] = useState<Biz>("dent");
  const [service, setService] = useState(0);
  // Dates depend on the visitor's clock, so they are built only in the browser (no hydration mismatch).
  const inBrowser = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const days = useMemo(() => (inBrowser ? nextDays(t.locale) : []), [inBrowser, t.locale]);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [booked, setBooked] = useState(false);

  const s = SERVICES[biz][service];
  const price = s.price === 0 ? t.free : `${t.from} ${s.price} ${t.lei}`;
  const reset = () => setBooked(false);

  return (
    <div className="calc">
      <form
        className="calc-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (slot !== null) setBooked(true);
        }}
      >
        <div className="calc-tabs" role="radiogroup">
          {(["dent", "auto"] as Biz[]).map((b) => (
            <button
              type="button"
              key={b}
              role="radio"
              aria-checked={biz === b}
              className={biz === b ? "active" : ""}
              onClick={() => {
                setBiz(b);
                setService(0);
                setSlot(null);
                reset();
              }}
            >
              {t.biz[b]}
            </button>
          ))}
        </div>

        <fieldset>
          <legend>{t.service}</legend>
          <div className="bk-services">
            {SERVICES[biz].map((x, i) => (
              <button
                type="button"
                key={x.ru}
                className={service === i ? "active" : ""}
                aria-pressed={service === i}
                onClick={() => {
                  setService(i);
                  reset();
                }}
              >
                <span>{x[lang]}</span>
                <small>
                  {x.min} {t.min} · {x.price === 0 ? t.free : `${t.from} ${x.price} ${t.lei}`}
                </small>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>{t.day}</legend>
          <div className="calc-tabs small">
            {days.map((d, i) => (
              <button
                type="button"
                key={d.label}
                className={day === i ? "active" : ""}
                aria-pressed={day === i}
                onClick={() => {
                  setDay(i);
                  setSlot(null);
                  reset();
                }}
              >
                {d.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>{t.time}</legend>
          <div className="bk-slots">
            {SLOTS.map((h, i) => {
              const taken = busy(day, i, biz);
              return (
                <button
                  type="button"
                  key={h}
                  disabled={taken}
                  className={slot === i ? "active" : ""}
                  aria-pressed={slot === i}
                  onClick={() => {
                    setSlot(i);
                    reset();
                  }}
                >
                  {h}
                </button>
              );
            })}
          </div>
          <p className="calc-note">{t.busyHint}</p>
        </fieldset>

        <div className="calc-contact">
          <label>
            {t.name}
            <input value={name} placeholder={t.namePh} onChange={(e) => { setName(e.target.value); reset(); }} />
          </label>
          <label>
            {t.phone}
            <input value={phone} required minLength={6} inputMode="tel" placeholder="069 000 000" onChange={(e) => { setPhone(e.target.value); reset(); }} />
          </label>
        </div>
        <button type="submit" className="calc-send" disabled={slot === null}>
          <CalendarCheck size={17} /> {slot === null ? t.pick : t.book}
        </button>
        {booked && (
          <div className="bk-ok" role="status">
            <b>✓ {t.okTitle}</b>
            <span>
              {s[lang]} · {days[day]?.full}, {slot !== null ? SLOTS[slot] : ""}
            </span>
            <span>{t.okText}</span>
          </div>
        )}
        <p className="calc-note">{t.note}</p>
      </form>

      <div className="tg" aria-label={t.admin}>
        <div className="tg-head">
          <span className="tg-avatar">
            <Send size={16} />
          </span>
          <span>{t.admin}</span>
        </div>
        <div className="tg-body">
          {booked && slot !== null ? (
            <div className="tg-msg arrived">
              <b>📅 {t.newBooking}</b>
              <span>{biz === "dent" ? "🦷" : "🚗"} {t.biz[biz]} · {s[lang]}</span>
              <span>🕒 {days[day]?.full}, {SLOTS[slot]}</span>
              <span>💶 {price}</span>
              <span>👤 {name || "—"} · 📞 {phone || "—"}</span>
              <span>🔔 {t.reminder}</span>
            </div>
          ) : (
            <p className="tg-empty">{t.adminEmpty}</p>
          )}
        </div>
      </div>
    </div>
  );
}
