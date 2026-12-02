"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export function mixTone(tones: string[], pos: number) {
  const nearest = Math.round(pos);
  if (nearest >= 1 && nearest <= tones.length - 1 && Math.abs(pos - nearest) < 0.3) {
    const t = (pos - (nearest - 0.3)) / 0.6;
    const eased = t * t * (3 - 2 * t);
    return `color-mix(in oklab, ${tones[nearest - 1]} ${Math.round((1 - eased) * 100)}%, ${tones[nearest]})`;
  }
  return tones[Math.min(Math.floor(pos), tones.length - 1)];
}

export function useActiveInView(count: number) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.slice(0, count).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [count]);

  return {
    active,
    bind: (i: number) => ({
      "data-i": i,
      ref: (el: HTMLElement | null) => {
        refs.current[i] = el;
      },
    }),
  };
}

export function useStickySteps(ref: RefObject<HTMLElement | null>, count: number) {
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setStill(motion.matches);
    onMotion();
    motion.addEventListener("change", onMotion);

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const range = rect.height - window.innerHeight;
        const progress = range > 0 ? Math.min(Math.max(-rect.top / range, 0), 0.9999) : 0;
        setActive(Math.floor(progress * count));
        setPos(progress * count);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      motion.removeEventListener("change", onMotion);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(frame);
    };
  }, [ref, count]);

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / count) * range, behavior: "smooth" });
  };

  return { active, pos, still, goTo };
}
