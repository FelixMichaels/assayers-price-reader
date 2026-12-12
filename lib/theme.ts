export const THEME_STORAGE_KEY = "assayers-price-theme";
export const TEXT_SIZE_STORAGE_KEY = "assayers-price-text-size";
export const LAST_CHAPTER_STORAGE_KEY = "assayers-price-last-chapter";
export const LAST_POSITION_STORAGE_KEY = "assayers-price-last-position";

export const THEMES = ["light", "sepia", "dark"] as const;
export type Theme = (typeof THEMES)[number];

export const TEXT_SIZES = ["s", "m", "l", "xl"] as const;
export type TextSize = (typeof TEXT_SIZES)[number];

export const THEME_COLORS: Record<Theme, string> = {
  light: "#f4efe4",
  sepia: "#efe3cb",
  dark: "#0f1724",
};

export function isTheme(value: unknown): value is Theme {
  return typeof value === "string" && (THEMES as readonly string[]).includes(value);
}

export function isTextSize(value: unknown): value is TextSize {
  return typeof value === "string" && (TEXT_SIZES as readonly string[]).includes(value);
}

// Runs before first paint so a saved theme or text size never flashes in late.
export const themeBootScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(${JSON.stringify(THEMES)}.indexOf(t)>-1){d.setAttribute("data-theme",t);var c=${JSON.stringify(
  THEME_COLORS,
)}[t];document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.setAttribute("content",c);});}var s=localStorage.getItem(${JSON.stringify(
  TEXT_SIZE_STORAGE_KEY,
)});if(${JSON.stringify(TEXT_SIZES)}.indexOf(s)>-1)d.setAttribute("data-text-size",s);}catch(e){}})();`;
