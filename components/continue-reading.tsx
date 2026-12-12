"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LAST_CHAPTER_STORAGE_KEY } from "@/lib/theme";

type Item = { slug: string; title: string; number: number };

export function ContinueReading({ chapters }: { chapters: Item[] }) {
  const [slug, setSlug] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LAST_CHAPTER_STORAGE_KEY);
      if (saved && chapters.some((chapter) => chapter.slug === saved)) setSlug(saved);
    } catch {
      setSlug(null);
    }
  }, [chapters]);

  if (!slug) return null;
  const chapter = chapters.find((item) => item.slug === slug);
  if (!chapter) return null;

  return (
    <Link className="button button-quiet" href={`/chapter/${chapter.slug}`}>
      Continue reading
      <span className="button-sub">
        Chapter {chapter.number}, {chapter.title}
      </span>
    </Link>
  );
}
