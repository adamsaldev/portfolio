import { ViewTransition } from "react";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { PolaroidCarousel } from "@/components/PolaroidCarousel";
import { Section } from "@/components/Section";
import { Work } from "@/components/Work";
import { polaroids } from "@/data/portfolio";

export default function Home() {
  return (
    <main id="main" className="flex-1">
      <ViewTransition enter="page-enter" exit="page-exit" default="none">
        <div>
          <Hero />
          <Marquee />
          <Work />
          {polaroids.length > 0 ? (
            <Section id="photos" label="Off the clock" aside="Click a photo to open it">
              <PolaroidCarousel photos={polaroids} />
            </Section>
          ) : null}
          <Contact />
        </div>
      </ViewTransition>
    </main>
  );
}
