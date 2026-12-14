import { HomePage, bizMetadata } from "@/components/site-pages";

export const metadata = bizMetadata("es-en", "home");

export default function Page() {
  return <HomePage site="es-en" />;
}
