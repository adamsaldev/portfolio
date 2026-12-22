"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Wraps the project chapters. Each chapter carries its own background in
 * `data-bg`; once JS runs, the chapters go transparent and this wrapper
 * fades to the color of whichever chapter crosses the middle of the screen.
 * Without JS each chapter simply keeps its own background.
 */
export function ChapterColors({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const chapters = Array.from(root.querySelectorAll<HTMLElement>("[data-chapter]"));
    if (chapters.length === 0) return;

    const show = (el: HTMLElement) => {
      if (el.dataset.bg) root.style.setProperty("--live-bg", el.dataset.bg);
    };
    show(chapters[0]);
    root.dataset.live = "";

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) show(e.target as HTMLElement);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    chapters.forEach((c) => io.observe(c));

    // The sticky header takes on the colors of the chapter beneath it.
    const html = document.documentElement;
    const under = new Set<HTMLElement>();
    const paintHeader = () => {
      const el = chapters.find((c) => under.has(c));
      if (!el) {
        delete html.dataset.overChapter;
        return;
      }
      html.style.setProperty("--hdr-bg", el.dataset.bg ?? "");
      html.style.setProperty("--hdr-fg", el.dataset.fg ?? "");
      html.style.setProperty("--hdr-dim", el.dataset.dim ?? "");
      html.dataset.overChapter = "";
    };
    const top = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) under.add(e.target as HTMLElement);
          else under.delete(e.target as HTMLElement);
        }
        paintHeader();
      },
      // A 1px line through the middle of the 56px header.
      { rootMargin: `-28px 0px -${Math.max(window.innerHeight - 29, 0)}px 0px` },
    );
    chapters.forEach((c) => top.observe(c));

    return () => {
      io.disconnect();
      top.disconnect();
      delete root.dataset.live;
      delete html.dataset.overChapter;
    };
  }, []);

  return (
    <div ref={ref} className="chapters">
      {children}
    </div>
  );
}
