import type { CSSProperties } from "react";
import { GlassSurface } from "@/components/glassyui/glass-surface";
import { cn } from "@/lib/utils";

/**
 * A project card whose cover has a rounded notch bitten out of its
 * bottom-right corner, with the "open" arrow nested inside it. The cut is
 * concentric with the arrow disc, and filleted where it meets the cover's
 * edges, so the cover curves into the notch instead of ending on a point.
 */

interface NotchedProjectCardProps {
  href: string;
  title: string;
  description?: string;
  image: string;
  imageAlt?: string;
  badge?: string;
  className?: string;
}

const DISC = 64; // the arrow disc, px
const BLOCK = 80; // the notch block, px
const FILLET = 28; // the curve where the cut meets the cover's edges, px
const CURVE = BLOCK - DISC / 2;

const NOTCH_MASK = [
  "linear-gradient(#fff,#fff)",
  "linear-gradient(#fff,#fff)",
  `radial-gradient(circle at 0 0, #fff ${FILLET - 0.5}px, transparent ${FILLET}px)`,
  "linear-gradient(#fff,#fff)",
  "linear-gradient(#fff,#fff)",
  `radial-gradient(circle at 0 0, #fff ${FILLET - 0.5}px, transparent ${FILLET}px)`,
  `radial-gradient(circle at 100% 100%, transparent ${CURVE}px, #fff ${CURVE}px)`,
].join(", ");

const notchMask: CSSProperties = {
  WebkitMaskImage: NOTCH_MASK,
  maskImage: NOTCH_MASK,
  WebkitMaskSize: `calc(100% - ${BLOCK + FILLET}px) 100%, ${FILLET}px calc(100% - ${FILLET}px), ${FILLET}px ${FILLET}px, ${BLOCK}px calc(100% - ${BLOCK + FILLET}px), ${BLOCK - FILLET}px ${FILLET}px, ${FILLET}px ${FILLET}px, ${CURVE}px ${CURVE}px`,
  maskSize: `calc(100% - ${BLOCK + FILLET}px) 100%, ${FILLET}px calc(100% - ${FILLET}px), ${FILLET}px ${FILLET}px, ${BLOCK}px calc(100% - ${BLOCK + FILLET}px), ${BLOCK - FILLET}px ${FILLET}px, ${FILLET}px ${FILLET}px, ${CURVE}px ${CURVE}px`,
  WebkitMaskPosition: `left top, right ${BLOCK}px top 0, right ${BLOCK}px bottom 0, right top, right ${FILLET}px bottom ${BLOCK}px, right 0 bottom ${BLOCK}px, right ${BLOCK - CURVE}px bottom ${BLOCK - CURVE}px`,
  maskPosition: `left top, right ${BLOCK}px top 0, right ${BLOCK}px bottom 0, right top, right ${FILLET}px bottom ${BLOCK}px, right 0 bottom ${BLOCK}px, right ${BLOCK - CURVE}px bottom ${BLOCK - CURVE}px`,
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskComposite: "source-over",
  maskComposite: "add",
};

export function NotchedProjectCard({
  href,
  title,
  description,
  image,
  imageAlt = "",
  badge,
  className,
}: NotchedProjectCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      data-cursor-label="Open"
      className={cn(
        "cursor-target group flex flex-col rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background",
        className,
      )}
    >
      <GlassSurface lens className="lg-panel--panel work-card-glass">
        <div className="relative">
          <div
            className="work-cover cursor-target relative aspect-[2.15/1] overflow-hidden rounded-[28px] bg-muted"
            style={notchMask}
            data-cursor-label="Open"
          >
            <img
              src={image}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-top transition-[scale] duration-500 group-hover:scale-[1.04]"
            />
            {badge && (
              <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center pt-4">
                <span className="rounded-full border border-white/40 bg-black/30 px-2.5 py-1 text-[11px] font-medium text-white">
                  {badge}
                </span>
              </div>
            )}
          </div>

          <span
            aria-hidden
            className="notch-arrow cursor-target absolute bottom-0 right-0 flex items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-[background-color,color,scale] duration-300 group-hover:scale-105"
            style={{ width: DISC, height: DISC }}
            data-cursor-label="Open"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-medium tracking-tight text-foreground">{title}</h3>
        {description && (
          <p className="mt-2 text-[15px] leading-[1.65] text-foreground">{description}</p>
        )}
      </GlassSurface>
    </a>
  );
}
