import { headers } from "next/headers";
import { redirect } from "next/navigation";

/** The root has no page of its own: send Romanian browsers to /ro, everyone else to /ru. */
export default async function Root() {
  const accept = (await headers()).get("accept-language") ?? "";
  const first = accept.split(",")[0]?.trim().toLowerCase() ?? "";
  redirect(first.startsWith("ro") || first.startsWith("mo") ? "/ro" : "/ru");
}
