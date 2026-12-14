import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Bot, Calculator, CalendarCheck, Check, CircleHelp, Gift, Inbox, LayoutTemplate, Mail, Minus, PenTool, Phone, PhoneCall, Rocket, Send, Wrench } from "lucide-react";
import { BizHeader } from "@/components/biz-header";
import { Reveal } from "@/components/reveal";
import { DemoTabs } from "@/components/demo-tabs";
import { StoryScroll } from "@/components/story-scroll";
import { PixelBackdrop } from "@/components/pixel-backdrop";
import { ProjectVisual } from "@/components/project-visual";
import { CaseGrid } from "@/components/case-grid";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { CASES, DEMOS_BY_MARKET, caseImage, getCopy, type BizCopy, type ServiceId } from "@/data/business";
import { PRICES, SITES, contact, eur, sitePath, waLink, type PageId, type SiteId, type SubPage } from "@/data/sites";

const STEP_ICONS = [PhoneCall, PenTool, Wrench, Rocket];
const SERVICE_ICONS: Record<ServiceId, typeof Calculator> = { site: LayoutTemplate, calc: Calculator, bot: Bot, booking: CalendarCheck, inbox: Inbox };

/* ------------------------------------------------------------------ helpers */

function ctx(site: SiteId) {
  const { market, lang } = SITES[site];
  const t = getCopy(site);
  const p = PRICES[market];
  const plans = [p.site, p.calc, p.bot] as const;
  const price = (n: number | null) => (n === null ? t.pricing.onRequest : eur(n, lang));
  const monthly = p.monthly === null ? null : `+ ${eur(p.monthly, lang)}${t.pricing.monthly}`;
  return { t, lang, market, p, plans, price, monthly, wa: waLink(t.wa) };
}

/** Title, description and the same page in the other five versions (hreflang). */
export function bizMetadata(site: SiteId, page: PageId): Metadata {
  const t = getCopy(site);
  const m = t.meta[page];
  const languages = Object.fromEntries((Object.keys(SITES) as SiteId[]).map((id) => [SITES[id].hreflang, sitePath(id, page)]));
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: sitePath(site, page), languages },
    openGraph: { title: m.title, description: m.description, type: "website", locale: SITES[site].hreflang.replace("-", "_") },
  };
}

function Shell({ site, page, children }: { site: SiteId; page: PageId; children: React.ReactNode }) {
  return (
    <div className="biz-site" lang={SITES[site].lang}>
      <BizHeader site={site} page={page} />
      <main className="biz">
        <PixelBackdrop />
        {children}
        <Contact site={site} />
      </main>
    </div>
  );
}

function PageHead({ head, children }: { head: { kicker: string; title: string; text: string }; children?: React.ReactNode }) {
  return (
    <section className="page-head">
      <div className="container">
        <span className="eyebrow sec-kicker">{head.kicker}</span>
        <h1>{head.title}</h1>
        <p>{head.text}</p>
        {children}
      </div>
    </section>
  );
}

/** Endless strip of demo-site screenshots under the hero; pauses on hover, static for reduced motion. */
function CaseStrip({ t }: { t: BizCopy }) {
  const frame = (c: (typeof CASES)[number], hidden: boolean) => (
    <a key={`${c.id}-${hidden}`} className="strip-frame" href={c.url} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined} aria-hidden={hidden || undefined}>
      <span className="strip-bar">
        <i />
        <i />
        <i />
        <span>{c.url.replace("https://", "")}</span>
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={caseImage(c.id)} alt={hidden ? "" : t.caseItems[c.id].niche} loading="lazy" width={960} height={600} />
      <span className="strip-caption">{t.caseItems[c.id].niche}</span>
    </a>
  );
  return (
    <div className="strip" role="region" aria-label={t.hero.stripLabel}>
      <div className="strip-track">
        {CASES.map((c) => frame(c, false))}
        {CASES.map((c) => frame(c, true))}
      </div>
    </div>
  );
}

function Pains({ t }: { t: BizCopy }) {
  return (
    <section className="section container pains">
      <span className="eyebrow sec-kicker">{t.pains.kicker}</span>
      <h2 className="biz-h2">{t.pains.title}</h2>
      <div className="pain-grid">
        {t.pains.items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.05}>
            <article className="pain">
              <span className="pain-n">0{i + 1}</span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              <span className="pain-fix">
                <ArrowDown size={15} /> {it.fix}
              </span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Steps({ t }: { t: BizCopy }) {
  return (
    <section id="process" className="section container">
      <span className="eyebrow sec-kicker">{t.stepsKicker}</span>
      <h2 className="biz-h2">{t.stepsTitle}</h2>
      <ol className="biz-steps steps4">
        {t.steps.map((s, i) => {
          const Icon = STEP_ICONS[i] ?? PhoneCall;
          return (
            <li key={s.title}>
              <div className="biz-step-top">
                <span className="biz-step-icon">
                  <Icon size={22} />
                </span>
                <span className="biz-step-tag">{s.tag}</span>
              </div>
              <span className="biz-step-n">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Plans({ site, more }: { site: SiteId; more?: boolean }) {
  const { t, plans, price, monthly, wa } = ctx(site);
  return (
    <>
      <div className="plan-grid">
        {t.pricing.plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 0.06}>
            <article className={`plan${plan.featured ? " featured" : ""}`}>
              <h3>{plan.name}</h3>
              <p className="plan-text">{plan.text}</p>
              <b className={`plan-price${plans[i] === null ? " tbd" : ""}`}>{price(plans[i])}</b>
              {i === 2 && monthly && plans[i] !== null && <span className="plan-monthly">{monthly}</span>}
              <ul>
                {plan.features.map((f) => (
                  <li key={f}>
                    <Check size={16} /> {f}
                  </li>
                ))}
              </ul>
              <a className={plan.featured ? "btn-main" : "btn-line"} href={wa} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={17} /> {t.pricing.cta}
              </a>
            </article>
          </Reveal>
        ))}
      </div>
      <ul className="plan-terms">
        {t.pricing.terms.map((term) => (
          <li key={term}>
            <Check size={16} /> {term}
          </li>
        ))}
      </ul>
      {more && (
        <Link className="more-link" href={sitePath(site, "prices")}>
          {t.pricing.more} <ArrowRight size={16} />
        </Link>
      )}
    </>
  );
}

function Faq({ t }: { t: BizCopy }) {
  return (
    <section id="faq" className="section container faq">
      <div className="faq-head">
        <span className="eyebrow sec-kicker">{t.faq.kicker}</span>
        <h2 className="biz-h2">{t.faq.title}</h2>
        <CircleHelp className="faq-mark" size={88} strokeWidth={1} aria-hidden="true" />
      </div>
      <div className="faq-list">
        {t.faq.items.map((it, i) => (
          <details key={it.q} open={i === 0}>
            <summary>{it.q}</summary>
            <p>{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Demos({ site }: { site: SiteId }) {
  const { t, lang, market } = ctx(site);
  return (
    <section id="demo" className="section biz-demo">
      <div className="container">
        <span className="eyebrow sec-kicker">{t.demoKicker}</span>
        <h2 className="biz-h2">{t.demoTitle}</h2>
        <p className="biz-sub">{t.demoText}</p>
        <DemoTabs ids={DEMOS_BY_MARKET[market]} demoLang={lang === "ru" ? "ru" : "ro"} label={t.demoKicker} demos={t.demos} calc={t.calc} />
      </div>
    </section>
  );
}

function Contact({ site }: { site: SiteId }) {
  const { t, wa } = ctx(site);
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-inner">
        <h2>{t.contact.title}</h2>
        <p>{t.contact.text}</p>
        <a className="btn-wa btn-wa-lg" href={wa} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={22} /> {t.contact.wa}
        </a>
        <div className="biz-contacts">
          <a href={`tel:${contact.phone}`}>
            <Phone size={20} /> {contact.phone}
          </a>
          <a href={`https://t.me/${contact.telegram}`} target="_blank" rel="noopener noreferrer">
            <Send size={20} /> @{contact.telegram}
          </a>
          <a href={`mailto:${contact.email}`}>
            <Mail size={20} /> {contact.email}
          </a>
        </div>
        <Link className="biz-dev-link" href="/dev">
          {t.devPortfolio} <ArrowUpRight size={15} />
        </Link>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ pages */

export function HomePage({ site }: { site: SiteId }) {
  const { t, p, price, wa } = ctx(site);
  return (
    <Shell site={site} page="home">
      {/* 1. Offer */}
      <section className="hero2">
        <div className="container hero2-grid">
          <div className="hero2-copy">
            <span className="eyebrow hero2-kicker">
              <i className="availability-dot" /> {t.hero.kicker}
            </span>
            <h1>
              {t.hero.title[0]} <em>{t.hero.title[1]}</em>
            </h1>
            <p className="hero2-lead">{t.hero.text}</p>
            <div className="hero2-actions">
              <a className="btn-main" href={wa} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> {t.hero.cta}
              </a>
              <Link className="btn-line" href={sitePath(site, "work")}>
                {t.hero.cta2} <ArrowRight size={17} />
              </Link>
            </div>
          </div>
          <aside className="hero2-card">
            <span className="hero2-card-label">{t.hero.priceLabel}</span>
            <b className="hero2-price">{price(p.site)}</b>
            <ul>
              {t.hero.facts.map((f) => (
                <li key={f}>
                  <Check size={15} /> {f}
                </li>
              ))}
            </ul>
            <div className="hero2-free">
              <Gift size={20} />
              <div>
                <b>{t.hero.free}</b>
                <span>{t.hero.freeNote}</span>
              </div>
            </div>
          </aside>
        </div>
        <CaseStrip t={t} />
      </section>

      {/* 2. Pains */}
      <Pains t={t} />

      {/* 3. How I work: the scroll story */}
      <StoryScroll s={t.story} waHref={wa} pricesHref={sitePath(site, "prices")} />

      {/* 4. Work preview */}
      <section id="cases" className="section container">
        <span className="eyebrow sec-kicker">{t.cases.kicker}</span>
        <h2 className="biz-h2">{t.cases.title}</h2>
        <p className="biz-sub">{t.cases.aside}</p>
        <CaseGrid t={t.cases} items={t.caseItems} limit={4} filter={false} />
        <Link className="more-link" href={sitePath(site, "work")}>
          {t.cases.more} <ArrowRight size={16} />
        </Link>
      </section>

      {/* 5. Live demos */}
      <Demos site={site} />

      {/* 6. Process */}
      <Steps t={t} />

      {/* 7. Pricing */}
      <section id="prices" className="section prices">
        <div className="container">
          <span className="eyebrow sec-kicker">{t.pricing.kicker}</span>
          <h2 className="biz-h2">{t.pricing.title}</h2>
          <p className="biz-sub">{t.pricing.aside}</p>
          <Plans site={site} more />
        </div>
      </section>

      {/* 8. FAQ */}
      <Faq t={t} />
    </Shell>
  );
}

function ServicesPage({ site }: { site: SiteId }) {
  const { t, market, plans, price, monthly, wa } = ctx(site);
  const home = sitePath(site);
  const demos = DEMOS_BY_MARKET[market];
  return (
    <Shell site={site} page="services">
      <PageHead head={t.pages.services}>
        <nav className="svc-chips" aria-label={t.services.kicker}>
          {t.services.items.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.title}
            </a>
          ))}
        </nav>
      </PageHead>
      <section className="container svc-list">
        {t.services.items.map((s, i) => {
          const Icon = SERVICE_ICONS[s.id];
          const amount = s.plan === undefined ? undefined : plans[s.plan];
          return (
            <Reveal key={s.id}>
              <article id={s.id} className="svc">
                <div className="svc-side">
                  <span className="svc-n">0{i + 1}</span>
                  <span className="svc-icon">
                    <Icon size={26} strokeWidth={1.6} />
                  </span>
                </div>
                <div className="svc-main">
                  <h2>{s.title}</h2>
                  <p className="svc-text">{s.text}</p>
                  <p className="svc-who">
                    <b>{t.services.who}:</b> {s.who}
                  </p>
                  <ul>
                    {s.features.map((f) => (
                      <li key={f}>
                        <Check size={16} /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="svc-aside">
                  {amount !== undefined && (
                    <div className="svc-price">
                      <span>{t.services.from}</span>
                      <b>{price(amount)}</b>
                      {s.plan === 2 && monthly && amount !== null && <small>{monthly}</small>}
                    </div>
                  )}
                  <a className="btn-main" href={wa} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon size={17} /> {t.nav.cta}
                  </a>
                  {s.demo && demos.includes(s.demo) && (
                    <a className="btn-line" href={`${home}#demo-${s.demo}`}>
                      {t.services.tryDemo} <ArrowRight size={16} />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>
      <Steps t={t} />
    </Shell>
  );
}

function WorkPage({ site }: { site: SiteId }) {
  const { t } = ctx(site);
  return (
    <Shell site={site} page="work">
      <PageHead head={t.pages.work} />
      <section className="container work-page">
        <CaseGrid t={t.cases} items={t.caseItems} />
        <h2 className="biz-h3">{t.productsTitle}</h2>
        <p className="biz-sub">{t.productsAside}</p>
        <div className="biz-projects">
          {t.projects.map((pr, i) => (
            <Reveal key={pr.name} delay={i * 0.04}>
              <article className="biz-project">
                <div className="biz-project-media">
                  {pr.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={pr.image} alt={pr.name} loading="lazy" />
                  ) : (
                    <ProjectVisual type={pr.visual} compact />
                  )}
                </div>
                <div className="biz-project-body">
                  <span className="status-badge">{pr.status}</span>
                  <h3>{pr.name}</h3>
                  <p>{pr.text}</p>
                  {pr.link && (
                    <a className="biz-project-link" href={pr.link} target="_blank" rel="noopener noreferrer">
                      {t.openDemo} <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </Shell>
  );
}

function PricesPage({ site }: { site: SiteId }) {
  const { t } = ctx(site);
  const cell = (c: boolean | string) => (c === true ? <Check size={18} aria-label="✓" /> : c === false ? <Minus size={18} aria-label="—" /> : c);
  return (
    <Shell site={site} page="prices">
      <PageHead head={t.pages.prices} />
      <section className="container prices-page">
        <Plans site={site} />
        <h2 className="biz-h3">{t.pricing.compareTitle}</h2>
        <div className="compare-wrap">
          <table className="compare">
            <thead>
              <tr>
                <th scope="col" />
                {t.pricing.plans.map((pl) => (
                  <th key={pl.name} scope="col" className={pl.featured ? "featured" : undefined}>
                    {pl.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.pricing.compare.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.cells.map((c, i) => (
                    <td key={i} className={c === false ? "no" : undefined}>
                      {cell(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <Faq t={t} />
    </Shell>
  );
}

export function SubPageView({ site, page }: { site: SiteId; page: SubPage }) {
  if (page === "services") return <ServicesPage site={site} />;
  if (page === "work") return <WorkPage site={site} />;
  return <PricesPage site={site} />;
}
