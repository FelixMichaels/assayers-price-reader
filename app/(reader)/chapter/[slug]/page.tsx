import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChapterNav } from "@/components/chapter-nav";
import { Markdown } from "@/components/markdown";
import { RememberChapter } from "@/components/remember-chapter";
import { chapterNeighbors, getChapter, getChapters } from "@/lib/chapters";
import { requireReader } from "@/lib/guard";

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

  const total = getChapters().length;
  const { prev, next } = chapterNeighbors(slug);

  return (
    <article>
      <ChapterNav prev={prev} next={next} />
      <p className="eyebrow">
        Chapter {chapter.number} of {total}
      </p>
      <h1 className="chapter-title">{chapter.title}</h1>
      <div className="prose">
        <Markdown source={chapter.body} />
      </div>
      <ChapterNav prev={prev} next={next} edge="bottom" />
      <RememberChapter slug={chapter.slug} />
    </article>
  );
}
