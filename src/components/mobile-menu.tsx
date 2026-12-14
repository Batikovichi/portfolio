"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

type Item = { href: string; label: string; sub?: boolean };

/** Burger button plus the drop-down panel under the sticky header. Closes on navigation and on Escape. */
export function MobileMenu({ label, links, extra }: { label: string; links: Item[]; extra?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);
  const close = () => setOpen(false);
  return (
    <>
      <button type="button" className="menu-toggle" aria-label={label} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={23} /> : <Menu size={23} />}
      </button>
      {open && (
        <nav className="mobile-nav" aria-label={label}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={close} className={link.sub ? "sub" : undefined}>
              {link.label}
              <ArrowUpRight size={17} />
            </Link>
          ))}
          {extra && (
            <div className="mobile-nav-extra" onClick={close}>
              {extra}
            </div>
          )}
        </nav>
      )}
    </>
  );
}
