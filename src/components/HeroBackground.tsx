"use client";

import { useEffect, useState } from "react";
import Threads from "@/components/reactbits/Threads";

/** Reads the current ink color, so the threads follow light/dark mode. */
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
 * Fine flowing lines behind the hero, in the page's ink with Gator orange
 * running through them. They lean away from the pointer.
 */
export function HeroBackground() {
  const ink = useInk();
  if (!ink) return null;
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 opacity-[0.28] [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
    >
      <Threads
        key={ink}
        color={ink}
        accentColor="#fa4616"
        lineCount={60}
        amplitude={1.2}
        distance={0.3}
        thickness={0.5}
        speed={0.35}
        angle={18}
        enableMouseInteraction
      />
    </div>
  );
}
