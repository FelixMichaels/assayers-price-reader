"use client";

import { THEME_STORAGE_KEY } from "@/lib/theme";

const PAPER = "#f3efe6";
const INK = "#121820";

function currentAppearance(): "light" | "dark" {
  const explicit = document.documentElement.getAttribute("data-theme");
  if (explicit === "light" || explicit === "dark") return explicit;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function syncThemeColor(appearance: "light" | "dark") {
  const color = appearance === "dark" ? INK : PAPER;
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute("content", color);
  });
}

export function ThemeToggle() {
  function toggle() {
    const next = currentAppearance() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* Private browsing can block storage. The choice still applies for this visit. */
    }
    syncThemeColor(next);
  }

  return (
    <button type="button" className="theme-toggle" aria-label="Switch between light and dark" onClick={toggle}>
      <span className="when-light">Dark</span>
      <span className="when-dark">Light</span>
    </button>
  );
}
