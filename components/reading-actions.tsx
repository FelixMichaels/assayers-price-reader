"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { numberInWords } from "@/lib/numbers";
import { readSavedPosition, type SavedPosition } from "@/lib/reading";

export type ChapterSummary = { slug: string; title: string; number: number };

type Target = { href: string; detail: string };

function chapterDetail(chapter: ChapterSummary) {
  return `Chapter ${numberInWords(chapter.number)}, ${chapter.title}`;
}

function continueTarget(chapters: ChapterSummary[], saved: SavedPosition | null): Target | null {
  if (!saved) return null;
  const index = chapters.findIndex((chapter) => chapter.slug === saved.slug);
  if (index < 0) return null;
  const chapter = chapters[index];
  if (saved.progress < 0.98) return { href: `/chapter/${chapter.slug}#resume`, detail: chapterDetail(chapter) };
  const following = chapters[index + 1];
  if (following) return { href: `/chapter/${following.slug}`, detail: chapterDetail(following) };
  return { href: "/feedback", detail: "A note for the author" };
}

export function ReadingActions({ chapters }: { chapters: ChapterSummary[] }) {
  const [saved, setSaved] = useState<SavedPosition | null>(null);

  useEffect(() => {
    setSaved(readSavedPosition());
  }, []);

  const first = chapters[0];
  if (!first) return null;
  const resume = continueTarget(chapters, saved);

  if (!resume) {
    return (
      <div className="actions">
        <Link className="button" href={`/chapter/${first.slug}`}>
          Start reading
          <span className="button-sub">{chapterDetail(first)}</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="actions">
      <Link className="button" href={resume.href}>
        Continue reading
        <span className="button-sub">{resume.detail}</span>
      </Link>
      <Link className="text-link" href={`/chapter/${first.slug}`}>
        Start from the beginning
      </Link>
    </div>
  );
}
