import { headers } from "next/headers";
import { redirect } from "next/navigation";

/** The root has no page of its own: Spanish browsers go to the Spain version, Romanian to /ro, everyone else to /ru (Moldova). */
export default async function Root() {
  const accept = (await headers()).get("accept-language") ?? "";
  const first = accept.split(",")[0]?.trim().toLowerCase() ?? "";
  redirect(first.startsWith("es") ? "/spain/es" : first.startsWith("ro") || first.startsWith("mo") ? "/ro" : "/ru");
}
