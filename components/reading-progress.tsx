"use client";

import { useEffect, useRef } from "react";
import { readSavedPosition, savePosition } from "@/lib/reading";

const RESUME_HASH = "#resume";

function measure(text: HTMLElement) {
  const top = text.getBoundingClientRect().top + window.scrollY;
  const span = Math.max(1, text.offsetHeight);
  return { top, span };
}

function progressOf(text: HTMLElement): number {
  const { top, span } = measure(text);
  const read = window.scrollY + window.innerHeight - top;
  return Math.min(1, Math.max(0, read / span));
}

// Tracks how far through the chapter text the reader is, saves it, and restores it for "Continue reading".
export function ReadingProgress({ slug, targetId }: { slug: string; targetId: string }) {
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const text = document.getElementById(targetId);
    if (!text) return;
    let frame = 0;
    let lastSaved = 0;
    let progress = progressOf(text);

    function paint() {
      frame = 0;
      if (!text) return;
      progress = progressOf(text);
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
      const now = Date.now();
      if (now - lastSaved > 600) {
        lastSaved = now;
        savePosition({ slug, progress });
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function flush() {
      savePosition({ slug, progress });
    }

    const saved = readSavedPosition();
    const resuming = window.location.hash === RESUME_HASH;
    if (resuming) history.replaceState(history.state, "", window.location.pathname + window.location.search);

    if (resuming && saved && saved.slug === slug && saved.progress > 0.02) {
      const target = saved.progress;
      document.fonts.ready.then(() =>
        requestAnimationFrame(() => {
          const { top, span } = measure(text);
          window.scrollTo({ top: Math.max(0, top + target * span - window.innerHeight), behavior: "instant" });
          schedule();
        }),
      );
    } else {
      paint();
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pagehide", flush);
      if (frame) cancelAnimationFrame(frame);
      flush();
    };
  }, [slug, targetId]);

  return (
    <div className="reading-progress" aria-hidden="true">
      <span ref={barRef} />
    </div>
  );
}
