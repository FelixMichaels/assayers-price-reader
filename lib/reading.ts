import { LAST_CHAPTER_STORAGE_KEY, LAST_POSITION_STORAGE_KEY } from "./theme";

export type SavedPosition = { slug: string; progress: number };

export function readSavedPosition(): SavedPosition | null {
  try {
    const raw = localStorage.getItem(LAST_POSITION_STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        const { slug, progress } = parsed as Record<string, unknown>;
        if (typeof slug === "string" && typeof progress === "number" && Number.isFinite(progress)) {
          return { slug, progress: Math.min(1, Math.max(0, progress)) };
        }
      }
    }
    const legacy = localStorage.getItem(LAST_CHAPTER_STORAGE_KEY);
    return legacy ? { slug: legacy, progress: 0 } : null;
  } catch {
    return null;
  }
}

export function savePosition(position: SavedPosition): void {
  try {
    localStorage.setItem(LAST_CHAPTER_STORAGE_KEY, position.slug);
    localStorage.setItem(LAST_POSITION_STORAGE_KEY, JSON.stringify(position));
  } catch {
    /* Private browsing can block storage. Reading still works. */
  }
}
