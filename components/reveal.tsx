"use client";

import type { ReactNode } from "react";
import { useIntroReady } from "@/components/intro-gate";
import { cn } from "@/lib/utils";

/** Hero fades in as the splash starts leaving (opacity only — `.stage` owns transform). */
export function HeroEntrance({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ready = useIntroReady();

  return (
    <div className={cn("hero-entrance", className)} data-ready={ready || undefined}>
      {children}
    </div>
  );
}
