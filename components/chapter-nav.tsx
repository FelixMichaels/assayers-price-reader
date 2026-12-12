import Link from "next/link";
import type { ChapterLink } from "@/lib/chapters";

export function ChapterNav({
  prev,
  next,
  edge = "top",
}: {
  prev: ChapterLink | null;
  next: ChapterLink | null;
  edge?: "top" | "bottom";
}) {
  return (
    <nav
      className={edge === "bottom" ? "chapter-nav chapter-nav-bottom" : "chapter-nav"}
      aria-label={edge === "bottom" ? "Chapter navigation, end of page" : "Chapter navigation"}
    >
      <div className="nav-prev">
        {prev ? (
          <Link href={prev.href} aria-label={prev.label} rel="prev">
            <span className="nav-kicker">{prev.kicker}</span>
            <span className="nav-title">{prev.title}</span>
          </Link>
        ) : null}
      </div>
      <div className="nav-next">
        {next ? (
          <Link href={next.href} aria-label={next.label} rel="next">
            <span className="nav-kicker">{next.kicker}</span>
            <span className="nav-title">{next.title}</span>
          </Link>
        ) : null}
      </div>
      <div className="nav-contents">
        <Link href="/">Back to contents</Link>
      </div>
    </nav>
  );
}
