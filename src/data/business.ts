// Client-facing copy for the business site: Moldova (RU / RO), Romania (EN / RO), Spain (EN / ES).
// Keep claims honest: no invented clients, reviews or results. The demo sites are described in demos.ts.

import { DEMO_COPY, type CaseCat, type DemoCopy } from "@/data/demos";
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

export type ServiceId = "site" | "calc" | "bot" | "booking" | "inbox";
type Service = { id: ServiceId; title: string; text: string; who: string; features: string[]; plan?: 0 | 1 | 2; demo?: DemoId };
type BizProject = { name: string; status: string; text: string; visual: VisualType; image?: string; link?: string };
type Plan = { name: string; text: string; features: string[]; featured?: boolean };
type Cell = boolean | string;
type Head = { kicker: string; title: string; text: string };

type Why = { q: string; a: string; see: string };

export interface BizCopy extends DemoCopy {
  meta: Record<"home" | "services" | "work" | "prices", { title: string; description: string }>;
  nav: { services: string; work: string; demo: string; prices: string; faq: string; contact: string; cta: string; allServices: string; menu: string };
  wa: string;
  hero: { kicker: string; title: string; text: string; cta: string; cta2: string; priceLabel: string; facts: string[]; free: string; freeNote: string; stripLabel: string };
  pains: { kicker: string; title: string; items: { title: string; text: string; fix: string }[] };
  services: { kicker: string; title: string; aside: string; who: string; tryDemo: string; seeWork: string; from: string; items: Service[] };
  cases: { kicker: string; title: string; aside: string; all: string; cats: Record<CaseCat, string>; badge: string; open: string; more: string };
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
    /** Follows the monthly price of a site with functions: it is paid only with a bot. */
    monthlyNote: string;
    onRequest: string;
    plans: [Plan, Plan, Plan];
    /** The question under each price: what it is for, and where to see it. */
    why: [Why, Why, Why];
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
      home: { title: "Сайты, калькуляторы цены и ИИ-боты для бизнеса", description: "Адриан, фрилансер из Кишинёва: сайты с калькулятором цены, ИИ-боты и онлайн-запись. Заявки сразу в WhatsApp. Набросок бесплатно." },
      services: { title: "Услуги: сайты, калькуляторы, ИИ-боты", description: "Что я делаю для мастеров и малого бизнеса в Молдове: сайт, калькулятор цены, ИИ-бот, онлайн-запись и сбор заявок." },
      work: { title: "Работы: демо-сайты для бизнеса", description: "Семнадцать демо-сайтов для мастеров из Молдовы и Румынии: крыши, ремонт, мебель, плитка, электрика, колодцы." },
      prices: { title: "Цены на сайт, калькулятор и ИИ-бота", description: `Сайт — ${e(p.site)}, с калькулятором, чатом и другими функциями — ${e(p.full)}, бот без сайта — ${e(p.bot)}. Оплата 50/50.` },
    },
    nav: { services: "Услуги", work: "Работы", demo: "Демо", prices: "Цены", faq: "Вопросы", contact: "Контакты", cta: "Написать", allServices: "Все услуги", menu: "Меню" },
    wa: "Здравствуйте, Адриан! Хочу сайт для своего бизнеса.",
    hero: {
      kicker: "Адриан · Кишинёв · сайты, калькуляторы, ИИ-боты",
      title: "Сайт, на котором клиент сам моет крышу",
      text: "Я Адриан, делаю такие сайты для мастеров. Клиент пробует вашу работу руками и сам пишет вам в WhatsApp.",
      cta: "Написать в WhatsApp",
      cta2: "Смотреть работы",
      priceLabel: "Сайт",
      facts: ["Под ключ", "Оплата 50/50", "RU · RO · EN"],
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
    services: {
      kicker: "Услуги",
      title: "Что я делаю для бизнеса",
      aside: "Каждую услугу можно заказать отдельно или вместе. Начинаем с бесплатного наброска на примере вашей компании.",
      who: "Кому подходит",
      tryDemo: "Попробовать демо",
      seeWork: "Смотреть работы",
      from: "Цена",
      items: [
        { id: "site", title: "Сайт для мастера или компании", text: "Быстрый сайт для телефона: ваши работы, услуги, цены и кнопка WhatsApp.", who: "Мебель на заказ, ремонт, стройка, сервисы, отдых.", features: ["Фото работ и цены", "Версии на RU и RO", "Кнопка WhatsApp или Telegram"], plan: 0 },
        { id: "calc", title: "Калькулятор цены", text: "Клиент вводит размеры и сразу видит ориентировочную цену по вашему прайсу.", who: "Кухни, шкафы, ворота, заборы, полы, ремонт по м².", features: ["Считает по вашим ценам", "Заявка приходит с расчётом и размерами", "Меньше звонков «сколько стоит»"], plan: 1, demo: "calc" },
        { id: "bot", title: "ИИ-бот для ответов", text: "Отвечает клиентам ночью и в выходные, уточняет детали и передаёт заявку вам.", who: "Тем, кому пишут вечером и в выходные.", features: ["Отвечает только по вашему прайсу", "Уточняет размеры, сроки, телефон", "Передаёт заявку менеджеру"], plan: 2, demo: "responder" },
        { id: "booking", title: "Онлайн-запись", text: "Клиент выбирает услугу и свободное время, получает напоминание.", who: "Салоны, барбершопы, стоматологии, автосервисы.", features: ["Без двойных записей", "Напоминания клиентам", "Записи видны администратору"], demo: "booking" },
        { id: "inbox", title: "Все заявки в одном месте", text: "Сайт, Instagram, WhatsApp и пропущенные звонки собираются в одну таблицу.", who: "Тем, у кого заявки приходят из разных мест.", features: ["Ничего не теряется", "Утренний отчёт владельцу", "Видно, откуда пришёл клиент"], demo: "inbox" },
      ],
    },
    cases: {
      kicker: "Работы",
      title: "И ещё восемь",
      aside: "Дом выше собран из девяти отдельных демо-сайтов. Все они сделаны по объявлениям и фото настоящих мастеров из Молдовы и Румынии и работают прямо сейчас.",
      all: "Все",
      cats: { interior: "Ремонт и отделка", furniture: "Мебель", outside: "Крыша, дом, участок" },
      badge: "Демо-концепт",
      open: "Открыть сайт",
      more: "Все работы",
    },
    ...DEMO_COPY.ru,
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
      { title: "Пишете мне", text: "Рассказываете, чем занимаетесь и как сейчас приходят заявки.", tag: "старт" },
      { title: "Бесплатный набросок", text: "Делаю первый экран на примере вашей компании. Не подойдёт — вы ничего не теряете.", tag: "бесплатно" },
      { title: "Сборка сайта", text: "Предоплата 50%. Собираю сайт с вашими фото, ценами и контактами.", tag: "предоплата 50%" },
      { title: "Запуск", text: "Вы проверяете и платите вторые 50%. Подключаю заявки и дорабатываю после первых реальных клиентов.", tag: "после запуска" },
    ],
    pricing: {
      kicker: "Цены",
      title: "Сколько стоит",
      aside: "Цены для Молдовы, в евро. Всё, что входит, обсуждаем до начала работы.",
      monthly: "/мес",
      monthlyNote: "с ботом",
      onRequest: "По запросу",
      plans: [
        { name: "Сайт", text: "Сайт для мастера или компании.", features: ["Услуги, цены и фото работ", "Удобно с телефона", "Кнопка заявки в WhatsApp"] },
        { name: "Сайт с функциями", text: "Калькулятор, чат-бот и другое, что нужно вашему делу.", features: ["Всё, что в «Сайте»", "Калькулятор по вашему прайсу", "ИИ-бот отвечает по вашим ценам и условиям", "Заявка приходит сразу с деталями"], featured: true },
        { name: "Бот без сайта", text: "Отвечает клиентам, пока вы работаете.", features: ["Отвечает по вашим ценам и условиям", "Уточняет размеры, сроки и телефон", "Передаёт заявку вам"] },
      ],
      cta: "Обсудить в WhatsApp",
      why: [
        { q: "Зачем мне сайт?", a: "Клиент ищет мастера и хочет сразу увидеть работы, цены и куда писать. На сайте всё это в одном месте. Вы отправляете одну ссылку вместо десятка фото и сообщений.", see: "Посмотреть примеры" },
        { q: "Зачем мне калькулятор?", a: "Клиенты первым делом спрашивают «Сколько стоит?». Калькулятор отвечает сам: человек вводит размеры и видит примерную цену по вашему прайсу. Вам приходит заявка, где размеры и сумма уже указаны.", see: "Попробовать калькулятор" },
        { q: "Зачем мне бот?", a: "Когда вы на объекте, отвечать в чате некогда, и клиент пишет другому мастеру. Бот отвечает сразу, называет ваши цены и условия, а заявку передаёт вам.", see: "Посмотреть видео" },
      ],
      terms: ["Оплата 50/50: до старта и после запуска", "Набросок до оплаты — бесплатно"],
      more: "Подробнее о ценах",
      compareTitle: "Что входит",
      compare: [
        { label: "Сайт с вашими работами и ценами", cells: [true, true, false] },
        { label: "Удобно с телефона", cells: [true, true, false] },
        { label: "Кнопка WhatsApp", cells: [true, true, false] },
        { label: "Калькулятор цены", cells: [false, true, false] },
        { label: "ИИ-бот, отвечает 24/7", cells: [false, true, true] },
      ],
    },
    faq: {
      kicker: "FAQ",
      title: "Вопросы перед заказом",
      items: [
        { q: "Сколько стоит сайт?", a: `Сайт — ${e(p.site)}, сайт с функциями (калькулятор, ИИ-бот и другое) — ${e(p.full)}, бот без сайта — ${e(p.bot)}. За бота добавляется ${e(p.monthly)} в месяц.` },
        { q: "Как проходит оплата?", a: "50/50: половина перед стартом, вторая половина после того, как вы проверили сайт и он запущен." },
        { q: "Что, если набросок не понравится?", a: "Ничего страшного: набросок бесплатный, вы ничего не должны." },
        { q: "На каких языках будет сайт?", a: "Пишу на русском, румынском и английском. Скажите, какие языки нужны вашим клиентам." },
        { q: "У меня нет сайта, только объявление на 999.md. Подойдёт?", a: "Да. Почти все мои демо-сайты собраны именно из объявлений: фото, услуг и цен оттуда достаточно для старта." },
      ],
    },
    pages: {
      services: { kicker: "Услуги", title: "Сайты, калькуляторы и боты для мастеров", text: "Выберите, что нужно вашему бизнесу, или напишите — подскажу, с чего начать." },
      work: { kicker: "Работы", title: "Демо-сайты для мастеров и компаний", text: "Каждый сайт сделан по реальному объявлению мастера. Откройте любой прямо здесь и потрогайте." },
      prices: { kicker: "Цены", title: "Понятные цены без сюрпризов", text: "Три варианта для Молдовы. Оплата 50/50, набросок — бесплатно." },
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
        description: `Adrian: site-uri cu calculator de preț, boți AI și programări online. Cererile vin direct în WhatsApp. Schița gratuită.`,
      },
      services: { title: "Servicii: site-uri, calculatoare, boți AI", description: "Ce fac pentru meșteri și afaceri mici: site, calculator de preț, bot AI, programări online și cereri într-un singur loc." },
      work: { title: "Lucrări: site-uri demo pentru afaceri", description: "Șaptesprezece site-uri demo pentru meșteri din Moldova și România: acoperișuri, renovări, mobilă, faianță, electrică, fântâni." },
      prices: { title: "Prețuri: site, calculator și bot AI", description: `${site} — ${e(p.site)}, cu calculator, chat și alte funcții — ${e(p.full)}, bot fără site — ${e(p.bot)}. Plata 50/50.` },
    },
    nav: { services: "Servicii", work: "Lucrări", demo: "Demo", prices: "Prețuri", faq: "Întrebări", contact: "Contact", cta: "Scrieți-mi", allServices: "Toate serviciile", menu: "Meniu" },
    wa: "Bună ziua, Adrian! Vreau un site pentru afacerea mea.",
    hero: {
      kicker: md ? "Adrian · Chișinău · site-uri, calculatoare, boți AI" : "Adrian · site-uri și boți AI pentru afaceri din România",
      title: "Site-ul pe care clientul își spală singur acoperișul",
      text: "Sunt Adrian și fac astfel de site-uri pentru meșteri. Clientul încearcă lucrarea cu mâna lui și vă scrie singur pe WhatsApp.",
      cta: "Scrieți-mi pe WhatsApp",
      cta2: "Vedeți lucrările",
      priceLabel: site,
      facts: ["La cheie", "Plata 50/50", md ? "RO · RU · EN" : "RO · EN"],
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
    services: {
      kicker: "Servicii",
      title: "Ce fac pentru afaceri",
      aside: "Fiecare serviciu se poate comanda separat sau împreună. Începem cu o schiță gratuită pe exemplul firmei voastre.",
      who: "Pentru cine",
      tryDemo: "Încercați demo-ul",
      seeWork: "Vedeți lucrările",
      from: "Preț",
      items: [
        { id: "site", title: md ? "Site pentru meșter sau firmă" : "Landing page pentru afacere", text: "Site rapid pe telefon: lucrările, serviciile, prețurile și butonul WhatsApp.", who: "Mobilă la comandă, reparații, construcții, servicii, odihnă.", features: ["Poze cu lucrări și prețuri", md ? "Versiuni în RO și RU" : "Versiuni în RO și EN", "Buton WhatsApp"], plan: 0 },
        { id: "calc", title: "Calculator de preț", text: "Clientul introduce dimensiunile și vede imediat un preț orientativ după prețurile voastre.", who: "Bucătării, dulapuri, porți, garduri, pardoseli, reparații pe m².", features: ["Calculează după prețurile voastre", "Cererea vine cu calcul și dimensiuni", "Mai puține apeluri „cât costă”"], plan: 1, demo: "calc" },
        { id: "bot", title: "Bot AI pentru răspunsuri", text: "Răspunde clienților noaptea și în weekend, clarifică detaliile și vă predă cererea.", who: "Celor care primesc mesaje seara și în weekend.", features: ["Răspunde doar după lista voastră de prețuri", "Clarifică dimensiuni, termene, telefon", "Predă cererea managerului"], plan: 2, ...(md ? { demo: "responder" as const } : {}) },
        { id: "booking", title: "Programări online", text: "Clientul alege serviciul și ora liberă și primește memento.", who: "Saloane, frizerii, stomatologii, service-uri auto.", features: ["Fără programări duble", "Mementouri pentru clienți", "Administratorul vede tot"], ...(md ? { demo: "booking" as const } : {}) },
        { id: "inbox", title: "Toate cererile într-un loc", text: "Site, Instagram, WhatsApp și apelurile pierdute ajung într-un singur tabel.", who: "Celor la care cererile vin din locuri diferite.", features: ["Nimic nu se pierde", "Raport de dimineață pentru proprietar", "Se vede de unde a venit clientul"], ...(md ? { demo: "inbox" as const } : {}) },
      ],
    },
    cases: {
      kicker: "Lucrări",
      title: "Și încă opt",
      aside: "Casa de mai sus e făcută din nouă site-uri demo separate. Toate pornesc de la anunțurile și pozele unor meșteri reali din Moldova și România și funcționează chiar acum.",
      all: "Toate",
      cats: { interior: "Renovări și finisaje", furniture: "Mobilă", outside: "Acoperiș, casă, curte" },
      badge: "Concept demo",
      open: "Deschide site-ul",
      more: "Toate lucrările",
    },
    ...DEMO_COPY.ro,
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
      { title: "Îmi scrieți", text: "Îmi spuneți cu ce vă ocupați și cum primiți acum cererile.", tag: "start" },
      { title: "Schiță gratuită", text: "Fac primul ecran pe exemplul firmei voastre. Dacă nu vă convine, nu pierdeți nimic.", tag: "gratuit" },
      { title: "Construiesc site-ul", text: "Avans 50%. Fac site-ul cu pozele, prețurile și contactele voastre.", tag: "avans 50%" },
      { title: "Lansare", text: "Verificați și achitați restul de 50%. Conectez cererile și ajustez după primii clienți reali.", tag: "după lansare" },
    ],
    pricing: {
      kicker: "Prețuri",
      title: "Cât costă",
      aside: md ? "Prețuri pentru Moldova, în euro. Ce intră în preț discutăm înainte de start." : "Prețuri pentru România, în euro. Ce intră în preț discutăm înainte de start.",
      monthly: "/lună",
      monthlyNote: md ? "cu bot" : "suport pentru bot",
      onRequest: "La cerere",
      plans: [
        { name: site, text: md ? "Site pentru meșter sau firmă." : "O pagină care vinde serviciile voastre.", features: ["Servicii, prețuri și poze cu lucrări", "Comod pe telefon", "Buton de cerere în WhatsApp"] },
        { name: `${site} cu funcții`, text: "Calculator, chatbot și ce mai are nevoie afacerea voastră.", features: [`Tot ce e în „${site}”`, "Calculator după prețurile voastre", "Botul AI răspunde după prețurile și condițiile voastre", "Cererea vine direct cu detalii"], featured: true },
        { name: "Bot fără site", text: "Răspunde clienților cât timp lucrați.", features: ["Răspunde după prețurile și condițiile voastre", "Clarifică dimensiuni, termene și telefon", "Vă trimite cererea"] },
      ],
      cta: "Discutăm pe WhatsApp",
      why: [
        { q: "De ce am nevoie de un site?", a: "Clientul caută un meșter și vrea să vadă imediat lucrările, prețurile și unde să scrie. Pe site le găsește pe toate la un loc. Trimiteți un singur link în loc de zeci de poze și mesaje.", see: "Vedeți exemple" },
        { q: "De ce am nevoie de calculator?", a: "Prima întrebare a clienților este „Cât costă?”. Calculatorul răspunde singur: omul introduce dimensiunile și vede un preț orientativ după prețurile voastre. Primiți cererea cu dimensiunile și suma deja trecute.", see: "Încercați calculatorul" },
        { q: "De ce am nevoie de bot?", a: "Când sunteți la lucru, nu aveți timp să răspundeți în chat, iar clientul îi scrie altui meșter. Botul răspunde imediat, spune prețurile și condițiile voastre și vă trimite cererea.", see: "Vedeți video" },
      ],
      terms: ["Plata 50/50: înainte de start și după lansare", "Schița înainte de plată — gratuit"],
      more: "Detalii despre prețuri",
      compareTitle: "Ce include",
      compare: [
        { label: "Site cu lucrările și prețurile voastre", cells: [true, true, false] },
        { label: "Comod pe telefon", cells: [true, true, false] },
        { label: "Buton WhatsApp", cells: [true, true, false] },
        { label: "Calculator de preț", cells: [false, true, false] },
        { label: "Bot AI, răspunde 24/7", cells: [false, true, true] },
      ],
    },
    faq: {
      kicker: "FAQ",
      title: "Întrebări înainte de comandă",
      items: [
        { q: "Cât costă un site?", a: `${site} — ${e(p.site)}, ${site.toLowerCase()} cu funcții (calculator, bot AI și altele) — ${e(p.full)}, bot fără site — ${e(p.bot)}. Pentru bot se adaugă ${e(p.monthly)} pe lună.` },
        { q: "Cum se face plata?", a: "50/50: jumătate înainte de start, a doua jumătate după ce ați verificat site-ul și e lansat." },
        { q: "Ce se întâmplă dacă schița nu vă place?", a: "Nimic: schița e gratuită, nu datorați nimic." },
        md
          ? { q: "În ce limbi va fi site-ul?", a: "Scriu în română, rusă și engleză. Spuneți-mi ce limbi au nevoie clienții voștri." }
          : { q: "Lucrați cu firme din România?", a: "Da. Lucrez de la distanță din Chișinău, comunicăm pe WhatsApp sau la telefon, în română sau engleză." },
        { q: `Nu am site, doar un anunț pe ${listing}. Merge?`, a: "Da. Aproape toate site-urile mele demo sunt făcute din anunțuri: pozele, serviciile și prețurile de acolo ajung pentru început." },
      ],
    },
    pages: {
      services: { kicker: "Servicii", title: "Site-uri, calculatoare și boți pentru meșteri", text: "Alegeți ce îi trebuie afacerii voastre sau scrieți-mi — vă spun de unde să începem." },
      work: { kicker: "Lucrări", title: "Site-uri demo pentru meșteri și firme", text: "Fiecare site pornește de la anunțul real al unui meșter. Deschideți-l chiar aici și încercați-l." },
      prices: { kicker: "Prețuri", title: "Prețuri clare, fără surprize", text: `Trei variante pentru ${md ? "Moldova" : "România"}. Plata 50/50, schița — gratuit.` },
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
  const known = p.full !== null;
  return {
    meta: {
      home: { title: `Websites, price calculators and AI bots for businesses in ${country}`, description: "Adrian: websites with price calculators, AI chat bots and online booking. Enquiries go straight to WhatsApp. Free mock-up first." },
      services: { title: "Services: websites, calculators, AI bots", description: "What I build for tradespeople and small businesses: landing pages, price calculators, AI bots, online booking and one inbox for enquiries." },
      work: { title: "Work: demo websites for small businesses", description: "Seventeen demo sites for tradespeople in Moldova and Romania: roofs, renovation, furniture, tiling, electrics, wells." },
      prices: { title: "Pricing: landing page, calculator, AI bot", description: `Landing page ${e(p.site)}, with a calculator, chat and other features ${e(p.full)}, a bot without a site ${e(p.bot)}. 50/50 payment, free mock-up first.` },
    },
    nav: { services: "Services", work: "Work", demo: "Demo", prices: "Pricing", faq: "FAQ", contact: "Contact", cta: "Message me", allServices: "All services", menu: "Menu" },
    wa: "Hi Adrian, I'd like a website for my business.",
    hero: {
      kicker: `Adrian · websites and AI bots for businesses in ${country}`,
      title: "A website where your customer washes the roof",
      text: "I am Adrian and I build sites like this for tradespeople. Customers try your work with their own hands, then message you on WhatsApp.",
      cta: "Message me on WhatsApp",
      cta2: "See my work",
      priceLabel: "Landing page",
      facts: ["Turnkey", "50/50 payment", market === "ro" ? "EN · RO" : "EN · ES"],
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
    services: {
      kicker: "Services",
      title: "What I build for businesses",
      aside: "Order any service on its own or together. We start with a free mock-up built for your business.",
      who: "Good for",
      tryDemo: "Try the demo",
      seeWork: "See my work",
      from: "Price",
      items: [
        { id: "site", title: "Landing page", text: "A fast, mobile-first page with your work, services, prices and a WhatsApp button.", who: "Custom furniture, renovation, building trades, services, rentals.", features: ["Photos of your work and prices", market === "ro" ? "English and Romanian versions" : "English and Spanish versions", "WhatsApp button"], plan: 0 },
        { id: "calc", title: "Price calculator", text: "Customers enter their measurements and instantly see an estimate based on your price list.", who: "Kitchens, wardrobes, gates, fences, floors, renovation per m².", features: ["Uses your own prices", "Enquiries arrive with the estimate and measurements", "Fewer “how much is it” calls"], plan: 1, demo: "calc" },
        { id: "bot", title: "AI reply bot", text: "Answers customers at night and at weekends, asks follow-up questions and hands the lead to you.", who: "Businesses that get messages after hours.", features: ["Answers only from your price list", "Asks for size, timing and phone number", "Passes the enquiry to you"], plan: 2 },
        { id: "booking", title: "Online booking", text: "Customers pick a service and a free slot and get a reminder.", who: "Salons, barbers, clinics, car services.", features: ["No double bookings", "Reminders for customers", "Every booking visible to staff"] },
        { id: "inbox", title: "Every enquiry in one place", text: "Website, Instagram, WhatsApp and missed calls go into one table.", who: "Businesses with enquiries coming from many places.", features: ["Nothing gets lost", "Morning report for the owner", "See where each customer came from"] },
      ],
    },
    cases: {
      kicker: "Work",
      title: "And eight more",
      aside: "The house above is made of nine separate demo sites. All of them start from the listings and photos of real tradespeople in Moldova and Romania, and all of them are live.",
      all: "All",
      cats: { interior: "Interiors", furniture: "Furniture", outside: "Roof, house, yard" },
      badge: "Demo concept",
      open: "Open site",
      more: "All work",
    },
    ...DEMO_COPY.en,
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
      { title: "You message me", text: "Tell me what your business does and how enquiries come in today.", tag: "start" },
      { title: "Free mock-up", text: "I build the first screen for your business. If you do not like it, you lose nothing.", tag: "free" },
      { title: "I build the site", text: "50% upfront. I build the site with your photos, prices and contacts.", tag: "50% upfront" },
      { title: "Launch", text: "You check it and pay the other 50%. I connect enquiries and fine-tune after the first real customers.", tag: "after launch" },
    ],
    pricing: {
      kicker: "Pricing",
      title: "What it costs",
      aside: `Prices for ${country}, in euro. We agree on everything included before work starts.`,
      monthly: "/month",
      monthlyNote: market === "ro" ? "bot support" : "with a bot",
      onRequest: "On request",
      plans: [
        { name: "Landing page", text: "A page that sells your services.", features: ["Services, prices and photos of your work", "Built for phones first", "WhatsApp enquiry button"] },
        { name: "Landing page with features", text: "A calculator, a chat bot and whatever else your business needs.", features: ["Everything in “Landing page”", "Calculator based on your price list", "The AI bot answers from your prices and terms", "Enquiries arrive with the details"], featured: true },
        { name: "Bot without a site", text: "Answers customers while you work.", features: ["Answers from your prices and terms", "Asks for size, timing and phone number", "Sends each enquiry to you"] },
      ],
      cta: "Discuss on WhatsApp",
      why: [
        { q: "Why do I need a website?", a: "A customer looking for a tradesperson wants to see your work, your prices and how to reach you. A website has it all in one place. You send one link instead of dozens of photos and messages.", see: "See examples" },
        { q: "Why do I need a calculator?", a: "The first thing customers ask is “How much is it?”. The calculator answers for you: they enter measurements and see an estimate from your price list. The enquiry reaches you with the measurements and the total filled in.", see: "Try the calculator" },
        { q: "Why do I need a bot?", a: "When you are on a job there is no time to answer chats, and the customer writes to someone else. The bot replies at once, gives your prices and terms, and passes the enquiry to you.", see: "Watch the video" },
      ],
      terms: ["50/50 payment: before start and after launch", "Free mock-up before you pay"],
      more: "Pricing details",
      compareTitle: "What's included",
      compare: [
        { label: "Site with your work and prices", cells: [true, true, false] },
        { label: "Built for phones", cells: [true, true, false] },
        { label: "WhatsApp button", cells: [true, true, false] },
        { label: "Price calculator", cells: [false, true, false] },
        { label: "AI bot, answers 24/7", cells: [false, true, true] },
      ],
    },
    faq: {
      kicker: "FAQ",
      title: "Questions before you order",
      items: [
        {
          q: "How much does it cost?",
          a: known
            ? `A landing page is ${e(p.site)}, with features (calculator, AI bot and more) ${e(p.full)}, a bot without a site ${e(p.bot)}. A bot adds ${e(p.monthly)} a month.`
            : `A landing page is ${e(p.site)}. I confirm the price with a calculator or an AI bot before we start.`,
        },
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
      services: { kicker: "Services", title: "Websites, calculators and bots for tradespeople", text: "Pick what your business needs, or message me and I will suggest where to start." },
      work: { kicker: "Work", title: "Demo websites for tradespeople and companies", text: "Each site starts from a tradesperson's real listing. Open one right here and try it." },
      prices: { kicker: "Pricing", title: "Clear prices, no surprises", text: `Three options for ${country}. 50/50 payment, free mock-up first.` },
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
  const known = p.full !== null;
  return {
    meta: {
      home: { title: "Webs, calculadoras de precio y bots de IA para negocios en España", description: "Adrian: webs con calculadora de precio, bots de IA y reservas online. Las solicitudes llegan directas a WhatsApp. Maqueta gratis." },
      services: { title: "Servicios: webs, calculadoras, bots de IA", description: "Lo que hago para profesionales y pequeños negocios: landing page, calculadora de precio, bot de IA, reservas online y todas las solicitudes en un sitio." },
      work: { title: "Trabajos: webs demo para negocios", description: "Diecisiete webs demo para profesionales de Moldavia y Rumanía: tejados, reformas, muebles, azulejos, electricidad, pozos." },
      prices: { title: "Precios: landing page, calculadora y bot de IA", description: `Landing page: ${e(p.site)}; con calculadora, chat y otras funciones: ${e(p.full)}; bot sin web: ${e(p.bot)}. Pago 50/50, maqueta gratis.` },
    },
    nav: { services: "Servicios", work: "Trabajos", demo: "Demo", prices: "Precios", faq: "Preguntas", contact: "Contacto", cta: "Escríbeme", allServices: "Todos los servicios", menu: "Menú" },
    wa: "Hola Adrian, me interesa una web para mi negocio.",
    hero: {
      kicker: "Adrian · webs y bots de IA para negocios en España",
      title: "La web donde tu cliente lava el tejado",
      text: "Soy Adrian y hago webs así para profesionales. El cliente prueba tu trabajo con sus manos y te escribe por WhatsApp.",
      cta: "Escríbeme por WhatsApp",
      cta2: "Ver trabajos",
      priceLabel: "Landing page",
      facts: ["Llave en mano", "Pago 50/50", "ES · EN"],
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
    services: {
      kicker: "Servicios",
      title: "Lo que hago para negocios",
      aside: "Cada servicio se puede contratar por separado o junto. Empezamos con una maqueta gratis hecha para tu negocio.",
      who: "Para quién",
      tryDemo: "Probar la demo",
      seeWork: "Ver trabajos",
      from: "Precio",
      items: [
        { id: "site", title: "Landing page", text: "Una página rápida y pensada para móvil: tus trabajos, servicios, precios y botón de WhatsApp.", who: "Muebles a medida, reformas, construcción, servicios, alquileres.", features: ["Fotos de tus trabajos y precios", "Versión en español e inglés", "Botón de WhatsApp"], plan: 0 },
        { id: "calc", title: "Calculadora de precio", text: "El cliente introduce las medidas y ve al momento un precio orientativo según tu tarifa.", who: "Cocinas, armarios, puertas, vallas, suelos, reformas por m².", features: ["Calcula con tus precios", "La solicitud llega con cálculo y medidas", "Menos llamadas de «¿cuánto cuesta?»"], plan: 1, demo: "calc" },
        { id: "bot", title: "Bot de IA para responder", text: "Responde a los clientes de noche y en fin de semana, pregunta los detalles y te pasa la solicitud.", who: "Negocios que reciben mensajes fuera de horario.", features: ["Responde solo según tu tarifa", "Pregunta medidas, plazos y teléfono", "Te pasa la solicitud"], plan: 2 },
        { id: "booking", title: "Reservas online", text: "El cliente elige servicio y hora libre y recibe un recordatorio.", who: "Peluquerías, barberías, clínicas, talleres.", features: ["Sin reservas dobles", "Recordatorios para clientes", "El equipo ve todas las reservas"] },
        { id: "inbox", title: "Todas las solicitudes en un sitio", text: "Web, Instagram, WhatsApp y llamadas perdidas en una sola tabla.", who: "Negocios con solicitudes desde muchos canales.", features: ["No se pierde nada", "Resumen diario para el dueño", "Ves de dónde vino cada cliente"] },
      ],
    },
    cases: {
      kicker: "Trabajos",
      title: "Y ocho más",
      aside: "La casa de arriba está hecha con nueve webs demo distintas. Todas parten de los anuncios y las fotos de profesionales reales de Moldavia y Rumanía, y todas están online.",
      all: "Todas",
      cats: { interior: "Reformas y acabados", furniture: "Muebles", outside: "Tejado, casa, patio" },
      badge: "Concepto demo",
      open: "Abrir web",
      more: "Todos los trabajos",
    },
    ...DEMO_COPY.es,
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
      { title: "Me escribes", text: "Me cuentas a qué te dedicas y cómo te llegan hoy las solicitudes.", tag: "inicio" },
      { title: "Maqueta gratis", text: "Hago la primera pantalla para tu negocio. Si no te gusta, no pierdes nada.", tag: "gratis" },
      { title: "Monto la web", text: "50% por adelantado. Monto la web con tus fotos, precios y contactos.", tag: "50% por adelantado" },
      { title: "Publicación", text: "La revisas y pagas el otro 50%. Conecto las solicitudes y ajusto tras los primeros clientes reales.", tag: "tras publicar" },
    ],
    pricing: {
      kicker: "Precios",
      title: "Cuánto cuesta",
      aside: "Precios para España, en euros. Acordamos todo lo que incluye antes de empezar.",
      monthly: "/mes",
      monthlyNote: "con bot",
      onRequest: "A consultar",
      plans: [
        { name: "Landing page", text: "Una página que vende tus servicios.", features: ["Servicios, precios y fotos de tus trabajos", "Pensada para móvil", "Botón de solicitud por WhatsApp"] },
        { name: "Landing page con funciones", text: "Calculadora, chatbot y lo que necesite tu negocio.", features: ["Todo lo de «Landing page»", "Calculadora con tu tarifa", "El bot de IA responde con tus precios y condiciones", "La solicitud llega con los detalles"], featured: true },
        { name: "Bot sin web", text: "Responde a los clientes mientras trabajas.", features: ["Responde con tus precios y condiciones", "Pregunta medidas, plazos y teléfono", "Te pasa cada solicitud"] },
      ],
      cta: "Hablamos por WhatsApp",
      why: [
        { q: "¿Para qué quiero una web?", a: "Quien busca un profesional quiere ver enseguida tus trabajos, tus precios y dónde escribirte. En la web está todo junto. Envías un solo enlace en lugar de decenas de fotos y mensajes.", see: "Ver ejemplos" },
        { q: "¿Para qué quiero una calculadora?", a: "Lo primero que preguntan los clientes es «¿Cuánto cuesta?». La calculadora responde sola: el cliente pone las medidas y ve un precio orientativo según tu tarifa. Te llega la solicitud con las medidas y el importe ya puestos.", see: "Probar la calculadora" },
        { q: "¿Para qué quiero un bot?", a: "Cuando estás en una obra no hay tiempo para contestar mensajes, y el cliente escribe a otro. El bot responde al momento, da tus precios y condiciones y te pasa la solicitud.", see: "Ver el vídeo" },
      ],
      terms: ["Pago 50/50: antes de empezar y tras publicar", "Maqueta gratis antes de pagar"],
      more: "Ver precios",
      compareTitle: "Qué incluye",
      compare: [
        { label: "Web con tus trabajos y precios", cells: [true, true, false] },
        { label: "Pensada para móvil", cells: [true, true, false] },
        { label: "Botón de WhatsApp", cells: [true, true, false] },
        { label: "Calculadora de precio", cells: [false, true, false] },
        { label: "Bot de IA, responde 24/7", cells: [false, true, true] },
      ],
    },
    faq: {
      kicker: "FAQ",
      title: "Preguntas antes de encargar",
      items: [
        {
          q: "¿Cuánto cuesta?",
          a: known
            ? `Una landing page cuesta ${e(p.site)}, con funciones (calculadora, bot de IA y más), ${e(p.full)}, y un bot sin web, ${e(p.bot)}. El bot añade ${e(p.monthly)} al mes.`
            : `Una landing page cuesta ${e(p.site)}. El precio con calculadora o con bot de IA te lo confirmo antes de empezar.`,
        },
        { q: "¿Cómo se paga?", a: "50/50: la mitad antes de empezar y la otra mitad cuando has revisado la web y está publicada." },
        { q: "¿Y si no me gusta la maqueta?", a: "No pasa nada: la maqueta es gratis y no me debes nada." },
        { q: "¿Trabajas con negocios en España?", a: "Sí. Trabajo en remoto desde Chisináu (Moldavia); hablamos por WhatsApp en inglés, y tu web puede estar en español y en inglés." },
        { q: "Solo tengo un anuncio en Milanuncios. ¿Es suficiente?", a: "Sí. Casi todas mis webs demo salieron de anuncios públicos: con sus fotos, servicios y precios basta para empezar." },
      ],
    },
    pages: {
      services: { kicker: "Servicios", title: "Webs, calculadoras y bots para profesionales", text: "Elige lo que necesita tu negocio o escríbeme y te digo por dónde empezar." },
      work: { kicker: "Trabajos", title: "Webs demo para profesionales y empresas", text: "Cada web parte del anuncio real de un profesional. Ábrela aquí mismo y pruébala." },
      prices: { kicker: "Precios", title: "Precios claros, sin sorpresas", text: "Tres opciones para España. Pago 50/50, maqueta gratis." },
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
