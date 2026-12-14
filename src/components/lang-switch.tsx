import Link from "next/link";
import { MARKET_SITES, SITES, sitePath, type PageId, type PageLang, type SiteId } from "@/data/sites";

function FlagRu() {
  return (
    <svg viewBox="0 0 9 6" width="21" height="14" aria-hidden="true">
      <rect width="9" height="2" fill="#fff" />
      <rect y="2" width="9" height="2" fill="#0039a6" />
      <rect y="4" width="9" height="2" fill="#d52b1e" />
    </svg>
  );
}

function FlagRo() {
  return (
    <svg viewBox="0 0 3 2" width="21" height="14" aria-hidden="true">
      <rect width="1" height="2" fill="#002b7f" />
      <rect x="1" width="1" height="2" fill="#fcd116" />
      <rect x="2" width="1" height="2" fill="#ce1126" />
    </svg>
  );
}

function FlagEn() {
  return (
    <svg viewBox="0 0 60 30" width="21" height="14" preserveAspectRatio="none" aria-hidden="true">
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0L60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0L60 30M60 0L0 30" stroke="#c8102e" strokeWidth="2.4" />
      <path d="M30 0V30M0 15H60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0V30M0 15H60" stroke="#c8102e" strokeWidth="6" />
    </svg>
  );
}

function FlagEs() {
  return (
    <svg viewBox="0 0 3 2" width="21" height="14" aria-hidden="true">
      <rect width="3" height="2" fill="#aa151b" />
      <rect y=".5" width="3" height="1" fill="#f1bf00" />
    </svg>
  );
}

const FLAGS: Record<PageLang, { name: string; Flag: () => React.JSX.Element }> = {
  ru: { name: "Русский", Flag: FlagRu },
  ro: { name: "Română", Flag: FlagRo },
  en: { name: "English", Flag: FlagEn },
  es: { name: "Español", Flag: FlagEs },
};

/** The two languages of the current market. The other one links to the same page in that language. */
export function LangSwitch({ site, page }: { site: SiteId; page: PageId }) {
  const pair = MARKET_SITES[SITES[site].market];
  return (
    <nav className="lang-switch" aria-label="Language">
      {pair.map((id) => {
        const { lang, label } = SITES[id];
        const { name, Flag } = FLAGS[lang];
        return id === site ? (
          <span key={id} aria-current="page" title={name}>
            <Flag /> {label}
          </span>
        ) : (
          <Link key={id} href={sitePath(id, page)} title={name} hrefLang={lang} lang={lang}>
            <Flag /> {label}
          </Link>
        );
      })}
    </nav>
  );
}
