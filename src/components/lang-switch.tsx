import Link from "next/link";
import type { PageLang } from "@/data/business";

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

// EU flag: the /en page is for clients across Europe.
function FlagEu() {
  const stars = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    // Rounded so server and client render the same attribute strings.
    const r2 = (n: number) => Math.round(n * 100) / 100;
    return <circle key={i} cx={r2(4.5 + 1.9 * Math.cos(a))} cy={r2(3 + 1.9 * Math.sin(a))} r=".28" fill="#ffcc00" />;
  });
  return (
    <svg viewBox="0 0 9 6" width="21" height="14" aria-hidden="true">
      <rect width="9" height="6" fill="#003399" />
      {stars}
    </svg>
  );
}

const LANGS: { id: PageLang; label: string; name: string; Flag: () => React.JSX.Element }[] = [
  { id: "ru", label: "RU", name: "Русский", Flag: FlagRu },
  { id: "ro", label: "RO", name: "Română", Flag: FlagRo },
  { id: "en", label: "EN", name: "English", Flag: FlagEu },
];

/** Language switch with flags; the current language is marked, the other one links to its page. */
export function LangSwitch({ lang, onNavigate }: { lang: PageLang; onNavigate?: () => void }) {
  return (
    <nav className="lang-switch" aria-label="Language">
      {LANGS.map(({ id, label, name, Flag }) =>
        id === lang ? (
          <span key={id} aria-current="page" title={name}>
            <Flag /> {label}
          </span>
        ) : (
          <Link key={id} href={`/${id}`} title={name} lang={id} onClick={onNavigate}>
            <Flag /> {label}
          </Link>
        ),
      )}
    </nav>
  );
}
