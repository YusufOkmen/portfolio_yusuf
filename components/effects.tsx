"use client";

import { useEffect } from "react";

// Page-wide motion in one place: scroll reveals, the cursor spotlight,
// the scroll-linked tool strip and timeline, and skill chips that filter projects.
export function Effects() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // 1. Reveal elements as they enter the screen
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    // 2. Spotlight that follows the cursor on the dot grid and on cards
    const fx = document.querySelector<HTMLElement>(".fx");
    let px = 0;
    let py = 0;
    let card: HTMLElement | null = null;
    let moveRaf = 0;
    const paint = () => {
      moveRaf = 0;
      fx?.style.setProperty("--mx", `${px}px`);
      fx?.style.setProperty("--my", `${py}px`);
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--x", `${px - r.left}px`);
        card.style.setProperty("--y", `${py - r.top}px`);
      }
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      card = (e.target as Element).closest<HTMLElement>(".spot");
      if (!moveRaf) moveRaf = requestAnimationFrame(paint);
    };
    if (finePointer && !reduced) window.addEventListener("pointermove", onMove, { passive: true });

    // 3. Motion tied to scrolling: the tool strip and the timeline line
    const track = document.querySelector<HTMLElement>("[data-marquee]");
    const timeline = document.querySelector<HTMLElement>("[data-timeline]");
    const items = timeline ? Array.from(timeline.querySelectorAll<HTMLElement>(".tl-item")) : [];
    let copyWidth = 0;
    const measure = () => {
      copyWidth = (track?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0;
    };
    let scrollRaf = 0;
    const onScrollPaint = () => {
      scrollRaf = 0;
      const vh = window.innerHeight;
      if (track && copyWidth && !reduced) {
        track.style.transform = `translate3d(${-((window.scrollY * 0.45) % copyWidth)}px,0,0)`;
      }
      if (timeline) {
        const r = timeline.getBoundingClientRect();
        const p = reduced ? 1 : Math.min(1, Math.max(0, (vh * 0.62 - r.top) / r.height));
        timeline.style.setProperty("--p", p.toFixed(4));
        for (const it of items) {
          const dot = it.querySelector(".tl-dot");
          if (dot) it.classList.toggle("lit", reduced || dot.getBoundingClientRect().top < vh * 0.62);
        }
      }
    };
    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(onScrollPaint);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    onScrollPaint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);

    // 4. Skill chips filter the project list
    const onClick = (e: MouseEvent) => {
      const chip = (e.target as Element).closest("[data-filter]");
      if (chip) window.dispatchEvent(new CustomEvent("portfolio:filter", { detail: chip.getAttribute("data-filter") }));
    };
    document.addEventListener("click", onClick);

    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(moveRaf);
      cancelAnimationFrame(scrollRaf);
    };
  }, []);

  return null;
}
