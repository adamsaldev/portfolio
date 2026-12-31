import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { education, experience, personal } from "@/data/portfolio";
import { Container } from "@/components/Container";
import { HeroBackground } from "@/components/HeroBackground";
import { linkIcon } from "@/components/Icons";
import { TextLink } from "@/components/TextLink";
import { Todo } from "@/components/Todo";
import { profileLinks } from "@/lib/links";
import { isDraft, publicFileExists, shouldShowLink } from "@/lib/site";

const delay = (d: number) => ({ "--d": d }) as CSSProperties;

/**
 * The name. Each letter rises in on first paint, then, as the page scrolls,
 * drifts up at its own speed and tilt until the name comes apart and the
 * small one in the header takes over.
 */
function AnimatedName({ text }: { text: string }) {
  let i = 0;
  const words = text.split(" ");
  return (
    <span aria-hidden>
      {words.map((word, w) => (
        <span key={w} className="inline-block whitespace-nowrap">
          {Array.from(word).map((ch) => {
            const n = i++;
            // Fixed pseudo-random speed and tilt per letter.
            const s = 0.5 + ((n * 37) % 9) / 6;
            const rot = ((n * 53) % 13) - 6;
            return (
              <span key={n} className="drift" style={{ "--s": s, "--rot": `${rot}deg` } as CSSProperties}>
                <span className="rise" style={{ "--i": n } as CSSProperties}>
                  {ch}
                </span>
              </span>
            );
          })}
          {w < words.length - 1 ? <span className="inline-block w-[0.2em]" /> : null}
        </span>
      ))}
    </span>
  );
}

/** The headshot, as tall as the name's letters, at the end of its line. */
function Portrait() {
  const src = personal.headshotPath;
  const frame = "squircle aspect-square w-[10.5cqw] shrink-0 overflow-hidden";
  if (src && publicFileExists(src)) {
    return (
      <div className={`relative ${frame}`}>
        <Image src={src} alt={`Portrait of ${personal.name}`} fill sizes="(min-width: 1280px) 140px, 11vw" preload className="object-cover" />
      </div>
    );
  }
  if (!isDraft) return null;
  return (
    <div
      className={`${frame} flex items-center justify-center border border-dashed border-line-strong font-mono text-[9px] text-subtle`}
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

/** One fact: a small label over its value. */
function Fact({ label, children, d }: { label: string; children: ReactNode; d: number }) {
  return (
    <div className="fade-up" style={delay(d)}>
      <dt className="label">{label}</dt>
      <dd className="mt-2 text-body leading-snug">{children}</dd>
    </div>
  );
}

export function Hero() {
  const links = profileLinks().filter(shouldShowLink);
  const jobs = experience.filter((e) => isDraft || !e.placeholder);

  return (
    <section aria-labelledby="hero-name" className="relative isolate pt-8 pb-16 sm:pt-14 sm:pb-24">
      <HeroBackground />
      <Container wide>
        {/* Sized to the container's width so the name always fills one line. */}
        <div className="[container-type:inline-size]">
          <div className="flex items-center justify-between gap-[3cqw]">
            <h1
              id="hero-name"
              className="poster -ml-[0.05em] text-[13.2cqw] leading-[0.88] whitespace-nowrap"
              aria-label={personal.name}
            >
              <AnimatedName text={personal.name} />
            </h1>
            <div className="fade-up" style={delay(1)}>
              <Portrait />
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-x-10 gap-y-12 border-t border-line pt-8 sm:mt-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p
              className="fade-up max-w-[30ch] text-[clamp(1.375rem,2.6vw,2.125rem)] leading-[1.2] font-medium tracking-[-0.02em]"
              style={delay(1)}
            >
              {personal.intro}
            </p>

            {links.length > 0 ? (
              <ul
                className="fade-up mt-8 flex flex-wrap gap-x-6 gap-y-2 text-body font-medium"
                style={delay(2)}
                aria-label="Profiles and contact"
              >
                {links.map((link) => (
                  <li key={link.label}>
                    <TextLink link={link} icon={linkIcon(link)} />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <dl className="grid content-start gap-x-8 gap-y-8 sm:grid-cols-2 md:col-span-5">
            <Fact label="Currently" d={3}>
              {education.map((e) => (
                <div key={e.institution}>
                  <p className="font-semibold">{e.field}</p>
                  <p className="text-muted">
                    <Institution name={e.institution} href={e.href} logo={e.logo} />
                  </p>
                  <p className="mt-1 text-small text-subtle tabular-nums">
                    {e.start}–{e.end}
                    {e.endNote ? ` (${e.endNote.toLowerCase()})` : ""}
                  </p>
                  {e.details.length > 0 ? (
                    <p className="mt-1 text-small text-muted">{e.details.join(", ")}</p>
                  ) : null}
                </div>
              ))}
            </Fact>

            {jobs.length > 0 ? (
              <Fact label="Also" d={4}>
                <ul id="experience" className="space-y-3">
                  {jobs.map((job, i) => (
                    <li key={`${job.organization}-${i}`} className={job.placeholder ? "opacity-60" : ""}>
                      <p className="font-semibold">{job.position}</p>
                      <p className="text-muted">
                        <Institution name={job.organization} href={job.href} logo={job.logo} />
                      </p>
                      <p className="mt-1 text-small text-subtle">
                        {job.date.replace(" — ", "–")}
                        {job.placeholder ? (
                          <span className="ml-2">
                            <Todo>Placeholder</Todo>
                          </span>
                        ) : null}
                      </p>
                    </li>
                  ))}
                </ul>
              </Fact>
            ) : null}
          </dl>
        </div>
      </Container>
    </section>
  );
}
