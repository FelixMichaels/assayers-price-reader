import { NextResponse } from "next/server";
import { authCookie, isHttps, passcodeFromEnv, passcodeMatches, passcodeToken, safeNextPath } from "@/lib/auth";

function gatePath(next: string, error?: string) {
  const params = new URLSearchParams();
  if (error) params.set("error", error);
  if (next !== "/") params.set("next", next);
  const query = params.toString();
  return query ? `/gate?${query}` : "/gate";
}

function redirectTo(path: string) {
  const response = new NextResponse(null, {
    status: 303,
    headers: { Location: path },
  });
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  response.headers.set("Referrer-Policy", "no-referrer");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export function GET() {
  return redirectTo("/gate");
}

export async function POST(request: Request) {
  const form = await request.formData();
  const submitted = String(form.get("passcode") ?? "");
  const next = safeNextPath(String(form.get("next") ?? "/"));
  const passcode = passcodeFromEnv();

  if (!passcode) return redirectTo("/gate");

  if (!(await passcodeMatches(submitted, passcode))) {
    return redirectTo(gatePath(next, "passcode"));
  }

  const response = redirectTo(next);
  response.cookies.set(authCookie(await passcodeToken(passcode), isHttps(request)));
  return response;
}
