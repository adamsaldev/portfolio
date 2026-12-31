import Link from "next/link";
import { navigation, personal, socials } from "@/data/portfolio";
import { Container } from "@/components/Container";
import { linkIcon } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { resumeLink } from "@/lib/links";
import { isDraft, isPending } from "@/lib/site";

interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  /** Hidden on phones, where there's no room and the page itself covers it. */
  wideOnly?: boolean;
}

function navItems(): NavItem[] {
  const outbound = [resumeLink(), socials.github].filter((l) => isDraft || !isPending(l.href));
  return [
    ...navigation.sections.map((s) => ({ label: s.label, href: s.href, wideOnly: true })),
    ...outbound.map((l) => ({ label: l.label, href: l.href, external: true })),
  ];
}

/**
 * Sticky top bar: name on the left; links and the theme switch on the right.
 * The same bar at every width, so there is no menu to open on phones.
 */
export function Header() {
  const items = navItems();
  return (
    <header className="site-header sticky top-0 z-40 border-b border-transparent">
      <Container wide className="flex h-14 items-center justify-between gap-4">
        <Link
          href="/"
          className="brand poster -mx-1 flex h-10 items-center px-1 text-[1.25rem] leading-none whitespace-nowrap"
          aria-label={`${personal.name}, home`}
        >
          {personal.name}
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          <nav aria-label="Primary">
            <ul className="flex items-center gap-4 text-small font-medium text-muted sm:gap-6">
              {items.map((item) => {
                const icon = item.external ? linkIcon({ label: item.label, href: item.href }) : null;
                return (
                  <li key={item.label} className={item.wideOnly ? "hidden sm:block" : undefined}>
                    <Link
                      href={item.href}
                      // Next would preload the resume PDF as if it were a page and get a 404.
                      prefetch={item.external ? false : undefined}
                      className="flex h-10 items-center gap-1.5 transition-colors duration-200 hover:text-fg"
                      {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {icon ? <span className="hidden sm:inline-flex">{icon}</span> : null}
                      {item.label}
                      {item.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
