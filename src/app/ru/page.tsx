import { HomePage, bizMetadata } from "@/components/site-pages";

export const metadata = bizMetadata("md-ru", "home");

export default function Page() {
  return <HomePage site="md-ru" />;
}
