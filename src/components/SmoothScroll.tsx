"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Inertia scrolling on mouse and trackpad (touch keeps the native feel).
 * Publishes the scroll velocity as --scroll-v on [data-scroll-lean] elements
 * so they can lean with the speed of the page. (Not on <html>: that would
 * restyle the whole page every frame.) Off with reduced motion, and paused
 * whenever something locks the page (the photo lightbox sets
 * html overflow: hidden).
 */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const html = document.documentElement;
    const lenis = new Lenis({ lerp: 0.1, anchors: true, autoRaf: true });

    const setLean = (value: string) =>
      document
        .querySelectorAll<HTMLElement>("[data-scroll-lean]")
        .forEach((el) => el.style.setProperty("--scroll-v", value));

    let v = 0;
    let settle = 0;
    lenis.on("scroll", ({ velocity }: { velocity: number }) => {
      v = Math.max(-40, Math.min(40, velocity));
      setLean(v.toFixed(2));
      cancelAnimationFrame(settle);
      const ease = () => {
        v *= 0.88;
        setLean(Math.abs(v) < 0.05 ? "0" : v.toFixed(2));
        if (Math.abs(v) >= 0.05) settle = requestAnimationFrame(ease);
      };
      settle = requestAnimationFrame(ease);
    });

    const lock = new MutationObserver(() => {
      if (html.style.overflow === "hidden") lenis.stop();
      else lenis.start();
    });
    lock.observe(html, { attributes: true, attributeFilter: ["style"] });

    return () => {
      lock.disconnect();
      cancelAnimationFrame(settle);
      lenis.destroy();
      setLean("0");
    };
  }, []);

  return null;
}
