import type { Metadata } from "next";
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import "@/app/tile.css";
import { BizHeader } from "@/components/biz-header";
import { CaseGrid } from "@/components/case-grid";
import { CaseRibbon } from "@/components/case-ribbon";
import { DemoTabs } from "@/components/demo-tabs";
import { DragonMosaic } from "@/components/dragon-mosaic";
import { ForceLight } from "@/components/force-light";
import { ProjectVisual } from "@/components/project-visual";
import { TileWall } from "@/components/tile-wall";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { CASES, DEMOS_BY_MARKET, getCopy, type BizCopy, type CaseId } from "@/data/business";
import { PRICES, SITES, contact, eur, sitePath, waLink, type PageId, type SiteId, type SubPage } from "@/data/sites";

// Condensed grotesque, like the lettering on a tradesman's van. Both cover Cyrillic and Romanian ș, ț.
const display = Sofia_Sans_Extra_Condensed({ subsets: ["latin", "latin-ext", "cyrillic"], weight: ["700", "800"], variable: "--font-van", display: "swap" });
const text = Sofia_Sans({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-text", display: "swap" });

/** The three demo sites the wall turns into. Russian visitors see Russian sites, everyone else Romanian ones. */
const WALL: Record<"ru" | "other", readonly [CaseId, CaseId, CaseId]> = {
  ru: ["md003-villa", "belov-mebel", "anatolii"],
  other: ["sobar", "agentconstruct", "mihai-mobila"],
};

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
    <div className={`biz-site ${display.variable} ${text.variable}`} lang={SITES[site].lang}>
      <ForceLight />
      <BizHeader site={site} page={page} />
      <main>
        {children}
        <Contact site={site} />
      </main>
    </div>
  );
}

function PageHead({ head, children }: { head: { title: string; text: string }; children?: React.ReactNode }) {
  return (
    <section className="head wrap">
      <h1>{head.title}</h1>
      <p>{head.text}</p>
      {children}
    </section>
  );
}

function WaButton({ href, children, big }: { href: string; children: React.ReactNode; big?: boolean }) {
  return (
    <a className={`wa${big ? " wa-big" : ""}`} href={href} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon size={big ? 24 : 19} /> {children}
    </a>
  );
}

/** Where each pain's fix leads: the live demo if this market has it, otherwise the service or the work. */
function painLinks(site: SiteId) {
  const home = sitePath(site);
  const services = sitePath(site, "services");
  const md = SITES[site].market === "md";
  return [`${home}#demo-calc`, md ? `${home}#demo-responder` : `${services}#bot`, sitePath(site, "work"), md ? `${home}#demo-inbox` : `${services}#inbox`];
}

function Pains({ t, site }: { t: BizCopy; site: SiteId }) {
  const links = painLinks(site);
  return (
    <section className="band wrap pains">
      <h2>{t.pains.title}</h2>
      <dl>
        {t.pains.items.map((it, i) => (
          <div key={it.title}>
            <dt>{it.title}</dt>
            <dd>
              {it.text} <a href={links[i]}>{it.fix}</a>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** The four steps of an order, marked on a tape measure that pulls out as you scroll to it. */
function Steps({ t }: { t: BizCopy }) {
  return (
    <section id="process" className="band wrap process">
      <h2>{t.stepsTitle}</h2>
      <div className="tape" aria-hidden="true">
        <i />
      </div>
      <ol>
        {t.steps.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Prices as an estimate sheet: the one document every tradesman already knows how to read. */
function Estimate({ site }: { site: SiteId }) {
  const { t, plans, price, monthly } = ctx(site);
  return (
    <div className="estimate">
      <ul>
        {t.pricing.plans.map((plan, i) => (
          <li key={plan.name}>
            <div className="est-name">
              <h3>{plan.name}</h3>
              <p>{plan.text}</p>
            </div>
            <ul className="est-what">
              {plan.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="est-price">
              <b>{price(plans[i])}</b>
              {i === 2 && monthly && plans[i] !== null && <small>{monthly}</small>}
            </div>
            <WaButton href={waLink(`${t.wa} ${plan.name}${plans[i] === null ? "" : `, ${price(plans[i])}`}.`)}>{t.pricing.cta}</WaButton>
          </li>
        ))}
      </ul>
      <p className="est-terms">{t.pricing.terms.join(". ")}.</p>
    </div>
  );
}

function Faq({ t }: { t: BizCopy }) {
  return (
    <section id="faq" className="band wrap faq2">
      <h2>{t.faq.title}</h2>
      <div>
        {t.faq.items.map((it) => (
          <details key={it.q}>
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
    <section id="demo" className="demo-band">
      <div className="wrap">
        <h2>{t.demoTitle}</h2>
        <p className="lead">{t.demoText}</p>
        <DemoTabs ids={DEMOS_BY_MARKET[market]} demoLang={lang === "ru" ? "ru" : "ro"} label={t.demoKicker} demos={t.demos} calc={t.calc} />
      </div>
    </section>
  );
}

function Contact({ site }: { site: SiteId }) {
  const { t, wa } = ctx(site);
  return (
    <section id="contact" className="closing">
      <div className="wrap closing-grid">
        <div>
          <h2>{t.contact.title}</h2>
          <p>{t.contact.text}</p>
          <WaButton href={wa} big>
            {t.contact.wa}
          </WaButton>
          <address>
            <a href={`tel:${contact.phone}`}>{contact.phone}</a>
            <a href={`https://t.me/${contact.telegram}`} target="_blank" rel="noopener noreferrer">
              Telegram @{contact.telegram}
            </a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <Link href="/dev">{t.devPortfolio}</Link>
          </address>
        </div>
        <DragonMosaic />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ pages */

export function HomePage({ site }: { site: SiteId }) {
  const { t, lang, p, price, wa } = ctx(site);
  const wall = WALL[lang === "ru" ? "ru" : "other"].map((id) => ({ id, name: t.caseItems[id].niche, url: CASES.find((c) => c.id === id)!.url }));
  return (
    <Shell site={site} page="home">
      <TileWall
        chapters={t.story.chapters}
        cases={wall}
        openLabel={t.cases.open}
        toasts={t.story.toasts}
        hero={
          <>
            <h1>{t.hero.title}</h1>
            <p>{t.hero.text}</p>
            <div className="acts">
              <WaButton href={wa} big>
                {t.hero.cta}
              </WaButton>
              <Link className="quiet" href={sitePath(site, "work")}>
                {t.hero.cta2}
              </Link>
            </div>
            <p className="hero-price">
              <b>
                {t.hero.priceLabel} {price(p.site)}.
              </b>{" "}
              {t.hero.freeNote}
            </p>
          </>
        }
        final={
          <>
            <h2>{t.story.finalTitle}</h2>
            <p>{t.story.finalText}</p>
            <div className="acts">
              <WaButton href={wa} big>
                {t.story.cta}
              </WaButton>
              <Link className="quiet" href={sitePath(site, "prices")}>
                {t.story.cta2}
              </Link>
            </div>
          </>
        }
      />

      <section id="cases" className="band">
        <div className="wrap">
          <h2>{t.cases.title}</h2>
          <p className="lead">{t.cases.aside}</p>
        </div>
        <CaseRibbon t={t} />
      </section>

      <Pains t={t} site={site} />
      <Demos site={site} />
      <Steps t={t} />

      <section id="prices" className="band wrap">
        <h2>{t.pricing.title}</h2>
        <p className="lead">{t.pricing.aside}</p>
        <Estimate site={site} />
      </section>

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
      <PageHead head={t.pages.services} />
      <section className="wrap jobs">
        {t.services.items.map((s) => {
          const amount = s.plan === undefined ? undefined : plans[s.plan];
          return (
            <article key={s.id} id={s.id}>
              <div>
                <h2>{s.title}</h2>
                {amount !== undefined && (
                  <p className="job-price">
                    <b>{price(amount)}</b>
                    {s.plan === 2 && monthly && amount !== null && <small> {monthly}</small>}
                  </p>
                )}
              </div>
              <div>
                <p className="job-text">{s.text}</p>
                <ul>
                  {s.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <p className="job-who">
                  {t.services.who}: {s.who}
                </p>
                <div className="acts">
                  <WaButton href={wa}>{t.nav.cta}</WaButton>
                  {s.demo && demos.includes(s.demo) && (
                    <a className="quiet" href={`${home}#demo-${s.demo}`}>
                      {t.services.tryDemo}
                    </a>
                  )}
                </div>
              </div>
            </article>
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
      <section className="wrap works">
        <CaseGrid t={t.cases} items={t.caseItems} />
      </section>
      <section className="band wrap">
        <h2>{t.productsTitle}</h2>
        <p className="lead">{t.productsAside}</p>
        <div className="works-grid three">
          {t.projects.map((pr) => (
            <article key={pr.name} className="work">
              <div className="work-pic">
                {pr.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={pr.image} alt="" loading="lazy" />
                ) : (
                  <ProjectVisual type={pr.visual} compact />
                )}
              </div>
              <h3>{pr.link ? <a href={pr.link} target="_blank" rel="noopener noreferrer">{pr.name}</a> : pr.name}</h3>
              <p>{pr.text}</p>
            </article>
          ))}
        </div>
      </section>
    </Shell>
  );
}

function PricesPage({ site }: { site: SiteId }) {
  const { t } = ctx(site);
  const cell = (c: boolean | string) => (c === true ? <Check size={20} aria-label="✓" /> : c === false ? <Minus size={18} aria-label="—" /> : c);
  return (
    <Shell site={site} page="prices">
      <PageHead head={t.pages.prices} />
      <section className="wrap">
        <Estimate site={site} />
      </section>
      <section className="band wrap">
        <h2>{t.pricing.compareTitle}</h2>
        <div className="matrix">
          <table>
            <thead>
              <tr>
                <td />
                {t.pricing.plans.map((pl) => (
                  <th key={pl.name} scope="col">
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
