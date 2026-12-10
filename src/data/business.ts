// Client-facing copy for Moldovan businesses (RO / RU).
// Keep claims honest: every project is a prototype or private build, no invented clients or results.

import type { ProjectVisual as VisualType } from "@/data/projects";

export type Lang = "ro" | "ru";

export const DEMO_ORDER = ["calc", "responder", "booking", "catalog", "inbox"] as const;
export type DemoId = (typeof DEMO_ORDER)[number];

export const contact = {
  email: "adrian.fiodorov@gmail.com",
  // Fill in when Adrian confirms public contacts, e.g. "+37360000000" / "username".
  phone: "+37367540092" as string,
  telegram: "batikovichi" as string,
};

// Live BookFlow demo (fictional barbershop "Atelier 97").
// ?view=admin / ?view=master open the CRM / master cabinet in demo mode once BookFlow reads
// that parameter; until then BookFlow ignores it and shows its home page.
const BOOKFLOW_DEMO = "https://remix-bookflow-ai-1-2-9803.ai.studio";
const BOOKFLOW_CRM = `${BOOKFLOW_DEMO}/?view=admin`;
const BOOKFLOW_MASTER = `${BOOKFLOW_DEMO}/?view=master`;

// image: a screenshot in /public/projects (until there is one, the card shows a drawn concept).
// link: a live demo URL; the "Open" button appears only when it is set.
type BizProject = { name: string; status: string; text: string; visual: VisualType; image?: string; link?: string };

export interface BizCopy {
  langLabel: string;
  otherLang: { href: string; label: string };
  heroKicker: string;
  heroTitle: [string, string];
  heroText: string;
  heroCta: string;
  heroCta2: string;
  servicesTitle: string;
  services: { title: string; text: string }[];
  demoKicker: string;
  demoTitle: string;
  demoText: string;
  demos: Record<DemoId, { tab: string; title: string; text: string }>;
  stepsTitle: string;
  steps: { title: string; text: string; tag: string }[];
  stepsCta: { title: string; text: string; button: string };
  projectsTitle: string;
  projectsAside: string;
  projects: BizProject[];
  openDemo: string;
  honestTitle: string;
  honestText: string;
  contactTitle: string;
  contactText: string;
  emailLabel: string;
  phoneLabel: string;
  telegramLabel: string;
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

export const copy: Record<Lang, BizCopy> = {
  ro: {
    langLabel: "RO",
    otherLang: { href: "/ru", label: "RU" },
    heroKicker: "SITE-URI · CALCULATOARE · BOȚI · AUTOMATIZĂRI",
    heroTitle: ["Site-uri și boți", "care aduc cereri."],
    heroText: "Vă arăt gratuit cum ar arăta la firma voastră. Încercați chiar acum:",
    heroCta: "Vedeți demo-urile",
    heroCta2: "Scrieți-mi",
    servicesTitle: "Ce pot face pentru firma voastră",
    services: [
      { title: "Site cu calculator de preț", text: "Site rapid pe telefon, în română și rusă. Clientul vede un preț orientativ, voi primiți cererea cu toate datele." },
      { title: "Bot AI care răspunde imediat", text: "Răspunde noaptea și în weekend, pune întrebări de clarificare, calculează prețul și predă cererea managerului." },
      { title: "Programări online", text: "Clientul alege serviciul și ora liberă, primește memento, iar administratorul vede totul în Telegram." },
      { title: "Toate cererile într-un loc", text: "Site, Instagram, WhatsApp și apelurile pierdute ajung într-un tabel, cu raport pentru proprietar în fiecare dimineață." },
    ],
    demoKicker: "DEMO LIVE",
    demoTitle: "Încercați: așa ar arăta la voi",
    demoText: "Cinci soluții pe care le pot pune pe site-ul sau în Telegram-ul vostru. Toate funcționează chiar aici, cu date de exemplu.",
    demos: {
      calc: { tab: "Calculator", title: "Calculator de preț pe site", text: "Alegeți produsul și dimensiunile. În dreapta e mesajul pe care l-ar primi managerul în Telegram." },
      responder: { tab: "Răspuns la cereri", title: "Bot care răspunde la cerere în 1 minut", text: "Pentru renovări și bucătării: clarifică suprafața, varianta și termenul, spune intervalul de preț și ia telefonul." },
      booking: { tab: "Programări", title: "Programare online fără telefoane", text: "Pentru stomatologii și service-uri auto: clientul alege serviciul și ora liberă, administratorul primește programarea." },
      catalog: { tab: "Bot din catalog", title: "Bot care răspunde din prețurile voastre", text: "Botul a primit catalogul, lista de prețuri și condițiile de livrare. Răspunde doar din ele și arată sursa." },
      inbox: { tab: "Automatizare", title: "Toate cererile într-un singur tabel", text: "Cererile din toate canalele se adună singure, iar proprietarul primește dimineața un raport scurt." },
    },
    stepsTitle: "Cum lucrăm",
    steps: [
      { title: "Apel de 10 minute", text: "Îmi spuneți cum primiți acum comenzile și unde se pierde timpul.", tag: "10 minute" },
      { title: "Schiță gratuită", text: "Fac o schiță pe exemplul firmei voastre. Dacă nu vă convine, nu pierdeți nimic.", tag: "1–2 zile" },
      { title: "Lansare și suport", text: "Pun totul pe site, conectez Telegram și ajustez după primele cereri reale.", tag: "după lansare" },
    ],
    stepsCta: { title: "Începem cu un apel?", text: "Fără obligații: aflați ce se poate face și cât ar costa.", button: "Scrieți în Telegram" },
    projectsTitle: "Proiecte pe care le-am construit",
    projectsAside: "Proiecte reale, descrise exact așa cum sunt astăzi.",
    projects: [
      { name: "Site de barbershop cu programare", status: "Proiect demo", visual: "bookflow", image: "/projects/bookflow-site.webp", link: BOOKFLOW_DEMO, text: "Clientul alege serviciul, meșterul și ora în câteva clicuri." },
      { name: "CRM pentru proprietar", status: "Proiect demo", visual: "bookflow", image: "/projects/bookflow-crm.webp", link: BOOKFLOW_CRM, text: "Programări, încasări și gradul de ocupare pe un singur ecran." },
      { name: "Cabinetul meșterului", status: "Proiect demo", visual: "bookflow", image: "/projects/bookflow-master.webp", link: BOOKFLOW_MASTER, text: "Programările zilei, câștigul și notificări în Telegram." },
      { name: "Bot Telegram de programări", status: "Versiune privată", visual: "beauty", text: "Programări și mementouri direct în Telegram." },
      { name: "Diagnostic de afacere", status: "Prototip", visual: "diagnostic", text: "Un chestionar arată unde afacerea pierde timp și bani." },
    ],
    openDemo: "Deschide demo",
    honestTitle: "De ce scriu „prototip”",
    honestText:
      "Nu am încă nume mari în portofoliu și nu vreau să inventez. De aceea propun o schiță gratuită pe exemplul firmei voastre: vedeți rezultatul înainte să decideți.",
    contactTitle: "Vă arăt pe un exemplu în 10 minute",
    contactText: "Scrieți-mi cu ce se ocupă firma și cum primiți acum cererile. Răspund în aceeași zi.",
    emailLabel: "Email",
    phoneLabel: "Telefon",
    telegramLabel: "Telegram",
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
  },
  ru: {
    langLabel: "RU",
    otherLang: { href: "/ro", label: "RO" },
    heroKicker: "САЙТЫ · КАЛЬКУЛЯТОРЫ · БОТЫ · АВТОМАТИЗАЦИЯ",
    heroTitle: ["Сайты и боты,", "которые приносят заявки."],
    heroText: "Покажу бесплатно, как это будет выглядеть у вас. Попробуйте прямо сейчас:",
    heroCta: "Смотреть демо",
    heroCta2: "Написать мне",
    servicesTitle: "Что я могу сделать для вашей компании",
    services: [
      { title: "Сайт с калькулятором цены", text: "Быстрый сайт для телефона. Клиент сам видит ориентировочную цену, а вы получаете заявку со всеми размерами." },
      { title: "ИИ-бот, который отвечает сразу", text: "Отвечает ночью и в выходные, задаёт уточняющие вопросы, считает цену и передаёт заявку менеджеру." },
      { title: "Онлайн-запись", text: "Клиент выбирает услугу и свободное время, получает напоминание, а администратор видит всё в Telegram." },
      { title: "Все заявки в одном месте", text: "Сайт, Instagram, WhatsApp и пропущенные звонки собираются в одну таблицу, а утром владельцу приходит отчёт." },
    ],
    demoKicker: "ЖИВОЕ ДЕМО",
    demoTitle: "Попробуйте: так это выглядело бы у вас",
    demoText: "Пять решений, которые я могу поставить на ваш сайт или в Telegram. Всё работает прямо здесь, на условных данных.",
    demos: {
      calc: { tab: "Калькулятор", title: "Калькулятор цены на сайте", text: "Выберите изделие и размеры. Справа — сообщение, которое получит менеджер в Telegram." },
      responder: { tab: "Ответчик на заявки", title: "Бот, который отвечает на заявку за минуту", text: "Для ремонта и кухонь: уточняет площадь, вариант и сроки, называет вилку цены и берёт телефон." },
      booking: { tab: "Онлайн-запись", title: "Запись без звонков", text: "Для стоматологий и автосервисов: клиент выбирает услугу и свободное время, администратор получает запись." },
      catalog: { tab: "Бот по прайсу", title: "Бот, который отвечает по вашему прайсу", text: "Боту дали каталог, прайс и условия доставки. Он отвечает только по ним и показывает источник." },
      inbox: { tab: "Автоматизация", title: "Все заявки в одной таблице", text: "Заявки из всех каналов собираются сами, а утром владелец получает короткий отчёт." },
    },
    stepsTitle: "Как работаем",
    steps: [
      { title: "Звонок на 10 минут", text: "Рассказываете, как сейчас приходят заказы и где теряется время.", tag: "10 минут" },
      { title: "Бесплатный набросок", text: "Делаю набросок на примере вашей компании. Не подойдёт — вы ничего не теряете.", tag: "1–2 дня" },
      { title: "Запуск и поддержка", text: "Ставлю всё на сайт, подключаю Telegram и дорабатываю после первых реальных заявок.", tag: "после запуска" },
    ],
    stepsCta: { title: "Начнём со звонка?", text: "Без обязательств: узнаете, что можно сделать и сколько это будет стоить.", button: "Написать в Telegram" },
    projectsTitle: "Проекты, которые я сделал",
    projectsAside: "Реальные проекты, описанные ровно такими, какие они сейчас.",
    projects: [
      { name: "Сайт барбершопа с записью", status: "Демо-проект", visual: "bookflow", image: "/projects/bookflow-site.webp", link: BOOKFLOW_DEMO, text: "Клиент выбирает услугу, мастера и время в пару кликов." },
      { name: "CRM для владельца", status: "Демо-проект", visual: "bookflow", image: "/projects/bookflow-crm.webp", link: BOOKFLOW_CRM, text: "Записи, выручка и загрузка мастеров на одном экране." },
      { name: "Кабинет мастера", status: "Демо-проект", visual: "bookflow", image: "/projects/bookflow-master.webp", link: BOOKFLOW_MASTER, text: "Записи на день, заработок и уведомления в Telegram." },
      { name: "Telegram-бот записи", status: "Частная версия", visual: "beauty", text: "Запись и напоминания прямо в Telegram." },
      { name: "Диагностика бизнеса", status: "Прототип", visual: "diagnostic", text: "Опросник показывает, где бизнес теряет время и деньги." },
    ],
    openDemo: "Открыть демо",
    honestTitle: "Почему я пишу «прототип»",
    honestText:
      "Громких имён в портфолио пока нет, и выдумывать я не хочу. Поэтому предлагаю бесплатный набросок на примере вашей компании: вы видите результат до того, как решите.",
    contactTitle: "Покажу на примере за 10 минут",
    contactText: "Напишите, чем занимается компания и как вы сейчас принимаете заявки. Отвечу в тот же день.",
    emailLabel: "Email",
    phoneLabel: "Телефон",
    telegramLabel: "Telegram",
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
  },
};
