import Link from "next/link";
import type { ChapterLink } from "@/lib/chapters";
import { numberInWords } from "@/lib/numbers";

function Kicker({ link, direction }: { link: ChapterLink; direction: string }) {
  const text = link.number == null ? link.kicker : `${direction} · Chapter ${numberInWords(link.number)}`;
  return <span className="nav-kicker">{text}</span>;
}

export function ChapterNav({ prev, next }: { prev: ChapterLink | null; next: ChapterLink | null }) {
  return (
    <nav className="chapter-nav" aria-label="Chapter navigation">
      {next ? (
        <Link className="nav-card nav-next" href={next.href} aria-label={next.label} rel="next">
          <Kicker link={next} direction="Next" />
          <span className="nav-title">{next.title}</span>
        </Link>
      ) : null}
      {prev ? (
        <Link className="nav-card nav-prev" href={prev.href} aria-label={prev.label} rel="prev">
          <Kicker link={prev} direction="Previous" />
          <span className="nav-title">{prev.title}</span>
        </Link>
      ) : null}
      <Link className="nav-contents" href="/">
        Back to contents
      </Link>
    </nav>
  );
}
