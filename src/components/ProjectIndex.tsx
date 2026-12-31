"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDownRight } from "lucide-react";

export interface IndexItem {
  slug: string;
  name: string;
  category: string;
  year: string | null;
  /** Hero image for the hover preview; null when there isn't one. */
  image: string | null;
}

const ROW =
  "grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 px-5 py-4 sm:px-8 sm:py-6 md:grid-cols-[minmax(0,1fr)_16rem_6rem]";

function RowText({ item }: { item: IndexItem }) {
  return (
    <>
      <span className="min-w-0">
        <span className="index-name poster flex items-center gap-[0.2em] text-[clamp(2.25rem,6vw,5.25rem)] leading-[0.95]">
          {item.name}
          <ArrowDownRight aria-hidden className="index-arrow size-[0.6em] shrink-0" strokeWidth={2.25} />
        </span>
        <span className="mt-1 block text-small opacity-75 md:hidden">{item.category}</span>
      </span>
      <span className="hidden text-body opacity-80 md:block">{item.category}</span>
      <span className="text-right text-small whitespace-nowrap opacity-75 tabular-nums">{item.year}</span>
    </>
  );
}

/**
 * The project list as big type, edge to edge. Each row jumps to that
 * project's chapter below. On a mouse, an inverted copy of the row wipes up
 * over it and the project's image follows the pointer.
 */
export function ProjectIndex({ items }: { items: IndexItem[] }) {
  const [active, setActive] = useState<string | null>(null);
  const withImage = items.filter((i) => i.image);
  // The slide on show. Kept after the pointer leaves, so the preview closes on its picture.
  const [slide, setSlide] = useState(0);
  const preview = useRef<HTMLDivElement>(null);
  const current = useRef<string | null>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const frame = useRef(0);

  function activate(slug: string | null) {
    if (slug === current.current) return;
    current.current = slug;
    setActive(slug);
    const i = withImage.findIndex((p) => p.slug === slug);
    if (i >= 0) setSlide(i);
  }

  // Scrolling moves the rows under a still pointer, so check again what's beneath it.
  useEffect(() => {
    const onScroll = () => {
      if (!pointer.current || !current.current) return;
      const el = document.elementFromPoint(pointer.current.x, pointer.current.y);
      const slug = el?.closest<HTMLElement>("[data-index-slug]")?.dataset.indexSlug ?? null;
      if (slug === current.current) return;
      current.current = slug;
      setActive(slug);
      const i = items.filter((p) => p.image).findIndex((p) => p.slug === slug);
      if (i >= 0) setSlide(i);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [items]);

  function tick() {
    const el = preview.current;
    if (!el) return;
    pos.current.x += (target.current.x - pos.current.x) * 0.18;
    pos.current.y += (target.current.y - pos.current.y) * 0.18;
    el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
    const done =
      Math.abs(target.current.x - pos.current.x) < 0.3 && Math.abs(target.current.y - pos.current.y) < 0.3;
    frame.current = done ? 0 : requestAnimationFrame(tick);
  }

  function hover(e: React.PointerEvent, slug: string) {
    const el = preview.current;
    if (e.pointerType !== "mouse" || !el) return;
    pointer.current = { x: e.clientX, y: e.clientY };
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    // Sit to the right of the pointer, or to the left near the right edge.
    const x = e.clientX + 28 + w > window.innerWidth - 16 ? e.clientX - 28 - w : e.clientX + 28;
    const y = Math.min(Math.max(e.clientY - h / 2, 16), window.innerHeight - h - 16);
    target.current = { x, y };
    // Open where the pointer is instead of flying in from the last spot.
    if (!current.current) pos.current = { x, y };
    activate(slug);
    if (!frame.current) frame.current = requestAnimationFrame(tick);
  }

  return (
    <>
      <ul
        className="index-list mt-6 border-t border-line sm:mt-10"
        data-active={active ? "" : undefined}
        onPointerLeave={() => activate(null)}
      >
        {items.map((item) => (
          <li key={item.slug}>
            <a
              href={`#p-${item.slug}`}
              data-index-slug={item.slug}
              data-active={active === item.slug ? "" : undefined}
              className="index-row block border-b border-line"
              onPointerEnter={(e) => hover(e, item.slug)}
              onPointerMove={(e) => hover(e, item.slug)}
            >
              <span className={ROW}>
                <RowText item={item} />
              </span>
              <span aria-hidden className={`index-fill ${ROW}`}>
                <RowText item={item} />
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div
        ref={preview}
        aria-hidden
        className="index-preview bg-panel"
        data-on={withImage.some((i) => i.slug === active) ? "" : undefined}
      >
        <div className="index-slides" style={{ transform: `translateY(${-100 * slide}%)` }}>
          {withImage.map((item) => (
            <div key={item.slug} className="relative size-full">
              <Image src={item.image!} alt="" fill loading="eager" fetchPriority="low" sizes="420px" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
