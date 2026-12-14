import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { LangSwitch } from "@/components/lang-switch";
import { MobileMenu } from "@/components/mobile-menu";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { getCopy } from "@/data/business";
import { sitePath, waLink, type PageId, type SiteId } from "@/data/sites";

/** Header of the business pages: services drop-down, the market's two languages, WhatsApp button. */
export function BizHeader({ site, page }: { site: SiteId; page: PageId }) {
  const t = getCopy(site);
  const home = sitePath(site);
  const services = sitePath(site, "services");
  const links = [
    { href: sitePath(site, "work"), label: t.nav.work, page: "work" },
    { href: `${home}#demo`, label: t.nav.demo, page: "" },
    { href: sitePath(site, "prices"), label: t.nav.prices, page: "prices" },
    { href: `${home}#faq`, label: t.nav.faq, page: "" },
    { href: "#contact", label: t.nav.contact, page: "" },
  ];
  return (
    <header className="site-header biz-header">
      <div className="container header-inner">
        <Link href={home} className="wordmark" aria-label="Adrian — home">
          a<span className="wordmark-dot">.</span>
          <span className="wordmark-name">adrian</span>
        </Link>
        <nav className="desktop-nav" aria-label={t.nav.menu}>
          <div className="nav-drop">
            <Link href={services} aria-current={page === "services" ? "page" : undefined}>
              {t.nav.services} <ChevronDown size={14} />
            </Link>
            <div className="nav-drop-panel">
              {t.services.items.map((s, i) => (
                <Link key={s.id} href={`${services}#${s.id}`}>
                  <span>0{i + 1}</span>
                  <b>{s.title}</b>
                </Link>
              ))}
              <Link className="nav-drop-all" href={services}>
                {t.nav.allServices} →
              </Link>
            </div>
          </div>
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={l.page && l.page === page ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <LangSwitch site={site} page={page} />
          <ThemeToggle />
          <a className="header-cta header-wa" href={waLink(t.wa)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={16} /> {t.nav.cta}
          </a>
          <MobileMenu
            label={t.nav.menu}
            links={[{ href: services, label: t.nav.services }, ...links.map(({ href, label }) => ({ href, label }))]}
            extra={
              <a className="btn-wa" href={waLink(t.wa)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> {t.contact.wa}
              </a>
            }
          />
        </div>
      </div>
    </header>
  );
}
