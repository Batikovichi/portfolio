// Demo sites and everything the pages say about them.
// Each one was built from a tradesperson's public listing and photos. They are demos, not client work.

export type CaseCat = "interior" | "furniture" | "outside";

/** Order matters: the first nine are the scenes of the film on the home page, from the roof down. */
export const CASES = [
  { id: "refresh-house", url: "https://refresh-house-site.vercel.app", cat: "outside" },
  { id: "nicu-renovari", url: "https://nicu-renovari-constanta-site.vercel.app", cat: "interior" },
  { id: "belov-mebel", url: "https://belov-mebel-site.vercel.app", cat: "furniture" },
  { id: "montare-gipscarton", url: "https://montare-gipscarton-site.vercel.app", cat: "interior" },
  { id: "dv-expert", url: "https://dv-expert-site.vercel.app", cat: "interior" },
  { id: "decor-tencuieli", url: "https://decor-tencuieli-site.vercel.app", cat: "interior" },
  { id: "anatolii", url: "https://anatolii-site.vercel.app", cat: "interior" },
  { id: "kosmodrom", url: "https://kosmodrom-site.vercel.app", cat: "interior" },
  { id: "sapam-fantani", url: "https://sapam-fantani-site.vercel.app", cat: "outside" },
  { id: "agentconstruct", url: "https://agentconstruct-site.vercel.app", cat: "outside" },
  { id: "vali-mobila", url: "https://vali-mobila-site.vercel.app", cat: "furniture" },
  { id: "potolki-ungheni", url: "https://potolki-ungheni-site.vercel.app", cat: "interior" },
  { id: "piatra-grecia", url: "https://piatra-grecia-site.vercel.app", cat: "outside" },
  { id: "adrian-mihai", url: "https://adrian-mihai-site.vercel.app", cat: "outside" },
  { id: "finisaje-pitesti", url: "https://finisaje-761714662-site.vercel.app", cat: "interior" },
  { id: "renovari-timisoara", url: "https://renovari-771794786-site.vercel.app", cat: "interior" },
  { id: "gringo-construct", url: "https://gringo-construct-site.vercel.app", cat: "interior" },
] as const satisfies readonly { id: string; url: string; cat: CaseCat }[];

export type CaseId = (typeof CASES)[number]["id"];
export const FILM = CASES.slice(0, 9);
export const REST = CASES.slice(9);
/** Screenshots of the live pages, 1280×800, phone numbers hidden. */
export const caseImage = (id: CaseId) => `/projects/demos/${id}.webp`;

type FilmId = "nicu-renovari" | "belov-mebel" | "montare-gipscarton" | "dv-expert" | "decor-tencuieli" | "anatolii" | "kosmodrom" | "sapam-fantani";

export interface DemoCopy {
  film: {
    open: string;
    skip: string;
    scenes: string;
    captions: Record<FilmId, { title: string; text: string }>;
    finalTitle: string;
    finalText: string;
    cta: string;
    cta2: string;
  };
  viewer: { want: string; next: string; close: string; tab: string; wa: (name: string) => string };
  caseItems: Record<CaseId, { niche: string; text: string }>;
}

const ru: DemoCopy = {
  film: {
    open: "Открыть этот сайт",
    skip: "Сразу к ценам",
    scenes: "Сайты по порядку",
    captions: {
      "nicu-renovari": { title: "Стены красят пальцем", text: "Сайт отделочника. Клиент примеряет цвет и пол, а потом считает работу для своей комнаты." },
      "belov-mebel": { title: "Шкаф открывается", text: "Сайт мебельщика. До заказа можно заглянуть за каждую дверцу и выдвинуть ящики." },
      "montare-gipscarton": { title: "Видно, что внутри стены", text: "Сайт монтажника гипсокартона. Клиент смотрит за лист и понимает, за что платит." },
      "dv-expert": { title: "Щит включают сами", text: "Сайт электрика. Линия за линией загорается настоящий щит, где всё подписано." },
      "decor-tencuieli": { title: "По стене ведут лампой", text: "Сайт мастера по декоративной штукатурке. Рельеф меняется под светом, как вживую." },
      anatolii: { title: "Узор собирают по плитке", text: "Сайт плиточника. Клиент крутит плитки, подбирает рисунок и цвет и отправляет его мастеру." },
      kosmodrom: { title: "Вода сама находит трап", text: "Сайт мастера по ванным. Полейте пол и увидите, зачем нужен правильный уклон." },
      "sapam-fantani": { title: "Копают, пока не пойдёт вода", text: "Сайт бригады, которая роет колодцы. Кольцо за кольцом, до самой воды." },
    },
    finalTitle: "Следующий сайт ваш",
    finalText: "Напишите, чем занимаетесь. Я придумаю, что ваш клиент сможет потрогать, и бесплатно покажу первый экран.",
    cta: "Написать в WhatsApp",
    cta2: "Смотреть цены",
  },
  viewer: { want: "Хочу такой", next: "Следующий сайт", close: "Закрыть", tab: "Открыть в новой вкладке", wa: (n) => `Здравствуйте, Адриан! Хочу похожий сайт: ${n}.` },
  caseItems: {
    "refresh-house": { niche: "Мойка и покраска крыш, Кишинёв", text: "Грязный шифер моют струёй, потом красят в любой цвет." },
    "nicu-renovari": { niche: "Отделка комнат, Констанца", text: "Валик красит стены, паркет ложится доска за доской." },
    "belov-mebel": { niche: "Мебель на заказ, Кишинёв", text: "Дверцы и ящики настоящего шкафа открываются." },
    "montare-gipscarton": { niche: "Гипсокартон, Кишинёв", text: "Окошко ездит по стене и показывает каркас и трубу за листом." },
    "dv-expert": { niche: "Электрик, Кишинёв", text: "Автоматы щёлкают, и щит загорается по частям." },
    "decor-tencuieli": { niche: "Декоративная штукатурка, Кишинёв", text: "Лампа идёт за пальцем, и рельеф стены оживает." },
    anatolii: { niche: "Плиточник, Кишинёв", text: "Плитки поворачиваются, из них собирается узор." },
    kosmodrom: { niche: "Ванные и душевые, Кишинёв", text: "Вода течёт по полу душа и уходит в трап." },
    "sapam-fantani": { niche: "Колодцы и канализация, Молдова", text: "Кольца уходят в землю, пока не появится вода." },
    agentconstruct: { niche: "Ангары и промышленные полы, Кишинёв", text: "Ангар строится по размерам, которые вы задали ползунками." },
    "vali-mobila": { niche: "Мебель на заказ, Тимишоара", text: "Набросок шкафа превращается в готовую мебель." },
    "potolki-ungheni": { niche: "Натяжные потолки, Унгены", text: "Свет в потолке включается выключателем на экране." },
    "piatra-grecia": { niche: "Натуральный камень, Сучава", text: "Камень проходит путь от карьера до двора." },
    "adrian-mihai": { niche: "Ремонт домов, Брашов", text: "На нарисованном доме отмечают, что нужно сделать внутри и снаружи." },
    "finisaje-pitesti": { niche: "Внутренняя отделка, Питешты", text: "Комната собирается слой за слоем: каркас, шпаклёвка, краска, пол." },
    "renovari-timisoara": { niche: "Маляр, Тимишоара", text: "Комнату красят ещё до звонка и отправляют результат мастеру." },
    "gringo-construct": { niche: "Плитка и террасы, Бельцы", text: "Одна и та же стена до и после работы мастера." },
  },
};

const ro: DemoCopy = {
  film: {
    open: "Deschide site-ul",
    skip: "Direct la prețuri",
    scenes: "Site-urile pe rând",
    captions: {
      "nicu-renovari": { title: "Pereții se vopsesc cu degetul", text: "Site de zugrav. Clientul încearcă o culoare și un parchet, apoi calculează manopera pentru camera lui." },
      "belov-mebel": { title: "Dulapul se deschide", text: "Site de mobilă la comandă. Clientul se uită după fiecare ușă și trage sertarele înainte să comande." },
      "montare-gipscarton": { title: "Se vede ce e în perete", text: "Site de montator de rigips. Clientul se uită în spatele plăcii și înțelege pentru ce plătește." },
      "dv-expert": { title: "Tabloul îl pornește clientul", text: "Site de electrician. Linie cu linie se aprinde un tablou adevărat, în care totul e notat." },
      "decor-tencuieli": { title: "Lampa trece pe perete", text: "Site de tencuieli decorative. Relieful se schimbă sub lumină, ca în realitate." },
      anatolii: { title: "Modelul se face din plăci", text: "Site de faianțar. Clientul rotește plăcile, alege modelul și culoarea și le trimite meșterului." },
      kosmodrom: { title: "Apa găsește singură scurgerea", text: "Site de meșter pentru băi. Turnați apă pe podea și vedeți la ce ajută panta corectă." },
      "sapam-fantani": { title: "Se sapă până dă de apă", text: "Site pentru o echipă care sapă fântâni. Inel după inel, până la apă." },
    },
    finalTitle: "Următorul site e al vostru",
    finalText: "Scrieți-mi cu ce vă ocupați. Găsesc ce ar putea încerca clientul vostru cu mâna lui și vă arăt gratuit primul ecran.",
    cta: "Scrieți-mi pe WhatsApp",
    cta2: "Vedeți prețurile",
  },
  viewer: { want: "Vreau așa ceva", next: "Următorul site", close: "Închide", tab: "Deschide într-o filă nouă", wa: (n) => `Bună ziua, Adrian! Vreau un site asemănător: ${n}.` },
  caseItems: {
    "refresh-house": { niche: "Spălare și vopsire acoperișuri, Chișinău", text: "Ardezia murdară se spală cu jet, apoi se vopsește în orice culoare." },
    "nicu-renovari": { niche: "Renovări de camere, Constanța", text: "Trafaletul vopsește pereții, parchetul se așază scândură cu scândură." },
    "belov-mebel": { niche: "Mobilă la comandă, Chișinău", text: "Ușile și sertarele unui dulap adevărat se deschid." },
    "montare-gipscarton": { niche: "Gips-carton, Chișinău", text: "O fereastră trece pe perete și arată carcasa și țeava din spate." },
    "dv-expert": { niche: "Electrician, Chișinău", text: "Siguranțele se ridică pe rând și tabloul se aprinde bucată cu bucată." },
    "decor-tencuieli": { niche: "Tencuieli decorative, Chișinău", text: "Lampa merge după deget și relieful peretelui prinde viață." },
    anatolii: { niche: "Faianțar, Chișinău", text: "Plăcile se rotesc și din ele se face un model." },
    kosmodrom: { niche: "Băi și dușuri, Chișinău", text: "Apa curge pe podeaua dușului și intră în scurgere." },
    "sapam-fantani": { niche: "Fântâni și canalizare, Moldova", text: "Inelele coboară în pământ până apare apa." },
    agentconstruct: { niche: "Hale și pardoseli industriale, Chișinău", text: "Hala se ridică după dimensiunile alese de client." },
    "vali-mobila": { niche: "Mobilă la comandă, Timișoara", text: "Schița dulapului devine mobilă gata." },
    "potolki-ungheni": { niche: "Tavane extensibile, Ungheni", text: "Lumina din tavan se aprinde de la un întrerupător de pe ecran." },
    "piatra-grecia": { niche: "Piatră naturală, Suceava", text: "Piatra face drumul de la carieră până în curte." },
    "adrian-mihai": { niche: "Renovări de case, Brașov", text: "Pe casa desenată clientul bifează ce are de făcut, înăuntru și afară." },
    "finisaje-pitesti": { niche: "Finisaje interioare, Pitești", text: "Camera se face strat cu strat: carcasă, glet, vopsea, podea." },
    "renovari-timisoara": { niche: "Zugrav, Timișoara", text: "Clientul vopsește camera înainte să sune și trimite rezultatul." },
    "gringo-construct": { niche: "Teracotă, băi și terase, Bălți", text: "Același perete înainte și după lucrare." },
  },
};

const en: DemoCopy = {
  film: {
    open: "Open this site",
    skip: "Skip to prices",
    scenes: "Sites in order",
    captions: {
      "nicu-renovari": { title: "Paint the walls with a finger", text: "A decorator's site. Customers try a colour and a floor, then work out the price for their own room." },
      "belov-mebel": { title: "The wardrobe opens", text: "A furniture maker's site. Look behind every door and pull out the drawers before you order." },
      "montare-gipscarton": { title: "See what is inside the wall", text: "A drywall fitter's site. Customers look behind the board and see what they are paying for." },
      "dv-expert": { title: "Switch the panel on yourself", text: "An electrician's site. A real, fully labelled panel lights up circuit by circuit." },
      "decor-tencuieli": { title: "Run a lamp along the plaster", text: "A decorative plasterer's site. The texture changes under the light, as it does in the room." },
      anatolii: { title: "Turn the tiles into a pattern", text: "A tiler's site. Customers turn the tiles, pick a pattern and colours, and send them over." },
      kosmodrom: { title: "The water finds the drain", text: "A bathroom fitter's site. Pour water on the floor and see what the right slope does." },
      "sapam-fantani": { title: "Dig until there is water", text: "A site for a well-digging crew. Ring after ring, down to the water." },
    },
    finalTitle: "The next site is yours",
    finalText: "Tell me what you do. I will work out what your customers could try with their own hands and show you the first screen for free.",
    cta: "Message me on WhatsApp",
    cta2: "See prices",
  },
  viewer: { want: "I want one like this", next: "Next site", close: "Close", tab: "Open in a new tab", wa: (n) => `Hi Adrian, I'd like a similar website: ${n}.` },
  caseItems: {
    "refresh-house": { niche: "Roof cleaning and painting, Chișinău", text: "A dirty roof is jet-washed, then painted any colour." },
    "nicu-renovari": { niche: "Decorating, Constanța", text: "A roller paints the walls, the floor goes down board by board." },
    "belov-mebel": { niche: "Fitted furniture, Chișinău", text: "The doors and drawers of a real wardrobe open." },
    "montare-gipscarton": { niche: "Drywall, Chișinău", text: "A window slides along the wall and shows the frame and pipe behind it." },
    "dv-expert": { niche: "Electrician, Chișinău", text: "Breakers flip one by one and the panel lights up in parts." },
    "decor-tencuieli": { niche: "Decorative plaster, Chișinău", text: "A lamp follows your finger and the texture comes to life." },
    anatolii: { niche: "Tiler, Chișinău", text: "Tiles turn and settle into a pattern." },
    kosmodrom: { niche: "Bathrooms and showers, Chișinău", text: "Water runs across the shower floor and into the drain." },
    "sapam-fantani": { niche: "Wells and drainage, Moldova", text: "Concrete rings go down until water appears." },
    agentconstruct: { niche: "Steel halls and industrial floors, Chișinău", text: "The hall is built to the size you set with the sliders." },
    "vali-mobila": { niche: "Custom furniture, Timișoara", text: "A sketch of a wardrobe turns into finished furniture." },
    "potolki-ungheni": { niche: "Stretch ceilings, Ungheni", text: "A switch on the screen turns on the ceiling lights." },
    "piatra-grecia": { niche: "Natural stone, Suceava", text: "Stone travels from the quarry to the yard." },
    "adrian-mihai": { niche: "House renovation, Brașov", text: "Customers mark the work they need on a drawn house, inside and out." },
    "finisaje-pitesti": { niche: "Interior finishing, Pitești", text: "A room comes together layer by layer: frame, filler, paint, floor." },
    "renovari-timisoara": { niche: "Painter, Timișoara", text: "Customers paint the room before they call and send the result." },
    "gringo-construct": { niche: "Tiling and terraces, Bălți", text: "The same wall before and after the job." },
  },
};

const es: DemoCopy = {
  film: {
    open: "Abrir esta web",
    skip: "Ir a los precios",
    scenes: "Las webs en orden",
    captions: {
      "nicu-renovari": { title: "Las paredes se pintan con el dedo", text: "Web de un pintor. El cliente prueba un color y un suelo y luego calcula el trabajo para su habitación." },
      "belov-mebel": { title: "El armario se abre", text: "Web de muebles a medida. Se mira detrás de cada puerta y se sacan los cajones antes de encargar." },
      "montare-gipscarton": { title: "Se ve lo que hay en la pared", text: "Web de un montador de pladur. El cliente mira detrás de la placa y entiende por qué paga." },
      "dv-expert": { title: "El cuadro lo enciende el cliente", text: "Web de un electricista. Línea a línea se ilumina un cuadro real con todo rotulado." },
      "decor-tencuieli": { title: "Una lámpara recorre la pared", text: "Web de revestimientos decorativos. El relieve cambia con la luz, como en persona." },
      anatolii: { title: "El dibujo se arma con azulejos", text: "Web de un alicatador. El cliente gira las piezas, elige dibujo y colores y se los envía." },
      kosmodrom: { title: "El agua encuentra el desagüe", text: "Web de un especialista en baños. Echa agua al suelo y verás para qué sirve una buena pendiente." },
      "sapam-fantani": { title: "Se cava hasta que sale agua", text: "Web para un equipo que hace pozos. Anillo tras anillo, hasta llegar al agua." },
    },
    finalTitle: "La próxima web es la tuya",
    finalText: "Cuéntame a qué te dedicas. Pensaré qué puede probar tu cliente con sus propias manos y te enseñaré gratis la primera pantalla.",
    cta: "Escríbeme por WhatsApp",
    cta2: "Ver precios",
  },
  viewer: { want: "Quiero una así", next: "Siguiente web", close: "Cerrar", tab: "Abrir en otra pestaña", wa: (n) => `Hola Adrian, quiero una web parecida: ${n}.` },
  caseItems: {
    "refresh-house": { niche: "Limpieza y pintura de tejados, Chisináu", text: "El tejado sucio se lava a presión y luego se pinta de cualquier color." },
    "nicu-renovari": { niche: "Reformas de habitaciones, Constanza", text: "El rodillo pinta las paredes y el parqué se coloca tabla a tabla." },
    "belov-mebel": { niche: "Muebles a medida, Chisináu", text: "Se abren las puertas y los cajones de un armario real." },
    "montare-gipscarton": { niche: "Pladur, Chisináu", text: "Una ventana recorre la pared y enseña la estructura y la tubería." },
    "dv-expert": { niche: "Electricista, Chisináu", text: "Los automáticos suben uno a uno y el cuadro se ilumina por partes." },
    "decor-tencuieli": { niche: "Revestimientos decorativos, Chisináu", text: "La lámpara sigue al dedo y el relieve cobra vida." },
    anatolii: { niche: "Alicatador, Chisináu", text: "Los azulejos giran y forman un dibujo." },
    kosmodrom: { niche: "Baños y duchas, Chisináu", text: "El agua corre por el suelo de la ducha hasta el desagüe." },
    "sapam-fantani": { niche: "Pozos y saneamiento, Moldavia", text: "Los anillos bajan hasta que aparece el agua." },
    agentconstruct: { niche: "Naves y suelos industriales, Chisináu", text: "La nave se levanta con las medidas que elige el cliente." },
    "vali-mobila": { niche: "Muebles a medida, Timișoara", text: "El boceto del armario se convierte en un mueble terminado." },
    "potolki-ungheni": { niche: "Techos tensados, Ungheni", text: "La luz del techo se enciende con un interruptor en la pantalla." },
    "piatra-grecia": { niche: "Piedra natural, Suceava", text: "La piedra viaja de la cantera al patio." },
    "adrian-mihai": { niche: "Reforma de casas, Brașov", text: "En una casa dibujada se marca qué hay que hacer dentro y fuera." },
    "finisaje-pitesti": { niche: "Acabados interiores, Pitești", text: "La habitación se hace capa a capa: estructura, masilla, pintura y suelo." },
    "renovari-timisoara": { niche: "Pintor, Timișoara", text: "El cliente pinta la habitación antes de llamar y envía el resultado." },
    "gringo-construct": { niche: "Alicatado y terrazas, Bălți", text: "La misma pared antes y después del trabajo." },
  },
};

export const DEMO_COPY = { ru, ro, en, es };
