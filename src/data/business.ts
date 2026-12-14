// Client-facing copy for the business site: Moldova (RU / RO), Romania (EN / RO), Spain (EN / ES).
// Keep claims honest: no invented clients, reviews or results. The case sites are demo concepts
// Adrian built from public 999.md listings in Moldova and are labelled as demos.

import type { ProjectVisual as VisualType } from "@/data/projects";
import { PRICES, SITES, eur, type Market, type MarketPrices, type PageLang, type SiteId } from "@/data/sites";

/** Languages the live demos (calculator, bots, booking) are written in. */
export type Lang = "ro" | "ru";

export const DEMO_ORDER = ["calc", "responder", "booking", "catalog", "inbox"] as const;
export type DemoId = (typeof DEMO_ORDER)[number];
/** The bot, booking and inbox demos are Moldova-specific (lei, Chișinău), so other markets get the calculator only. */
export const DEMOS_BY_MARKET: Record<Market, readonly DemoId[]> = { md: DEMO_ORDER, ro: ["calc"], es: ["calc"] };

// Live BookFlow demo (fictional barbershop "Atelier 97").
const BOOKFLOW_DEMO = "https://remix-bookflow-ai-1-2-9803.ai.studio";
const BOOKFLOW_CRM = `${BOOKFLOW_DEMO}/?view=admin`;
const BOOKFLOW_MASTER = `${BOOKFLOW_DEMO}/?view=master`;

// Demo sites. Screenshots are taken from the live pages (1280×800) into /public/projects/demos.
export type CaseCat = "furniture" | "renovation" | "leisure";
export const CASES = [
  { id: "belov-mebel", url: "https://belov-mebel-site.vercel.app", cat: "furniture", siteLang: "RU" },
  { id: "anatolii", url: "https://anatolii-site.vercel.app", cat: "renovation", siteLang: "RU" },
  { id: "md003-villa", url: "https://md003-villa-site.vercel.app", cat: "leisure", siteLang: "RU · RO" },
  { id: "mirfa-mobila", url: "https://mirfa-mobila-site.vercel.app", cat: "furniture", siteLang: "RO" },
  { id: "agentconstruct", url: "https://agentconstruct-site.vercel.app", cat: "renovation", siteLang: "RO" },
  { id: "dv-expert", url: "https://dv-expert-site.vercel.app", cat: "renovation", siteLang: "RU" },
  { id: "mihai-mobila", url: "https://mihai-mobila-site.vercel.app", cat: "furniture", siteLang: "RO" },
  { id: "sobar", url: "https://sobar-site.vercel.app", cat: "renovation", siteLang: "RO" },
] as const satisfies readonly { id: string; url: string; cat: CaseCat; siteLang: string }[];
export type CaseId = (typeof CASES)[number]["id"];
export const caseImage = (id: CaseId) => `/projects/demos/${id}.webp`;

export type ServiceId = "site" | "calc" | "bot" | "booking" | "inbox";
type Service = { id: ServiceId; title: string; text: string; who: string; features: string[]; plan?: 0 | 1 | 2; demo?: DemoId };
type CaseCopy = { niche: string; text: string; features: string[] };
type BizProject = { name: string; status: string; text: string; visual: VisualType; image?: string; link?: string };
type Plan = { name: string; text: string; features: string[]; featured?: boolean };
type Cell = boolean | string;
type Head = { kicker: string; title: string; text: string };

export interface BizCopy {
  meta: Record<"home" | "services" | "work" | "prices", { title: string; description: string }>;
  nav: { services: string; work: string; demo: string; prices: string; faq: string; contact: string; cta: string; allServices: string; menu: string };
  wa: string;
  hero: { kicker: string; title: [string, string]; text: string; cta: string; cta2: string; priceLabel: string; facts: string[]; free: string; freeNote: string; stripLabel: string };
  pains: { kicker: string; title: string; items: { title: string; text: string; fix: string }[] };
  story: {
    kicker: string;
    title: [string, string];
    intro: string;
    chapters: { tag: string; title: string; text: string }[];
    finalTitle: string;
    finalText: string;
    cta: string;
    cta2: string;
    bubble: [string, string];
    toasts: [string, string];
    live: string;
    domain: string;
  };
  services: { kicker: string; title: string; aside: string; who: string; tryDemo: string; seeWork: string; from: string; items: Service[] };
  cases: { kicker: string; title: string; aside: string; all: string; cats: Record<CaseCat, string>; badge: string; open: string; more: string };
  caseItems: Record<CaseId, CaseCopy>;
  productsTitle: string;
  productsAside: string;
  projects: BizProject[];
  openDemo: string;
  demoKicker: string;
  demoTitle: string;
  demoText: string;
  demos: Record<DemoId, { tab: string; title: string; text: string }>;
  stepsKicker: string;
  stepsTitle: string;
  steps: { title: string; text: string; tag: string }[];
  pricing: {
    kicker: string;
    title: string;
    aside: string;
    monthly: string;
    onRequest: string;
    plans: [Plan, Plan, Plan];
    cta: string;
    terms: string[];
    more: string;
    compareTitle: string;
    compare: { label: string; cells: [Cell, Cell, Cell] }[];
  };
  faq: { kicker: string; title: string; items: { q: string; a: string }[] };
  pages: { services: Head; work: Head; prices: Head };
  contact: { title: string; text: string; wa: string };
  devPortfolio: string;
  calc: {
    type: string;
    kitchen: string;
    gate: string;
    fence: string;
    length: string;
    width: string;
    height: string;
    fenceLength: string;
    material: string;
    kitchenMaterials: [string, string, string];
    gateMaterials: [string, string, string];
    name: string;
    namePlaceholder: string;
    phone: string;
    result: string;
    from: string;
    to: string;
    send: string;
    sent: string;
    tgTitle: string;
    tgNew: string;
    tgClient: string;
    tgPhone: string;
    tgEstimate: string;
    disclaimer: string;
  };
}

const BOOKFLOW_IMG = { site: "/projects/bookflow-site.webp", crm: "/projects/bookflow-crm.webp", master: "/projects/bookflow-master.webp" };

/* ------------------------------------------------------------------ RU (Moldova) */

function ru(p: MarketPrices): BizCopy {
  const e = (n: number | null) => eur(n, "ru");
  return {
    meta: {
      home: { title: "Сайты, калькуляторы цены и ИИ-боты для бизнеса", description: "Адриан, фрилансер из Кишинёва: сайты с калькулятором цены, ИИ-боты и онлайн-запись. Заявки сразу в WhatsApp. Срок 2–3 дня, набросок бесплатно." },
      services: { title: "Услуги: сайты, калькуляторы, ИИ-боты", description: "Что я делаю для мастеров и малого бизнеса в Молдове: сайт, калькулятор цены, ИИ-бот, онлайн-запись и сбор заявок." },
      work: { title: "Работы: демо-сайты для бизнеса", description: "Демо-сайты, которые я сделал для мастеров и компаний из Молдовы: мебель, ремонт, отдых." },
      prices: { title: "Цены на сайт, калькулятор и ИИ-бота", description: `Сайт — ${e(p.site)}, с калькулятором — ${e(p.calc)}, с ИИ-ботом — ${e(p.bot)}. Срок 2–3 дня, оплата 50/50.` },
    },
    nav: { services: "Услуги", work: "Работы", demo: "Демо", prices: "Цены", faq: "Вопросы", contact: "Контакты", cta: "Написать", allServices: "Все услуги", menu: "Меню" },
    wa: "Здравствуйте, Адриан! Хочу сайт для своего бизнеса.",
    hero: {
      kicker: "Адриан · Кишинёв · сайты, калькуляторы, ИИ-боты",
      title: ["Сайты и боты для мастеров", "за 2–3 дня."],
      text: "Делаю сайты, калькуляторы цены и ИИ-ботов для мастеров и малого бизнеса. Клиент видит ваши работы и цену, а заявка приходит вам в WhatsApp.",
      cta: "Написать в WhatsApp",
      cta2: "Смотреть работы",
      priceLabel: "Сайт",
      facts: ["Срок 2–3 дня", "Оплата 50/50", "RU · RO · EN"],
      free: "Набросок — бесплатно",
      freeNote: "Покажу первый экран на примере вашей компании до оплаты.",
      stripLabel: "Демо-сайты, которые я сделал",
    },
    pains: {
      kicker: "Знакомо?",
      title: "Где мастер теряет клиентов",
      items: [
        { title: "«Сколько стоит?» двадцать раз в день", text: "Каждому считаете вручную, а половина после ответа пропадает.", fix: "Калькулятор считает сам" },
        { title: "Написали вечером, ответили утром", text: "К утру клиент уже договорился с тем, кто ответил первым.", fix: "ИИ-бот отвечает сразу" },
        { title: "Есть только объявление на 999.md", text: "Клиенту негде спокойно посмотреть ваши работы, цены и как вы работаете.", fix: "Свой сайт с фото и ценами" },
        { title: "Заявки в WhatsApp, Instagram и звонках", text: "Что-то теряется, и непонятно, сколько клиентов было за неделю.", fix: "Все заявки в одном месте" },
      ],
    },
    story: {
      kicker: "Как я работаю",
      title: ["Что я делаю,", "чтобы заявки не терялись?"],
      intro: "Листайте — покажу, как рождается ваш сайт",
      chapters: [
        { tag: "10 минут", title: "Созваниваемся", text: "Узнаю, чем вы занимаетесь, как сейчас приходят заявки и где теряются клиенты." },
        { tag: "1–2 дня", title: "Собираю сайт", text: "Ваши работы, цены и понятная кнопка WhatsApp. Набросок первого экрана — бесплатно." },
        { tag: "по желанию", title: "Калькулятор и ИИ-бот", text: "Клиент сам видит цену, а бот отвечает ночью и в выходные." },
        { tag: "сразу", title: "Заявки — вам в WhatsApp", text: "Каждая заявка приходит на телефон с размерами и контактами." },
      ],
      finalTitle: "Сайт готов за 2–3 дня",
      finalText: "Вы проверяете, платите вторую половину — и сайт начинает работать на вас.",
      cta: "Написать в WhatsApp",
      cta2: "Цены",
      bubble: ["Алло! Расскажите,", "как приходят заявки?"],
      toasts: ["Новая заявка · кухня 3,2 м", "Новая заявка · ворота 4 м"],
      live: "Сайт запущен",
      domain: "vasha-firma.md",
    },
    services: {
      kicker: "Услуги",
      title: "Что я делаю для бизнеса",
      aside: "Каждую услугу можно заказать отдельно или вместе. Начинаем с бесплатного наброска на примере вашей компании.",
      who: "Кому подходит",
      tryDemo: "Попробовать демо",
      seeWork: "Смотреть работы",
      from: "Цена",
      items: [
        { id: "site", title: "Сайт для мастера или компании", text: "Быстрый сайт для телефона: ваши работы, услуги, цены и кнопка WhatsApp.", who: "Мебель на заказ, ремонт, стройка, сервисы, отдых.", features: ["Фото работ и цены", "Версии на RU и RO", "Кнопка WhatsApp или Telegram", "Готово за 2–3 дня"], plan: 0 },
        { id: "calc", title: "Калькулятор цены", text: "Клиент вводит размеры и сразу видит ориентировочную цену по вашему прайсу.", who: "Кухни, шкафы, ворота, заборы, полы, ремонт по м².", features: ["Считает по вашим ценам", "Заявка приходит с расчётом и размерами", "Меньше звонков «сколько стоит»"], plan: 1, demo: "calc" },
        { id: "bot", title: "ИИ-бот для ответов", text: "Отвечает клиентам ночью и в выходные, уточняет детали и передаёт заявку вам.", who: "Тем, кому пишут вечером и в выходные.", features: ["Отвечает только по вашему прайсу", "Уточняет размеры, сроки, телефон", "Передаёт заявку менеджеру"], plan: 2, demo: "responder" },
        { id: "booking", title: "Онлайн-запись", text: "Клиент выбирает услугу и свободное время, получает напоминание.", who: "Салоны, барбершопы, стоматологии, автосервисы.", features: ["Без двойных записей", "Напоминания клиентам", "Записи видны администратору"], demo: "booking" },
        { id: "inbox", title: "Все заявки в одном месте", text: "Сайт, Instagram, WhatsApp и пропущенные звонки собираются в одну таблицу.", who: "Тем, у кого заявки приходят из разных мест.", features: ["Ничего не теряется", "Утренний отчёт владельцу", "Видно, откуда пришёл клиент"], demo: "inbox" },
      ],
    },
    cases: {
      kicker: "Работы",
      title: "Сайты, которые я сделал",
      aside: "Демо-сайты для мастеров и компаний из Молдовы: по их объявлениям и фото я собрал, как мог бы выглядеть их сайт. Откройте любой — они работают.",
      all: "Все",
      cats: { furniture: "Мебель", renovation: "Ремонт и стройка", leisure: "Отдых" },
      badge: "Демо-концепт",
      open: "Открыть сайт",
      more: "Все работы",
    },
    caseItems: {
      "belov-mebel": { niche: "Корпусная мебель, Кишинёв", text: "Кухни и шкафы на заказ.", features: ["Калькулятор цены кухни", "Галерея работ", "Заявка с расчётом в WhatsApp"] },
      anatolii: { niche: "Плиточник, Кишинёв", text: "Плитка и ванная под ключ.", features: ["Цена на первом экране", "Фото работ", "Заявка в WhatsApp"] },
      "md003-villa": { niche: "Сауна и вилла посуточно", text: "Загородный отдых под Кишинёвом.", features: ["Переключатель RU / RO", "Цены и бронь", "Как добраться"] },
      "mirfa-mobila": { niche: "Мебель с LED-подсветкой", text: "Кухни и шкафы с подсветкой.", features: ["Переключатель тёплого и холодного света", "Галерея работ", "Заявка в WhatsApp"] },
      agentconstruct: { niche: "Промышленные полы и ангары", text: "Бетонные полы и металлические ангары.", features: ["Калькулятор пола", "Прайс типовых ангаров", "Запрос предложения"] },
      "dv-expert": { niche: "Ремонт квартир и электрика", text: "Ремонт под ключ по всей Молдове.", features: ["Видео работ из TikTok", "Услуги и этапы", "Заявка в WhatsApp"] },
      "mihai-mobila": { niche: "Мебель на заказ", text: "Спальни, шкафы, кухни, прихожие.", features: ["Фильтр работ по типу", "Просмотр фото", "Заявка в WhatsApp"] },
      sobar: { niche: "Печник: печи и камины", text: "Печи, камины и барбекю из кирпича.", features: ["Атмосферный тёмный дизайн", "Галерея с просмотром", "Заявка в WhatsApp"] },
    },
    productsTitle: "Системы записи и боты",
    productsAside: "Продукты, которые я собрал для салонов и сервисов. Описаны такими, какие они сейчас.",
    projects: [
      { name: "Сайт барбершопа с записью", status: "Демо-проект", visual: "bookflow", image: BOOKFLOW_IMG.site, link: BOOKFLOW_DEMO, text: "Клиент выбирает услугу, мастера и время в пару кликов." },
      { name: "CRM для владельца", status: "Демо-проект", visual: "bookflow", image: BOOKFLOW_IMG.crm, link: BOOKFLOW_CRM, text: "Записи, выручка и загрузка мастеров на одном экране." },
      { name: "Кабинет мастера", status: "Демо-проект", visual: "bookflow", image: BOOKFLOW_IMG.master, link: BOOKFLOW_MASTER, text: "Записи на день, заработок и уведомления в Telegram." },
    ],
    openDemo: "Открыть демо",
    demoKicker: "Живое демо",
    demoTitle: "Попробуйте: так это выглядело бы у вас",
    demoText: "Пять решений, которые я могу поставить на ваш сайт или в мессенджер. Всё работает прямо здесь, на условных данных.",
    demos: {
      calc: { tab: "Калькулятор", title: "Калькулятор цены на сайте", text: "Выберите изделие и размеры. Справа — сообщение, которое получит менеджер." },
      responder: { tab: "Ответчик на заявки", title: "Бот, который отвечает на заявку за минуту", text: "Для ремонта и кухонь: уточняет площадь, вариант и сроки, называет вилку цены и берёт телефон." },
      booking: { tab: "Онлайн-запись", title: "Запись без звонков", text: "Для стоматологий и автосервисов: клиент выбирает услугу и свободное время, администратор получает запись." },
      catalog: { tab: "Бот по прайсу", title: "Бот, который отвечает по вашему прайсу", text: "Боту дали каталог, прайс и условия доставки. Он отвечает только по ним и показывает источник." },
      inbox: { tab: "Автоматизация", title: "Все заявки в одной таблице", text: "Заявки из всех каналов собираются сами, а утром владелец получает короткий отчёт." },
    },
    stepsKicker: "Процесс",
    stepsTitle: "Как работаем",
    steps: [
      { title: "Пишете мне", text: "Рассказываете, чем занимаетесь и как сейчас приходят заявки.", tag: "10 минут" },
      { title: "Бесплатный набросок", text: "Делаю первый экран на примере вашей компании. Не подойдёт — вы ничего не теряете.", tag: "1–2 дня" },
      { title: "Сборка сайта", text: "Предоплата 50%. Собираю сайт с вашими фото, ценами и контактами.", tag: "2–3 дня" },
      { title: "Запуск", text: "Вы проверяете и платите вторые 50%. Подключаю заявки и дорабатываю после первых реальных клиентов.", tag: "после запуска" },
    ],
    pricing: {
      kicker: "Цены",
      title: "Сколько стоит",
      aside: "Цены для Молдовы, в евро. Всё, что входит, обсуждаем до начала работы.",
      monthly: "/мес",
      onRequest: "По запросу",
      plans: [
        { name: "Сайт", text: "Сайт для мастера или компании.", features: ["Услуги, цены и фото работ", "Удобно с телефона", "Кнопка заявки в WhatsApp"] },
        { name: "Сайт + калькулятор", text: "Клиент сам считает цену.", features: ["Всё, что в «Сайте»", "Калькулятор по вашему прайсу", "Заявка приходит с расчётом и размерами"], featured: true },
        { name: "Сайт + ИИ-бот", text: "Отвечает клиентам, пока вы работаете.", features: ["Всё, что в «Сайте»", "Бот отвечает по вашим ценам и условиям", "Передаёт заявку вам"] },
      ],
      cta: "Обсудить в WhatsApp",
      terms: ["Срок 2–3 дня", "Оплата 50/50: до старта и после запуска", "Набросок до оплаты — бесплатно"],
      more: "Подробнее о ценах",
      compareTitle: "Что входит",
      compare: [
        { label: "Сайт с вашими работами и ценами", cells: [true, true, true] },
        { label: "Удобно с телефона", cells: [true, true, true] },
        { label: "Кнопка WhatsApp", cells: [true, true, true] },
        { label: "Калькулятор цены", cells: [false, true, false] },
        { label: "ИИ-бот, отвечает 24/7", cells: [false, false, true] },
        { label: "Срок", cells: ["2–3 дня", "2–3 дня", "2–3 дня"] },
      ],
    },
    faq: {
      kicker: "FAQ",
      title: "Вопросы перед заказом",
      items: [
        { q: "Сколько стоит сайт?", a: `Сайт — ${e(p.site)}, сайт с калькулятором цены — ${e(p.calc)}, сайт с ИИ-ботом — ${e(p.bot)} и ${e(p.monthly)} в месяц.` },
        { q: "Как быстро будет готово?", a: "2–3 дня с момента, когда у меня есть ваши фото, цены и контакты. Набросок первого экрана — за 1–2 дня, до оплаты." },
        { q: "Как проходит оплата?", a: "50/50: половина перед стартом, вторая половина после того, как вы проверили сайт и он запущен." },
        { q: "Что, если набросок не понравится?", a: "Ничего страшного: набросок бесплатный, вы ничего не должны." },
        { q: "На каких языках будет сайт?", a: "Пишу на русском, румынском и английском. Скажите, какие языки нужны вашим клиентам." },
        { q: "У меня нет сайта, только объявление на 999.md. Подойдёт?", a: "Да. Почти все мои демо-сайты собраны именно из объявлений: фото, услуг и цен оттуда достаточно для старта." },
      ],
    },
    pages: {
      services: { kicker: "Услуги", title: "Сайты, калькуляторы и боты, которые приносят заявки", text: "Выберите, что нужно вашему бизнесу, или напишите — подскажу, с чего начать." },
      work: { kicker: "Работы", title: "Демо-сайты для мастеров и компаний", text: "Каждый сайт собран по реальному объявлению с 999.md. Откройте и полистайте." },
      prices: { kicker: "Цены", title: "Понятные цены без сюрпризов", text: "Три варианта для Молдовы. Срок 2–3 дня, оплата 50/50, набросок — бесплатно." },
    },
    contact: { title: "Покажу на примере за 10 минут", text: "Напишите в WhatsApp, чем занимается компания и как вы сейчас принимаете заявки. Отвечу в тот же день.", wa: "Написать в WhatsApp" },
    devPortfolio: "Техническое портфолио (EN)",
    calc: {
      type: "Что заказывает клиент?",
      kitchen: "Кухня",
      gate: "Ворота",
      fence: "Забор",
      length: "Длина кухни (м)",
      width: "Ширина ворот (м)",
      height: "Высота (м)",
      fenceLength: "Длина забора (м)",
      material: "Материал / модель",
      kitchenMaterials: ["ЛДСП", "Крашеный МДФ", "Массив"],
      gateMaterials: ["Простой профиль", "Лист с узором", "Кованые"],
      name: "Имя",
      namePlaceholder: "Иван",
      phone: "Телефон",
      result: "Ориентировочная цена",
      from: "от",
      to: "до",
      send: "Отправить заявку",
      sent: "Заявка ушла менеджеру ✓",
      tgTitle: "Бот заявок · Telegram",
      tgNew: "Новая заявка с сайта",
      tgClient: "Клиент",
      tgPhone: "Телефон",
      tgEstimate: "Оценка",
      disclaimer: "Тарифы в демо условные. На вашем сайте калькулятор считает по вашим ценам.",
    },
  };
}

/* ------------------------------------------------------------------ RO (Moldova and Romania) */

function ro(market: "md" | "ro", p: MarketPrices): BizCopy {
  const e = (n: number | null) => eur(n, "ro");
  const md = market === "md";
  const listing = md ? "999.md" : "OLX";
  const site = md ? "Site" : "Landing page";
  return {
    meta: {
      home: {
        title: md ? "Site-uri, calculatoare de preț și boți AI pentru firme" : "Site-uri, calculatoare de preț și boți AI pentru afaceri din România",
        description: `Adrian: site-uri cu calculator de preț, boți AI și programări online. Cererile vin direct în WhatsApp. Termen 2–3 zile, schița gratuită.`,
      },
      services: { title: "Servicii: site-uri, calculatoare, boți AI", description: "Ce fac pentru meșteri și afaceri mici: site, calculator de preț, bot AI, programări online și cereri într-un singur loc." },
      work: { title: "Lucrări: site-uri demo pentru afaceri", description: "Site-uri demo făcute pentru meșteri și firme din Moldova: mobilă, reparații, odihnă." },
      prices: { title: "Prețuri: site, calculator și bot AI", description: `${site} — ${e(p.site)}, cu calculator — ${e(p.calc)}, cu bot AI — ${e(p.bot)}. Termen 2–3 zile, plata 50/50.` },
    },
    nav: { services: "Servicii", work: "Lucrări", demo: "Demo", prices: "Prețuri", faq: "Întrebări", contact: "Contact", cta: "Scrieți-mi", allServices: "Toate serviciile", menu: "Meniu" },
    wa: "Bună ziua, Adrian! Vreau un site pentru afacerea mea.",
    hero: {
      kicker: md ? "Adrian · Chișinău · site-uri, calculatoare, boți AI" : "Adrian · site-uri și boți AI pentru afaceri din România",
      title: md ? ["Site-uri și boți pentru meșteri", "în 2–3 zile."] : ["Site-uri și boți AI pentru afacerea ta", "în 2–3 zile."],
      text: "Fac site-uri, calculatoare de preț și boți AI pentru meșteri și afaceri mici. Clientul vede lucrările și prețul, iar cererea vă vine direct în WhatsApp.",
      cta: "Scrieți-mi pe WhatsApp",
      cta2: "Vedeți lucrările",
      priceLabel: site,
      facts: ["Termen 2–3 zile", "Plata 50/50", md ? "RO · RU · EN" : "RO · EN"],
      free: "Schița — gratuit",
      freeNote: "Vă arăt primul ecran pe exemplul firmei voastre, înainte de plată.",
      stripLabel: "Site-uri demo făcute de mine",
    },
    pains: {
      kicker: "Vă sună cunoscut?",
      title: md ? "Unde pierde meșterul clienți" : "Unde pierde o afacere mică clienți",
      items: [
        { title: "„Cât costă?” de douăzeci de ori pe zi", text: "Calculați manual pentru fiecare, iar jumătate dispar după răspuns.", fix: "Calculatorul calculează singur" },
        { title: "V-au scris seara, ați răspuns dimineața", text: "Până dimineață clientul s-a înțeles cu cel care a răspuns primul.", fix: "Botul AI răspunde imediat" },
        { title: `Aveți doar un anunț pe ${listing}`, text: "Clientul nu are unde să vadă liniștit lucrările, prețurile și cum lucrați.", fix: "Site propriu cu poze și prețuri" },
        { title: md ? "Cereri în WhatsApp, Instagram și apeluri" : "Cereri în WhatsApp, Facebook și apeluri", text: "Ceva se pierde și nu e clar câți clienți au fost într-o săptămână.", fix: "Toate cererile într-un loc" },
      ],
    },
    story: {
      kicker: "Cum lucrez",
      title: ["Ce fac eu", "ca cererile să nu se piardă?"],
      intro: "Derulați — vă arăt cum se naște site-ul vostru",
      chapters: [
        { tag: "10 minute", title: "Vorbim la telefon", text: "Aflu cu ce vă ocupați, cum vin acum cererile și unde se pierd clienții." },
        { tag: "1–2 zile", title: "Construiesc site-ul", text: "Lucrările, prețurile și un buton clar de WhatsApp. Schița primului ecran — gratuit." },
        { tag: "la cerere", title: "Calculator și bot AI", text: "Clientul vede singur prețul, iar botul răspunde noaptea și în weekend." },
        { tag: "imediat", title: "Cererile — în WhatsApp", text: "Fiecare cerere vă vine pe telefon, cu dimensiuni și contacte." },
      ],
      finalTitle: "Site gata în 2–3 zile",
      finalText: "Verificați, achitați a doua jumătate — și site-ul începe să lucreze pentru voi.",
      cta: "Scrieți-mi pe WhatsApp",
      cta2: "Prețuri",
      bubble: ["Alo! Spuneți-mi,", "cum vin cererile?"],
      toasts: ["Cerere nouă · bucătărie 3,2 m", "Cerere nouă · poartă 4 m"],
      live: "Site lansat",
      domain: md ? "firma-ta.md" : "firma-ta.ro",
    },
    services: {
      kicker: "Servicii",
      title: "Ce fac pentru afaceri",
      aside: "Fiecare serviciu se poate comanda separat sau împreună. Începem cu o schiță gratuită pe exemplul firmei voastre.",
      who: "Pentru cine",
      tryDemo: "Încercați demo-ul",
      seeWork: "Vedeți lucrările",
      from: "Preț",
      items: [
        { id: "site", title: md ? "Site pentru meșter sau firmă" : "Landing page pentru afacere", text: "Site rapid pe telefon: lucrările, serviciile, prețurile și butonul WhatsApp.", who: "Mobilă la comandă, reparații, construcții, servicii, odihnă.", features: ["Poze cu lucrări și prețuri", md ? "Versiuni în RO și RU" : "Versiuni în RO și EN", "Buton WhatsApp", "Gata în 2–3 zile"], plan: 0 },
        { id: "calc", title: "Calculator de preț", text: "Clientul introduce dimensiunile și vede imediat un preț orientativ după prețurile voastre.", who: "Bucătării, dulapuri, porți, garduri, pardoseli, reparații pe m².", features: ["Calculează după prețurile voastre", "Cererea vine cu calcul și dimensiuni", "Mai puține apeluri „cât costă”"], plan: 1, demo: "calc" },
        { id: "bot", title: "Bot AI pentru răspunsuri", text: "Răspunde clienților noaptea și în weekend, clarifică detaliile și vă predă cererea.", who: "Celor care primesc mesaje seara și în weekend.", features: ["Răspunde doar după lista voastră de prețuri", "Clarifică dimensiuni, termene, telefon", "Predă cererea managerului"], plan: 2, ...(md ? { demo: "responder" as const } : {}) },
        { id: "booking", title: "Programări online", text: "Clientul alege serviciul și ora liberă și primește memento.", who: "Saloane, frizerii, stomatologii, service-uri auto.", features: ["Fără programări duble", "Mementouri pentru clienți", "Administratorul vede tot"], ...(md ? { demo: "booking" as const } : {}) },
        { id: "inbox", title: "Toate cererile într-un loc", text: "Site, Instagram, WhatsApp și apelurile pierdute ajung într-un singur tabel.", who: "Celor la care cererile vin din locuri diferite.", features: ["Nimic nu se pierde", "Raport de dimineață pentru proprietar", "Se vede de unde a venit clientul"], ...(md ? { demo: "inbox" as const } : {}) },
      ],
    },
    cases: {
      kicker: "Lucrări",
      title: "Site-uri pe care le-am făcut",
      aside: "Site-uri demo pentru meșteri și firme din Moldova: din anunțurile și pozele lor de pe 999.md am arătat cum ar putea arăta site-ul lor. Deschideți oricare — funcționează.",
      all: "Toate",
      cats: { furniture: "Mobilă", renovation: "Reparații și construcții", leisure: "Odihnă" },
      badge: "Concept demo",
      open: "Deschide site-ul",
      more: "Toate lucrările",
    },
    caseItems: {
      "belov-mebel": { niche: "Mobilă de corp, Chișinău", text: "Bucătării și dulapuri la comandă.", features: ["Calculator de preț pentru bucătărie", "Galerie de lucrări", "Cerere cu calcul în WhatsApp"] },
      anatolii: { niche: "Faianțar, Chișinău", text: "Faianță și baie la cheie.", features: ["Prețul pe primul ecran", "Poze cu lucrări", "Cerere în WhatsApp"] },
      "md003-villa": { niche: "Saună și vilă în chirie", text: "Odihnă lângă Chișinău.", features: ["Comutator RU / RO", "Prețuri și rezervare", "Cum ajungeți"] },
      "mirfa-mobila": { niche: "Mobilă cu iluminare LED", text: "Bucătării și dulapuri cu LED.", features: ["Comutator lumină caldă / rece", "Galerie de lucrări", "Cerere în WhatsApp"] },
      agentconstruct: { niche: "Pardoseli industriale și hale", text: "Pardoseli din beton și hale metalice.", features: ["Calculator pentru pardoseală", "Prețuri pentru hale tipizate", "Cerere de ofertă"] },
      "dv-expert": { niche: "Reparații și electricitate", text: "Reparații la cheie în toată Moldova.", features: ["Video cu lucrări din TikTok", "Servicii și etape", "Cerere în WhatsApp"] },
      "mihai-mobila": { niche: "Mobilă la comandă", text: "Dormitoare, dulapuri, bucătării, antreuri.", features: ["Filtru de lucrări după tip", "Vizualizare poze", "Cerere în WhatsApp"] },
      sobar: { niche: "Sobar: sobe și șeminee", text: "Sobe, șeminee și grătare din cărămidă.", features: ["Design întunecat, cu atmosferă", "Galerie cu vizualizare", "Cerere în WhatsApp"] },
    },
    productsTitle: "Sisteme de programare și boți",
    productsAside: "Produse construite pentru saloane și service-uri. Descrise exact așa cum sunt astăzi.",
    projects: [
      { name: "Site de barbershop cu programare", status: "Proiect demo", visual: "bookflow", image: BOOKFLOW_IMG.site, link: BOOKFLOW_DEMO, text: "Clientul alege serviciul, meșterul și ora în câteva clicuri." },
      { name: "CRM pentru proprietar", status: "Proiect demo", visual: "bookflow", image: BOOKFLOW_IMG.crm, link: BOOKFLOW_CRM, text: "Programări, încasări și gradul de ocupare pe un singur ecran." },
      { name: "Cabinetul meșterului", status: "Proiect demo", visual: "bookflow", image: BOOKFLOW_IMG.master, link: BOOKFLOW_MASTER, text: "Programările zilei, câștigul și notificări în Telegram." },
    ],
    openDemo: "Deschide demo",
    demoKicker: "Demo live",
    demoTitle: "Încercați: așa ar arăta la voi",
    demoText: md
      ? "Cinci soluții pe care le pot pune pe site-ul sau în messengerul vostru. Toate funcționează chiar aici, cu date de exemplu."
      : "Calculatorul de preț funcționează chiar aici, cu tarife de exemplu. Pe site-ul vostru calculează după prețurile voastre.",
    demos: {
      calc: { tab: "Calculator", title: "Calculator de preț pe site", text: "Alegeți produsul și dimensiunile. În dreapta e mesajul pe care l-ar primi managerul." },
      responder: { tab: "Răspuns la cereri", title: "Bot care răspunde la cerere în 1 minut", text: "Pentru renovări și bucătării: clarifică suprafața, varianta și termenul, spune intervalul de preț și ia telefonul." },
      booking: { tab: "Programări", title: "Programare online fără telefoane", text: "Pentru stomatologii și service-uri auto: clientul alege serviciul și ora liberă, administratorul primește programarea." },
      catalog: { tab: "Bot din catalog", title: "Bot care răspunde din prețurile voastre", text: "Botul a primit catalogul, lista de prețuri și condițiile de livrare. Răspunde doar din ele și arată sursa." },
      inbox: { tab: "Automatizare", title: "Toate cererile într-un singur tabel", text: "Cererile din toate canalele se adună singure, iar proprietarul primește dimineața un raport scurt." },
    },
    stepsKicker: "Proces",
    stepsTitle: "Cum lucrăm",
    steps: [
      { title: "Îmi scrieți", text: "Îmi spuneți cu ce vă ocupați și cum primiți acum cererile.", tag: "10 minute" },
      { title: "Schiță gratuită", text: "Fac primul ecran pe exemplul firmei voastre. Dacă nu vă convine, nu pierdeți nimic.", tag: "1–2 zile" },
      { title: "Construiesc site-ul", text: "Avans 50%. Fac site-ul cu pozele, prețurile și contactele voastre.", tag: "2–3 zile" },
      { title: "Lansare", text: "Verificați și achitați restul de 50%. Conectez cererile și ajustez după primii clienți reali.", tag: "după lansare" },
    ],
    pricing: {
      kicker: "Prețuri",
      title: "Cât costă",
      aside: md ? "Prețuri pentru Moldova, în euro. Ce intră în preț discutăm înainte de start." : "Prețuri pentru România, în euro. Ce intră în preț discutăm înainte de start.",
      monthly: md ? "/lună" : "/lună · suport",
      onRequest: "La cerere",
      plans: [
        { name: site, text: md ? "Site pentru meșter sau firmă." : "O pagină care vinde serviciile voastre.", features: ["Servicii, prețuri și poze cu lucrări", "Comod pe telefon", "Buton de cerere în WhatsApp"] },
        { name: md ? "Site + calculator" : "Landing + calculator", text: "Clientul își calculează singur prețul.", features: [`Tot ce e în „${site}”`, "Calculator după prețurile voastre", "Cererea vine cu calcul și dimensiuni"], featured: true },
        { name: md ? "Site + bot AI" : "Landing + bot AI", text: "Răspunde clienților cât timp lucrați.", features: [`Tot ce e în „${site}”`, "Botul răspunde după prețurile și condițiile voastre", "Vă trimite cererea"] },
      ],
      cta: "Discutăm pe WhatsApp",
      terms: ["Termen 2–3 zile", "Plata 50/50: înainte de start și după lansare", "Schița înainte de plată — gratuit"],
      more: "Detalii despre prețuri",
      compareTitle: "Ce include",
      compare: [
        { label: "Site cu lucrările și prețurile voastre", cells: [true, true, true] },
        { label: "Comod pe telefon", cells: [true, true, true] },
        { label: "Buton WhatsApp", cells: [true, true, true] },
        { label: "Calculator de preț", cells: [false, true, false] },
        { label: "Bot AI, răspunde 24/7", cells: [false, false, true] },
        { label: "Termen", cells: ["2–3 zile", "2–3 zile", "2–3 zile"] },
      ],
    },
    faq: {
      kicker: "FAQ",
      title: "Întrebări înainte de comandă",
      items: [
        { q: "Cât costă un site?", a: md ? `Site — ${e(p.site)}, site cu calculator de preț — ${e(p.calc)}, site cu bot AI — ${e(p.bot)} și ${e(p.monthly)} pe lună.` : `Landing page — ${e(p.site)}, cu calculator de preț — ${e(p.calc)}, cu bot AI — ${e(p.bot)} plus ${e(p.monthly)} pe lună pentru suport.` },
        { q: "Cât de repede e gata?", a: "2–3 zile din momentul în care am pozele, prețurile și contactele voastre. Schița primului ecran — în 1–2 zile, înainte de plată." },
        { q: "Cum se face plata?", a: "50/50: jumătate înainte de start, a doua jumătate după ce ați verificat site-ul și e lansat." },
        { q: "Ce se întâmplă dacă schița nu vă place?", a: "Nimic: schița e gratuită, nu datorați nimic." },
        md
          ? { q: "În ce limbi va fi site-ul?", a: "Scriu în română, rusă și engleză. Spuneți-mi ce limbi au nevoie clienții voștri." }
          : { q: "Lucrați cu firme din România?", a: "Da. Lucrez de la distanță din Chișinău, comunicăm pe WhatsApp sau la telefon, în română sau engleză." },
        { q: `Nu am site, doar un anunț pe ${listing}. Merge?`, a: "Da. Aproape toate site-urile mele demo sunt făcute din anunțuri: pozele, serviciile și prețurile de acolo ajung pentru început." },
      ],
    },
    pages: {
      services: { kicker: "Servicii", title: "Site-uri, calculatoare și boți care aduc cereri", text: "Alegeți ce îi trebuie afacerii voastre sau scrieți-mi — vă spun de unde să începem." },
      work: { kicker: "Lucrări", title: "Site-uri demo pentru meșteri și firme", text: "Fiecare site e făcut după un anunț real de pe 999.md. Deschideți-l și răsfoiți." },
      prices: { kicker: "Prețuri", title: "Prețuri clare, fără surprize", text: `Trei variante pentru ${md ? "Moldova" : "România"}. Termen 2–3 zile, plata 50/50, schița — gratuit.` },
    },
    contact: { title: "Vă arăt pe un exemplu în 10 minute", text: "Scrieți-mi pe WhatsApp cu ce se ocupă firma și cum primiți acum cererile. Răspund în aceeași zi.", wa: "Scrieți-mi pe WhatsApp" },
    devPortfolio: "Portofoliu tehnic (EN)",
    calc: {
      type: "Ce comandă clientul?",
      kitchen: "Bucătărie",
      gate: "Poartă",
      fence: "Gard",
      length: "Lungimea bucătăriei (m)",
      width: "Lățimea porții (m)",
      height: "Înălțimea (m)",
      fenceLength: "Lungimea gardului (m)",
      material: "Material / model",
      kitchenMaterials: ["PAL laminat", "MDF vopsit", "Lemn masiv"],
      gateMaterials: ["Profil simplu", "Tablă cu model", "Forjat"],
      name: "Nume",
      namePlaceholder: "Ion",
      phone: "Telefon",
      result: "Preț orientativ",
      from: "de la",
      to: "până la",
      send: "Trimite cererea",
      sent: "Cererea a ajuns la manager ✓",
      tgTitle: "Bot cereri · Telegram",
      tgNew: "Cerere nouă de pe site",
      tgClient: "Client",
      tgPhone: "Telefon",
      tgEstimate: "Estimare",
      disclaimer: "Tarifele din demo sunt exemple. Pe site-ul vostru calculatorul folosește prețurile voastre.",
    },
  };
}

/* ------------------------------------------------------------------ EN (Romania and Spain) */

function en(market: "ro" | "es", p: MarketPrices): BizCopy {
  const e = (n: number | null) => eur(n, "en");
  const country = market === "ro" ? "Romania" : "Spain";
  const listing = market === "ro" ? "OLX" : "Milanuncios";
  const known = p.calc !== null && p.bot !== null;
  return {
    meta: {
      home: { title: `Websites, price calculators and AI bots for businesses in ${country}`, description: "Adrian: websites with price calculators, AI chat bots and online booking. Enquiries go straight to WhatsApp. Ready in 2–3 days, free mock-up first." },
      services: { title: "Services: websites, calculators, AI bots", description: "What I build for tradespeople and small businesses: landing pages, price calculators, AI bots, online booking and one inbox for enquiries." },
      work: { title: "Work: demo websites for small businesses", description: "Demo sites I built for tradespeople and companies: furniture, renovation, leisure." },
      prices: { title: "Pricing: landing page, calculator, AI bot", description: `Landing page ${e(p.site)}. Ready in 2–3 days, 50/50 payment, free mock-up first.` },
    },
    nav: { services: "Services", work: "Work", demo: "Demo", prices: "Pricing", faq: "FAQ", contact: "Contact", cta: "Message me", allServices: "All services", menu: "Menu" },
    wa: "Hi Adrian, I'd like a website for my business.",
    hero: {
      kicker: `Adrian · websites and AI bots for businesses in ${country}`,
      title: ["Websites and AI bots", "ready in 2–3 days."],
      text: "I build landing pages, price calculators and AI chat bots for tradespeople and small businesses. Customers see your work and your prices, and every enquiry lands in your WhatsApp.",
      cta: "Message me on WhatsApp",
      cta2: "See my work",
      priceLabel: "Landing page",
      facts: ["Ready in 2–3 days", "50/50 payment", market === "ro" ? "EN · RO" : "EN · ES"],
      free: "Free mock-up",
      freeNote: "I show you the first screen, built for your business, before you pay anything.",
      stripLabel: "Demo sites I built",
    },
    pains: {
      kicker: "Sound familiar?",
      title: "Where small businesses lose customers",
      items: [
        { title: "“How much is it?” twenty times a day", text: "You quote everyone by hand, and half of them disappear after the answer.", fix: "A calculator quotes for you" },
        { title: "They wrote at night, you replied next morning", text: "By then they have booked whoever answered first.", fix: "An AI bot replies instantly" },
        { title: `Just a listing on ${listing}`, text: "There is no place where a customer can calmly see your work, prices and process.", fix: "Your own site with photos and prices" },
        { title: market === "ro" ? "Enquiries across WhatsApp, Facebook and calls" : "Enquiries across WhatsApp, Instagram and calls", text: "Some get lost, and you cannot tell how many customers you had this week.", fix: "Every enquiry in one place" },
      ],
    },
    story: {
      kicker: "How I work",
      title: ["What do I do", "so no enquiry gets lost?"],
      intro: "Scroll — watch your website come to life",
      chapters: [
        { tag: "10 minutes", title: "We talk", text: "I learn what you do, how enquiries reach you today and where customers drop off." },
        { tag: "1–2 days", title: "I build the site", text: "Your work, your prices and a clear WhatsApp button. The first-screen mock-up is free." },
        { tag: "optional", title: "Calculator and AI bot", text: "Customers see the price themselves, and the bot answers at night and at weekends." },
        { tag: "instantly", title: "Enquiries in your WhatsApp", text: "Every enquiry reaches your phone with measurements and contact details." },
      ],
      finalTitle: "Your site is live in 2–3 days",
      finalText: "You check it, pay the second half, and the site starts working for you.",
      cta: "Message me on WhatsApp",
      cta2: "Pricing",
      bubble: ["Hello! Tell me how", "enquiries reach you?"],
      toasts: ["New enquiry · kitchen 3.2 m", "New enquiry · gate 4 m"],
      live: "Site is live",
      domain: market === "ro" ? "your-business.ro" : "your-business.es",
    },
    services: {
      kicker: "Services",
      title: "What I build for businesses",
      aside: "Order any service on its own or together. We start with a free mock-up built for your business.",
      who: "Good for",
      tryDemo: "Try the demo",
      seeWork: "See my work",
      from: "Price",
      items: [
        { id: "site", title: "Landing page", text: "A fast, mobile-first page with your work, services, prices and a WhatsApp button.", who: "Custom furniture, renovation, building trades, services, rentals.", features: ["Photos of your work and prices", market === "ro" ? "English and Romanian versions" : "English and Spanish versions", "WhatsApp button", "Ready in 2–3 days"], plan: 0 },
        { id: "calc", title: "Price calculator", text: "Customers enter their measurements and instantly see an estimate based on your price list.", who: "Kitchens, wardrobes, gates, fences, floors, renovation per m².", features: ["Uses your own prices", "Enquiries arrive with the estimate and measurements", "Fewer “how much is it” calls"], plan: 1, demo: "calc" },
        { id: "bot", title: "AI reply bot", text: "Answers customers at night and at weekends, asks follow-up questions and hands the lead to you.", who: "Businesses that get messages after hours.", features: ["Answers only from your price list", "Asks for size, timing and phone number", "Passes the enquiry to you"], plan: 2 },
        { id: "booking", title: "Online booking", text: "Customers pick a service and a free slot and get a reminder.", who: "Salons, barbers, clinics, car services.", features: ["No double bookings", "Reminders for customers", "Every booking visible to staff"] },
        { id: "inbox", title: "Every enquiry in one place", text: "Website, Instagram, WhatsApp and missed calls go into one table.", who: "Businesses with enquiries coming from many places.", features: ["Nothing gets lost", "Morning report for the owner", "See where each customer came from"] },
      ],
    },
    cases: {
      kicker: "Work",
      title: "Websites I have built",
      aside: "Demo sites for tradespeople and companies in Moldova: from their public listings and photos I built what their website could look like. Open any of them — they are live.",
      all: "All",
      cats: { furniture: "Furniture", renovation: "Renovation & building", leisure: "Leisure" },
      badge: "Demo concept",
      open: "Open site",
      more: "All work",
    },
    caseItems: {
      "belov-mebel": { niche: "Fitted furniture, Chișinău", text: "Made-to-measure kitchens and wardrobes.", features: ["Kitchen price calculator", "Work gallery", "Enquiry with the estimate via WhatsApp"] },
      anatolii: { niche: "Tiler, Chișinău", text: "Tiling and full bathroom fit-outs.", features: ["Price on the first screen", "Photos of real work", "WhatsApp enquiry"] },
      "md003-villa": { niche: "Sauna and villa rental", text: "A countryside retreat near Chișinău.", features: ["RU / RO language switch", "Prices and booking", "Directions"] },
      "mirfa-mobila": { niche: "Furniture with LED lighting", text: "Kitchens and wardrobes with built-in LEDs.", features: ["Warm / cool light switch", "Work gallery", "WhatsApp enquiry"] },
      agentconstruct: { niche: "Industrial floors and steel halls", text: "Concrete floors and prefabricated steel halls.", features: ["Floor price calculator", "Standard hall price list", "Quote request"] },
      "dv-expert": { niche: "Renovation and electrics", text: "Turnkey renovation across Moldova.", features: ["Work videos from TikTok", "Services and stages", "WhatsApp enquiry"] },
      "mihai-mobila": { niche: "Custom furniture", text: "Bedrooms, wardrobes, kitchens, hallways.", features: ["Filter work by type", "Photo viewer", "WhatsApp enquiry"] },
      sobar: { niche: "Stove and fireplace builder", text: "Brick stoves, fireplaces and barbecues.", features: ["Dark, atmospheric design", "Gallery with viewer", "WhatsApp enquiry"] },
    },
    productsTitle: "Booking systems and bots",
    productsAside: "Products I built for salons and service businesses, described as they are today.",
    projects: [
      { name: "Barbershop site with booking", status: "Demo project", visual: "bookflow", image: BOOKFLOW_IMG.site, link: BOOKFLOW_DEMO, text: "Customers choose a service, a barber and a time in a few clicks." },
      { name: "Owner CRM", status: "Demo project", visual: "bookflow", image: BOOKFLOW_IMG.crm, link: BOOKFLOW_CRM, text: "Bookings, revenue and staff load on one screen." },
      { name: "Staff dashboard", status: "Demo project", visual: "bookflow", image: BOOKFLOW_IMG.master, link: BOOKFLOW_MASTER, text: "Today's bookings, earnings and Telegram notifications." },
    ],
    openDemo: "Open demo",
    demoKicker: "Live demo",
    demoTitle: "Try it: this could be on your site",
    demoText: "The price calculator works right here, with demo rates. On your site it uses your own prices.",
    demos: {
      calc: { tab: "Calculator", title: "Price calculator on your website", text: "Choose a product and its size. On the right is the message your manager would receive." },
      responder: { tab: "Lead responder", title: "A bot that answers an enquiry in a minute", text: "Asks about size, options and timing, gives a price range and takes the phone number." },
      booking: { tab: "Booking", title: "Booking without phone calls", text: "Customers pick a service and a free slot; the administrator gets the booking." },
      catalog: { tab: "Catalogue bot", title: "A bot that answers from your price list", text: "It only answers from your catalogue, prices and delivery terms, and shows the source." },
      inbox: { tab: "Automation", title: "Every enquiry in one table", text: "Enquiries from every channel collect themselves, and the owner gets a short morning report." },
    },
    stepsKicker: "Process",
    stepsTitle: "How we work",
    steps: [
      { title: "You message me", text: "Tell me what your business does and how enquiries come in today.", tag: "10 minutes" },
      { title: "Free mock-up", text: "I build the first screen for your business. If you do not like it, you lose nothing.", tag: "1–2 days" },
      { title: "I build the site", text: "50% upfront. I build the site with your photos, prices and contacts.", tag: "2–3 days" },
      { title: "Launch", text: "You check it and pay the other 50%. I connect enquiries and fine-tune after the first real customers.", tag: "after launch" },
    ],
    pricing: {
      kicker: "Pricing",
      title: "What it costs",
      aside: `Prices for ${country}, in euro. We agree on everything included before work starts.`,
      monthly: market === "ro" ? "/month · support" : "/month",
      onRequest: "On request",
      plans: [
        { name: "Landing page", text: "A page that sells your services.", features: ["Services, prices and photos of your work", "Built for phones first", "WhatsApp enquiry button"] },
        { name: "Landing + calculator", text: "Customers estimate the price themselves.", features: ["Everything in “Landing page”", "Calculator based on your price list", "Enquiries arrive with the estimate and measurements"], featured: true },
        { name: "Landing + AI bot", text: "Answers customers while you work.", features: ["Everything in “Landing page”", "The bot answers from your prices and terms", "Sends each enquiry to you"] },
      ],
      cta: "Discuss on WhatsApp",
      terms: ["Ready in 2–3 days", "50/50 payment: before start and after launch", "Free mock-up before you pay"],
      more: "Pricing details",
      compareTitle: "What's included",
      compare: [
        { label: "Site with your work and prices", cells: [true, true, true] },
        { label: "Built for phones", cells: [true, true, true] },
        { label: "WhatsApp button", cells: [true, true, true] },
        { label: "Price calculator", cells: [false, true, false] },
        { label: "AI bot, answers 24/7", cells: [false, false, true] },
        { label: "Timeline", cells: ["2–3 days", "2–3 days", "2–3 days"] },
      ],
    },
    faq: {
      kicker: "FAQ",
      title: "Questions before you order",
      items: [
        {
          q: "How much does it cost?",
          a: known
            ? `A landing page is ${e(p.site)}, with a price calculator ${e(p.calc)}, with an AI bot ${e(p.bot)} plus ${e(p.monthly)} a month for support.`
            : `A landing page is ${e(p.site)}. I confirm the price with a calculator or an AI bot before we start.`,
        },
        { q: "How fast is it ready?", a: "2–3 days from the moment I have your photos, prices and contacts. The free mock-up of the first screen takes 1–2 days." },
        { q: "How does payment work?", a: "50/50: half before I start, half after you have checked the site and it is live." },
        { q: "What if I don't like the mock-up?", a: "Nothing happens: the mock-up is free and you owe nothing." },
        {
          q: `Do you work with businesses in ${country}?`,
          a: market === "ro" ? "Yes. I work remotely from Chișinău; we talk on WhatsApp or by phone, in English or Romanian." : "Yes. I work remotely from Chișinău; we talk on WhatsApp in English, and your site can be in Spanish and English.",
        },
        { q: `I only have a listing on ${listing}. Is that enough?`, a: "Yes. Most of my demo sites were built from public listings: the photos, services and prices there are enough to start." },
      ],
    },
    pages: {
      services: { kicker: "Services", title: "Websites, calculators and bots that bring enquiries", text: "Pick what your business needs, or message me and I will suggest where to start." },
      work: { kicker: "Work", title: "Demo websites for tradespeople and companies", text: "Each site was built from a real public listing. Open one and look around." },
      prices: { kicker: "Pricing", title: "Clear prices, no surprises", text: `Three options for ${country}. Ready in 2–3 days, 50/50 payment, free mock-up first.` },
    },
    contact: { title: "Let me show you on an example", text: "Message me on WhatsApp: what your business does and how you take enquiries today. I reply the same day.", wa: "Message me on WhatsApp" },
    devPortfolio: "Technical portfolio",
    calc: {
      type: "What is the customer ordering?",
      kitchen: "Kitchen",
      gate: "Gate",
      fence: "Fence",
      length: "Kitchen length (m)",
      width: "Gate width (m)",
      height: "Height (m)",
      fenceLength: "Fence length (m)",
      material: "Material / model",
      kitchenMaterials: ["Laminated chipboard", "Painted MDF", "Solid wood"],
      gateMaterials: ["Plain profile", "Patterned sheet", "Wrought iron"],
      name: "Name",
      namePlaceholder: "John",
      phone: "Phone",
      result: "Estimated price",
      from: "from",
      to: "to",
      send: "Send enquiry",
      sent: "The enquiry reached the manager ✓",
      tgTitle: "Enquiry bot · Telegram",
      tgNew: "New enquiry from the website",
      tgClient: "Customer",
      tgPhone: "Phone",
      tgEstimate: "Estimate",
      disclaimer: "Demo rates only. On your site the calculator uses your own prices.",
    },
  };
}

/* ------------------------------------------------------------------ ES (Spain) */

function es(p: MarketPrices): BizCopy {
  const e = (n: number | null) => eur(n, "es");
  const known = p.calc !== null && p.bot !== null;
  return {
    meta: {
      home: { title: "Webs, calculadoras de precio y bots de IA para negocios en España", description: "Adrian: webs con calculadora de precio, bots de IA y reservas online. Las solicitudes llegan directas a WhatsApp. Lista en 2–3 días, maqueta gratis." },
      services: { title: "Servicios: webs, calculadoras, bots de IA", description: "Lo que hago para profesionales y pequeños negocios: landing page, calculadora de precio, bot de IA, reservas online y todas las solicitudes en un sitio." },
      work: { title: "Trabajos: webs demo para negocios", description: "Webs demo que he hecho para profesionales y empresas: muebles, reformas, ocio." },
      prices: { title: "Precios: landing page, calculadora y bot de IA", description: `Landing page: ${e(p.site)}. Lista en 2–3 días, pago 50/50, maqueta gratis.` },
    },
    nav: { services: "Servicios", work: "Trabajos", demo: "Demo", prices: "Precios", faq: "Preguntas", contact: "Contacto", cta: "Escríbeme", allServices: "Todos los servicios", menu: "Menú" },
    wa: "Hola Adrian, me interesa una web para mi negocio.",
    hero: {
      kicker: "Adrian · webs y bots de IA para negocios en España",
      title: ["Webs y bots de IA", "listos en 2–3 días."],
      text: "Hago landing pages, calculadoras de precio y bots de IA para profesionales y pequeños negocios. El cliente ve tus trabajos y tus precios, y cada solicitud te llega a WhatsApp.",
      cta: "Escríbeme por WhatsApp",
      cta2: "Ver trabajos",
      priceLabel: "Landing page",
      facts: ["Lista en 2–3 días", "Pago 50/50", "ES · EN"],
      free: "Maqueta gratis",
      freeNote: "Te enseño la primera pantalla hecha para tu negocio antes de pagar nada.",
      stripLabel: "Webs demo que he hecho",
    },
    pains: {
      kicker: "¿Te suena?",
      title: "Dónde pierde clientes un pequeño negocio",
      items: [
        { title: "«¿Cuánto cuesta?» veinte veces al día", text: "Calculas cada presupuesto a mano y la mitad desaparece tras la respuesta.", fix: "La calculadora lo hace sola" },
        { title: "Te escribieron de noche, respondiste por la mañana", text: "Para entonces ya han cerrado con quien contestó primero.", fix: "El bot de IA responde al momento" },
        { title: "Solo tienes un anuncio en Milanuncios", text: "El cliente no tiene dónde ver con calma tus trabajos, precios y cómo trabajas.", fix: "Tu propia web con fotos y precios" },
        { title: "Solicitudes por WhatsApp, Instagram y llamadas", text: "Algo se pierde y no sabes cuántos clientes tuviste esta semana.", fix: "Todas las solicitudes en un sitio" },
      ],
    },
    story: {
      kicker: "Cómo trabajo",
      title: ["¿Qué hago", "para que no se pierda ninguna solicitud?"],
      intro: "Desliza y verás cómo nace tu web",
      chapters: [
        { tag: "10 minutos", title: "Hablamos", text: "Entiendo a qué te dedicas, cómo te llegan hoy las solicitudes y dónde se pierden clientes." },
        { tag: "1–2 días", title: "Monto la web", text: "Tus trabajos, tus precios y un botón de WhatsApp bien visible. La maqueta de la primera pantalla es gratis." },
        { tag: "opcional", title: "Calculadora y bot de IA", text: "El cliente ve el precio solo y el bot responde de noche y los fines de semana." },
        { tag: "al instante", title: "Solicitudes en tu WhatsApp", text: "Cada solicitud llega a tu móvil con medidas y datos de contacto." },
      ],
      finalTitle: "Tu web lista en 2–3 días",
      finalText: "La revisas, pagas la segunda mitad y la web empieza a trabajar para ti.",
      cta: "Escríbeme por WhatsApp",
      cta2: "Precios",
      bubble: ["¡Hola! ¿Cómo te llegan", "las solicitudes?"],
      toasts: ["Nueva solicitud · cocina 3,2 m", "Nueva solicitud · puerta 4 m"],
      live: "Web publicada",
      domain: "tu-negocio.es",
    },
    services: {
      kicker: "Servicios",
      title: "Lo que hago para negocios",
      aside: "Cada servicio se puede contratar por separado o junto. Empezamos con una maqueta gratis hecha para tu negocio.",
      who: "Para quién",
      tryDemo: "Probar la demo",
      seeWork: "Ver trabajos",
      from: "Precio",
      items: [
        { id: "site", title: "Landing page", text: "Una página rápida y pensada para móvil: tus trabajos, servicios, precios y botón de WhatsApp.", who: "Muebles a medida, reformas, construcción, servicios, alquileres.", features: ["Fotos de tus trabajos y precios", "Versión en español e inglés", "Botón de WhatsApp", "Lista en 2–3 días"], plan: 0 },
        { id: "calc", title: "Calculadora de precio", text: "El cliente introduce las medidas y ve al momento un precio orientativo según tu tarifa.", who: "Cocinas, armarios, puertas, vallas, suelos, reformas por m².", features: ["Calcula con tus precios", "La solicitud llega con cálculo y medidas", "Menos llamadas de «¿cuánto cuesta?»"], plan: 1, demo: "calc" },
        { id: "bot", title: "Bot de IA para responder", text: "Responde a los clientes de noche y en fin de semana, pregunta los detalles y te pasa la solicitud.", who: "Negocios que reciben mensajes fuera de horario.", features: ["Responde solo según tu tarifa", "Pregunta medidas, plazos y teléfono", "Te pasa la solicitud"], plan: 2 },
        { id: "booking", title: "Reservas online", text: "El cliente elige servicio y hora libre y recibe un recordatorio.", who: "Peluquerías, barberías, clínicas, talleres.", features: ["Sin reservas dobles", "Recordatorios para clientes", "El equipo ve todas las reservas"] },
        { id: "inbox", title: "Todas las solicitudes en un sitio", text: "Web, Instagram, WhatsApp y llamadas perdidas en una sola tabla.", who: "Negocios con solicitudes desde muchos canales.", features: ["No se pierde nada", "Resumen diario para el dueño", "Ves de dónde vino cada cliente"] },
      ],
    },
    cases: {
      kicker: "Trabajos",
      title: "Webs que he hecho",
      aside: "Webs demo para profesionales y empresas de Moldavia: a partir de sus anuncios públicos y sus fotos monté cómo podría ser su web. Abre cualquiera, están online.",
      all: "Todas",
      cats: { furniture: "Muebles", renovation: "Reformas y obra", leisure: "Ocio" },
      badge: "Concepto demo",
      open: "Abrir web",
      more: "Todos los trabajos",
    },
    caseItems: {
      "belov-mebel": { niche: "Muebles a medida, Chisináu", text: "Cocinas y armarios a medida.", features: ["Calculadora de precio de cocina", "Galería de trabajos", "Solicitud con cálculo por WhatsApp"] },
      anatolii: { niche: "Alicatador, Chisináu", text: "Alicatado y baños llave en mano.", features: ["Precio en la primera pantalla", "Fotos de trabajos", "Solicitud por WhatsApp"] },
      "md003-villa": { niche: "Sauna y villa por días", text: "Escapada rural cerca de Chisináu.", features: ["Cambio de idioma RU / RO", "Precios y reserva", "Cómo llegar"] },
      "mirfa-mobila": { niche: "Muebles con iluminación LED", text: "Cocinas y armarios con LED integrado.", features: ["Interruptor de luz cálida / fría", "Galería de trabajos", "Solicitud por WhatsApp"] },
      agentconstruct: { niche: "Suelos industriales y naves", text: "Suelos de hormigón y naves metálicas.", features: ["Calculadora de suelo", "Tarifa de naves estándar", "Solicitud de presupuesto"] },
      "dv-expert": { niche: "Reformas y electricidad", text: "Reformas integrales en toda Moldavia.", features: ["Vídeos de trabajos de TikTok", "Servicios y fases", "Solicitud por WhatsApp"] },
      "mihai-mobila": { niche: "Muebles a medida", text: "Dormitorios, armarios, cocinas, recibidores.", features: ["Filtro de trabajos por tipo", "Visor de fotos", "Solicitud por WhatsApp"] },
      sobar: { niche: "Estufas y chimeneas", text: "Estufas, chimeneas y barbacoas de ladrillo.", features: ["Diseño oscuro y cálido", "Galería con visor", "Solicitud por WhatsApp"] },
    },
    productsTitle: "Sistemas de reservas y bots",
    productsAside: "Productos que he hecho para salones y talleres, descritos tal como están hoy.",
    projects: [
      { name: "Web de barbería con reservas", status: "Proyecto demo", visual: "bookflow", image: BOOKFLOW_IMG.site, link: BOOKFLOW_DEMO, text: "El cliente elige servicio, barbero y hora en pocos clics." },
      { name: "CRM para el dueño", status: "Proyecto demo", visual: "bookflow", image: BOOKFLOW_IMG.crm, link: BOOKFLOW_CRM, text: "Reservas, ingresos y ocupación en una sola pantalla." },
      { name: "Panel del profesional", status: "Proyecto demo", visual: "bookflow", image: BOOKFLOW_IMG.master, link: BOOKFLOW_MASTER, text: "Reservas del día, ganancias y avisos en Telegram." },
    ],
    openDemo: "Abrir demo",
    demoKicker: "Demo en vivo",
    demoTitle: "Pruébalo: así quedaría en tu web",
    demoText: "La calculadora funciona aquí mismo, con tarifas de ejemplo. En tu web calcula con tus precios.",
    demos: {
      calc: { tab: "Calculadora", title: "Calculadora de precio en tu web", text: "Elige el producto y las medidas. A la derecha, el mensaje que recibiría tu encargado." },
      responder: { tab: "Respuestas", title: "Un bot que responde en un minuto", text: "Pregunta medidas, opciones y plazos, da un rango de precio y pide el teléfono." },
      booking: { tab: "Reservas", title: "Reservas sin llamadas", text: "El cliente elige servicio y hora libre; el equipo recibe la reserva." },
      catalog: { tab: "Bot de tarifa", title: "Un bot que responde con tu tarifa", text: "Responde solo con tu catálogo, precios y condiciones de entrega, y muestra la fuente." },
      inbox: { tab: "Automatización", title: "Todas las solicitudes en una tabla", text: "Las solicitudes de todos los canales se juntan solas y el dueño recibe un resumen por la mañana." },
    },
    stepsKicker: "Proceso",
    stepsTitle: "Cómo trabajamos",
    steps: [
      { title: "Me escribes", text: "Me cuentas a qué te dedicas y cómo te llegan hoy las solicitudes.", tag: "10 minutos" },
      { title: "Maqueta gratis", text: "Hago la primera pantalla para tu negocio. Si no te gusta, no pierdes nada.", tag: "1–2 días" },
      { title: "Monto la web", text: "50% por adelantado. Monto la web con tus fotos, precios y contactos.", tag: "2–3 días" },
      { title: "Publicación", text: "La revisas y pagas el otro 50%. Conecto las solicitudes y ajusto tras los primeros clientes reales.", tag: "tras publicar" },
    ],
    pricing: {
      kicker: "Precios",
      title: "Cuánto cuesta",
      aside: "Precios para España, en euros. Acordamos todo lo que incluye antes de empezar.",
      monthly: "/mes",
      onRequest: "A consultar",
      plans: [
        { name: "Landing page", text: "Una página que vende tus servicios.", features: ["Servicios, precios y fotos de tus trabajos", "Pensada para móvil", "Botón de solicitud por WhatsApp"] },
        { name: "Landing + calculadora", text: "El cliente calcula el precio solo.", features: ["Todo lo de «Landing page»", "Calculadora con tu tarifa", "La solicitud llega con cálculo y medidas"], featured: true },
        { name: "Landing + bot de IA", text: "Responde a los clientes mientras trabajas.", features: ["Todo lo de «Landing page»", "El bot responde con tus precios y condiciones", "Te pasa cada solicitud"] },
      ],
      cta: "Hablamos por WhatsApp",
      terms: ["Lista en 2–3 días", "Pago 50/50: antes de empezar y tras publicar", "Maqueta gratis antes de pagar"],
      more: "Ver precios",
      compareTitle: "Qué incluye",
      compare: [
        { label: "Web con tus trabajos y precios", cells: [true, true, true] },
        { label: "Pensada para móvil", cells: [true, true, true] },
        { label: "Botón de WhatsApp", cells: [true, true, true] },
        { label: "Calculadora de precio", cells: [false, true, false] },
        { label: "Bot de IA, responde 24/7", cells: [false, false, true] },
        { label: "Plazo", cells: ["2–3 días", "2–3 días", "2–3 días"] },
      ],
    },
    faq: {
      kicker: "FAQ",
      title: "Preguntas antes de encargar",
      items: [
        {
          q: "¿Cuánto cuesta?",
          a: known
            ? `Una landing page cuesta ${e(p.site)}, con calculadora ${e(p.calc)} y con bot de IA ${e(p.bot)} más ${e(p.monthly)} al mes.`
            : `Una landing page cuesta ${e(p.site)}. El precio con calculadora o con bot de IA te lo confirmo antes de empezar.`,
        },
        { q: "¿Cuánto tarda?", a: "2–3 días desde que tengo tus fotos, precios y contactos. La maqueta gratis de la primera pantalla, 1–2 días." },
        { q: "¿Cómo se paga?", a: "50/50: la mitad antes de empezar y la otra mitad cuando has revisado la web y está publicada." },
        { q: "¿Y si no me gusta la maqueta?", a: "No pasa nada: la maqueta es gratis y no me debes nada." },
        { q: "¿Trabajas con negocios en España?", a: "Sí. Trabajo en remoto desde Chisináu (Moldavia); hablamos por WhatsApp en inglés, y tu web puede estar en español y en inglés." },
        { q: "Solo tengo un anuncio en Milanuncios. ¿Es suficiente?", a: "Sí. Casi todas mis webs demo salieron de anuncios públicos: con sus fotos, servicios y precios basta para empezar." },
      ],
    },
    pages: {
      services: { kicker: "Servicios", title: "Webs, calculadoras y bots que traen solicitudes", text: "Elige lo que necesita tu negocio o escríbeme y te digo por dónde empezar." },
      work: { kicker: "Trabajos", title: "Webs demo para profesionales y empresas", text: "Cada web se hizo a partir de un anuncio público real. Ábrela y échale un vistazo." },
      prices: { kicker: "Precios", title: "Precios claros, sin sorpresas", text: "Tres opciones para España. Lista en 2–3 días, pago 50/50, maqueta gratis." },
    },
    contact: { title: "Te lo enseño con un ejemplo", text: "Escríbeme por WhatsApp a qué se dedica tu negocio y cómo recibes hoy las solicitudes. Respondo el mismo día.", wa: "Escríbeme por WhatsApp" },
    devPortfolio: "Portfolio técnico (EN)",
    calc: {
      type: "¿Qué encarga el cliente?",
      kitchen: "Cocina",
      gate: "Puerta",
      fence: "Valla",
      length: "Largo de la cocina (m)",
      width: "Ancho de la puerta (m)",
      height: "Altura (m)",
      fenceLength: "Largo de la valla (m)",
      material: "Material / modelo",
      kitchenMaterials: ["Aglomerado melamina", "DM lacado", "Madera maciza"],
      gateMaterials: ["Perfil liso", "Chapa con dibujo", "Forja"],
      name: "Nombre",
      namePlaceholder: "Javier",
      phone: "Teléfono",
      result: "Precio orientativo",
      from: "desde",
      to: "hasta",
      send: "Enviar solicitud",
      sent: "La solicitud llegó al encargado ✓",
      tgTitle: "Bot de solicitudes · Telegram",
      tgNew: "Nueva solicitud desde la web",
      tgClient: "Cliente",
      tgPhone: "Teléfono",
      tgEstimate: "Estimación",
      disclaimer: "Tarifas de ejemplo. En tu web la calculadora usa tus propios precios.",
    },
  };
}

const BUILD: Record<SiteId, () => BizCopy> = {
  "md-ru": () => ru(PRICES.md),
  "md-ro": () => ro("md", PRICES.md),
  "ro-en": () => en("ro", PRICES.ro),
  "ro-ro": () => ro("ro", PRICES.ro),
  "es-en": () => en("es", PRICES.es),
  "es-es": () => es(PRICES.es),
};

const cache = new Map<SiteId, BizCopy>();
export function getCopy(site: SiteId): BizCopy {
  let c = cache.get(site);
  if (!c) cache.set(site, (c = BUILD[site]()));
  return c;
}

export const siteLang = (site: SiteId): PageLang => SITES[site].lang;
