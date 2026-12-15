"use client";

import confetti from "canvas-confetti";
import { useEffect } from "react";
import { fireConfetti } from "@/components/goodui/confetti";

const COLORS = ["#f6f1eb", "#ffd0c4", "#ffe8a3", "#ffffff", "#af1516", "#8d1012"];

/** How close to the last section's bottom counts as touching it, in px. */
const THRESHOLD = 24;

/**
 * Fires a dense left/right bottom celebration when the scroll reaches
 * the bottom of the last section.
 */
export function CelebrationCursor() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let armed = true;
    let timers: number[] = [];

    const touchingZone = () => {
      const section = document.querySelector<HTMLElement>("#contact");
      if (!section) return false;
      return section.getBoundingClientRect().bottom <= window.innerHeight + THRESHOLD;
    };

    const clearTimers = () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers = [];
    };

    const bandOrigins = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      return {
        left: { x: Math.max(28, w * 0.06), y: h - 24 },
        right: { x: Math.min(w - 28, w * 0.94), y: h - 24 },
        midY: 0.96,
      };
    };

    const celebrate = () => {
      clearTimers();
      const { left, right, midY } = bandOrigins();

      const paper = (
        origin: { x: number; y: number },
        angle: number,
        count: number,
        velocity: number,
      ) => {
        fireConfetti({
          origin,
          angle,
          spread: 72,
          particleCount: count,
          startVelocity: velocity,
          gravity: 0.9,
          shapes: ["square", "strip", "square", "circle"],
          colors: COLORS,
          scalar: 1.45,
        });
      };

      // Big side cannons from inside the red band
      paper(left, 60, 160, 52);
      paper(right, 120, 160, 52);

      const sideCannon = (x: number, angle: number, count = 140) => {
        void confetti({
          particleCount: count,
          angle,
          spread: 70,
          startVelocity: 58,
          origin: { x, y: midY },
          colors: COLORS,
          shapes: ["square", "circle"],
          scalar: 1.55,
          zIndex: 9999,
          disableForReducedMotion: true,
        });
      };
      sideCannon(0.04, 58, 150);
      sideCannon(0.96, 122, 150);

      const volley = (delay: number, fn: () => void) => {
        timers.push(window.setTimeout(fn, delay));
      };

      volley(160, () => {
        paper(left, 68, 100, 46);
        paper(right, 112, 100, 46);
      });

      volley(300, () => {
        void confetti({
          particleCount: 100,
          spread: 110,
          startVelocity: 42,
          origin: { x: 0.5, y: midY + 0.04 },
          colors: COLORS,
          shapes: ["star", "circle", "square"],
          scalar: 1.6,
          zIndex: 9999,
          disableForReducedMotion: true,
        });
      });

      volley(480, () => {
        sideCannon(0.06, 55, 120);
        sideCannon(0.94, 125, 120);
      });

      volley(700, () => {
        const w = window.innerWidth;
        paper({ x: w * 0.5, y: left.y }, 90, 130, 48);
      });

      volley(960, () => {
        sideCannon(0.1, 62, 90);
        sideCannon(0.9, 118, 90);
      });
    };

    const onScroll = () => {
      if (touchingZone()) {
        if (armed) {
          armed = false;
          celebrate();
        }
      } else {
        armed = true;
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimers();
    };
  }, []);

  return null;
}
