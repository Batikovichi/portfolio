import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

// Fonts of the technical pages (/dev, /projects, /demo); the business pages load their own in site-pages.tsx.
// Both cover Cyrillic and Latin Extended (ă, ș, ț), so RU and RO never fall back mid-word.
const display = Cormorant_Garamond({ subsets: ["latin", "latin-ext", "cyrillic"], weight: ["500", "600"], variable: "--font-display", display: "swap", preload: false });
const body = Manrope({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-body", display: "swap", preload: false });
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: { default: "Adrian — Software & AI projects", template: "%s | Adrian" },
  description: "Selected software, AI and workflow projects by Adrian. Clear ideas, considered interfaces, working prototypes.",
  applicationName: "Adrian Portfolio",
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  openGraph: {
    title: "Adrian — Software & AI projects",
    description: "Selected software, AI and workflow projects by Adrian.",
    type: "website",
    siteName: "Adrian Portfolio",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

// Light theme by default; dark only when the visitor picked it with the toggle.
const themeScript = `try{const saved=localStorage.getItem('portfolio-theme');document.documentElement.dataset.theme=saved==='dark'?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}`;

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:themeScript}} /></head><body className={`${display.variable} ${body.variable}`} id="top"><SiteHeader/>{children}<SiteFooter/></body></html>;
}
