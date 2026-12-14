import type { Metadata } from "next";
import { BusinessPage } from "@/components/business-page";

export const metadata: Metadata = {
  title: "Websites, price calculators and AI bots for small businesses",
  description: "Adrian, a freelance developer from Chișinău, Moldova: websites with price calculators, AI chat bots that answer enquiries, and online booking. Ready in 2–3 days, free mock-up first.",
  alternates: { languages: { en: "/en", ro: "/ro", ru: "/ru" } },
};

export default function Page() {
  return <BusinessPage lang="en" />;
}
