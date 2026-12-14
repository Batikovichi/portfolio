import { HomePage, bizMetadata } from "@/components/site-pages";

export const metadata = bizMetadata("es-es", "home");

export default function Page() {
  return <HomePage site="es-es" />;
}
