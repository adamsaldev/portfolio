/**
 * Data-flow diagram in plain HTML/CSS (no image).
 *
 *   [Source] [Source] [Source]
 *              │
 *   ●────────●────────●────────◉
 *   01       02       03       04
 *   Step     Step     Step     Step
 *
 * Inputs sit in a row and feed a numbered timeline. On wide screens it runs
 * across, wrapping long pipelines into rows of 3 or 4; on phones it runs down
 * a rail. Labels always wrap, so nothing can overlap.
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
  // Steps per row on wide screens: one row up to 5, then even rows of 3 or 4.
  const cols = n <= 5 ? n : n === 6 ? 3 : 4;
  const last = n - 1;

  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-[color-mix(in_oklab,var(--fg)_2.5%,transparent)]">
      {caption !== null ? (
        <figcaption className="border-b border-line px-5 py-3.5 text-small font-medium sm:px-8">{caption}</figcaption>
      ) : null}

      <div className="px-5 py-7 sm:px-8 sm:py-9">
        {/* Inputs */}
        <p className="label">{sources.length > 1 ? "Inputs" : "Input"}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {sources.map((s) => (
            <li
              key={s}
              className="rounded-full border border-line-strong bg-bg px-3.5 py-1.5 text-small transition-colors duration-200 hover:border-fg"
            >
              {s}
            </li>
          ))}
        </ul>

        {/* Feed line into the pipeline */}
        <div aria-hidden className="ml-[0.6875rem] h-8 w-px bg-line-strong" />

        <ol
          className={`relative grid gap-y-0 md:gap-x-6 md:gap-y-9 ${COLS[cols] ?? ""}`}
        >
          {pipeline.map((step, i) => (
            <li
              key={step}
              className="relative grid grid-cols-[1.375rem_1fr] gap-x-4 pb-6 last:pb-0 md:grid-cols-1 md:content-start md:gap-y-3 md:pb-0"
            >
              {/* Rail: down on phones / long pipelines, across on wide screens */}
              {i < last ? (
                <>
                  <span
                    aria-hidden
                    className="absolute top-[1.375rem] bottom-0 left-[0.6875rem] w-px bg-line-strong md:hidden"
                  />
                  {(i + 1) % cols !== 0 ? (
                    <span
                      aria-hidden
                      className="absolute top-[0.6875rem] left-[1.375rem] hidden h-px w-[calc(100%+1.5rem-1.375rem)] bg-line-strong md:block"
                    />
                  ) : null}
                </>
              ) : null}

              <span
                aria-hidden
                className={`relative z-[1] grid size-[1.375rem] place-items-center rounded-full border font-mono text-[0.625rem] leading-none tabular-nums ${
                  i === last ? "border-fg bg-fg text-bg" : "border-line-strong bg-bg text-subtle"
                }`}
              >
                {i + 1}
              </span>
              <span className="pt-[0.125rem] text-body leading-snug font-medium text-pretty md:pt-0">
                <span className="sr-only">Step {i + 1}: </span>
                {step}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}

const COLS: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
  5: "md:grid-cols-5",
};
