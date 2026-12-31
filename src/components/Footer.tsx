import { ArrowUp } from "lucide-react";
import { personal } from "@/data/portfolio";
import { AsciiField } from "@/components/AsciiField";
import { Container } from "@/components/Container";

/**
 * Sits under the page (see .curtain in the layout) and is uncovered as the
 * last section scrolls away: inverted colors, the moving ASCII field, and
 * the name set across the full width.
 */
export function Footer() {
  return (
    <footer className="site-footer sticky bottom-0 z-0 overflow-clip">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[60%] opacity-[0.35] [mask-image:linear-gradient(to_bottom,black,transparent)]">
        <AsciiField className="block size-full" />
      </div>
      <Container wide className="relative">
        <div className="flex items-center justify-between gap-4 pt-6 text-small text-muted">
          <p>© {personal.name}</p>
          <a
            href="#top"
            className="group -mr-2 inline-flex h-10 items-center gap-1.5 px-2 transition-colors duration-200 hover:text-fg"
          >
            Back to top
            <ArrowUp
              aria-hidden
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          </a>
        </div>
        <div className="[container-type:inline-size]">
          <p aria-hidden className="footer-mark poster -ml-[0.05em] pt-[7vh] pb-[2.5vh] text-[18.5cqw] leading-[0.95] whitespace-nowrap">
            {personal.name}
          </p>
        </div>
      </Container>
    </footer>
  );
}
