import type { Metadata } from "next";
import { BusinessPage } from "@/components/business-page";

export const metadata: Metadata = {
  title: "Site-uri, calculatoare de preț, programări online și boți AI pentru firme",
  description: "Adrian, freelancer din Chișinău: site-uri cu calculator de preț, boți AI care răspund la cereri, programări online și automatizarea cererilor în Telegram. Demo-uri live.",
  alternates: { languages: { en: "/en", ro: "/ro", ru: "/ru" } },
};

export default function Page() {
  return <BusinessPage lang="ro" />;
}
