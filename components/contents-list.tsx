"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readSavedPosition } from "@/lib/reading";
import type { ChapterSummary } from "./reading-actions";

export function ContentsList({ chapters }: { chapters: ChapterSummary[] }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    setCurrent(readSavedPosition()?.slug ?? null);
  }, []);

  return (
    <ol className="toc">
      {chapters.map((chapter) => {
        const isCurrent = chapter.slug === current;
        return (
          <li key={chapter.slug} data-current={isCurrent ? "true" : undefined}>
            <Link href={`/chapter/${chapter.slug}`} aria-current={isCurrent ? "step" : undefined}>
              <span className="toc-num">{chapter.number}</span>
              <span className="toc-title">{chapter.title}</span>
              {isCurrent ? <span className="toc-mark">Last read</span> : null}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
