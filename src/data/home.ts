// Words for the home page's live sketch and for the separate demo page.
import type { PageLang } from "@/data/sites";

export const TRADES = ["roof", "furniture", "tiles", "rooms", "electric"] as const;
export type TradeId = (typeof TRADES)[number];
type Trade = { name: string; headline: string; services: [string, string, string]; lead: string };

export interface HomeCopy {
  title: string;
  text: string;
  nameLabel: string;
  tradeLabel: string;
  yourName: string;
  siteButton: string;
  sketch: string;
  leadTitle: string;
  leadNote: string;
  cta: string;
  wa: (name: string, trade: string) => string;
  trades: Record<TradeId, Trade>;
  demo: { title: string; text: string; link: string; metaTitle: string; metaText: string };
  /** The clip about the bot. Its people and prices are an example, so no wording here may suggest a real client. */
  bot: { title: string; text: string; note: string; play: string; cta: string; wa: string; link: string };
}

export const HOME_COPY: Record<PageLang, HomeCopy> = {
  ru: {
    title: "Впишите название и посмотрите свой сайт",
    text: "Я Адриан, делаю сайты для мастеров и небольших компаний. Клиент видит ваши работы и пишет вам в WhatsApp.",
    nameLabel: "Как называется ваше дело?",
    tradeLabel: "Чем занимаетесь?",
    yourName: "Ваше название",
    siteButton: "Написать в WhatsApp",
    sketch: "Это быстрый набросок. Настоящий сайт делаю с вашими фото и ценами.",
    leadTitle: "Новая заявка с сайта",
    leadNote: "Пример сообщения",
    cta: "Хочу такой сайт",
    wa: (n, t) => `Здравствуйте, Адриан! Хочу сайт${n ? ` для «${n}»` : ""}. Чем занимаемся: ${t}.`,
    trades: {
      roof: { name: "Крыши", headline: "Крыша, которая не течёт", services: ["Новая кровля", "Ремонт крыши", "Водостоки"], lead: "Здравствуйте! Нужно перекрыть крышу дома. Когда сможете посмотреть?" },
      furniture: { name: "Мебель", headline: "Мебель точно по вашей стене", services: ["Кухни", "Шкафы", "Прихожие"], lead: "Здравствуйте! Нужен шкаф в нишу, 2,4 метра. Фото прикладываю." },
      tiles: { name: "Плитка", headline: "Плитка ровно, до последнего шва", services: ["Ванные", "Кухонные фартуки", "Полы"], lead: "Здравствуйте! Хочу обновить ванную, 6 м². Плитка уже куплена." },
      rooms: { name: "Ремонт", headline: "Ремонт комнаты под ключ", services: ["Стены и потолки", "Полы", "Покраска"], lead: "Здравствуйте! Нужен ремонт двух комнат. Можно узнать цену?" },
      electric: { name: "Электрика", headline: "Свет там, где он нужен", services: ["Проводка", "Щиты", "Розетки и свет"], lead: "Здравствуйте! Нужно заменить проводку в квартире, две комнаты." },
    },
    demo: { title: "Демо-сайты, которые можно потрогать", text: "Помойте крышу, откройте шкаф, включите щит. Семнадцать сайтов для разных мастеров собраны на отдельной странице.", link: "Открыть все демо", metaTitle: "Демо: сайты, которые можно потрогать", metaText: "Семнадцать демо-сайтов для мастеров: крыши, ремонт, мебель, плитка, электрика, колодцы. Откройте и попробуйте." },
    bot: { title: "Бот отвечает, пока вы работаете", text: "Клиент спросил цену вечером. Бот сразу считает её по вашему прайсу, уточняет детали и присылает вам готовую заявку. Сложный вопрос передаёт вам.", note: "Начинаем с сайта или Telegram, другие каналы подключаем отдельно. Имена и цены в ролике для примера.", play: "Смотреть со звуком", cta: "Хочу такого бота", wa: "Здравствуйте, Адриан! Хочу такого бота, как в ролике.", link: "Зачем нужен бот" },
  },
  ro: {
    title: "Scrieți numele și vedeți site-ul vostru",
    text: "Sunt Adrian și fac site-uri pentru meșteri și firme mici. Clientul vă vede lucrările și vă scrie pe WhatsApp.",
    nameLabel: "Cum se numește firma?",
    tradeLabel: "Cu ce vă ocupați?",
    yourName: "Numele vostru",
    siteButton: "Scrieți pe WhatsApp",
    sketch: "E o schiță rapidă. Site-ul adevărat îl fac cu pozele și prețurile voastre.",
    leadTitle: "Cerere nouă de pe site",
    leadNote: "Exemplu de mesaj",
    cta: "Vreau un site așa",
    wa: (n, t) => `Bună ziua, Adrian! Vreau un site${n ? ` pentru „${n}”` : ""}. Domeniul: ${t}.`,
    trades: {
      roof: { name: "Acoperișuri", headline: "Un acoperiș care nu curge", services: ["Acoperiș nou", "Reparații", "Jgheaburi"], lead: "Bună ziua! Vreau să schimb acoperișul casei. Când puteți veni să vedeți?" },
      furniture: { name: "Mobilă", headline: "Mobilă exact pe peretele vostru", services: ["Bucătării", "Dulapuri", "Holuri"], lead: "Bună ziua! Am nevoie de un dulap în nișă, 2,4 metri. Atașez o poză." },
      tiles: { name: "Gresie, faianță", headline: "Faianță dreaptă până la ultimul rost", services: ["Băi", "Bucătării", "Pardoseli"], lead: "Bună ziua! Vreau să refac baia, 6 m². Faianța e deja cumpărată." },
      rooms: { name: "Renovări", headline: "Camera voastră, renovată la cheie", services: ["Pereți și tavane", "Pardoseli", "Zugrăveli"], lead: "Bună ziua! Vreau să renovez două camere. Îmi puteți spune prețul?" },
      electric: { name: "Electrică", headline: "Lumină acolo unde trebuie", services: ["Cablaj", "Tablouri", "Prize și lumini"], lead: "Bună ziua! Vreau să schimb cablajul în apartament, două camere." },
    },
    demo: { title: "Site-uri demo pe care le puteți încerca", text: "Spălați acoperișul, deschideți dulapul, porniți tabloul. Șaptesprezece site-uri pentru meserii diferite, pe o pagină separată.", link: "Deschideți toate demo-urile", metaTitle: "Demo: site-uri pe care le puteți încerca", metaText: "Șaptesprezece site-uri demo pentru meșteri: acoperișuri, renovări, mobilă, faianță, electrică, fântâni." },
    bot: { title: "Botul răspunde cât timp lucrați", text: "Clientul întreabă seara cât costă. Botul calculează imediat după prețurile voastre, întreabă detaliile și vă trimite cererea gata. Întrebările grele vi le lasă vouă.", note: "Începem cu site-ul sau Telegram, celelalte canale se conectează separat. Numele și prețurile din video sunt un exemplu.", play: "Vedeți cu sunet", cta: "Vreau un bot așa", wa: "Bună ziua, Adrian! Am văzut video-ul și vreau un bot așa pentru afacerea mea.", link: "La ce ajută un bot" },
  },
  en: {
    title: "Type your name and see your website",
    text: "I am Adrian and I build websites for tradespeople and small companies. Customers see your work and message you on WhatsApp.",
    nameLabel: "What is your business called?",
    tradeLabel: "What do you do?",
    yourName: "Your business",
    siteButton: "Message on WhatsApp",
    sketch: "This is a quick sketch. The real site is built with your photos and prices.",
    leadTitle: "New enquiry from your site",
    leadNote: "Example message",
    cta: "I want a site like this",
    wa: (n, t) => `Hello Adrian! I want a website${n ? ` for "${n}"` : ""}. What we do: ${t}.`,
    trades: {
      roof: { name: "Roofing", headline: "A roof that keeps the rain out", services: ["New roofs", "Repairs", "Gutters"], lead: "Hello! I need a new roof on my house. When could you take a look?" },
      furniture: { name: "Furniture", headline: "Furniture made to fit your wall", services: ["Kitchens", "Wardrobes", "Hallways"], lead: "Hello! I need a wardrobe for an alcove, 2.4 metres. Photo attached." },
      tiles: { name: "Tiling", headline: "Straight tiles, down to the last joint", services: ["Bathrooms", "Kitchens", "Floors"], lead: "Hello! I want to redo my bathroom, 6 m². I already have the tiles." },
      rooms: { name: "Renovation", headline: "Your room, renovated start to finish", services: ["Walls and ceilings", "Floors", "Painting"], lead: "Hello! I want two rooms renovated. Could you give me a price?" },
      electric: { name: "Electrical", headline: "Light exactly where you need it", services: ["Wiring", "Fuse boxes", "Sockets and lights"], lead: "Hello! I need a two-room flat rewired." },
    },
    demo: { title: "Demo sites you can play with", text: "Wash a roof, open a wardrobe, switch on a fuse box. Seventeen sites for different trades, on a page of their own.", link: "Open all demos", metaTitle: "Demos: websites you can play with", metaText: "Seventeen demo websites for tradespeople: roofs, renovation, furniture, tiling, electrical work and wells." },
    bot: { title: "The bot replies while you work", text: "A customer asks for a price in the evening. The bot works it out from your price list right away, asks for the details and sends you a finished enquiry. Tricky questions go to you.", note: "We start with your website or Telegram, other channels are connected separately. Names and prices in the video are an example.", play: "Watch with sound", cta: "I want a bot like this", wa: "Hello Adrian! I watched the video and want a bot like this for my business.", link: "What a bot does" },
  },
  es: {
    title: "Escribe tu nombre y mira tu web",
    text: "Soy Adrian y hago webs para profesionales y pequeñas empresas. El cliente ve tus trabajos y te escribe por WhatsApp.",
    nameLabel: "¿Cómo se llama tu negocio?",
    tradeLabel: "¿A qué te dedicas?",
    yourName: "Tu negocio",
    siteButton: "Escribir por WhatsApp",
    sketch: "Es un boceto rápido. La web real la hago con tus fotos y tus precios.",
    leadTitle: "Nueva solicitud desde tu web",
    leadNote: "Mensaje de ejemplo",
    cta: "Quiero una web así",
    wa: (n, t) => `¡Hola, Adrian! Quiero una web${n ? ` para «${n}»` : ""}. A qué nos dedicamos: ${t}.`,
    trades: {
      roof: { name: "Tejados", headline: "Un tejado sin goteras", services: ["Tejados nuevos", "Reparaciones", "Canalones"], lead: "¡Hola! Necesito cambiar el tejado de casa. ¿Cuándo podríais venir a verlo?" },
      furniture: { name: "Muebles", headline: "Muebles a la medida de tu pared", services: ["Cocinas", "Armarios", "Recibidores"], lead: "¡Hola! Necesito un armario empotrado de 2,4 metros. Adjunto una foto." },
      tiles: { name: "Azulejos", headline: "Azulejos rectos hasta la última junta", services: ["Baños", "Cocinas", "Suelos"], lead: "¡Hola! Quiero reformar el baño, 6 m². Ya tengo los azulejos." },
      rooms: { name: "Reformas", headline: "Tu habitación, reformada de principio a fin", services: ["Paredes y techos", "Suelos", "Pintura"], lead: "¡Hola! Quiero reformar dos habitaciones. ¿Me dais un precio?" },
      electric: { name: "Electricidad", headline: "Luz justo donde la necesitas", services: ["Cableado", "Cuadros", "Enchufes y luces"], lead: "¡Hola! Necesito renovar el cableado de un piso de dos habitaciones." },
    },
    demo: { title: "Webs demo que puedes probar", text: "Lava un tejado, abre un armario, enciende un cuadro eléctrico. Diecisiete webs para distintos oficios, en una página aparte.", link: "Abrir todas las demos", metaTitle: "Demos: webs que puedes probar", metaText: "Diecisiete webs demo para profesionales: tejados, reformas, muebles, azulejos, electricidad y pozos." },
    bot: { title: "El bot responde mientras trabajas", text: "Un cliente pregunta el precio por la noche. El bot lo calcula al momento con tu tarifa, pide los detalles y te envía la solicitud lista. Lo difícil te lo pasa a ti.", note: "Empezamos por tu web o Telegram, los demás canales se conectan aparte. Los nombres y precios del vídeo son un ejemplo.", play: "Ver con sonido", cta: "Quiero un bot así", wa: "¡Hola, Adrian! He visto el vídeo y quiero un bot así para mi negocio.", link: "Para qué sirve un bot" },
  },
};
