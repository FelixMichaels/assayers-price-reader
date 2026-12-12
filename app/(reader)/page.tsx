import Link from "next/link";
import { ContinueReading } from "@/components/continue-reading";
import { getChapters } from "@/lib/chapters";
import { requireReader } from "@/lib/guard";

export default async function HomePage() {
  await requireReader();
  const chapters = getChapters();
  const first = chapters[0];
  const list = chapters.map(({ slug, title, number }) => ({ slug, title, number }));

  return (
    <>
      <h1 className="home-title">The Assayer&apos;s Price</h1>
      <p className="byline">by M. L.</p>
      <hr className="rule" />
      <p className="lede">A private early draft, shared with friends for feedback.</p>
      {first ? (
        <div className="actions">
          <Link className="button" href={`/chapter/${first.slug}`}>
            Start reading
          </Link>
          <ContinueReading chapters={list} />
        </div>
      ) : (
        <p className="quiet">No chapters are in this draft yet.</p>
      )}
      <h2 className="section-label">Contents</h2>
      <ol className="toc">
        {chapters.map((chapter) => (
          <li key={chapter.slug}>
            <Link href={`/chapter/${chapter.slug}`}>
              <span className="toc-num">{chapter.number}</span>
              <span className="toc-title">{chapter.title}</span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
