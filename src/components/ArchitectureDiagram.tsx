import type { CSSProperties } from "react";

/**
 * Flowchart in plain HTML/CSS: input boxes feed numbered step boxes joined
 * by arrows.
 *
 *   [Input] [Input]
 *       ↓
 *   [01 Step] → [02 Step] → [03 Step] → [04 Step]
 *                                            ↓
 *   [08 Step] ← [07 Step] ← [06 Step] ← [05 Step]
 *
 * Boxes in a row share a height and labels wrap, so nothing overlaps. Long
 * pipelines snake across rows on wide screens; phones get one column.
 */
export function ArchitectureDiagram({
  sources,
  pipeline,
  caption = "How data flows",
}: {
  sources: string[];
  pipeline: string[];
  /** Title above the diagram. null hides it. */
  caption?: string | null;
}) {
  const n = pipeline.length;
  const cols = n <= 5 ? n : n === 6 ? 3 : 4;
  const last = n - 1;

  return (
    <figure className="rounded-xl border border-line bg-bg-raised">
      {caption !== null ? (
        <figcaption className="border-b border-line px-5 py-3.5 text-small font-medium sm:px-7">{caption}</figcaption>
      ) : null}

      <div className="px-5 py-7 sm:px-7 sm:py-8" style={{ "--cols": cols } as CSSProperties}>
        <p className="text-small font-medium text-subtle">{sources.length > 1 ? "Inputs" : "Input"}</p>
        <ul className="mt-2.5 flex flex-wrap gap-2">
          {sources.map((s) => (
            <li
              key={s}
              className="rounded-md border border-dashed border-line-strong bg-bg px-3 py-1.5 text-small text-muted"
            >
              {s}
            </li>
          ))}
        </ul>

        {/* Into the first step */}
        <div className="relative h-11">
          <Arrow
            dir="down"
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 md:left-[calc((100%-(var(--cols)-1)*2.5rem)/var(--cols)/2)]"
          />
        </div>

        <ol className="grid gap-y-10 md:grid-cols-[repeat(var(--cols),minmax(0,1fr))] md:gap-x-10">
          {pipeline.map((step, i) => {
            const row = Math.floor(i / cols);
            const reversed = row % 2 === 1;
            const col = reversed ? cols - (i % cols) : (i % cols) + 1;
            const endOfRow = (i + 1) % cols === 0;
            const final = i === last;
            return (
              <li
                key={step}
                className={`relative flex flex-col rounded-lg border px-4 py-3.5 md:[grid-column:var(--c)] md:[grid-row:var(--r)] ${
                  final ? "border-fg bg-fg text-bg" : "border-line-strong bg-bg"
                }`}
                style={{ "--c": col, "--r": row + 1 } as CSSProperties}
              >
                <span className={`font-mono text-meta tabular-nums ${final ? "opacity-60" : "text-subtle"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-1.5 text-small leading-snug font-medium text-pretty">{step}</span>

                {i < last ? (
                  <>
                    <Arrow dir="down" className="absolute top-full left-1/2 h-10 -translate-x-1/2 md:hidden" />
                    {endOfRow ? (
                      <Arrow dir="down" className="absolute top-full left-1/2 hidden h-10 -translate-x-1/2 md:flex" />
                    ) : (
                      <Arrow
                        dir={reversed ? "left" : "right"}
                        className={`absolute top-1/2 hidden w-10 -translate-y-1/2 md:flex ${
                          reversed ? "right-full" : "left-full"
                        }`}
                      />
                    )}
                  </>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </figure>
  );
}

/** A thin arrow that fills its box along one axis: a hairline, then a fixed-size head. */
export function Arrow({ dir, className = "" }: { dir: "down" | "right" | "left"; className?: string }) {
  const vertical = dir === "down";
  const head = (
    <svg aria-hidden viewBox="0 0 10 10" className="size-2.5 shrink-0" fill="none">
      <path
        d={vertical ? "M1.5 3.5 L5 7.5 L8.5 3.5" : dir === "right" ? "M3.5 1.5 L7.5 5 L3.5 8.5" : "M6.5 1.5 L2.5 5 L6.5 8.5"}
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
  const line = <span className={`bg-current ${vertical ? "w-px flex-1 -mb-[0.3125rem]" : "h-px flex-1"} ${dir === "right" ? "-mr-[0.3125rem]" : dir === "left" ? "-ml-[0.3125rem]" : ""}`} />;
  return (
    <span
      aria-hidden
      className={`flex items-center text-subtle ${vertical ? "flex-col py-1.5" : "px-1.5"} ${className}`}
    >
      {dir === "left" ? (
        <>
          {head}
          {line}
        </>
      ) : (
        <>
          {line}
          {head}
        </>
      )}
    </span>
  );
}
