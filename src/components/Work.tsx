import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import { ChapterBackground } from "@/components/ChapterBackground";
import { ChapterColors } from "@/components/ChapterColors";
import { Container } from "@/components/Container";
import { ProjectIndex, type IndexItem } from "@/components/ProjectIndex";
import { ProjectMedia, mediaVisible } from "@/components/ProjectMedia";
import { StatusLabel } from "@/components/ProjectParts";
import { GitHubMark } from "@/components/GitHubMark";
import { SiteIcon } from "@/components/Icons";
import { TechStack } from "@/components/TechIcons";
import { isDraft, isPending, isVideo, publicFileExists, visibleProjects } from "@/lib/site";

/**
 * Each project's chapter colors, taken from its own artwork: Miso's night
 * plum, Daisroom's royal blue, Incipit's light gray room, Varsity's black, the
 * lane footage's dusk, and a pale sage ground behind the sorter's dark terminal.
 */
type ChapterTheme = { bg: string; fg: string; dim: string; grain: string[] };
const CHAPTER: Record<string, ChapterTheme> = {
  miso: { bg: "#160f1c", fg: "#f4eef7", dim: "#bcb1c6", grain: ["#160f1c", "#3a1230", "#16255c", "#160f1c"] },
  daisroom: { bg: "#2143c0", fg: "#ffffff", dim: "#d6def8", grain: ["#2143c0", "#1a36a0", "#2d55d8", "#2143c0"] },
  incipit: { bg: "#e6e7e8", fg: "#161617", dim: "#54575a", grain: ["#e6e7e8", "#d8dadc", "#f3f4f4", "#e6e7e8"] },
  varsity: { bg: "#0f0d10", fg: "#f1f0ee", dim: "#acaaae", grain: ["#0f0d10", "#232126", "#0f0d10"] },
  "autonomous-vision": {
    bg: "#1b2b30",
    fg: "#eef4f3",
    dim: "#adc0c1",
    grain: ["#1b2b30", "#26404a", "#4a3a2e", "#1b2b30"],
  },
  "distributed-data-sorter": {
    bg: "#cfd3cb",
    fg: "#121412",
    dim: "#3e443d",
    grain: ["#cfd3cb", "#bfc5bb", "#dde1d8", "#cfd3cb"],
  },
};
const FALLBACK: ChapterTheme = { bg: "#18191c", fg: "#eceef0", dim: "#a9adb3", grain: ["#18191c", "#26272b"] };

function hostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** "2025 — Present" → "2025–present". */
function yearRange(year: string) {
  return year.replace(/\s*—\s*/, "–").replace("Present", "present");
}

function Chapter({ project }: { project: Project }) {
  const c = CHAPTER[project.slug] ?? FALLBACK;
  const demo = project.links.demo && !isPending(project.links.demo) ? project.links.demo : null;
  const github = project.links.github && !isPending(project.links.github) ? project.links.github : null;
  const style = { "--c-bg": c.bg, "--c-fg": c.fg, "--c-dim": c.dim } as CSSProperties;

  return (
    <section
      id={`p-${project.slug}`}
      data-chapter
      data-bg={c.bg}
      data-fg={c.fg}
      data-dim={c.dim}
      aria-labelledby={`${project.slug}-title`}
      className="chapter relative isolate scroll-mt-14"
      style={style}
    >
      <ChapterBackground colors={c.grain} />
      <Container wide className="flex flex-col justify-center py-20 sm:py-28 md:min-h-svh">
        <h3
          id={`${project.slug}-title`}
          className="poster -ml-[0.04em] text-[clamp(3.25rem,11vw,10rem)] leading-[0.88]"
        >
          {project.name}
        </h3>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 sm:mt-6">
          <p className="text-body font-semibold">{project.category}</p>
          {project.year ? <p className="text-body text-subtle tabular-nums">{yearRange(project.year)}</p> : null}
          <StatusLabel project={project} />
        </div>

        {mediaVisible(project.media.hero) ? (
          <Link
            href={`/projects/${project.slug}`}
            className="group mt-8 block rounded-xl sm:mt-10"
            aria-label={`${project.name} case study`}
          >
            <ViewTransition name={`media-${project.slug}`} share="morph" default="none">
              <div className="rounded-xl">
                <ProjectMedia
                  asset={project.media.hero}
                  frame="wide"
                  fallbackTitle={project.name}
                  sizes="(min-width: 1344px) 1280px, 100vw"
                  className="rounded-xl!"
                />
              </div>
            </ViewTransition>
          </Link>
        ) : null}

        <div className="mt-8 grid gap-x-10 gap-y-6 sm:mt-10 md:grid-cols-12">
          <p className="max-w-[34ch] text-[clamp(1.25rem,2vw,1.625rem)] leading-[1.3] font-medium tracking-[-0.015em] md:col-span-7">
            {project.description}
          </p>
          <div className="flex flex-col gap-6 md:col-span-5 md:items-end md:text-right">
            {project.technologies.length > 0 ? (
              <TechStack items={project.technologies} className="max-w-[28rem] text-small text-subtle" />
            ) : null}
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link href={`/projects/${project.slug}`} className="pill pill-solid">
                Read the case study
              </Link>
              {demo ? (
                <a href={demo} target="_blank" rel="noopener noreferrer" className="pill pill-line">
                  <SiteIcon url={demo} className="size-4" />
                  {hostname(demo)}
                  <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
              {github ? (
                <a href={github} target="_blank" rel="noopener noreferrer" className="pill pill-line">
                  <GitHubMark className="size-4" />
                  Code on GitHub
                  <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Projects: a big-type index, then one full-screen chapter per project, stacked like cards. */
export function Work() {
  const list = visibleProjects(projects);
  const items: IndexItem[] = list.map((p) => ({
    slug: p.slug,
    name: p.name,
    category: p.category,
    year: p.year ? yearRange(p.year) : isDraft ? "TODO" : null,
    image: publicFileExists(p.media.hero.src) && !isVideo(p.media.hero.src) ? p.media.hero.src : null,
  }));

  return (
    <>
      <section id="work" aria-labelledby="work-label" className="scroll-mt-14 pt-20 pb-24 sm:pt-32 sm:pb-36">
        <Container wide>
          <div>
            <h2 id="work-label" className="poster text-[clamp(2.5rem,6vw,5rem)] leading-none">
              <span className="wipe">Projects</span>
            </h2>
          </div>
          <ProjectIndex items={items} />
        </Container>
      </section>

      <ChapterColors>
        {list.map((p) => (
          <Chapter key={p.slug} project={p} />
        ))}
      </ChapterColors>
    </>
  );
}
