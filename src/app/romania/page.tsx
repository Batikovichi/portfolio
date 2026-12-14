import { HomePage, bizMetadata } from "@/components/site-pages";

export const metadata = bizMetadata("ro-en", "home");

export default function Page() {
  return <HomePage site="ro-en" />;
}
