"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { ArrowLeft, ArrowRight, X, ArrowUpRight } from "lucide-react"
import { StoryProgress } from "@/components/story-progress"
import { PriorityBadge } from "@/components/priority-badge"
import { sectionComponents } from "@/components/sections/registry"
import { phases, sectionsByPhase, site, heroImage, type Phase, type SectionMeta } from "@/lib/content"
import { cn } from "@/lib/utils"

type Slide =
  | { kind: "title" }
  | { kind: "phase"; phase: Phase; index: number }
  | { kind: "section"; section: SectionMeta }

const slides: Slide[] = [
  { kind: "title" },
  ...phases.flatMap((phase, index) => [
    { kind: "phase" as const, phase, index },
    ...sectionsByPhase(phase.id).map((section) => ({ kind: "section" as const, section })),
  ]),
]

const labels = slides.map((s) => {
  if (s.kind === "title") return "Welcome"
  if (s.kind === "phase") return s.phase.name
  return s.section.title
})

export function GuidedStory() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const reduce = useReducedMotion()
  const touchStartX = useRef<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const total = slides.length

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(total - 1, next))
      setDirection(clamped >= index ? 1 : -1)
      setIndex(clamped)
    },
    [index, total],
  )

  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault()
        next()
      } else if (e.key === "ArrowLeft") {
        e.preventDefault()
        prev()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [next, prev])

  // Scroll panel to top on slide change
  useEffect(() => {
    containerRef.current?.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
  }, [index, reduce])

  // Swipe gestures
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) > 60) {
      if (delta < 0) next()
      else prev()
    }
    touchStartX.current = null
  }

  const slide = slides[index]

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: reduce ? 0 : dir * 40 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: reduce ? 0 : dir * -40 }),
  }

  return (
    <div className="flex h-dvh flex-col bg-background">
      {/* Top bar: menu / leave guided mode */}
      <header className="flex items-center justify-between gap-4 border-b border-border/70 px-5 py-3 sm:px-8">
        <span className="font-serif text-base font-semibold text-foreground">
          {site.projectName}
          <span className="ml-2 text-sm font-normal text-muted-foreground">
            Guided Story
          </span>
        </span>
        <div className="flex items-center gap-2">
          <Link
            href="/proposal"
            className="hidden items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:inline-flex"
          >
            Explore freely
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/"
            aria-label="Exit guided story"
            className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Exit</span>
          </Link>
        </div>
      </header>

      {/* Slide area */}
      <div
        ref={containerRef}
        className="relative flex-1 overflow-y-auto paper-texture"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-live="polite"
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-4xl px-5 py-12 sm:px-8 sm:py-16"
          >
            {slide.kind === "title" ? (
              <TitleSlide />
            ) : slide.kind === "phase" ? (
              <PhaseSlide phase={slide.phase} index={slide.index} />
            ) : (
              (() => {
                const Section = sectionComponents[slide.section.id]
                return (
                  <div>
                    {slide.section.badge && (
                      <div className="mb-4">
                        <PriorityBadge label={slide.section.badge} />
                      </div>
                    )}
                    <Section />
                  </div>
                )
              })()
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <footer className="border-t border-border/70 bg-background/95 px-5 py-3 sm:px-8">
        <div className="mx-auto flex w-full max-w-4xl items-center gap-4">
          <button
            type="button"
            onClick={prev}
            disabled={index === 0}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40",
            )}
            aria-label="Previous slide"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="min-w-0 flex-1">
            <StoryProgress labels={labels} current={index} onSelect={goTo} />
          </div>

          <button
            type="button"
            onClick={next}
            disabled={index === total - 1}
            className={cn(
              "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40",
            )}
            aria-label="Next slide"
          >
            <span className="hidden sm:inline">Next</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </footer>
    </div>
  )
}

function TitleSlide() {
  return (
    <div className="flex flex-col items-center text-center">
      <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium tracking-wide text-muted-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
        A proposal for {site.location}
      </p>
      <h1 className="text-balance font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
        {site.projectName}
      </h1>
      <p className="mt-4 text-pretty text-xl font-medium text-foreground/90 sm:text-2xl">
        {site.tagline}
      </p>
      <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
        {site.intro}
      </p>
      <div className="relative mt-10 aspect-[16/10] w-full max-w-2xl overflow-hidden rounded-3xl border border-border bg-muted shadow-lg">
        <Image
          src={heroImage.src || "/placeholder.svg"}
          alt={heroImage.alt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-cover"
        />
      </div>
      <p className="mt-8 max-w-lg text-balance font-serif text-xl font-semibold leading-snug text-foreground">
        {site.primaryMessage}
      </p>
      <p className="mt-4 text-sm text-muted-foreground">
        Use the arrows, your keyboard, or swipe to move through the story.
      </p>
    </div>
  )
}

function PhaseSlide({ phase, index }: { phase: Phase; index: number }) {
  return (
    <div className="flex min-h-[60vh] flex-col justify-center">
      <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
        <span className="font-mono tabular-nums text-muted-foreground">
          {`0${index + 1}`}
        </span>
        <span aria-hidden="true" className="h-px w-10 bg-border" />
        Movement {index + 1} of {phases.length}
      </p>
      <h2 className="mt-5 text-balance font-serif text-5xl font-semibold leading-[1.02] tracking-tight text-foreground sm:text-6xl">
        {phase.name}
      </h2>
      <p className="mt-4 text-pretty text-xl font-medium text-foreground/90 sm:text-2xl">
        {phase.tagline}
      </p>
      <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
        {phase.blurb}
      </p>
      <ul className="mt-8 flex flex-wrap gap-2">
        {phase.sub.map((item) => (
          <li
            key={item}
            className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-foreground/90"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
