"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Wraps the project chapters, which stack like cards: each one sticks once
 * its bottom edge reaches the bottom of the screen, and the next slides up
 * over it while the one underneath sinks back (--cover, 0 → 1). A card that's
 * partly covered is marked data-sinking; once fully covered it's data-buried
 * and its animated background stops, so only what's on screen is drawn.
 *
 * Also paints the sticky header in the colors of the chapter beneath it.
 * Without JS the chapters are plain full-width sections.
 */
export function ChapterColors({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const chapters = Array.from(root.querySelectorAll<HTMLElement>("[data-chapter]"));
    if (chapters.length === 0) return;
    const html = document.documentElement;
    root.dataset.stack = "";

    // Stick when the bottom edge meets the bottom of the screen, so tall
    // chapters are read in full before the next one covers them.
    const place = () => {
      for (const el of chapters) {
        const top = Math.min(0, innerHeight - el.offsetHeight);
        el.style.top = `${top}px`;
        el.style.setProperty("--origin", `${-top}px`);
      }
    };

    const covers: string[] = [];
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = innerHeight;
      let top: HTMLElement | null = null;
      chapters.forEach((el, i) => {
        const next = chapters[i + 1];
        const p = next ? Math.min(1, Math.max(0, (vh - next.getBoundingClientRect().top) / vh)) : 0;
        const cover = p.toFixed(3);
        if (cover !== covers[i]) {
          covers[i] = cover;
          el.style.setProperty("--cover", cover);
          el.toggleAttribute("data-sinking", p > 0 && p < 1);
          el.toggleAttribute("data-buried", p === 1);
        }
        // The header takes the colors of the topmost chapter under it.
        const r = el.getBoundingClientRect();
        if (r.top <= 28 && r.bottom >= 28) top = el;
      });
      const el = top as HTMLElement | null;
      if (!el) {
        delete html.dataset.overChapter;
        return;
      }
      html.style.setProperty("--hdr-bg", el.dataset.bg ?? "");
      html.style.setProperty("--hdr-fg", el.dataset.fg ?? "");
      html.style.setProperty("--hdr-dim", el.dataset.dim ?? "");
      html.dataset.overChapter = "";
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    place();
    update();
    const ro = new ResizeObserver(() => {
      place();
      onScroll();
    });
    chapters.forEach((c) => ro.observe(c));
    addEventListener("resize", place);
    addEventListener("scroll", onScroll, { passive: true });

    return () => {
      ro.disconnect();
      removeEventListener("resize", place);
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      delete root.dataset.stack;
      delete html.dataset.overChapter;
      chapters.forEach((c) => {
        c.style.top = "";
        c.style.removeProperty("--cover");
        c.removeAttribute("data-sinking");
        c.removeAttribute("data-buried");
        c.style.removeProperty("--origin");
      });
    };
  }, []);

  return (
    <div ref={ref} className="chapters">
      {children}
    </div>
  );
}
