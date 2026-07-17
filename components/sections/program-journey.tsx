"use client"

import { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { SectionHeading } from "@/components/section-heading"
import { journey, sections } from "@/lib/content"
import { cn } from "@/lib/utils"

const meta = sections.find((s) => s.id === "how")!

const detailRows = [
  { key: "what", label: "What happens" },
  { key: "who", label: "Who participates" },
  { key: "purpose", label: "Purpose" },
  { key: "outcome", label: "Expected outcome" },
] as const

export function ProgramJourney() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const stage = journey[active]

  return (
    <div>
      <SectionHeading
        number={meta.number}
        kicker={meta.kicker}
        title="Seven stages, from first invitation to public celebration."
      />
      <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/90">
        Select a stage to see what happens, who takes part, and what it produces.
      </p>

      {/* Stage rail */}
      <ol
        className="mt-8 flex flex-col gap-2 md:flex-row md:items-stretch md:gap-1"
        aria-label="Program stages"
      >
        {journey.map((s, i) => {
          const isActive = i === active
          return (
            <li key={s.id} className="md:flex-1">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={isActive ? "step" : undefined}
                className={cn(
                  "group relative flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:flex-col md:items-start md:gap-2",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-secondary/50",
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold",
                    isActive
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-secondary text-muted-foreground group-hover:text-foreground",
                  )}
                >
                  {i + 1}
                </span>
                <span className="text-sm font-semibold">{s.title}</span>
              </button>
            </li>
          )
        })}
      </ol>

      {/* Detail panel */}
      <div className="mt-6 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.id}
            initial={{ opacity: 0, y: reduce ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-sm text-muted-foreground">
                Stage {active + 1} of {journey.length}
              </span>
            </div>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-foreground sm:text-3xl">
              {stage.title}
            </h3>
            <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {detailRows.map((row) => (
                <div key={row.key}>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                    {row.label}
                  </dt>
                  <dd className="mt-1.5 text-base leading-relaxed text-foreground/90">
                    {stage[row.key]}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
