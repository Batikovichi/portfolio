// The house on the home page: what can be pressed, what happens inside, and the words for it.
import type { CaseId } from "@/data/demos";
import type { PageLang } from "@/data/sites";

export type RoomId = "roof" | "attic" | "bedroom" | "bath" | "hall" | "living" | "kitchen" | "yard";
export type ThingId = "roof" | "drywall" | "wardrobe" | "plaster" | "shower" | "breakers" | "floor" | "walls" | "tiles" | "well";
export type ActId = "wash" | "paint" | "off" | "on" | "open" | "shut" | "lamp" | "wood" | "concrete" | "roll" | "pattern" | "other" | "dig" | "again";

/** Places in units of the drawing (1000 × 940): the part that is pressed and the part the camera flies into. */
export const ROOMS: { id: RoomId; box: [number, number, number, number]; shape?: string; things: ThingId[] }[] = [
  { id: "roof", box: [5, 90, 425, 245], shape: "polygon(41% 0,100% 0,100% 100%,0 100%)", things: ["roof"] },
  { id: "attic", box: [436, 104, 340, 226], shape: "polygon(0 0,57% 0,100% 100%,0 100%)", things: ["drywall"] },
  { id: "bedroom", box: [62, 352, 376, 180], things: ["wardrobe", "plaster"] },
  { id: "bath", box: [448, 352, 310, 180], things: ["shower"] },
  { id: "hall", box: [62, 548, 188, 188], things: ["breakers"] },
  { id: "living", box: [260, 548, 270, 188], things: ["floor", "walls"] },
  { id: "kitchen", box: [540, 548, 218, 188], things: ["tiles"] },
  { id: "yard", box: [812, 590, 176, 330], things: ["well"] },
];

/** The demo site each thing comes from, and its buttons. */
export const THINGS: Record<ThingId, { site: CaseId; acts: ActId[]; colours?: readonly string[] }> = {
  roof: { site: "refresh-house", acts: ["wash", "paint"], colours: ["#2c9a6c", "#a5352b", "#38668c", "#6b4a38"] },
  drywall: { site: "montare-gipscarton", acts: ["off", "on"] },
  wardrobe: { site: "belov-mebel", acts: ["open", "shut"] },
  plaster: { site: "decor-tencuieli", acts: ["lamp"] },
  shower: { site: "kosmodrom", acts: ["on", "off"] },
  breakers: { site: "dv-expert", acts: ["on", "off"] },
  floor: { site: "nicu-renovari", acts: ["wood", "concrete"] },
  walls: { site: "nicu-renovari", acts: ["roll"], colours: ["#1f6b50", "#c8643c", "#4a78a8", "#d9a92e"] },
  tiles: { site: "anatolii", acts: ["pattern", "other"] },
  well: { site: "sapam-fantani", acts: ["dig", "again"] },
};

type Thing = { name: string; title: string; what: string; how: string; acts: string[]; colours?: string[] };
export interface HouseCopy {
  title: string;
  who: string;
  how: string;
  prices: string;
  back: string;
  next: string;
  from: string;
  site: string;
  colour: string;
  rooms: Record<RoomId, string>;
  things: Record<ThingId, Thing>;
}

export const HOUSE_COPY: Record<PageLang, HouseCopy> = {
  ru: {
    title: "Дом, в котором всё нажимается",
    who: "Я Адриан, делаю сайты для мастеров.",
    how: "Нажмите на крышу, комнату или колодец и попробуйте работу сами.",
    prices: "Перейти к ценам",
    back: "Весь дом",
    next: "Дальше",
    from: "Это из демо-сайта",
    site: "Открыть сайт",
    colour: "Цвет краски",
    rooms: { roof: "Крыша", attic: "Чердак", bedroom: "Спальня", bath: "Ванная", hall: "Прихожая", living: "Гостиная", kitchen: "Кухня", yard: "Колодец" },
    things: {
      roof: { name: "Крыша", title: "Покраска крыши", what: "Сначала смывают грязь и мох, потом красят. На чистом шифере краска держится.", how: "Ведите по крыше: сначала вода, а после выбора цвета краска.", acts: ["Помыть всю", "Покрасить всю"], colours: ["Зелёный", "Красный", "Синий", "Коричневый"] },
      drywall: { name: "Гипсокартон", title: "Стена из гипсокартона", what: "За ровным листом прячутся каркас, утеплитель и трубы.", how: "Ведите по стене, и окошко покажет, что внутри.", acts: ["Снять лист", "Вернуть лист"] },
      wardrobe: { name: "Мебель", title: "Шкаф на заказ", what: "Шкаф делают точно под стену, поэтому сбоку не остаётся щелей.", how: "Нажимайте на дверцы и ящики, они открываются.", acts: ["Открыть всё", "Закрыть всё"] },
      plaster: { name: "Стена", title: "Декоративная штукатурка", what: "Рельеф видно, только когда свет падает сбоку.", how: "Ведите лампой по стене.", acts: ["Провести лампой"] },
      shower: { name: "Душ", title: "Душ без поддона", what: "Пол кладут с уклоном, и вода сама уходит в трап.", how: "Нажмите на пол в душе и полейте его.", acts: ["Включить душ", "Выключить"] },
      breakers: { name: "Щиток", title: "Электрический щиток", what: "У каждой линии свой автомат. Если что-то случилось, гаснет одна линия, а не весь дом.", how: "Щёлкайте автоматы по одному.", acts: ["Включить всё", "Выключить всё"] },
      floor: { name: "Пол", title: "Паркет или бетон", what: "Паркет кладут доска за доской. Бетон заливают от дальней стены к двери и дают ему застыть.", how: "Выберите пол и посмотрите, как его делают.", acts: ["Положить паркет", "Залить бетон"] },
      walls: { name: "Стены", title: "Покраска стен", what: "Валик ведут полосами с нахлёстом, чтобы не было видно стыков.", how: "Выберите цвет и ведите по стене.", acts: ["Покрасить всё"], colours: ["Зелёный", "Терракота", "Голубой", "Жёлтый"] },
      tiles: { name: "Плитка", title: "Узор из плитки", what: "Из одинаковых плиток можно собрать разные узоры. Всё решает, как их повернуть.", how: "Нажимайте на плитки, они поворачиваются.", acts: ["Собрать узор", "Другой узор"] },
      well: { name: "Колодец", title: "Колодец во дворе", what: "Землю выбирают, и бетонные кольца опускаются одно за другим до воды.", how: "Нажимайте на колодец. Каждое нажатие опускает кольцо.", acts: ["Копать до воды", "Начать заново"] },
    },
  },
  ro: {
    title: "Casa în care totul se apasă",
    who: "Sunt Adrian și fac site-uri pentru meșteri.",
    how: "Apăsați pe acoperiș, pe o cameră sau pe fântână și încercați singuri lucrarea.",
    prices: "Vedeți prețurile",
    back: "Toată casa",
    next: "Mai departe",
    from: "Din site-ul demo",
    site: "Deschideți site-ul",
    colour: "Culoarea vopselei",
    rooms: { roof: "Acoperiș", attic: "Pod", bedroom: "Dormitor", bath: "Baie", hall: "Hol", living: "Living", kitchen: "Bucătărie", yard: "Fântână" },
    things: {
      roof: { name: "Acoperiș", title: "Vopsirea acoperișului", what: "Mai întâi se spală murdăria și mușchiul, apoi se vopsește. Pe un acoperiș curat vopseaua ține.", how: "Treceți peste acoperiș: întâi apa, iar după ce alegeți culoarea, vopseaua.", acts: ["Spălați tot", "Vopsiți tot"], colours: ["Verde", "Roșu", "Albastru", "Maro"] },
      drywall: { name: "Gips-carton", title: "Perete din gips-carton", what: "În spatele plăcii drepte sunt structura, izolația și țevile.", how: "Treceți peste perete și vedeți ce e înăuntru.", acts: ["Scoateți placa", "Puneți placa"] },
      wardrobe: { name: "Mobilă", title: "Dulap la comandă", what: "Dulapul se face exact pe perete, așa că nu rămân goluri pe margini.", how: "Apăsați pe uși și pe sertare, se deschid.", acts: ["Deschideți tot", "Închideți tot"] },
      plaster: { name: "Perete", title: "Tencuială decorativă", what: "Relieful se vede doar când lumina vine din lateral.", how: "Plimbați lampa pe perete.", acts: ["Porniți lampa"] },
      shower: { name: "Duș", title: "Duș fără cădiță", what: "Pardoseala se face cu pantă, iar apa se scurge singură în sifon.", how: "Apăsați pe podeaua dușului și turnați apă.", acts: ["Porniți dușul", "Opriți"] },
      breakers: { name: "Tablou", title: "Tablou electric", what: "Fiecare linie are siguranța ei. Dacă apare o problemă, se stinge o linie, nu toată casa.", how: "Apăsați siguranțele una câte una.", acts: ["Porniți tot", "Opriți tot"] },
      floor: { name: "Podea", title: "Parchet sau beton", what: "Parchetul se pune scândură cu scândură. Betonul se toarnă de la peretele din fund spre ușă și se lasă la uscat.", how: "Alegeți podeaua și vedeți cum se face.", acts: ["Puneți parchet", "Turnați beton"] },
      walls: { name: "Pereți", title: "Zugrăvirea pereților", what: "Trafaletul se trage în fâșii suprapuse, ca să nu se vadă îmbinările.", how: "Alegeți culoarea și treceți peste perete.", acts: ["Vopsiți tot"], colours: ["Verde", "Teracotă", "Albastru", "Galben"] },
      tiles: { name: "Faianță", title: "Model din plăci", what: "Din aceleași plăci ies modele diferite. Contează doar cum sunt rotite.", how: "Apăsați pe plăci, se rotesc.", acts: ["Faceți modelul", "Alt model"] },
      well: { name: "Fântână", title: "Fântână în curte", what: "Pământul se scoate, iar inelele de beton coboară unul după altul până la apă.", how: "Apăsați pe fântână. Fiecare apăsare coboară un inel.", acts: ["Săpați până la apă", "De la început"] },
    },
  },
  en: {
    title: "A house where everything can be pressed",
    who: "I am Adrian and I build websites for tradespeople.",
    how: "Press the roof, a room or the well and try the work yourself.",
    prices: "Go to prices",
    back: "Whole house",
    next: "Next",
    from: "From the demo site",
    site: "Open the site",
    colour: "Paint colour",
    rooms: { roof: "Roof", attic: "Attic", bedroom: "Bedroom", bath: "Bathroom", hall: "Hall", living: "Living room", kitchen: "Kitchen", yard: "Well" },
    things: {
      roof: { name: "Roof", title: "Painting a roof", what: "Dirt and moss are washed off first, then comes the paint. It only holds on a clean roof.", how: "Move across the roof: water first, then paint once you pick a colour.", acts: ["Wash it all", "Paint it all"], colours: ["Green", "Red", "Blue", "Brown"] },
      drywall: { name: "Drywall", title: "A drywall partition", what: "Behind the smooth board there are a frame, insulation and pipes.", how: "Move along the wall to see what is inside.", acts: ["Take the board off", "Put it back"] },
      wardrobe: { name: "Furniture", title: "A fitted wardrobe", what: "The wardrobe is made to match the wall, so there are no gaps at the sides.", how: "Press the doors and drawers to open them.", acts: ["Open everything", "Close everything"] },
      plaster: { name: "Wall", title: "Decorative plaster", what: "The relief only shows when light falls from the side.", how: "Move the lamp along the wall.", acts: ["Move the lamp"] },
      shower: { name: "Shower", title: "A walk-in shower", what: "The floor is laid with a slope, so water finds the drain by itself.", how: "Press the shower floor to pour water on it.", acts: ["Turn it on", "Turn it off"] },
      breakers: { name: "Fuse box", title: "The fuse box", what: "Every line has its own breaker. If something goes wrong, one line goes off, not the whole house.", how: "Flip the breakers one by one.", acts: ["Switch all on", "Switch all off"] },
      floor: { name: "Floor", title: "Parquet or concrete", what: "Parquet goes down board by board. Concrete is poured from the far wall towards the door and left to set.", how: "Pick a floor and see how it is made.", acts: ["Lay parquet", "Pour concrete"] },
      walls: { name: "Walls", title: "Painting the walls", what: "The roller goes in overlapping strips, so that no joints show.", how: "Pick a colour and move along the wall.", acts: ["Paint it all"], colours: ["Green", "Terracotta", "Blue", "Yellow"] },
      tiles: { name: "Tiles", title: "A tile pattern", what: "The same tiles can make different patterns. It all depends on how you turn them.", how: "Press the tiles to turn them.", acts: ["Make a pattern", "Another pattern"] },
      well: { name: "Well", title: "A well in the yard", what: "The soil is dug out and concrete rings go down one after another until there is water.", how: "Press the well. Each press lowers a ring.", acts: ["Dig to the water", "Start again"] },
    },
  },
  es: {
    title: "Una casa donde todo se puede pulsar",
    who: "Soy Adrian y hago webs para profesionales.",
    how: "Pulsa el tejado, una habitación o el pozo y prueba el trabajo tú mismo.",
    prices: "Ir a los precios",
    back: "Toda la casa",
    next: "Siguiente",
    from: "De la web demo",
    site: "Abrir la web",
    colour: "Color de la pintura",
    rooms: { roof: "Tejado", attic: "Desván", bedroom: "Dormitorio", bath: "Baño", hall: "Entrada", living: "Salón", kitchen: "Cocina", yard: "Pozo" },
    things: {
      roof: { name: "Tejado", title: "Pintar el tejado", what: "Primero se quitan la suciedad y el musgo, después se pinta. La pintura solo agarra en un tejado limpio.", how: "Pasa por el tejado: primero agua y, al elegir color, pintura.", acts: ["Lavarlo todo", "Pintarlo todo"], colours: ["Verde", "Rojo", "Azul", "Marrón"] },
      drywall: { name: "Pladur", title: "Pared de pladur", what: "Detrás de la placa lisa hay estructura, aislamiento y tuberías.", how: "Pasa por la pared y mira lo que hay dentro.", acts: ["Quitar la placa", "Poner la placa"] },
      wardrobe: { name: "Muebles", title: "Armario a medida", what: "El armario se hace justo para la pared, así no quedan huecos a los lados.", how: "Pulsa las puertas y los cajones para abrirlos.", acts: ["Abrir todo", "Cerrar todo"] },
      plaster: { name: "Pared", title: "Estuco decorativo", what: "El relieve solo se ve cuando la luz llega de lado.", how: "Mueve la lámpara por la pared.", acts: ["Mover la lámpara"] },
      shower: { name: "Ducha", title: "Ducha a ras de suelo", what: "El suelo se coloca con pendiente y el agua se va sola al desagüe.", how: "Pulsa el suelo de la ducha y échale agua.", acts: ["Abrir la ducha", "Cerrar"] },
      breakers: { name: "Cuadro", title: "Cuadro eléctrico", what: "Cada línea tiene su interruptor. Si algo falla, se apaga una línea y no toda la casa.", how: "Pulsa los interruptores uno a uno.", acts: ["Encender todo", "Apagar todo"] },
      floor: { name: "Suelo", title: "Parquet u hormigón", what: "El parquet se coloca tabla a tabla. El hormigón se vierte desde la pared del fondo hacia la puerta y se deja secar.", how: "Elige el suelo y mira cómo se hace.", acts: ["Poner parquet", "Verter hormigón"] },
      walls: { name: "Paredes", title: "Pintar las paredes", what: "El rodillo se pasa en franjas que se solapan, para que no se vean las uniones.", how: "Elige un color y pasa por la pared.", acts: ["Pintarlo todo"], colours: ["Verde", "Terracota", "Azul", "Amarillo"] },
      tiles: { name: "Azulejos", title: "Dibujo de azulejos", what: "Con los mismos azulejos salen dibujos distintos. Todo depende de cómo los gires.", how: "Pulsa los azulejos para girarlos.", acts: ["Formar el dibujo", "Otro dibujo"] },
      well: { name: "Pozo", title: "Un pozo en el patio", what: "Se saca la tierra y los anillos de hormigón bajan uno tras otro hasta el agua.", how: "Pulsa el pozo. Cada toque baja un anillo.", acts: ["Cavar hasta el agua", "Empezar de nuevo"] },
    },
  },
};
