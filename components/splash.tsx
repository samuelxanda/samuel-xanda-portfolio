"use client"

import * as React from "react"

import { useMarkIntroReady } from "@/components/intro-gate"
import { GlassIconReveal } from "@/components/ui/liquid-glass-logo-reveal"

const CREAM = "#f6f1eb"

export function Splash() {
  const [phase, setPhase] = React.useState<"play" | "leave" | "gone">("play")
  const markIntroReady = useMarkIntroReady()

  const leave = React.useCallback(() => {
    setPhase((current) => (current === "play" ? "leave" : current))
  }, [])
  const hold = React.useRef<number | null>(null)

  React.useEffect(() => {
    if (phase === "leave" || phase === "gone") markIntroReady()
  }, [phase, markIntroReady])

  React.useEffect(() => {
    return () => {
      if (hold.current) window.clearTimeout(hold.current)
    }
  }, [])

  React.useEffect(() => {
    if (phase !== "play") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("gone")
      return
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") leave()
    }
    const cap = window.setTimeout(leave, 8000)
    window.addEventListener("keydown", onKey)
    return () => {
      window.clearTimeout(cap)
      window.removeEventListener("keydown", onKey)
    }
  }, [phase, leave])

  React.useEffect(() => {
    if (phase === "gone") return
    const html = document.documentElement
    const prevHtml = html.style.overflow
    const prevBody = document.body.style.overflow
    html.style.overflow = "hidden"
    document.body.style.overflow = "hidden"
    return () => {
      html.style.overflow = prevHtml
      document.body.style.overflow = prevBody
    }
  }, [phase])

  React.useEffect(() => {
    if (phase !== "leave") return
    const done = window.setTimeout(() => setPhase("gone"), 560)
    return () => window.clearTimeout(done)
  }, [phase])

  if (phase === "gone") return null

  return (
    <div
      className={phase === "leave" ? "splash is-leaving" : "splash"}
      onClick={leave}
    >
      <GlassIconReveal
        className="splash-mark cursor-default"
        logo="/mark-transparent.svg"
        label="Samuel Xanda"
        look="light"
        background={CREAM}
        originalColors
        iconPlate={false}
        keepPlate={false}
        loop={false}
        replayOnClick={false}
        tileSize={640}
        logoScale={0.82}
        finalScale={1}
        onRest={() => {
          if (hold.current) return
          hold.current = window.setTimeout(leave, 650)
        }}
      />
    </div>
  )
}
