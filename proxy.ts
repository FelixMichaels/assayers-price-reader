import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { AUTH_COOKIE, passcodeFromEnv, passcodeToken, safeNextPath, tokensMatch } from "@/lib/auth";

const PUBLIC_PATHS = new Set(["/gate", "/api/unlock", "/robots.txt", "/favicon.ico", "/icon.svg"]);

function withPrivacy(response: NextResponse) {
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  response.headers.set("Referrer-Policy", "no-referrer");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

function continueWithPath(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set("x-reader-path", request.nextUrl.pathname + request.nextUrl.search);
  return withPrivacy(NextResponse.next({ request: { headers } }));
}

function redirectToGate(request: NextRequest) {
  const url = request.nextUrl.clone();
  const next = safeNextPath(request.nextUrl.pathname + request.nextUrl.search);
  url.pathname = "/gate";
  url.search = "";
  if (next !== "/") url.searchParams.set("next", next);
  return withPrivacy(NextResponse.redirect(url, 307));
}

// Server-side passcode gate. Runs before any page is sent.
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (PUBLIC_PATHS.has(pathname)) return withPrivacy(NextResponse.next());

  const passcode = passcodeFromEnv();
  if (!passcode) return redirectToGate(request);

  const token = request.cookies.get(AUTH_COOKIE)?.value ?? "";
  const expected = await passcodeToken(passcode);
  if (!token || !tokensMatch(token, expected)) return redirectToGate(request);

  return continueWithPath(request);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\.(?:svg|png|ico|jpg|jpeg|webp)$).*)"],
};
