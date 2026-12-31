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

/**
 * The project list as big type. Each row jumps to that project's chapter
 * below. On a mouse, the project's image follows the pointer while a row
 * is hovered.
 */
export function ProjectIndex({ items }: { items: IndexItem[] }) {
  const [active, setActive] = useState<string | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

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

  function move(e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    const el = preview.current;
    if (!el) return;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    // Sit to the right of the pointer, or to the left near the right edge.
    const x = e.clientX + 28 + w > window.innerWidth - 16 ? e.clientX - 28 - w : e.clientX + 28;
    const y = Math.min(Math.max(e.clientY - h / 2, 16), window.innerHeight - h - 16);
    target.current = { x, y };
    if (!active) pos.current = { x, y };
    if (!frame.current) frame.current = requestAnimationFrame(tick);
  }

  const shown = items.find((i) => i.slug === active && i.image);

  return (
    <>
      <ul className="index-list mt-6 border-t border-line sm:mt-10" onPointerLeave={() => setActive(null)}>
        {items.map((item) => (
          <li key={item.slug}>
            <a
              href={`#p-${item.slug}`}
              className="index-row grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 border-b border-line py-4 sm:py-6 md:grid-cols-[minmax(0,1fr)_18rem_7rem]"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setActive(item.slug);
              }}
              onPointerMove={move}
            >
              <span className="min-w-0">
                <span className="index-name poster flex items-center gap-[0.2em] text-[clamp(2.25rem,6vw,5.25rem)] leading-[0.95]">
                  {item.name}
                  <ArrowDownRight aria-hidden className="index-arrow size-[0.6em] shrink-0" strokeWidth={2.25} />
                </span>
                <span className="mt-1 block text-small text-subtle md:hidden">{item.category}</span>
              </span>
              <span className="hidden text-body text-muted md:block">{item.category}</span>
              <span className="text-right text-small whitespace-nowrap text-subtle tabular-nums">{item.year}</span>
            </a>
          </li>
        ))}
      </ul>

      <div ref={preview} aria-hidden className="index-preview bg-panel" data-on={shown ? "" : undefined}>
        {items.map((item) =>
          item.image ? (
            <Image
              key={item.slug}
              src={item.image}
              alt=""
              fill
              sizes="420px"
              className={`object-cover transition-opacity duration-300 ${active === item.slug ? "opacity-100" : "opacity-0"}`}
            />
          ) : null,
        )}
      </div>
    </>
  );
}
