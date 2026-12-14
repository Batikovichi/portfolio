import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, CircleHelp, Gift, Mail, PenTool, Phone, PhoneCall, Rocket, Send, Wrench } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { DemoTabs } from "@/components/demo-tabs";
import { LaptopServices } from "@/components/laptop-services";
import { PixelBackdrop } from "@/components/pixel-backdrop";
import { ProjectVisual } from "@/components/project-visual";
import { CaseGrid } from "@/components/case-grid";
import { CASES, PRICES, caseImage, contact, copy, type PageLang } from "@/data/business";

const STEP_ICONS = [PhoneCall, PenTool, Wrench, Rocket];

/** "200 €" for Moldova; "from €___" on /en until Adrian confirms EU prices. */
function price(value: number | null, from: string, tbd: string) {
  if (value === null) return `${from} ${tbd}`.trim();
  return `${from ? `${from} ` : ""}${value} €`;
}

/** Endless strip of demo-site screenshots under the hero; pauses on hover, static for reduced motion. */
function CaseStrip({ lang }: { lang: PageLang }) {
  const t = copy[lang];
  const frame = (c: (typeof CASES)[number], hidden: boolean) => (
    <a key={`${c.id}-${hidden}`} className="strip-frame" href={c.url} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined} aria-hidden={hidden || undefined}>
      <span className="strip-bar">
        <i />
        <i />
        <i />
        <span>{c.url.replace("https://", "")}</span>
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={caseImage(c.id)} alt={hidden ? "" : t.cases.items[c.id].niche} loading="lazy" width={960} height={600} />
      <span className="strip-caption">{t.cases.items[c.id].niche}</span>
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

export function BusinessPage({ lang }: { lang: PageLang }) {
  const t = copy[lang];
  const p = lang === "en" ? PRICES.en : PRICES.md;
  const planPrices = [p.site, p.calc, p.bot];
  return (
    <main className="biz" lang={lang}>
      <PixelBackdrop />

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
              <a className="btn-main" href="#contact">
                {t.hero.cta} <ArrowUpRight size={18} />
              </a>
              <a className="btn-line" href="#cases">
                {t.hero.cta2} <ArrowDown size={17} />
              </a>
            </div>
          </div>
          <aside className="hero2-card">
            <span className="hero2-card-label">{t.hero.priceLabel}</span>
            <b className={`hero2-price${p.site === null ? " tbd" : ""}`}>{price(p.site, t.pricing.from, t.pricing.tbd)}</b>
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
        <CaseStrip lang={lang} />
      </section>

      {/* 2. Pains */}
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

      {/* 3. Solutions: the laptop opens on the services */}
      <LaptopServices t={t} />

      {/* 4. Cases */}
      <section id="cases" className="section container">
        <span className="eyebrow sec-kicker">{t.cases.kicker}</span>
        <h2 className="biz-h2">{t.cases.title}</h2>
        <p className="biz-sub">{t.cases.aside}</p>
        <CaseGrid lang={lang} />
        <p className="biz-honest">{t.cases.note}</p>

        <h3 className="biz-h3">{t.productsTitle}</h3>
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

      {/* 5. Live demos */}
      <section id="demo" className="section biz-demo">
        <div className="container">
          <span className="eyebrow sec-kicker">{t.demoKicker}</span>
          <h2 className="biz-h2">{t.demoTitle}</h2>
          <p className="biz-sub">{t.demoText}</p>
          <DemoTabs lang={lang} t={t} />
        </div>
      </section>

      {/* 6. Process */}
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

      {/* 7. Pricing */}
      <section id="prices" className="section prices">
        <div className="container">
          <span className="eyebrow sec-kicker">{t.pricing.kicker}</span>
          <h2 className="biz-h2">{t.pricing.title}</h2>
          <p className="biz-sub">{t.pricing.aside}</p>
          <div className="plan-grid">
            {t.pricing.plans.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 0.06}>
                <article className={`plan${plan.featured ? " featured" : ""}`}>
                  <h3>{plan.name}</h3>
                  <p className="plan-text">{plan.text}</p>
                  <b className={`plan-price${planPrices[i] === null ? " tbd" : ""}`}>{price(planPrices[i], t.pricing.from, t.pricing.tbd)}</b>
                  {i === 2 && (
                    <span className="plan-monthly">
                      + {p.botMonthly ?? "___"} {t.pricing.perMonth}
                    </span>
                  )}
                  <ul>
                    {plan.features.map((f) => (
                      <li key={f}>
                        <Check size={16} /> {f}
                      </li>
                    ))}
                  </ul>
                  <a className={plan.featured ? "btn-main" : "btn-line"} href="#contact">
                    {t.pricing.cta} <ArrowUpRight size={16} />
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
        </div>
      </section>

      {/* 8. FAQ */}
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

      {/* 9. CTA */}
      <section id="contact" className="contact-section">
        <div className="container contact-inner">
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <div className="biz-contacts">
            {contact.telegram && (
              <a href={`https://t.me/${contact.telegram}`} target="_blank" rel="noopener noreferrer">
                <Send size={20} /> @{contact.telegram}
              </a>
            )}
            {contact.phone && (
              <a href={`tel:${contact.phone}`}>
                <Phone size={20} /> {contact.phone}
              </a>
            )}
            <a href={`mailto:${contact.email}`}>
              <Mail size={20} /> {contact.email}
            </a>
          </div>
          <Link className="biz-dev-link" href="/dev">
            {t.devPortfolio} <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
