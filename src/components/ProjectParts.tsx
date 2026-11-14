import type { ReactNode } from "react";
import type { Project } from "@/data/portfolio";
import { GitHubMark } from "@/components/GitHubMark";
import { TextLink } from "@/components/TextLink";
import { Todo } from "@/components/Todo";
import { isDraft, isPending } from "@/lib/site";

export function StatusLabel({ project }: { project: Project }) {
  if (project.status === "published") return null;
  return (
    <span className="chip gap-1.5">
      <span aria-hidden className="size-1.5 rounded-full bg-[#ff9f0a]" />
      In Development
    </span>
  );
}

export function VerificationBanner({ project }: { project: Project }) {
  if (!isDraft || !project.needsVerification) return null;
  return (
    <p className="todo inline-block">⚠ Needs verification before publication — see src/data/portfolio.ts</p>
  );
}

function hasTech(project: Project) {
  return project.technologies.length > 0;
}

export function TechList({ project }: { project: Project }) {
  if (!hasTech(project)) return null;
  return (
    <span className="flex flex-wrap gap-1.5">
      {project.technologies.map((t) => (
        <span key={t} className="chip">
          {t}
        </span>
      ))}
    </span>
  );
}

/** Role / Year / Stack as a compact definition list. */
export function ProjectMeta({ project }: { project: Project }) {
  const rows: { term: string; value: ReactNode }[] = [];
  if (project.role) rows.push({ term: "Role", value: project.role });
  else if (isDraft) rows.push({ term: "Role", value: <Todo>Add role</Todo> });
  if (project.year) rows.push({ term: "Year", value: project.year });
  else if (isDraft) rows.push({ term: "Year", value: <Todo>Add verified year</Todo> });
  if (hasTech(project)) rows.push({ term: "Stack", value: <TechList project={project} /> });
  if (rows.length === 0) return null;

  return (
    <dl className="surface divide-y divide-line overflow-hidden text-small">
      {rows.map((r) => (
        <div key={r.term} className="grid grid-cols-[5rem_1fr] items-center gap-4 px-5 py-3">
          <dt className="leading-6 text-subtle">{r.term}</dt>
          <dd className="leading-6">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** GitHub / Live demo links. Pending links show only in draft mode. */
export function OutboundLinks({ project }: { project: Project }) {
  const { github, demo } = project.links;
  const links = [
    github ? { label: "GitHub", href: github, todo: `Add ${project.name} GitHub URL` } : null,
    demo ? { label: "Live / Demo", href: demo, todo: `Add ${project.name} demo URL` } : null,
  ].filter((l): l is NonNullable<typeof l> => l !== null && (isDraft || !isPending(l.href)));
  if (links.length === 0) return null;

  return (
    <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-small text-accent-fg">
      {links.map((l) => (
        <li key={l.label}>
          <TextLink
            link={{ ...l, external: true }}
            icon={l.label === "GitHub" ? <GitHubMark /> : undefined}
          />
        </li>
      ))}
    </ul>
  );
}
