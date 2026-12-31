import { contact, personal, socials } from "@/data/portfolio";
import { Container } from "@/components/Container";
import { MailIcon, linkIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { TextLink } from "@/components/TextLink";
import { Todo } from "@/components/Todo";
import { resumeLink } from "@/lib/links";
import { shouldShowLink } from "@/lib/site";

/** The heading's two halves slide in from either side and meet as it scrolls up. */
function Converge({ text }: { text: string }) {
  const cut = text.lastIndexOf(" ");
  if (cut < 0) return <>{text}</>;
  return (
    <>
      <span className="converge-l inline-block">{text.slice(0, cut)}</span>{" "}
      <span className="converge-r inline-block">{text.slice(cut + 1)}</span>
    </>
  );
}

/** Closing section: the heading and the email address, both at poster size. */
export function Contact() {
  const links = [socials.linkedin, socials.github, resumeLink()].filter(shouldShowLink);
  return (
    <section id="contact" aria-labelledby="contact-label" className="scroll-mt-16 overflow-clip pt-24 pb-20 sm:pt-36 sm:pb-28">
      <Container wide>
        <Reveal>
          <h2 id="contact-label" className="poster text-[clamp(3.5rem,12.5vw,12rem)] leading-[0.86]">
            <Converge text={contact.heading} />
          </h2>

          <div className="mt-10 grid gap-x-10 gap-y-8 border-t border-line pt-8 md:grid-cols-12">
            <p className="max-w-[30ch] text-lead text-muted md:col-span-5">
              {contact.body}
              {personal.email ? ` ${contact.emailLine}` : null}
            </p>

            <div className="md:col-span-7 md:text-right">
              {personal.email ? (
                <a
                  href={`mailto:${personal.email}`}
                  className="poster inline-flex items-center gap-[0.35em] text-[clamp(1.5rem,3.6vw,3rem)] leading-tight break-all"
                >
                  <MailIcon className="size-[0.8em]" />
                  <span className="link">{personal.email}</span>
                </a>
              ) : (
                // TODO(PORTFOLIO): Add email address in src/data/portfolio.ts
                <Todo>TODO: Add email address</Todo>
              )}

              {links.length > 0 ? (
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-body font-medium text-muted md:justify-end">
                  {links.map((l) => (
                    <li key={l.label}>
                      <TextLink link={l} icon={linkIcon(l)} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
