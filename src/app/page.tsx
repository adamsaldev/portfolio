import { ViewTransition } from "react";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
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
          <Contact photos={polaroids} />
        </div>
      </ViewTransition>
    </main>
  );
}
