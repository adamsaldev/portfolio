import { projects } from "@/data/portfolio";
import { TechIcon } from "@/components/TechIcons";
import { visibleProjects } from "@/lib/site";

/** Every technology across the shown projects, most used first. */
function tools() {
  const count = new Map<string, number>();
  for (const p of visibleProjects(projects)) for (const t of p.technologies) count.set(t, (count.get(t) ?? 0) + 1);
  return [...count.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);
}

function Row({ items, hidden = false }: { items: string[]; hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} aria-label={hidden ? undefined : "Languages and tools I build with"} className="flex shrink-0 items-center">
      {items.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap">
          <span className="flex items-center gap-[0.28em]">
            <TechIcon name={t} className="size-[0.72em]" />
            {t}
          </span>
          <span aria-hidden className="marquee-dot mx-[0.6em] size-[0.18em] rounded-full" />
        </li>
      ))}
    </ul>
  );
}

/**
 * A band of every language and tool, running sideways forever. It leans
 * with the speed of the scroll and slides a little further the deeper the
 * page goes.
 */
export function Marquee() {
  const items = tools();
  if (items.length === 0) return null;
  return (
    <section aria-label="Tools" className="marquee overflow-clip border-y border-line py-5 sm:py-7">
      <div className="marquee-shift">
        <div className="marquee-lean">
          <div className="marquee-track poster flex w-max text-[clamp(2.25rem,6vw,5.5rem)] leading-none">
            <Row items={items} />
            <Row items={items} hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
