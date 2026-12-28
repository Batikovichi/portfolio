// Market versions of the business site. Each market has its own two languages, prices and
// local references (where small businesses advertise). Links already sent to Moldovan
// clients (/ru, /ro) keep working.

export type Market = "md" | "ro" | "es";
export type PageLang = "ru" | "ro" | "en" | "es";
export type SiteId = "md-ru" | "md-ro" | "ro-en" | "ro-ro" | "es-en" | "es-es";
export type SubPage = "services" | "work" | "demo" | "prices";
export type PageId = "home" | SubPage;

export const SUBPAGES: readonly SubPage[] = ["services", "work", "demo", "prices"];
export const isSubPage = (v: string): v is SubPage => (SUBPAGES as readonly string[]).includes(v);

export const SITES: Record<SiteId, { market: Market; lang: PageLang; base: string; hreflang: string; label: string }> = {
  "md-ru": { market: "md", lang: "ru", base: "/ru", hreflang: "ru-MD", label: "RU" },
  "md-ro": { market: "md", lang: "ro", base: "/ro", hreflang: "ro-MD", label: "RO" },
  "ro-en": { market: "ro", lang: "en", base: "/romania", hreflang: "en-RO", label: "EN" },
  "ro-ro": { market: "ro", lang: "ro", base: "/romania/ro", hreflang: "ro-RO", label: "RO" },
  "es-en": { market: "es", lang: "en", base: "/spain", hreflang: "en-ES", label: "EN" },
  "es-es": { market: "es", lang: "es", base: "/spain/es", hreflang: "es-ES", label: "ES" },
};

/** The two languages of each market, default first. */
export const MARKET_SITES: Record<Market, readonly [SiteId, SiteId]> = {
  md: ["md-ru", "md-ro"],
  ro: ["ro-en", "ro-ro"],
  es: ["es-en", "es-es"],
};

export const sitePath = (site: SiteId, page: PageId = "home") => (page === "home" ? SITES[site].base : `${SITES[site].base}/${page}`);

const BY_LENGTH = (Object.keys(SITES) as SiteId[]).sort((a, b) => SITES[b].base.length - SITES[a].base.length);

/** Which market version a path belongs to, and the page inside it. Segment-aware: /romania is not /ro. */
export function siteFromPath(path: string): { site: SiteId; page: PageId } | null {
  for (const site of BY_LENGTH) {
    const base = SITES[site].base;
    if (path === base || path.startsWith(`${base}/`)) {
      const rest = path.slice(base.length).replace(/^\//, "").split(/[/?#]/)[0];
      return { site, page: rest && isSubPage(rest) ? rest : "home" };
    }
  }
  return null;
}

// Prices in euro, three plans: a plain site, a site with functions (calculator, chat and so on),
// and the bot alone, without a site.
// `monthly` applies only when there is a bot. null renders as "on request".
export type MarketPrices = { site: number | null; full: number | null; bot: number | null; monthly: number | null };
export const PRICES: Record<Market, MarketPrices> = {
  md: { site: 200, full: 230, bot: 150, monthly: 10 },
  ro: { site: 350, full: 400, bot: 260, monthly: 20 },
  es: { site: 590, full: 690, bot: 440, monthly: 20 },
};

/** "200 €", "€350", "2.500 €". Formatted by hand so server and browser always print the same string. */
export function eur(n: number | null, lang: PageLang, tbd = "___"): string {
  if (n === null) return lang === "en" ? `€${tbd}` : `${tbd} €`;
  const digits = String(n);
  const sep = lang === "en" ? "," : lang === "ru" ? " " : ".";
  const grouped = n >= 1000 ? digits.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : digits;
  return lang === "en" ? `€${grouped}` : `${grouped} €`;
}

export const contact = {
  email: "adrian.fiodorov@gmail.com",
  phone: "+37367540092",
  // WhatsApp on the same number as the phone. Main contact button on every version.
  whatsapp: "37367540092",
  telegram: "batikovichi",
};

export const waLink = (text: string) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
