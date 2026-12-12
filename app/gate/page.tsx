import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AssayStamp } from "@/components/assay-stamp";
import { AUTH_COOKIE, passcodeFromEnv, passcodeToken, safeNextPath, tokensMatch } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Passcode",
};

type GateProps = {
  searchParams: Promise<{ next?: string; error?: string }>;
};

export default async function GatePage({ searchParams }: GateProps) {
  const params = await searchParams;
  const next = safeNextPath(params.next);
  const passcode = passcodeFromEnv();

  if (passcode) {
    const jar = await cookies();
    const token = jar.get(AUTH_COOKIE)?.value ?? "";
    const expected = await passcodeToken(passcode);
    if (token && tokensMatch(token, expected)) redirect(next);
  }

  return (
    <main id="main" className="gate">
      <div className="ledger">
        <AssayStamp className="gate-stamp" />
        <p className="eyebrow">Private draft</p>
        <h1 className="gate-title">The Assayer&rsquo;s Price</h1>
        <p className="byline">by M. L.</p>
        {passcode ? (
          <GateForm next={next} invalid={params.error === "passcode"} />
        ) : (
          <ClosedNotice />
        )}
      </div>
    </main>
  );
}

function GateForm({ next, invalid }: { next: string; invalid: boolean }) {
  return (
    <>
      <p className="gate-prompt">Enter the passcode you were given.</p>
      {invalid ? (
        <p className="notice" role="alert">
          That passcode is not right. Try again.
        </p>
      ) : null}
      <form className="stack-form" method="post" action="/api/unlock">
        <input type="hidden" name="next" value={next} />
        <label className="field-label" htmlFor="passcode">
          Passcode
        </label>
        <input
          id="passcode"
          name="passcode"
          type="password"
          required
          autoFocus
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          autoComplete="current-password"
          enterKeyHint="go"
        />
        <button className="button" type="submit">
          Enter
        </button>
      </form>
    </>
  );
}

function ClosedNotice() {
  return (
    <div className="notice">
      <p>This reader is closed. Nobody can open the draft until READER_PASSCODE is set.</p>
      <ol className="steps">
        <li>
          On Vercel, open the project, then Settings, then Environment Variables. Add{" "}
          <code>READER_PASSCODE</code>.
        </li>
        <li>Redeploy. A variable added after a build does not apply until the next deploy.</li>
        <li>
          Locally, put the same name in <code>.env.local</code> and restart the server.
        </li>
      </ol>
      <p>Do not commit the passcode.</p>
    </div>
  );
}
