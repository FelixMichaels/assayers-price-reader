"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ReaderSettings } from "./reader-settings";

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let lastY = window.scrollY;
    let frame = 0;

    function update() {
      frame = 0;
      if (!header) return;
      const y = window.scrollY;
      const pinned = header.dataset.settingsOpen === "true" || header.contains(document.activeElement);
      if (y < 96 || pinned) header.dataset.hidden = "false";
      else if (y > lastY + 10) header.dataset.hidden = "true";
      else if (y < lastY - 10) header.dataset.hidden = "false";
      if (Math.abs(y - lastY) > 10) lastY = y;
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function onFocusIn() {
      if (header) header.dataset.hidden = "false";
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    header.addEventListener("focusin", onFocusIn);
    return () => {
      window.removeEventListener("scroll", onScroll);
      header.removeEventListener("focusin", onFocusIn);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef} data-hidden="false">
      <div className="header-inner">
        <Link className="wordmark" href="/">
          The Assayer&rsquo;s Price
        </Link>
        <ReaderSettings />
      </div>
    </header>
  );
}
