import type { ReactNode } from "react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";

/**
 * Section with a heading on a hairline, content below. Home sections use the
 * big poster heading at the wide measure; `compact` (project pages) keeps
 * a smaller heading at the reading measure.
 */
export function Section({
  id,
  label,
  aside,
  children,
  compact = false,
}: {
  id?: string;
  label: string;
  /** Small text on the right of the label row (e.g. a count). */
  aside?: ReactNode;
  children: ReactNode;
  /** Tighter vertical rhythm, used on project pages. */
  compact?: boolean;
}) {
  const headingId = id ? `${id}-label` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`relative scroll-mt-16 ${compact ? "py-12 sm:py-16" : "py-20 sm:py-28"}`}
    >
      <Container wide={!compact}>
        <Reveal
          className={`flex items-baseline justify-between gap-6 ${compact ? "border-t border-line pt-5" : ""}`}
        >
          <h2
            id={headingId}
            className={
              compact ? "text-[clamp(1.5rem,2.4vw,1.875rem)] leading-[1.15] font-semibold tracking-[-0.022em]" : "poster text-[clamp(2.5rem,6vw,5rem)] leading-none"
            }
          >
            {compact ? label : <span className="wipe">{label}</span>}
          </h2>
          {aside ? <span className="text-small text-subtle tabular-nums">{aside}</span> : null}
        </Reveal>
        <div className={compact ? "mt-6 sm:mt-8" : "mt-8 sm:mt-12"}>{children}</div>
      </Container>
    </section>
  );
}
