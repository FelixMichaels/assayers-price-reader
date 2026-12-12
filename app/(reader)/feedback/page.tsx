import type { Metadata } from "next";
import { ChapterNav } from "@/components/chapter-nav";
import { getChapters } from "@/lib/chapters";
import { requireReader } from "@/lib/guard";

export const metadata: Metadata = {
  title: "A note for the author",
};

const QUESTIONS = [
  "Where did you get bored, or where did you skim?",
  "Who do you think did it, and when did you first suspect them?",
  "Would you click through to chapter 11?",
  "Which character did you like most?",
];

export default async function FeedbackPage() {
  await requireReader();
  const chapters = getChapters();
  const last = chapters[chapters.length - 1];
  const prev = last
    ? {
        href: `/chapter/${last.slug}`,
        kicker: "Previous chapter",
        title: last.title,
        label: `Previous chapter: ${last.title}`,
      }
    : null;

  return (
    <article>
      <ChapterNav prev={prev} next={null} />
      <p className="eyebrow">After chapter {chapters.length || 10}</p>
      <h1 className="chapter-title">A note for the author</h1>
      <p className="lede">
        This is as far as the draft goes. If you have a minute, text your answers to M. L. There is
        no form on this site.
      </p>
      <ol className="questions">
        {QUESTIONS.map((question) => (
          <li key={question}>{question}</li>
        ))}
      </ol>
      <ChapterNav prev={prev} next={null} edge="bottom" />
    </article>
  );
}
