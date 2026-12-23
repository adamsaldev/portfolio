import { ArrowUp } from "lucide-react";
import { personal } from "@/data/portfolio";
import { AsciiField } from "@/components/AsciiField";
import { Container } from "@/components/Container";

export function Footer() {
  return (
    <footer className="pt-8">
      {/* The moving ASCII field, above the bottom row and never behind it. */}
      <div
        aria-hidden
        className="pointer-events-none h-40 opacity-[0.3] [mask-image:linear-gradient(to_bottom,transparent,black_60%)] sm:h-56"
      >
        <AsciiField className="block size-full" />
      </div>
      <div className="bg-bg">
        <Container wide>
          <div className="flex items-center justify-between gap-4 border-t border-line py-4 text-small text-subtle">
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
        </Container>
      </div>
    </footer>
  );
}
