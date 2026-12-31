"use client";

import Grainient from "@/components/reactbits/Grainient";

/**
 * A slow, smooth gradient behind a project chapter, in that chapter's own
 * colors, with no grain. It fades
 * out at the top and bottom edges so the flat chapter color carries the
 * transitions between chapters. Stirs gently under the pointer.
 */
export function ChapterBackground({ colors }: { colors: string[] }) {
  return (
    <div
      aria-hidden
      className="chapter-bg pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]"
    >
      <Grainient
        colors={colors}
        angle={60}
        speed={0.5}
        flow={0.7}
        silk={0.25}
        grainAmount={0}
        clickSwirl={false}
        intro={false}
        dpr={1}
      />
    </div>
  );
}
