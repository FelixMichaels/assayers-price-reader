import { ContentsList } from "@/components/contents-list";
import { Cover } from "@/components/cover";
import { OrnamentRule } from "@/components/ornaments";
import { ReadingActions } from "@/components/reading-actions";
import { getChapters } from "@/lib/chapters";
import { requireReader } from "@/lib/guard";

export default async function HomePage() {
  await requireReader();
  const chapters = getChapters();
  const list = chapters.map(({ slug, title, number }) => ({ slug, title, number }));

  return (
    <div className="home">
      <Cover />
      <section className="title-page" aria-label="About this draft">
        <p className="eyebrow">A private early draft</p>
        <p className="hook">Every spell in Lantrow costs a memory. Maren Thale reads what it leaves behind.</p>
        {list.length > 0 ? (
          <ReadingActions chapters={list} />
        ) : (
          <p className="quiet">No chapters are in this draft yet.</p>
        )}
        <p className="draft-note">Shared with friends for feedback.</p>

        {list.length > 0 ? (
          <nav className="contents" aria-labelledby="contents-heading">
            <h2 className="contents-heading" id="contents-heading">
              Contents
            </h2>
            <OrnamentRule className="contents-rule" />
            <ContentsList chapters={list} />
          </nav>
        ) : null}
      </section>
    </div>
  );
}
