import type { ReactNode } from "react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";

/** Section: Apple-style headline + optional aside, content below. */
export function Section({
  id,
  label,
  aside,
  children,
  compact = false,
  intro,
}: {
  id?: string;
  label: string;
  /** Small text on the right of the label row (e.g. a count). */
  aside?: ReactNode;
  children: ReactNode;
  /** Tighter vertical rhythm, used on project pages. */
  compact?: boolean;
  /** Optional supporting line under the headline. */
  intro?: string;
}) {
  const headingId = id ? `${id}-label` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`relative scroll-mt-16 ${compact ? "py-8 sm:py-10" : "py-14 sm:py-20"}`}
    >
      <Container>
        <Reveal className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <h2 id={headingId} className={compact ? "text-title font-semibold" : "text-[2rem] leading-[1.1] font-semibold tracking-[-0.015em] sm:text-heading"}>
              {label}
            </h2>
            {intro ? <p className="mt-2 max-w-[34rem] text-lead text-muted">{intro}</p> : null}
          </div>
          {aside ? <span className="text-small text-subtle tabular-nums">{aside}</span> : null}
        </Reveal>
        <div className={compact ? "mt-5 sm:mt-6" : "mt-8 sm:mt-10"}>{children}</div>
      </Container>
    </section>
  );
}
