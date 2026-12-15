"use client";

import { useEffect } from "react";

// The press kit's motion: burnt texture bands, figures that count up, sections
// that fade in as you reach them, and a slow parallax on the audience photo.
export default function EpkEffects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".epk");
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];

    // Burnt bands: named blocks first, then fill so no more than two clean sections run together.
    const secs = Array.from(root.querySelectorAll<HTMLElement>("section"));
    const picks = new Set<HTMLElement>(Array.from(root.querySelectorAll<HTMLElement>("#live, #downloads")));
    if (secs[0]) picks.add(secs[0]);
    let clean = 0;
    for (const s of secs) {
      if (picks.has(s)) {
        clean = 0;
        continue;
      }
      if (++clean >= 3) {
        picks.add(s);
        clean = 0;
      }
    }
    Array.from(picks).forEach((el, i) => {
      el.classList.add("burn");
      if (i % 3 === 1) el.classList.add("b2");
      if (i % 3 === 2) el.classList.add("b3");
    });

    // Figures climb, overshoot a touch, then settle.
    const settle = (p: number) => 1 - Math.exp(-5.2 * p) * Math.cos(6.4 * p);
    const figs = Array.from(root.querySelectorAll<HTMLElement>("[data-count]"));
    const figIo = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (!entry.isIntersecting || el.dataset.done) return;
          el.dataset.done = "1";
          const target = Number(el.dataset.count);
          const num = el.querySelector<HTMLElement>("[data-num]");
          if (!num || reduce) return;
          const delay = figs.indexOf(el) * 120;
          window.setTimeout(() => {
            const t0 = performance.now();
            const step = (now: number) => {
              const p = Math.min(1, (now - t0) / 1150);
              num.textContent = String(Math.max(0, Math.round(target * settle(p))));
              if (p < 1) requestAnimationFrame(step);
              else num.textContent = String(target);
            };
            requestAnimationFrame(step);
          }, delay);
        }),
      { threshold: 0.4 },
    );
    figs.forEach((el) => figIo.observe(el));
    cleanups.push(() => figIo.disconnect());

    if (!reduce) {
      // Sections arrive as you reach them.
      const els = Array.from(root.querySelectorAll<HTMLElement>("section, .insc .in, .strip figure"));
      els.forEach((el) => el.classList.add("epk-rv"));
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            const sibs = Array.from(el.parentElement?.children ?? []).filter((c) => c.classList.contains("epk-rv"));
            const i = Math.min(Math.max(sibs.indexOf(el), 0), 7);
            window.setTimeout(() => el.classList.add("in"), i * 55);
            io.unobserve(el);
          }),
        { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
      );
      els.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());

      // The audience photo drifts against the scroll.
      const img = root.querySelector<HTMLElement>(".insc img");
      if (img?.parentElement) {
        let raf = 0;
        const onScroll = () => {
          if (raf) return;
          raf = requestAnimationFrame(() => {
            const r = img.parentElement!.getBoundingClientRect();
            const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
            img.style.transform = `translate3d(0,${(-p * 5).toFixed(2)}%,0)`;
            raf = 0;
          });
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        cleanups.push(() => window.removeEventListener("scroll", onScroll));
      }
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
