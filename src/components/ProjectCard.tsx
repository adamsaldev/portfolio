import Link from "next/link";
import { ViewTransition } from "react";
import { ChevronRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ProjectMedia } from "@/components/ProjectMedia";
import { StatusLabel } from "@/components/ProjectParts";
import { Todo } from "@/components/Todo";

/**
 * Project tile: a raised white card (apple.com style) with category, name,
 * one-line description, capsule tags and a "Learn more" link, then the
 * screenshot. The whole tile links to /projects/<slug>; its image morphs
 * into the project page hero.
 */
export function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <article aria-labelledby={`${project.slug}-title`} className="h-full">
      <Link
        href={`/projects/${project.slug}`}
        className="group surface flex h-full flex-col overflow-hidden p-6 transition-[box-shadow,transform] duration-500 ease-[var(--spring)] hover:shadow-[var(--shadow-hover)] focus-visible:outline-offset-4 sm:p-8 motion-safe:hover:-translate-y-0.5"
      >
        <div className="flex items-center justify-between gap-4">
          <p className="text-small font-semibold text-subtle">{project.category}</p>
          <span className="shrink-0 text-small text-subtle tabular-nums">
            {project.year ?? <Todo>Year</Todo>}
          </span>
        </div>

        <h3 id={`${project.slug}-title`} className={`mt-1.5 font-semibold ${large ? "text-heading" : "text-title"}`}>
          {project.name}
        </h3>

        <p className={`mt-2 text-body text-muted ${large ? "max-w-[36rem] text-lead" : ""}`}>{project.description}</p>

        {project.technologies.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.technologies.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center text-body text-accent-fg">
            <span className="group-hover:underline">Learn more</span>
            <ChevronRight aria-hidden className="arrow size-4 translate-y-px" strokeWidth={2} />
          </span>
          <StatusLabel project={project} />
        </div>

        <ViewTransition name={`media-${project.slug}`} share="morph" default="none">
          <div className="mt-6 sm:mt-8 md:mt-auto md:pt-8">
            <ProjectMedia
              asset={project.media.hero}
              frame={large ? "wide" : "card"}
              fallbackTitle={project.name}
              spotlight
              sizes={large ? "(min-width: 960px) 832px, 100vw" : "(min-width: 960px) 400px, (min-width: 768px) 44vw, 100vw"}
            />
          </div>
        </ViewTransition>
      </Link>
    </article>
  );
}
