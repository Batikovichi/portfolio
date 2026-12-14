"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { LangSwitch } from "@/components/lang-switch";
import { contact } from "@/data/business";

const NAV = {
  ru: { links: [{ href: "/ru#cases", label: "Работы" }, { href: "/ru#demo", label: "Демо" }, { href: "/ru#prices", label: "Цены" }, { href: "/ru#faq", label: "Вопросы" }, { href: "/ru#contact", label: "Контакты" }], cta: "Написать" },
  ro: { links: [{ href: "/ro#cases", label: "Lucrări" }, { href: "/ro#demo", label: "Demo" }, { href: "/ro#prices", label: "Prețuri" }, { href: "/ro#faq", label: "Întrebări" }, { href: "/ro#contact", label: "Contact" }], cta: "Scrieți-mi" },
  en: { links: [{ href: "/en#cases", label: "Work" }, { href: "/en#demo", label: "Demo" }, { href: "/en#prices", label: "Pricing" }, { href: "/en#faq", label: "FAQ" }, { href: "/en#contact", label: "Contact" }], cta: "Message me" },
  dev: { links: [{ href: "/dev#work", label: "Work" }, { href: "/dev#about", label: "About" }, { href: "/dev#contact", label: "Contact" }], cta: "Telegram" },
} as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const path = usePathname() ?? "/";
  const lang = path.startsWith("/ro") ? "ro" : path.startsWith("/ru") ? "ru" : path.startsWith("/en") ? "en" : "dev";
  const nav = NAV[lang];
  const home = `/${lang}`;
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href={home} className="wordmark" onClick={close} aria-label="Adrian — home">
          a<span className="wordmark-dot">.</span>
          <span className="wordmark-name">adrian</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          {lang !== "dev" && <LangSwitch lang={lang} />}
          <ThemeToggle />
          <a className="header-cta" href={`https://t.me/${contact.telegram}`} target="_blank" rel="noopener noreferrer">
            {nav.cta} <ArrowUpRight size={15} />
          </a>
          <button type="button" className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {nav.links.map((link) => (
            <Link key={link.href} href={link.href} onClick={close}>
              {link.label}
              <ArrowUpRight size={17} />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
