import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChapterNav } from "@/components/chapter-nav";
import { Markdown } from "@/components/markdown";
import { EndMark, OrnamentRule, VialMark } from "@/components/ornaments";
import { ReadingProgress } from "@/components/reading-progress";
import { chapterNeighbors, getChapter, getChapters } from "@/lib/chapters";
import { requireReader } from "@/lib/guard";
import { numberInWords } from "@/lib/numbers";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getChapters().map((chapter) => ({ slug: chapter.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) return { title: "Not found" };
  return { title: chapter.title };
}

export default async function ChapterPage({ params }: PageProps) {
  await requireReader();
  const { slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) notFound();

  const { prev, next } = chapterNeighbors(slug);

  return (
    <>
      <ReadingProgress slug={chapter.slug} targetId="chapter-text" />
      <article className="chapter page-column">
        <header className="chapter-head">
          <VialMark className="chapter-vial" />
          <h1 className="chapter-heading">
            <span className="chapter-number">Chapter {numberInWords(chapter.number)}</span>
            <span className="visually-hidden">: </span>
            <span className="chapter-title">{chapter.title}</span>
          </h1>
          <OrnamentRule className="chapter-rule" />
        </header>
        <div className="prose" id="chapter-text">
          <Markdown source={chapter.body} />
        </div>
        <EndMark className="end-mark" />
        <ChapterNav prev={prev} next={next} />
      </article>
    </>
  );
}
