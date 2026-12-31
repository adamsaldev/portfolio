import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { Article as ArticleData, ArticleChapter, ArticleFigure } from "@/data/portfolio";
import { Container } from "@/components/Container";
import { LoopVideo } from "@/components/LoopVideo";
import { Reveal } from "@/components/Reveal";
import { isVideo, publicFileExists } from "@/lib/site";

/** `**bold**` and `[label](https://…)` inside a paragraph. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/).map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i} className="font-semibold text-fg">{bold[1]}</strong>;
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
    if (link)
      return (
        <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className="link text-fg">
          {link[1]}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      );
    return part;
  });
}

function Figure({ figure, sizes, className = "" }: { figure: ArticleFigure; sizes: string; className?: string }) {
  if (!publicFileExists(figure.src)) return null;
  const phone = figure.height > figure.width * 1.6;
  return (
    <figure className={className}>
      <div
        className={`unveil relative overflow-hidden ${phone ? "rounded-[1.75rem]" : "rounded-xl"} border border-line bg-[#0b0b0b] shadow-[0_1px_0_rgb(255_255_255/0.04)_inset,0_24px_60px_-30px_rgb(0_0_0/0.45)]`}
        style={{ aspectRatio: `${figure.width} / ${figure.height}` }}
      >
        {isVideo(figure.src) ? (
          <LoopVideo src={figure.src} poster={figure.poster} label={figure.alt} />
        ) : (
          <Image
            src={figure.src}
            alt={figure.alt}
            fill
            sizes={sizes}
            className="object-cover"
          />
        )}
      </div>
      <figcaption className="mt-3.5 max-w-[40rem] text-small text-subtle text-pretty">{inline(figure.caption)}</figcaption>
    </figure>
  );
}

function Chapter({ chapter }: { chapter: ArticleChapter }) {
  const figures = (chapter.figures ?? []).filter((f) => publicFileExists(f.src));
  const side = chapter.layout === "side" && figures.length === 1;

  const text = (
    <div className="max-w-[38rem]">
      <h3 className="poster text-[clamp(2.25rem,5vw,4rem)] leading-[1] text-balance md:w-[min(52rem,calc(100vw-4rem))]">
        {chapter.heading}
      </h3>
      <div className="mt-7 space-y-5 text-[1.125rem] leading-[1.7] text-muted">
        {chapter.body.map((p) => (
          <p key={p}>{inline(p)}</p>
        ))}
      </div>
      {chapter.quote ? (
        <blockquote className="mt-9 text-[clamp(1.25rem,2vw,1.5rem)] leading-[1.35] font-medium tracking-[-0.015em] text-fg text-balance">
          <span aria-hidden className="text-subtle">“</span>
          {inline(chapter.quote)}
          <span aria-hidden className="text-subtle">”</span>
        </blockquote>
      ) : null}
    </div>
  );

  if (side) {
    return (
      <Reveal className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-6">{text}</div>
        <div className="md:col-span-6">
          <Figure figure={figures[0]} sizes="(min-width: 768px) 460px, 100vw" />
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal className="space-y-10">
      {text}
      {figures.length > 0 && figures.every((f) => f.height > f.width * 1.6) ? (
        <div className="flex flex-wrap justify-center gap-6">
          {figures.map((f) => (
            <Figure
              key={f.src}
              figure={f}
              className="w-[calc(50%-12px)] md:w-[calc(33.333%-16px)]"
              sizes="(min-width: 768px) 300px, 50vw"
            />
          ))}
        </div>
      ) : figures.length > 0 ? (
        <div className={`grid gap-6 lg:-mx-16 ${figures.length > 1 ? "md:grid-cols-2" : ""}`}>
          {figures.map((f) => (
            <Figure
              key={f.src}
              figure={f}
              sizes={figures.length > 1 ? "(min-width: 1024px) 520px, (min-width: 768px) 460px, 100vw" : "(min-width: 1024px) 1050px, 100vw"}
            />
          ))}
        </div>
      ) : null}
    </Reveal>
  );
}

/** The lede, lit word by word as it scrolls up the screen. Links and bold text light as one piece. */
function Lede({ text }: { text: string }) {
  const parts = text
    .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/)
    .flatMap((part, i) => (i % 2 ? [part] : part.split(/(?<=\s)/)))
    .filter(Boolean);
  return (
    <p className="lede poster max-w-[52rem] text-[clamp(1.5rem,3vw,2.375rem)] leading-[1.18] font-semibold! tracking-[-0.03em]! text-pretty">
      {parts.map((part, i) => (
        <span key={i} className="lede-word" style={{ "--p": (i / parts.length).toFixed(3) } as CSSProperties}>
          {inline(part)}
        </span>
      ))}
    </p>
  );
}

/** A case study told as a feature article: a lede, then chapters with real screenshots. */
export function Article({ article }: { article: ArticleData }) {
  return (
    <section id="story" aria-label="The story" className="pt-14 pb-6 sm:pt-20">
      <Container>
        <Lede text={article.lede} />
        <div className="mt-20 space-y-24 sm:mt-28 sm:space-y-36">
          {article.chapters.map((c) => (
            <Chapter key={c.heading} chapter={c} />
          ))}
        </div>
      </Container>
    </section>
  );
}
