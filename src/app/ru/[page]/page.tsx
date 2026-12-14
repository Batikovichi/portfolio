import { notFound } from "next/navigation";
import { SubPageView, bizMetadata } from "@/components/site-pages";
import { SUBPAGES, isSubPage } from "@/data/sites";

type Props = { params: Promise<{ page: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => SUBPAGES.map((page) => ({ page }));

export async function generateMetadata({ params }: Props) {
  const { page } = await params;
  return isSubPage(page) ? bizMetadata("md-ru", page) : {};
}

export default async function Page({ params }: Props) {
  const { page } = await params;
  if (!isSubPage(page)) notFound();
  return <SubPageView site="md-ru" page={page} />;
}
