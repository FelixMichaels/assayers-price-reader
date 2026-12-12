import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="chapter-title">This page is not in the draft.</h1>
      <p className="lede">
        <Link href="/">Back to contents</Link>
      </p>
    </>
  );
}
