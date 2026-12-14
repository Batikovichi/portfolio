// Client-facing copy for the business pages (/ru, /ro, /en).
// Keep claims honest: no invented clients, reviews or results. The case sites are demo
// concepts Adrian built from public 999.md listings, not paid orders, and are labelled so.

import type { ProjectVisual as VisualType } from "@/data/projects";

/** Languages the live demos (calculator, bots, booking) are written in. */
export type Lang = "ro" | "ru";
/** Languages of the business pages. /en shows only the calculator demo. */
export type PageLang = Lang | "en";

export const DEMO_ORDER = ["calc", "responder", "booking", "catalog", "inbox"] as const;
export type DemoId = (typeof DEMO_ORDER)[number];
export const DEMOS_BY_LANG: Record<PageLang, readonly DemoId[]> = { ru: DEMO_ORDER, ro: DEMO_ORDER, en: ["calc"] };

export const contact = {
  email: "adrian.fiodorov@gmail.com",
  phone: "+37367540092" as string,
  telegram: "batikovichi" as string,
};

// Prices. Moldova prices are confirmed by Adrian; the EU (/en) prices are still to be agreed,
// so they stay null and render as a visible "from €___" placeholder.
export const PRICES = {
  md: { site: 200, calc: 300, bot: 400, botMonthly: 10 },
  en: { site: null, calc: null, bot: null, botMonthly: null },
} as const;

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

type CaseCopy = { niche: string; text: string; features: string[] };
type BizProject = { name: string; status: string; text: string; visual: VisualType; image?: string; link?: string };
type Plan = { name: string; text: string; features: string[]; featured?: boolean };

export interface BizCopy {
  hero: { kicker: string; title: [string, string]; text: string; cta: string; cta2: string; priceLabel: string; facts: string[]; free: string; freeNote: string; stripLabel: string };
  pains: { kicker: string; title: string; items: { title: string; text: string; fix: string }[] };
  servicesTitle: [string, string];
  services: { title: string; text: string }[];
  servicesCta: string;
  servicesCta2: string;
  cases: { kicker: string; title: string; aside: string; all: string; cats: Record<CaseCat, string>; badge: string; open: string; items: Record<CaseId, CaseCopy>; note: string };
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
  pricing: { kicker: string; title: string; aside: string; from: string; perMonth: string; tbd: string; plans: [Plan, Plan, Plan]; cta: string; terms: string[] };
  faq: { kicker: string; title: string; items: { q: string; a: string }[] };
  contactTitle: string;
  contactText: string;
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

const ru: BizCopy = {
  hero: {
    kicker: "Адриан · Кишинёв · сайты, калькуляторы, ИИ-боты",
    title: ["Сайты и боты для мастеров", "за 2–3 дня."],
    text: "Делаю сайты, калькуляторы цены и ИИ-ботов для мастеров и малого бизнеса. Клиент видит ваши работы и цену, а заявка приходит вам в WhatsApp или Telegram.",
    cta: "Получить набросок",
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
  servicesTitle: ["Что я делаю,", "чтобы заявки не терялись"],
  services: [
    { title: "Сайт с калькулятором цены", text: "Быстрый сайт для телефона. Клиент сам видит ориентировочную цену, а вы получаете заявку со всеми размерами." },
    { title: "ИИ-бот, который отвечает сразу", text: "Отвечает ночью и в выходные, задаёт уточняющие вопросы, считает цену и передаёт заявку менеджеру." },
    { title: "Онлайн-запись", text: "Клиент выбирает услугу и свободное время, получает напоминание, а администратор видит всё в Telegram." },
    { title: "Все заявки в одном месте", text: "Сайт, Instagram, WhatsApp и пропущенные звонки собираются в одну таблицу, а утром владельцу приходит отчёт." },
  ],
  servicesCta: "Попробовать демо",
  servicesCta2: "Цены",
  cases: {
    kicker: "Работы",
    title: "Сайты, которые я сделал",
    aside: "Демо-сайты для мастеров и компаний из Молдовы: по их объявлениям и фото я собрал, как мог бы выглядеть их сайт. Откройте любой — они работают.",
    all: "Все",
    cats: { furniture: "Мебель", renovation: "Ремонт и стройка", leisure: "Отдых" },
    badge: "Демо-концепт",
    open: "Открыть сайт",
    items: {
      "belov-mebel": { niche: "Корпусная мебель, Кишинёв", text: "Кухни и шкафы на заказ.", features: ["Калькулятор цены кухни", "Галерея работ", "Заявка с расчётом в WhatsApp"] },
      anatolii: { niche: "Плиточник, Кишинёв", text: "Плитка и ванная под ключ.", features: ["Цена на первом экране", "Фото работ", "Заявка в WhatsApp"] },
      "md003-villa": { niche: "Сауна и вилла посуточно", text: "Загородный отдых под Кишинёвом.", features: ["Переключатель RU / RO", "Цены и бронь", "Как добраться"] },
      "mirfa-mobila": { niche: "Мебель с LED-подсветкой", text: "Кухни и шкафы с подсветкой.", features: ["Переключатель тёплого и холодного света", "Галерея работ", "Заявка в WhatsApp"] },
      agentconstruct: { niche: "Промышленные полы и ангары", text: "Бетонные полы и металлические ангары.", features: ["Калькулятор пола", "Прайс типовых ангаров", "Запрос предложения"] },
      "dv-expert": { niche: "Ремонт квартир и электрика", text: "Ремонт под ключ по всей Молдове.", features: ["Видео работ из TikTok", "Услуги и этапы", "Заявка в WhatsApp"] },
      "mihai-mobila": { niche: "Мебель на заказ", text: "Спальни, шкафы, кухни, прихожие.", features: ["Фильтр работ по типу", "Просмотр фото", "Заявка в WhatsApp"] },
      sobar: { niche: "Печник: печи и камины", text: "Печи, камины и барбекю из кирпича.", features: ["Атмосферный тёмный дизайн", "Галерея с просмотром", "Заявка в WhatsApp"] },
    },
    note: "Это не заказы и не отзывы: сайты сделаны как пример, а цены на них помечены как demo. Так же бесплатно сделаю набросок и для вашей компании.",
  },
  productsTitle: "Системы записи и боты",
  productsAside: "Продукты, которые я собрал для салонов и сервисов. Описаны такими, какие они сейчас.",
  projects: [
    { name: "Сайт барбершопа с записью", status: "Демо-проект", visual: "bookflow", image: "/projects/bookflow-site.webp", link: BOOKFLOW_DEMO, text: "Клиент выбирает услугу, мастера и время в пару кликов." },
    { name: "CRM для владельца", status: "Демо-проект", visual: "bookflow", image: "/projects/bookflow-crm.webp", link: BOOKFLOW_CRM, text: "Записи, выручка и загрузка мастеров на одном экране." },
    { name: "Кабинет мастера", status: "Демо-проект", visual: "bookflow", image: "/projects/bookflow-master.webp", link: BOOKFLOW_MASTER, text: "Записи на день, заработок и уведомления в Telegram." },
  ],
  openDemo: "Открыть демо",
  demoKicker: "Живое демо",
  demoTitle: "Попробуйте: так это выглядело бы у вас",
  demoText: "Пять решений, которые я могу поставить на ваш сайт или в Telegram. Всё работает прямо здесь, на условных данных.",
  demos: {
    calc: { tab: "Калькулятор", title: "Калькулятор цены на сайте", text: "Выберите изделие и размеры. Справа — сообщение, которое получит менеджер в Telegram." },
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
    from: "",
    perMonth: "€/мес",
    tbd: "",
    plans: [
      { name: "Сайт", text: "Сайт для мастера или компании.", features: ["Услуги, цены и фото работ", "Удобно с телефона", "Кнопка заявки в WhatsApp или Telegram"] },
      { name: "Сайт + калькулятор", text: "Клиент сам считает цену.", features: ["Всё, что в «Сайте»", "Калькулятор по вашему прайсу", "Заявка приходит с расчётом и размерами"], featured: true },
      { name: "Сайт + ИИ-бот", text: "Отвечает клиентам, пока вы работаете.", features: ["Всё, что в «Сайте»", "Бот отвечает по вашим ценам и условиям", "Передаёт заявку вам в Telegram"] },
    ],
    cta: "Обсудить проект",
    terms: ["Срок 2–3 дня", "Оплата 50/50: до старта и после запуска", "Набросок до оплаты — бесплатно"],
  },
  faq: {
    kicker: "FAQ",
    title: "Вопросы перед заказом",
    items: [
      { q: "Сколько стоит сайт?", a: "Сайт — 200 €, сайт с калькулятором цены — 300 €, сайт с ИИ-ботом — 400 € и 10 € в месяц." },
      { q: "Как быстро будет готово?", a: "2–3 дня с момента, когда у меня есть ваши фото, цены и контакты. Набросок первого экрана — за 1–2 дня, до оплаты." },
      { q: "Как проходит оплата?", a: "50/50: половина перед стартом, вторая половина после того, как вы проверили сайт и он запущен." },
      { q: "Что, если набросок не понравится?", a: "Ничего страшного: набросок бесплатный, вы ничего не должны." },
      { q: "На каких языках будет сайт?", a: "Пишу на русском, румынском и английском. Скажите, какие языки нужны вашим клиентам." },
      { q: "У меня нет сайта, только объявление на 999.md. Подойдёт?", a: "Да. Почти все мои демо-сайты собраны именно из объявлений: фото, услуг и цен оттуда достаточно для старта." },
    ],
  },
  contactTitle: "Покажу на примере за 10 минут",
  contactText: "Напишите, чем занимается компания и как вы сейчас принимаете заявки. Отвечу в тот же день.",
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

const ro: BizCopy = {
  hero: {
    kicker: "Adrian · Chișinău · site-uri, calculatoare, boți AI",
    title: ["Site-uri și boți pentru meșteri", "în 2–3 zile."],
    text: "Fac site-uri, calculatoare de preț și boți AI pentru meșteri și afaceri mici. Clientul vede lucrările și prețul, iar cererea vă vine în WhatsApp sau Telegram.",
    cta: "Cereți o schiță",
    cta2: "Vedeți lucrările",
    priceLabel: "Site",
    facts: ["Termen 2–3 zile", "Plata 50/50", "RO · RU · EN"],
    free: "Schița — gratuit",
    freeNote: "Vă arăt primul ecran pe exemplul firmei voastre, înainte de plată.",
    stripLabel: "Site-uri demo făcute de mine",
  },
  pains: {
    kicker: "Vă sună cunoscut?",
    title: "Unde pierde meșterul clienți",
    items: [
      { title: "„Cât costă?” de douăzeci de ori pe zi", text: "Calculați manual pentru fiecare, iar jumătate dispar după răspuns.", fix: "Calculatorul calculează singur" },
      { title: "V-au scris seara, ați răspuns dimineața", text: "Până dimineață clientul s-a înțeles cu cel care a răspuns primul.", fix: "Botul AI răspunde imediat" },
      { title: "Aveți doar un anunț pe 999.md", text: "Clientul nu are unde să vadă liniștit lucrările, prețurile și cum lucrați.", fix: "Site propriu cu poze și prețuri" },
      { title: "Cereri în WhatsApp, Instagram și apeluri", text: "Ceva se pierde și nu e clar câți clienți au fost într-o săptămână.", fix: "Toate cererile într-un loc" },
    ],
  },
  servicesTitle: ["Ce fac", "ca cererile să nu se piardă"],
  services: [
    { title: "Site cu calculator de preț", text: "Site rapid pe telefon. Clientul vede un preț orientativ, voi primiți cererea cu toate dimensiunile." },
    { title: "Bot AI care răspunde imediat", text: "Răspunde noaptea și în weekend, pune întrebări de clarificare, calculează prețul și predă cererea managerului." },
    { title: "Programări online", text: "Clientul alege serviciul și ora liberă, primește memento, iar administratorul vede totul în Telegram." },
    { title: "Toate cererile într-un loc", text: "Site, Instagram, WhatsApp și apelurile pierdute ajung într-un tabel, cu raport pentru proprietar în fiecare dimineață." },
  ],
  servicesCta: "Încercați demo-ul",
  servicesCta2: "Prețuri",
  cases: {
    kicker: "Lucrări",
    title: "Site-uri pe care le-am făcut",
    aside: "Site-uri demo pentru meșteri și firme din Moldova: din anunțurile și pozele lor am arătat cum ar putea arăta site-ul lor. Deschideți oricare — funcționează.",
    all: "Toate",
    cats: { furniture: "Mobilă", renovation: "Reparații și construcții", leisure: "Odihnă" },
    badge: "Concept demo",
    open: "Deschide site-ul",
    items: {
      "belov-mebel": { niche: "Mobilă de corp, Chișinău", text: "Bucătării și dulapuri la comandă.", features: ["Calculator de preț pentru bucătărie", "Galerie de lucrări", "Cerere cu calcul în WhatsApp"] },
      anatolii: { niche: "Faianțar, Chișinău", text: "Faianță și baie la cheie.", features: ["Prețul pe primul ecran", "Poze cu lucrări", "Cerere în WhatsApp"] },
      "md003-villa": { niche: "Saună și vilă în chirie", text: "Odihnă lângă Chișinău.", features: ["Comutator RU / RO", "Prețuri și rezervare", "Cum ajungeți"] },
      "mirfa-mobila": { niche: "Mobilă cu iluminare LED", text: "Bucătării și dulapuri cu LED.", features: ["Comutator lumină caldă / rece", "Galerie de lucrări", "Cerere în WhatsApp"] },
      agentconstruct: { niche: "Pardoseli industriale și hale", text: "Pardoseli din beton și hale metalice.", features: ["Calculator pentru pardoseală", "Prețuri pentru hale tipizate", "Cerere de ofertă"] },
      "dv-expert": { niche: "Reparații și electricitate", text: "Reparații la cheie în toată Moldova.", features: ["Video cu lucrări din TikTok", "Servicii și etape", "Cerere în WhatsApp"] },
      "mihai-mobila": { niche: "Mobilă la comandă", text: "Dormitoare, dulapuri, bucătării, antreuri.", features: ["Filtru de lucrări după tip", "Vizualizare poze", "Cerere în WhatsApp"] },
      sobar: { niche: "Sobar: sobe și șeminee", text: "Sobe, șeminee și grătare din cărămidă.", features: ["Design întunecat, cu atmosferă", "Galerie cu vizualizare", "Cerere în WhatsApp"] },
    },
    note: "Nu sunt comenzi și nici recenzii: site-urile sunt făcute ca exemplu, iar prețurile de pe ele sunt marcate demo. La fel, gratuit, fac o schiță și pentru firma voastră.",
  },
  productsTitle: "Sisteme de programare și boți",
  productsAside: "Produse construite pentru saloane și service-uri. Descrise exact așa cum sunt astăzi.",
  projects: [
    { name: "Site de barbershop cu programare", status: "Proiect demo", visual: "bookflow", image: "/projects/bookflow-site.webp", link: BOOKFLOW_DEMO, text: "Clientul alege serviciul, meșterul și ora în câteva clicuri." },
    { name: "CRM pentru proprietar", status: "Proiect demo", visual: "bookflow", image: "/projects/bookflow-crm.webp", link: BOOKFLOW_CRM, text: "Programări, încasări și gradul de ocupare pe un singur ecran." },
    { name: "Cabinetul meșterului", status: "Proiect demo", visual: "bookflow", image: "/projects/bookflow-master.webp", link: BOOKFLOW_MASTER, text: "Programările zilei, câștigul și notificări în Telegram." },
  ],
  openDemo: "Deschide demo",
  demoKicker: "Demo live",
  demoTitle: "Încercați: așa ar arăta la voi",
  demoText: "Cinci soluții pe care le pot pune pe site-ul sau în Telegram-ul vostru. Toate funcționează chiar aici, cu date de exemplu.",
  demos: {
    calc: { tab: "Calculator", title: "Calculator de preț pe site", text: "Alegeți produsul și dimensiunile. În dreapta e mesajul pe care l-ar primi managerul în Telegram." },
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
    aside: "Prețuri pentru Moldova, în euro. Ce intră în preț discutăm înainte de start.",
    from: "",
    perMonth: "€/lună",
    tbd: "",
    plans: [
      { name: "Site", text: "Site pentru meșter sau firmă.", features: ["Servicii, prețuri și poze cu lucrări", "Comod pe telefon", "Buton de cerere în WhatsApp sau Telegram"] },
      { name: "Site + calculator", text: "Clientul își calculează singur prețul.", features: ["Tot ce e în „Site”", "Calculator după prețurile voastre", "Cererea vine cu calcul și dimensiuni"], featured: true },
      { name: "Site + bot AI", text: "Răspunde clienților cât timp lucrați.", features: ["Tot ce e în „Site”", "Botul răspunde după prețurile și condițiile voastre", "Vă trimite cererea în Telegram"] },
    ],
    cta: "Discutăm proiectul",
    terms: ["Termen 2–3 zile", "Plata 50/50: înainte de start și după lansare", "Schița înainte de plată — gratuit"],
  },
  faq: {
    kicker: "FAQ",
    title: "Întrebări înainte de comandă",
    items: [
      { q: "Cât costă un site?", a: "Site — 200 €, site cu calculator de preț — 300 €, site cu bot AI — 400 € și 10 € pe lună." },
      { q: "Cât de repede e gata?", a: "2–3 zile din momentul în care am pozele, prețurile și contactele voastre. Schița primului ecran — în 1–2 zile, înainte de plată." },
      { q: "Cum se face plata?", a: "50/50: jumătate înainte de start, a doua jumătate după ce ați verificat site-ul și e lansat." },
      { q: "Ce se întâmplă dacă schița nu vă place?", a: "Nimic: schița e gratuită, nu datorați nimic." },
      { q: "În ce limbi va fi site-ul?", a: "Scriu în română, rusă și engleză. Spuneți-mi ce limbi au nevoie clienții voștri." },
      { q: "Nu am site, doar un anunț pe 999.md. Merge?", a: "Da. Aproape toate site-urile mele demo sunt făcute din anunțuri: pozele, serviciile și prețurile de acolo ajung pentru început." },
    ],
  },
  contactTitle: "Vă arăt pe un exemplu în 10 minute",
  contactText: "Scrieți-mi cu ce se ocupă firma și cum primiți acum cererile. Răspund în aceeași zi.",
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

const en: BizCopy = {
  hero: {
    kicker: "Adrian · Chișinău, Moldova · websites, calculators, AI bots",
    title: ["Websites and AI bots", "for small businesses."],
    text: "I build websites, price calculators and AI chat bots for tradespeople and small businesses. Customers see your work and your prices, and every enquiry lands in your WhatsApp or Telegram.",
    cta: "Get a free mock-up",
    cta2: "See my work",
    priceLabel: "Website",
    facts: ["Ready in 2–3 days", "50/50 payment", "EN · RO · RU"],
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
      { title: "Just a listing or a social page", text: "There is no place where a customer can calmly see your work, prices and process.", fix: "Your own site with photos and prices" },
      { title: "Enquiries across WhatsApp, Instagram and calls", text: "Some get lost, and you cannot tell how many customers you had this week.", fix: "Every enquiry in one place" },
    ],
  },
  servicesTitle: ["What I build", "so no enquiry gets lost"],
  services: [
    { title: "Website with a price calculator", text: "A fast, mobile-first site. Customers see an estimate themselves, and you get the enquiry with every measurement." },
    { title: "AI bot that answers right away", text: "Replies at night and at weekends, asks follow-up questions, estimates the price and hands the lead to you." },
    { title: "Online booking", text: "Customers pick a service and a free slot and get a reminder; you see every booking in Telegram." },
    { title: "Every enquiry in one place", text: "Website, Instagram, WhatsApp and missed calls go into one table, with a short report every morning." },
  ],
  servicesCta: "Try the demo",
  servicesCta2: "Pricing",
  cases: {
    kicker: "Work",
    title: "Websites I have built",
    aside: "Demo sites for tradespeople and companies in Moldova: from their public listings and photos I built what their website could look like. Open any of them — they are live.",
    all: "All",
    cats: { furniture: "Furniture", renovation: "Renovation & building", leisure: "Leisure" },
    badge: "Demo concept",
    open: "Open site",
    items: {
      "belov-mebel": { niche: "Fitted furniture, Chișinău", text: "Made-to-measure kitchens and wardrobes.", features: ["Kitchen price calculator", "Work gallery", "Enquiry with the estimate via WhatsApp"] },
      anatolii: { niche: "Tiler, Chișinău", text: "Tiling and full bathroom fit-outs.", features: ["Price on the first screen", "Photos of real work", "WhatsApp enquiry"] },
      "md003-villa": { niche: "Sauna and villa rental", text: "A countryside retreat near Chișinău.", features: ["RU / RO language switch", "Prices and booking", "Directions"] },
      "mirfa-mobila": { niche: "Furniture with LED lighting", text: "Kitchens and wardrobes with built-in LEDs.", features: ["Warm / cool light switch", "Work gallery", "WhatsApp enquiry"] },
      agentconstruct: { niche: "Industrial floors and steel halls", text: "Concrete floors and prefabricated steel halls.", features: ["Floor price calculator", "Standard hall price list", "Quote request"] },
      "dv-expert": { niche: "Renovation and electrics", text: "Turnkey renovation across Moldova.", features: ["Work videos from TikTok", "Services and stages", "WhatsApp enquiry"] },
      "mihai-mobila": { niche: "Custom furniture", text: "Bedrooms, wardrobes, kitchens, hallways.", features: ["Filter work by type", "Photo viewer", "WhatsApp enquiry"] },
      sobar: { niche: "Stove and fireplace builder", text: "Brick stoves, fireplaces and barbecues.", features: ["Dark, atmospheric design", "Gallery with viewer", "WhatsApp enquiry"] },
    },
    note: "These are not paid orders or testimonials: the sites were built as examples, and the prices on them are marked as demo. I will make a free mock-up for your business the same way.",
  },
  productsTitle: "Booking systems and bots",
  productsAside: "Products I built for salons and service businesses, described as they are today.",
  projects: [
    { name: "Barbershop site with booking", status: "Demo project", visual: "bookflow", image: "/projects/bookflow-site.webp", link: BOOKFLOW_DEMO, text: "Customers choose a service, a barber and a time in a few clicks." },
    { name: "Owner CRM", status: "Demo project", visual: "bookflow", image: "/projects/bookflow-crm.webp", link: BOOKFLOW_CRM, text: "Bookings, revenue and staff load on one screen." },
    { name: "Staff dashboard", status: "Demo project", visual: "bookflow", image: "/projects/bookflow-master.webp", link: BOOKFLOW_MASTER, text: "Today's bookings, earnings and Telegram notifications." },
  ],
  openDemo: "Open demo",
  demoKicker: "Live demo",
  demoTitle: "Try it: this could be on your site",
  demoText: "Pick a product and its size. On the right is the message your manager would get in Telegram. Demo rates only.",
  demos: {
    calc: { tab: "Calculator", title: "Price calculator on your website", text: "Choose a product and its size. On the right is the message your manager would receive in Telegram." },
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
    aside: "Starting prices for clients outside Moldova. I confirm the exact quote after a short call, before any work starts.",
    from: "from",
    perMonth: "€/month",
    tbd: "€___",
    plans: [
      { name: "Website", text: "A site for a tradesperson or a small company.", features: ["Services, prices and photos of your work", "Built for phones first", "Enquiry button for WhatsApp or Telegram"] },
      { name: "Website + calculator", text: "Customers estimate the price themselves.", features: ["Everything in “Website”", "Calculator based on your price list", "Enquiries arrive with the estimate and measurements"], featured: true },
      { name: "Website + AI bot", text: "Answers customers while you work.", features: ["Everything in “Website”", "The bot answers from your prices and terms", "Sends each enquiry to your Telegram"] },
    ],
    cta: "Discuss your project",
    terms: ["Ready in 2–3 days", "50/50 payment: before start and after launch", "Free mock-up before you pay"],
  },
  faq: {
    kicker: "FAQ",
    title: "Questions before you order",
    items: [
      { q: "How much does a website cost?", a: "See the starting prices above. I give you an exact quote after a short call, before any work starts." },
      { q: "How fast is it ready?", a: "2–3 days from the moment I have your photos, prices and contacts. The free mock-up of the first screen takes 1–2 days." },
      { q: "How does payment work?", a: "50/50: half before I start, half after you have checked the site and it is live." },
      { q: "What if I don't like the mock-up?", a: "Nothing happens: the mock-up is free and you owe nothing." },
      { q: "Do you work with clients outside Moldova?", a: "Yes. I work remotely, in English, Romanian or Russian, by message or a short call." },
      { q: "I only have a listing or a social media page. Is that enough?", a: "Yes. Most of my demo sites were built from public listings: the photos, services and prices there are enough to start." },
    ],
  },
  contactTitle: "Let me show you on an example",
  contactText: "Tell me what your business does and how you take enquiries today. I reply the same day.",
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

export const copy: Record<PageLang, BizCopy> = { ru, ro, en };
