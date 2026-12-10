import Link from "next/link";
import { ArrowUpRight, Mail, Phone, Send } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { DemoTabs } from "@/components/demo-tabs";
import { LaptopServices } from "@/components/laptop-services";
import { ProjectVisual } from "@/components/project-visual";
import { contact, copy, type Lang } from "@/data/business";

export function BusinessPage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <main className="biz" lang={lang}>
      <LaptopServices t={t} />

      <section id="demo" className="section biz-demo">
        <div className="container">
          <span className="eyebrow">{t.demoKicker}</span>
          <h2 className="biz-h2">{t.demoTitle}</h2>
          <p className="biz-sub">{t.demoText}</p>
          <DemoTabs lang={lang} t={t} />
        </div>
      </section>

      <section className="section container">
        <h2 className="biz-h2">{t.stepsTitle}</h2>
        <ol className="biz-steps">
          {t.steps.map((s, i) => (
            <li key={s.title}>
              <span className="biz-step-n">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="projects" className="section container">
        <h2 className="biz-h2">{t.projectsTitle}</h2>
        <p className="biz-sub">{t.projectsAside}</p>
        <div className="biz-projects">
          {t.projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.04}>
              <article className="biz-project">
                <div className="biz-project-media">
                  {p.image ? (
                    // Plain <img>: screenshots are small static files in /public/projects.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image} alt={p.name} loading="lazy" />
                  ) : (
                    <ProjectVisual type={p.visual} compact />
                  )}
                </div>
                <div className="biz-project-body">
                  <span className="status-badge">{p.status}</span>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  {p.link && (
                    <a className="biz-project-link" href={p.link} target="_blank" rel="noopener noreferrer">
                      {t.openDemo} <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="biz-honest">
          <h3>{t.honestTitle}</h3>
          <p>{t.honestText}</p>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container contact-inner">
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <div className="biz-contacts">
            <a href={`mailto:${contact.email}`}>
              <Mail size={20} /> {contact.email}
            </a>
            {contact.phone && (
              <a href={`tel:${contact.phone}`}>
                <Phone size={20} /> {contact.phone}
              </a>
            )}
            {contact.telegram && (
              <a href={`https://t.me/${contact.telegram}`} target="_blank" rel="noopener noreferrer">
                <Send size={20} /> @{contact.telegram}
              </a>
            )}
          </div>
          <Link className="biz-dev-link" href="/dev">
            {t.devPortfolio} <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
