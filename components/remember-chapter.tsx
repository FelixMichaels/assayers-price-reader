"use client";

import { useEffect } from "react";
import { LAST_CHAPTER_STORAGE_KEY } from "@/lib/theme";

export function RememberChapter({ slug }: { slug: string }) {
  useEffect(() => {
    try {
      localStorage.setItem(LAST_CHAPTER_STORAGE_KEY, slug);
    } catch {
      /* Ignore storage failures. Reading still works. */
    }
  }, [slug]);

  return null;
}
