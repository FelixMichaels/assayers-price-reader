import Link from "next/link";
import { OrnamentRule } from "@/components/ornaments";

export default function NotFound() {
  return (
    <main id="main" className="page-column not-found">
      <p className="eyebrow">Not in the ledger</p>
      <h1 className="chapter-heading">
        <span className="chapter-title">This page is not in the draft.</span>
      </h1>
      <OrnamentRule className="chapter-rule" />
      <p className="lede">
        <Link className="text-link" href="/">
          Back to contents
        </Link>
      </p>
    </main>
  );
}
