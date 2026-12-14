import type { Metadata } from "next";
import { BusinessPage } from "@/components/business-page";

export const metadata: Metadata = {
  title: "Сайты, калькуляторы цены, онлайн-запись и ИИ-боты для бизнеса",
  description: "Адриан, фрилансер из Кишинёва: сайты с калькулятором цены, ИИ-боты для ответа на заявки, онлайн-запись и автоматизация заявок в Telegram. Живые демо.",
  alternates: { languages: { en: "/en", ro: "/ro", ru: "/ru" } },
};

export default function Page() {
  return <BusinessPage lang="ru" />;
}
