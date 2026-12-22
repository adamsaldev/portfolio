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
      <div className="bg-bg pb-10">
        <Container wide>
          <div className="flex flex-col gap-3 border-t border-line pt-5 text-small text-subtle sm:flex-row sm:items-center sm:justify-between">
            <p>© {personal.name}</p>
            <p className="hidden sm:block">
              Press <span className="kbd">⌘K</span> to navigate
            </p>
            <a href="#top" className="link-quiet self-start sm:self-auto">
              Back to top
            </a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
