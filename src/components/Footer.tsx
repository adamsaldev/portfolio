import { personal } from "@/data/portfolio";
import { Container } from "@/components/Container";

/** Year is baked in at build time; every deploy refreshes it. */
async function year() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  return (
    <footer className="pt-8 pb-10">
      <Container>
        <div className="flex flex-col gap-3 border-t border-line pt-5 text-meta text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            Copyright © {await year()} {personal.name}. Designed and built with Next.js.
          </p>
          <p className="hidden sm:block">
            Press <span className="kbd">⌘K</span> to navigate
          </p>
          <a href="#top" className="link-quiet self-start sm:self-auto">
            Back to top
          </a>
        </div>
      </Container>
    </footer>
  );
}
