import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { education, experience, personal, socials, stack } from "@/data/portfolio";
import { Container } from "@/components/Container";
import { TextLink } from "@/components/TextLink";
import { Todo } from "@/components/Todo";
import { resumeLink } from "@/lib/links";
import { isDraft, publicFileExists, shouldShowLink } from "@/lib/site";

const delay = (d: number) => ({ "--d": d }) as CSSProperties;

/** The name, with each letter rising in on first paint. */
function AnimatedName({ text }: { text: string }) {
  let i = 0;
  return (
    <span aria-hidden>
      {text.split(" ").map((word, w) => (
        <span key={w} className="inline-block whitespace-nowrap">
          {Array.from(word).map((ch) => (
            <span key={i} className="rise" style={{ "--i": i++ } as CSSProperties}>
              {ch}
            </span>
          ))}
          {w < text.split(" ").length - 1 ? <span className="inline-block w-[0.26em]" /> : null}
        </span>
      ))}
    </span>
  );
}

function Portrait() {
  const src = personal.headshotPath;
  const frame = "aspect-square w-10 shrink-0 overflow-hidden rounded-full";
  if (src && publicFileExists(src)) {
    return (
      <div className={`relative ${frame}`}>
        <Image src={src} alt={`Portrait of ${personal.name}`} fill sizes="40px" preload className="object-cover" />
      </div>
    );
  }
  if (!isDraft) return null;
  return (
    <div
      className={`${frame} flex items-center justify-center border border-dashed border-line-strong text-[8px] text-subtle`}
      title={`TODO(PORTFOLIO): Add headshot at /public${src ?? "/headshot.jpg"}`}
    >
      PHOTO
    </div>
  );
}

/** Institution name with an optional favicon; links out when `href` is set. */
function Institution({ name, href, logo }: { name: string; href?: string; logo?: string }) {
  const icon =
    logo && publicFileExists(logo) ? (
      <Image
        src={logo}
        alt=""
        width={32}
        height={32}
        className="mr-1.5 inline-block size-3.5 rounded-[3px] align-[-0.15em]"
      />
    ) : null;
  if (!href) {
    return (
      <span>
        {icon}
        {name}
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-baseline transition-colors duration-200 hover:text-fg"
    >
      {icon}
      <span className="link-quiet">{name}</span>
      <ArrowUpRight
        aria-hidden
        className="arrow arrow-up ml-0.5 size-3 self-center opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        strokeWidth={1.75}
      />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** One row of the iOS-style grouped list: label left, value right. */
function Row({ label, children, d }: { label: string; children: ReactNode; d: number }) {
  return (
    <div className="fade-up grid grid-cols-[7rem_1fr] gap-4 px-5 py-3.5" style={delay(d)}>
      <dt className="text-small text-subtle">{label}</dt>
      <dd className="min-w-0 text-small leading-snug">{children}</dd>
    </div>
  );
}

export function Hero() {
  const links = [socials.github, socials.linkedin, resumeLink()].filter(shouldShowLink);
  const jobs = experience.filter((e) => isDraft || !e.placeholder);

  return (
    <section aria-labelledby="hero-name" className="relative isolate pt-16 pb-8 sm:pt-28 sm:pb-12">
      {/* Soft system-blue glow behind the headline — the only decoration. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-14 h-[36rem] -z-10 bg-[radial-gradient(60%_50%_at_30%_0%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_70%)]"
      />
      <Container>
        <div className="grid gap-y-14 md:grid-cols-12 md:gap-x-10">
          {/* Identity */}
          <div className="md:col-span-7">
            <div className="fade-up flex items-center gap-3" style={delay(0)}>
              <Portrait />
              <p className="eyebrow">{personal.title}</p>
            </div>

            <h1 id="hero-name" className="mt-5 text-[3rem] leading-[1.05] font-semibold tracking-[-0.015em] sm:text-display" aria-label={personal.name}>
              <AnimatedName text={personal.name} />
            </h1>

            <p className="fade-up mt-5 max-w-[32rem] text-lead text-muted" style={delay(2)}>
              {personal.intro}
            </p>

            <div className="fade-up mt-8 flex flex-wrap items-center gap-3" style={delay(3)}>
              <a href="/#work" className="btn btn-primary">
                See my work
              </a>
              {personal.email ? (
                <a href={`mailto:${personal.email}`} className="btn btn-secondary">
                  Get in touch
                </a>
              ) : null}
            </div>

            {links.length > 0 ? (
              <ul
                className="fade-up mt-7 flex flex-wrap gap-x-6 gap-y-2 text-small text-accent-fg"
                style={delay(4)}
                aria-label="Profiles"
              >
                {links.map((link) => (
                  <li key={link.label}>
                    <TextLink link={link} quiet />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {/* At a glance — styled like an iOS inset grouped list. */}
          <div className="md:col-span-5 md:self-end">
            <p className="fade-up label mb-2 px-5" style={delay(1)}>
              At a glance
            </p>
            <dl className="surface divide-y divide-line overflow-hidden">
              <Row label="Studying" d={2}>
                {education.map((e) => (
                  <div key={e.institution}>
                    <p className="font-medium">{e.field}</p>
                    <p className="text-muted">
                      <Institution name={e.institution} href={e.href} logo={e.logo} />
                    </p>
                    <p className="mt-0.5 text-meta text-subtle tabular-nums">
                      {e.start} – {e.end}
                      {e.endNote ? ` · ${e.endNote}` : ""}
                    </p>
                    {e.details.length > 0 ? (
                      <p className="mt-1 text-meta text-muted">{e.details.join(" · ")}</p>
                    ) : null}
                  </div>
                ))}
              </Row>

              <Row label="Builds with" d={3}>
                <div className="space-y-2">
                  <TagLine label="iOS" items={stack.ios} />
                  <TagLine label="Web" items={stack.web} />
                </div>
              </Row>

              {jobs.length > 0 ? (
                <Row label="Also" d={4}>
                  <ul id="experience" className="space-y-2">
                    {jobs.map((job, i) => (
                      <li key={`${job.organization}-${i}`} className={job.placeholder ? "opacity-60" : ""}>
                        <p className="font-medium">{job.position}</p>
                        <p className="text-muted">
                          <Institution name={job.organization} href={job.href} logo={job.logo} />
                        </p>
                        {job.placeholder ? <Todo>Placeholder</Todo> : null}
                      </li>
                    ))}
                  </ul>
                </Row>
              ) : null}

              {personal.availability ? (
                <Row label="Status" d={5}>
                  <span className="flex items-center gap-2">
                    <span aria-hidden className="relative inline-flex size-2 shrink-0">
                      <span className="breathe absolute inset-0 rounded-full bg-green" />
                      <span className="relative size-2 rounded-full bg-green" />
                    </span>
                    {personal.availability}
                  </span>
                </Row>
              ) : null}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}

function TagLine({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="mb-1.5 text-meta font-semibold text-fg">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
