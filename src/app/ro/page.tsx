import { HomePage, bizMetadata } from "@/components/site-pages";

export const metadata = bizMetadata("md-ro", "home");

export default function Page() {
  return <HomePage site="md-ro" />;
}
