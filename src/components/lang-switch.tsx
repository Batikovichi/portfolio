import Link from "next/link";
import type { Lang } from "@/data/business";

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

const LANGS: { id: Lang; label: string; name: string; Flag: () => React.JSX.Element }[] = [
  { id: "ru", label: "RU", name: "Русский", Flag: FlagRu },
  { id: "ro", label: "RO", name: "Română", Flag: FlagRo },
];

/** Language switch with flags; the current language is marked, the other one links to its page. */
export function LangSwitch({ lang, onNavigate }: { lang: Lang; onNavigate?: () => void }) {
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
