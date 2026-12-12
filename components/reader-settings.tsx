"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  THEME_COLORS,
  THEME_STORAGE_KEY,
  TEXT_SIZE_STORAGE_KEY,
  isTextSize,
  isTheme,
  type TextSize,
  type Theme,
} from "@/lib/theme";

const SIZE_OPTIONS: { value: TextSize; label: string }[] = [
  { value: "s", label: "Small" },
  { value: "m", label: "Medium" },
  { value: "l", label: "Large" },
  { value: "xl", label: "Extra large" },
];

const THEME_OPTIONS: { value: Theme; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "sepia", label: "Sepia" },
  { value: "dark", label: "Dark" },
];

function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Private browsing can block storage. The choice still applies for this visit. */
  }
}

function currentTheme(): Theme {
  const explicit = document.documentElement.getAttribute("data-theme");
  if (isTheme(explicit)) return explicit;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ReaderSettings() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme | null>(null);
  const [size, setSize] = useState<TextSize>("m");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    setTheme(currentTheme());
    const savedSize = document.documentElement.getAttribute("data-text-size");
    if (isTextSize(savedSize)) setSize(savedSize);
  }, []);

  useEffect(() => {
    const header = wrapperRef.current?.closest("header");
    if (header) header.dataset.settingsOpen = String(open);
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function chooseTheme(next: Theme) {
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    store(THEME_STORAGE_KEY, next);
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute("content", THEME_COLORS[next]);
    });
  }

  function chooseSize(next: TextSize) {
    setSize(next);
    document.documentElement.setAttribute("data-text-size", next);
    store(TEXT_SIZE_STORAGE_KEY, next);
  }

  return (
    <div className="settings" ref={wrapperRef}>
      <button
        ref={buttonRef}
        type="button"
        className="settings-button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="settings-glyph" aria-hidden="true">
          Aa
        </span>
        <span className="settings-label">Reading settings</span>
      </button>
      <div className="settings-panel" id={panelId} hidden={!open}>
        <fieldset className="settings-group">
          <legend>Text size</legend>
          <div className="size-options">
            {SIZE_OPTIONS.map((option, index) => (
              <label className={`size-option size-${option.value}`} key={option.value}>
                <input
                  type="radio"
                  name="text-size"
                  value={option.value}
                  checked={size === option.value}
                  onChange={() => chooseSize(option.value)}
                />
                <span className="option-face" style={{ fontSize: `${0.8 + index * 0.2}rem` }} aria-hidden="true">
                  A
                </span>
                <span className="visually-hidden">{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="settings-group">
          <legend>Page</legend>
          <div className="theme-options">
            {THEME_OPTIONS.map((option) => (
              <label className={`theme-option theme-${option.value}`} key={option.value}>
                <input
                  type="radio"
                  name="page-theme"
                  value={option.value}
                  checked={theme === option.value}
                  onChange={() => chooseTheme(option.value)}
                />
                <span className="option-face">
                  <span className="swatch" aria-hidden="true" />
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
}
