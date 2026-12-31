"use client";

import { useEffect, useRef } from "react";

/** Characters from faint to dense. A cell's brightness picks one. */
const RAMP = " .·:-=+*%#@";
/** What a cell flips to for a moment, now and then. */
const GLYPHS = "01<>/\\|{}[]()+=*#%&$@?!~^";
const CELL_W = 11;
const CELL_H = 18;
const FPS = 24;

/**
 * A field of monospace characters that drifts in slow waves, with cells
 * flipping briefly to random glyphs. It brightens around the pointer. In
 * the page's ink, so it follows light and dark mode. With reduced motion it
 * draws one still frame.
 */
export function AsciiField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cols = 0;
    let rows = 0;
    let flips = new Float32Array(0);
    let flipChars: string[] = [];
    let ink = "#000";
    let font = "monospace";
    let pointer: [number, number] | null = null;
    let frame = 0;
    let last = 0;
    let visible = true;
    const start = performance.now();

    const readStyle = () => {
      // The canvas's own text color, so a section can repaint the field.
      ink = getComputedStyle(canvas).color || "#000";
      font = getComputedStyle(canvas).fontFamily || "monospace";
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(rect.width / CELL_W);
      rows = Math.ceil(rect.height / CELL_H);
      flips = new Float32Array(cols * rows);
      flipChars = new Array(cols * rows).fill("");
      draw(performance.now());
    };

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.font = `500 13px ${font}`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";
      ctx.fillStyle = ink;

      for (let y = 0; y < rows; y++) {
        // Denser toward the bottom of the footer.
        const depth = (y + 0.5) / rows;
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          let v =
            Math.sin(x * 0.11 + t * 0.7) * 0.5 +
            Math.sin(y * 0.23 - t * 0.5 + x * 0.04) * 0.5 +
            Math.sin((x - y) * 0.06 + t * 0.35) * 0.6;
          v = (v + 1.6) / 3.2; // 0..1
          v = v * (0.35 + 0.75 * depth);

          if (pointer) {
            const dx = (x + 0.5) * CELL_W - pointer[0];
            const dy = (y + 0.5) * CELL_H - pointer[1];
            v += 0.55 * Math.exp(-(dx * dx + dy * dy) / (2 * 90 * 90));
          }

          let ch: string;
          if (!reduced && flips[i] > 0) {
            flips[i] -= 1 / FPS;
            ch = flipChars[i];
          } else {
            if (!reduced && Math.random() < 0.006) {
              flips[i] = 0.15 + Math.random() * 0.5;
              flipChars[i] = GLYPHS[(Math.random() * GLYPHS.length) | 0];
            }
            ch = RAMP[Math.min(RAMP.length - 1, Math.max(0, Math.floor(v * RAMP.length)))];
          }
          if (ch === " ") continue;
          ctx.globalAlpha = Math.min(1, 0.25 + v * 0.9);
          ctx.fillText(ch, (x + 0.5) * CELL_W, (y + 0.5) * CELL_H);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 1000 / FPS) return;
      last = now;
      draw(now);
    };

    const play = () => {
      if (reduced || !visible || frame) return;
      frame = requestAnimationFrame(tick);
    };
    const pause = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    readStyle();
    resize();
    play();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
      else pause();
    });
    io.observe(canvas);
    const onTheme = () => {
      readStyle();
      draw(performance.now());
    };
    const mo = new MutationObserver(onTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", onTheme);
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      pointer = x >= -100 && y >= -100 && x <= r.width + 100 && y <= r.height + 100 ? [x, y] : null;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.fonts?.ready.then(onTheme);

    return () => {
      pause();
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      mq.removeEventListener("change", onTheme);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`font-mono ${className}`} />;
}
