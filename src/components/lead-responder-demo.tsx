"use client";

import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";

/*
 * Demo of an instant reply assistant for renovation and custom-kitchen firms.
 * The dialogue is a fixed script with demo rates (no external AI call), so it is
 * predictable on a sales call. A real version uses the firm's own prices and an LLM
 * for free-form questions, and hands the lead to the manager in Telegram.
 */

type Lang = "ro" | "ru";
type Msg = { from: "user" | "bot"; text: string };
type Kind = "repair" | "kitchen";
type Step = "kind" | "size" | "level" | "when" | "phone" | "done";

// Demo rates. RU page: roubles (Russian market), RO page: euro.
const RATES = {
  ru: {
    repair: [[6000, 9000], [14000, 20000], [22000, 32000]], // per m²
    kitchen: [[35000, 50000], [55000, 75000], [90000, 130000]], // per linear metre
    cur: "₽",
  },
  ro: {
    repair: [[60, 90], [140, 200], [220, 320]],
    kitchen: [[650, 850], [900, 1200], [1400, 1900]],
    cur: "€",
  },
} as const;

const T = {
  ru: {
    head: "Помощник «РемонтДемо»",
    online: "отвечает сразу, 24/7",
    typing: "печатает…",
    greet: "Здравствуйте! Я помощник компании. Подскажу примерную цену за пару минут. Что планируете?",
    kinds: { repair: "Ремонт квартиры", kitchen: "Кухня на заказ" },
    askSize: { repair: "Какая площадь квартиры, м²? Можно примерно.", kitchen: "Какая длина кухни по стене, в метрах?" },
    sizes: { repair: ["35", "55", "80"], kitchen: ["2,5", "3,5", "5"] },
    unit: { repair: "м²", kitchen: "м" },
    badSize: "Напишите число, например 54 или 3,2.",
    askLevel: { repair: "Какой ремонт нужен?", kitchen: "Из чего фасады?" },
    levels: { repair: ["Косметический", "Капитальный", "Дизайнерский"], kitchen: ["ЛДСП", "Крашеный МДФ", "Массив"] },
    askWhen: "Когда хотите начать?",
    whens: ["В этом месяце", "Через 1–3 месяца", "Пока сравниваю цены"],
    estimate: (range: string) =>
      `Ориентировочно: ${range}. Точную цену назовёт мастер после замера, он бесплатный.\nОставьте телефон, и менеджер перезвонит в рабочее время.`,
    badPhone: "Похоже, в номере не хватает цифр. Напишите, пожалуйста, ещё раз.",
    done: "Спасибо! Заявка у менеджера. Он перезвонит и договорится о замере.",
    placeholder: "Напишите ответ…",
    restart: "Начать заново",
    side: "Что видит менеджер",
    sideEmpty: "Карточка заявки появится здесь, когда клиент оставит телефон. Пройдите диалог слева.",
    card: "Новая заявка · ответ клиенту за 1 мин",
    cardRows: ["Что", "Размер", "Вариант", "Старт", "Оценка", "Телефон"],
    note: "Демо по сценарию: ответы и тарифы условные, без нейросети. В вашей версии бот знает ваши цены и отвечает на свободные вопросы.",
    steps: ["Отвечает ночью и в выходные", "Задаёт 3–4 уточняющих вопроса", "Считает вилку цены по вашему прайсу", "Отдаёт готовую заявку менеджеру"],
  },
  ro: {
    head: "Asistent „RenovDemo”",
    online: "răspunde imediat, 24/7",
    typing: "scrie…",
    greet: "Bună ziua! Sunt asistentul firmei. Vă spun un preț orientativ în două minute. Ce plănuiți?",
    kinds: { repair: "Renovare apartament", kitchen: "Bucătărie la comandă" },
    askSize: { repair: "Ce suprafață are apartamentul, m²? Aproximativ e suficient.", kitchen: "Ce lungime are bucătăria pe perete, în metri?" },
    sizes: { repair: ["35", "55", "80"], kitchen: ["2,5", "3,5", "5"] },
    unit: { repair: "m²", kitchen: "m" },
    badSize: "Scrieți un număr, de exemplu 54 sau 3,2.",
    askLevel: { repair: "Ce tip de renovare?", kitchen: "Din ce sunt fațadele?" },
    levels: { repair: ["Cosmetică", "Capitală", "Cu design"], kitchen: ["PAL laminat", "MDF vopsit", "Lemn masiv"] },
    askWhen: "Când vreți să începeți?",
    whens: ["Luna aceasta", "Peste 1–3 luni", "Doar compar prețuri"],
    estimate: (range: string) =>
      `Orientativ: ${range}. Prețul exact îl spune meșterul după măsurare, care e gratuită.\nLăsați telefonul și managerul vă sună în orele de lucru.`,
    badPhone: "Se pare că lipsesc cifre din număr. Scrieți-l încă o dată, vă rog.",
    done: "Mulțumesc! Cererea e la manager. Vă sună pentru măsurare.",
    placeholder: "Scrieți răspunsul…",
    restart: "De la început",
    side: "Ce vede managerul",
    sideEmpty: "Fișa cererii apare aici când clientul lasă telefonul. Parcurgeți dialogul din stânga.",
    card: "Cerere nouă · răspuns clientului în 1 min",
    cardRows: ["Ce", "Dimensiune", "Varianta", "Start", "Estimare", "Telefon"],
    note: "Demo după scenariu: răspunsurile și tarifele sunt exemple, fără AI. În versiunea voastră botul știe prețurile voastre și răspunde la întrebări libere.",
    steps: ["Răspunde noaptea și în weekend", "Pune 3–4 întrebări de clarificare", "Calculează intervalul de preț din lista voastră", "Dă managerului cererea gata"],
  },
};

const fmt = (n: number, lang: Lang) => {
  const step = lang === "ru" ? 1000 : 10;
  return (Math.round(n / step) * step).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
};

export function LeadResponderDemo({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: t.greet }]);
  const [step, setStep] = useState<Step>("kind");
  const [kind, setKind] = useState<Kind>("repair");
  const [size, setSize] = useState(0);
  const [level, setLevel] = useState(0);
  const [when, setWhen] = useState("");
  const [range, setRange] = useState("");
  const [phone, setPhone] = useState("");
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const botSay = (text: string, next: Step) => {
    setTyping(true);
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", text }]);
      setStep(next);
      setTyping(false);
    }, 700);
  };

  const reply = (raw: string) => {
    const text = raw.trim();
    if (!text || typing || step === "done") return;
    setMsgs((m) => [...m, { from: "user", text }]);
    setInput("");

    if (step === "kind") {
      const k: Kind = /кух|buc/i.test(text) ? "kitchen" : "repair";
      setKind(k);
      return botSay(t.askSize[k], "size");
    }
    if (step === "size") {
      const n = parseFloat(text.replace(",", ".").replace(/[^\d.]/g, ""));
      const ok = kind === "repair" ? n >= 10 && n <= 500 : n >= 1 && n <= 15;
      if (!ok) return botSay(t.badSize, "size");
      setSize(n);
      return botSay(t.askLevel[kind], "level");
    }
    if (step === "level") {
      const i = Math.max(0, t.levels[kind].findIndex((l) => l.toLowerCase() === text.toLowerCase()));
      setLevel(i);
      return botSay(t.askWhen, "when");
    }
    if (step === "when") {
      const r = RATES[lang];
      const [a, b] = r[kind][level];
      const value = `${fmt(a * size, lang)} – ${fmt(b * size, lang)} ${r.cur}`;
      setWhen(text);
      setRange(value);
      return botSay(t.estimate(value), "phone");
    }
    if (step === "phone") {
      if (text.replace(/\D/g, "").length < 8) return botSay(t.badPhone, "phone");
      setPhone(text);
      return botSay(t.done, "done");
    }
  };

  const restart = () => {
    setMsgs([{ from: "bot", text: t.greet }]);
    setStep("kind");
    setPhone("");
    setRange("");
    setInput("");
  };

  const chips =
    step === "kind"
      ? [t.kinds.repair, t.kinds.kitchen]
      : step === "size"
        ? t.sizes[kind].map((s) => `${s} ${t.unit[kind]}`)
        : step === "level"
          ? t.levels[kind]
          : step === "when"
            ? t.whens
            : [];

  return (
    <div className="cb-grid">
      <div className="cb-chat">
        <div className="cb-head">
          <span className="cb-ava">R</span>
          <div>
            <b>{t.head}</b>
            <small>{typing ? t.typing : t.online}</small>
          </div>
        </div>
        <div className="cb-body" ref={body} aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={`cb-msg ${m.from}`}>
              {m.text}
            </div>
          ))}
          {typing && (
            <div className="cb-msg bot cb-typing">
              <i />
              <i />
              <i />
            </div>
          )}
        </div>
        {(chips.length > 0 || step === "done") && (
          <div className="cb-quick">
            {chips.map((c) => (
              <button type="button" key={c} onClick={() => reply(c)}>
                {c}
              </button>
            ))}
            {step === "done" && (
              <button type="button" onClick={restart}>
                ↺ {t.restart}
              </button>
            )}
          </div>
        )}
        <form
          className="cb-input"
          onSubmit={(e) => {
            e.preventDefault();
            reply(input);
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={step === "phone" ? (lang === "ru" ? "+7 900 000-00-00" : "069 000 000") : t.placeholder}
            inputMode={step === "phone" ? "tel" : step === "size" ? "decimal" : "text"}
            aria-label={t.placeholder}
            disabled={step === "done"}
          />
          <button type="submit" aria-label="Send" disabled={step === "done"}>
            <Send size={18} />
          </button>
        </form>
      </div>

      <aside className="cb-docs">
        <span className="cb-label">{t.side}</span>
        {phone ? (
          <div className="cb-alert">
            <b>🔔 {t.card}</b>
            <span>
              {t.cardRows[0]}: {t.kinds[kind]}
            </span>
            <span>
              {t.cardRows[1]}: {String(size).replace(".", ",")} {t.unit[kind]}
            </span>
            <span>
              {t.cardRows[2]}: {t.levels[kind][level]}
            </span>
            <span>
              {t.cardRows[3]}: {when}
            </span>
            <span>
              {t.cardRows[4]}: {range}
            </span>
            <span>
              {t.cardRows[5]}: {phone}
            </span>
          </div>
        ) : (
          <p className="cb-empty">{t.sideEmpty}</p>
        )}
        <ul className="demo-points">
          {t.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p>{t.note}</p>
      </aside>
    </div>
  );
}
