import Link from "next/link";
import { LangSwitch } from "@/components/lang-switch";
import { MobileMenu } from "@/components/mobile-menu";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { getCopy } from "@/data/business";
import { sitePath, waLink, type PageId, type SiteId } from "@/data/sites";

/** Header of the business pages: sections, the market's two languages, WhatsApp button. */
export function BizHeader({ site, page }: { site: SiteId; page: PageId }) {
  const t = getCopy(site);
  const home = sitePath(site);
  const services = sitePath(site, "services");
  const links = [
    { href: services, label: t.nav.services, page: "services" },
    { href: sitePath(site, "work"), label: t.nav.work, page: "work" },
    { href: sitePath(site, "demo"), label: t.nav.demo, page: "demo" },
    { href: sitePath(site, "prices"), label: t.nav.prices, page: "prices" },
    { href: `${home}#faq`, label: t.nav.faq, page: "" },
    { href: "#contact", label: t.nav.contact, page: "" },
  ];
  return (
    <header className="site-header biz-header">
      <div className="wrap header-inner">
        <Link href={home} className="wordmark" aria-label="Adrian — home">
          Adrian
        </Link>
        <nav className="desktop-nav" aria-label={t.nav.menu}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={l.page && l.page === page ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <LangSwitch site={site} page={page} />
          <a className="wa" href={waLink(t.wa)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={16} /> {t.nav.cta}
          </a>
          <MobileMenu
            label={t.nav.menu}
            links={links.map(({ href, label }) => ({ href, label }))}
            extra={
              <a className="wa wa-big" href={waLink(t.wa)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> {t.contact.wa}
              </a>
            }
          />
        </div>
      </div>
    </header>
  );
}
