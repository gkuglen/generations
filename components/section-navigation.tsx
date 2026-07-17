"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { phases, sectionsByPhase, sections, type SectionId } from "@/lib/content"

export function SectionNavigation() {
  const [active, setActive] = useState<SectionId>(sections[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) {
          setActive(visible[0].target.id as SectionId)
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    )

    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav aria-label="Proposal sections" className="text-sm">
      <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        The Journey
      </p>
      <div className="space-y-5">
        {phases.map((phase) => {
          const phaseSections = sectionsByPhase(phase.id)
          const phaseActive = phaseSections.some((s) => s.id === active)
          return (
            <div key={phase.id}>
              <a
                href={`#phase-${phase.id}`}
                className={cn(
                  "flex items-baseline gap-2 px-3 pb-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors",
                  phaseActive ? "text-primary" : "text-muted-foreground/70 hover:text-foreground",
                )}
              >
                {phase.name}
              </a>
              <ul className="space-y-0.5 border-l border-border/70 pl-2">
                {phaseSections.map((s) => {
                  const isActive = s.id === active
                  return (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg px-3 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                          isActive
                            ? "bg-secondary font-medium text-foreground"
                            : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground",
                        )}
                      >
                        <span
                          className={cn(
                            "font-mono text-xs tabular-nums",
                            isActive ? "text-primary" : "text-muted-foreground/60",
                          )}
                        >
                          {s.number}
                        </span>
                        <span className="truncate">{s.title}</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
      </div>
    </nav>
  )
}
