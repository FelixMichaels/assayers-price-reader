export const AUTH_COOKIE = "reader_auth";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 400;

export function passcodeFromEnv(): string | null {
  const raw = process.env["READER_PASSCODE"];
  if (typeof raw !== "string") return null;
  const value = raw.trim();
  return value.length > 0 ? value : null;
}

export async function passcodeToken(passcode: string): Promise<string> {
  const data = new TextEncoder().encode(passcode);
  const digest = await globalThis.crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function tokensMatch(left: string, right: string): boolean {
  if (left.length !== right.length) return false;
  let mismatch = 0;
  for (let index = 0; index < left.length; index += 1) {
    mismatch |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return mismatch === 0;
}

export async function passcodeMatches(submitted: string, expected: string): Promise<boolean> {
  const actual = await passcodeToken(submitted.trim());
  const wanted = await passcodeToken(expected);
  return tokensMatch(actual, wanted);
}

export function safeNextPath(input: string | null | undefined): string {
  if (!input) return "/";
  let value = input;
  try {
    value = decodeURIComponent(input);
  } catch {
    return "/";
  }
  if (!value.startsWith("/")) return "/";
  if (value.startsWith("//") || value.startsWith("/\\")) return "/";
  if (value.includes("://") || value.includes("\\")) return "/";
  if (/[\u0000-\u001F\u007F]/.test(value)) return "/";
  return value;
}

export function isHttps(request: Request): boolean {
  const forwarded = request.headers.get("x-forwarded-proto");
  if (forwarded) return forwarded.split(",")[0]?.trim() === "https";
  return new URL(request.url).protocol === "https:";
}

export function authCookie(token: string, secure: boolean) {
  return {
    name: AUTH_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax" as const,
    secure,
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  };
}
