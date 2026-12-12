import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE, passcodeFromEnv, passcodeToken, safeNextPath, tokensMatch } from "./auth";

export async function requireReader(): Promise<void> {
  const passcode = passcodeFromEnv();
  const headerList = await headers();
  const next = safeNextPath(headerList.get("x-reader-path"));
  const gate = next === "/" ? "/gate" : `/gate?next=${encodeURIComponent(next)}`;

  if (!passcode) redirect("/gate");

  const jar = await cookies();
  const token = jar.get(AUTH_COOKIE)?.value ?? "";
  const expected = await passcodeToken(passcode);
  if (!token || !tokensMatch(token, expected)) redirect(gate);
}
