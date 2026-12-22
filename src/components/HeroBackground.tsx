"use client";

import { useEffect, useState } from "react";
import Waves from "@/components/reactbits/Waves";

/** Reads the current ink color, so the waves follow light/dark mode. */
function useInk() {
  const [ink, setInk] = useState<string | null>(null);
  useEffect(() => {
    const read = () => setInk(getComputedStyle(document.documentElement).getPropertyValue("--fg").trim() || null);
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", read);
    return () => {
      mo.disconnect();
      mq.removeEventListener("change", read);
    };
  }, []);
  return ink;
}

/**
 * Contour-like wave lines behind the hero, in the page's ink. They bend
 * around the pointer and ripple on click.
 */
export function HeroBackground() {
  const ink = useInk();
  if (!ink) return null;
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 opacity-[0.22] [mask-image:linear-gradient(to_bottom,black_50%,transparent)]"
    >
      <Waves
        lineColor={ink}
        spacing={14}
        lineWidth={1}
        amplitude={36}
        scale={1.2}
        twist={0.8}
        speed={0.4}
        rotation={-12}
        mouseRadius={180}
        clickRipple
        intro
        fade={0.15}
      />
    </div>
  );
}
