"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect, useRef } from "react";
import { useIntroReady } from "@/components/intro-gate";

const SETTLE_DELAY = 140;
// How far past a page edge (as a share of the viewport) a scroll must go to move on to the next page.
const PAGE_THRESHOLD = 0.12;

/**
 * Smooth wheel scrolling for the whole page. Sections that fit the viewport settle like pages;
 * a section taller than the viewport (Projects) scrolls freely between its top and bottom edges.
 */
export function SmoothScroll() {
  const ready = useIntroReady();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.1, anchors: true, autoRaf: true });
    lenisRef.current = lenis;
    let direction: 1 | -1 = 1;
    let timer = 0;

    const pages = () => {
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      const edges = new Set<number>();
      const free: [number, number][] = [];
      document.querySelectorAll<HTMLElement>("main > section").forEach((section) => {
        const top = Math.round(section.getBoundingClientRect().top + window.scrollY);
        const bottom = top + section.offsetHeight - vh;
        edges.add(Math.min(top, max));
        if (bottom > top + 1) {
          edges.add(Math.min(bottom, max));
          free.push([top, bottom]);
        }
      });
      return { vh, edges: [...edges].sort((a, b) => a - b), free };
    };

    const settle = () => {
      const y = lenis.scroll;
      const { vh, edges, free } = pages();
      if (!edges.length || free.some(([top, bottom]) => y > top + 1 && y < bottom - 1)) return;

      const above = edges.find((edge) => edge >= y) ?? edges[edges.length - 1];
      const below = [...edges].reverse().find((edge) => edge <= y) ?? edges[0];
      const threshold = vh * PAGE_THRESHOLD;
      const target =
        direction > 0
          ? y - below > threshold ? above : below
          : above - y > threshold ? below : above;

      if (Math.abs(target - y) > 1) lenis.scrollTo(target, { duration: 0.9 });
    };

    lenis.on("scroll", (instance: Lenis) => {
      if (instance.direction) direction = instance.direction;
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, SETTLE_DELAY);
    });

    return () => {
      window.clearTimeout(timer);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (ready) lenis.start();
    else lenis.stop();
  }, [ready]);

  return null;
}
