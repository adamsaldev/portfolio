import { contact, personal, socials } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { TextLink } from "@/components/TextLink";
import { Todo } from "@/components/Todo";
import { resumeLink } from "@/lib/links";
import { shouldShowLink } from "@/lib/site";

export function Contact() {
  const links = [socials.linkedin, socials.github, resumeLink()].filter(shouldShowLink);
  return (
    <Section id="contact" label={contact.heading}>
      <Reveal className="surface px-6 py-10 text-center sm:px-12 sm:py-14">
        <p className="mx-auto max-w-[30rem] text-lead text-muted">
          {contact.body}
          {personal.email ? ` ${contact.emailLine}` : null}
        </p>

        <div className="mt-7 flex flex-col items-center gap-3">
          {personal.email ? (
            <>
              <a href={`mailto:${personal.email}`} className="btn btn-primary">
                Email me
              </a>
              <span className="text-small text-subtle break-all">{personal.email}</span>
            </>
          ) : (
            // TODO(PORTFOLIO): Add email address in src/data/portfolio.ts
            <Todo>TODO: Add email address</Todo>
          )}
        </div>

        {links.length > 0 ? (
          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-small text-accent-fg">
            {links.map((l) => (
              <li key={l.label}>
                <TextLink link={l} quiet />
              </li>
            ))}
          </ul>
        ) : null}
      </Reveal>
    </Section>
  );
}
