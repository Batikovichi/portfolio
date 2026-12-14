"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileMenu } from "@/components/mobile-menu";
import { contact, siteFromPath } from "@/data/sites";

const LINKS = [
  { href: "/dev#work", label: "Work" },
  { href: "/dev#about", label: "About" },
  { href: "/dev#contact", label: "Contact" },
];

/** Header of the technical portfolio (/dev, /projects, /demo). The business pages render their own BizHeader. */
export function SiteHeader() {
  const path = usePathname() ?? "/";
  if (siteFromPath(path)) return null;
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/dev" className="wordmark" aria-label="Adrian — home">
          a<span className="wordmark-dot">.</span>
          <span className="wordmark-name">adrian</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <a className="header-cta" href={`https://t.me/${contact.telegram}`} target="_blank" rel="noopener noreferrer">
            Telegram <ArrowUpRight size={15} />
          </a>
          <MobileMenu label="Menu" links={LINKS} />
        </div>
      </div>
    </header>
  );
}
