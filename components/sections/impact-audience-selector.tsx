"use client"

import { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { Check } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { benefits, sections } from "@/lib/content"
import { cn } from "@/lib/utils"

const meta = sections.find((s) => s.id === "benefits")!

export function ImpactAudienceSelector() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const audience = benefits[active]

  return (
    <div>
      <SectionHeading
        number={meta.number}
        kicker={meta.kicker}
        title="Benefits for everyone who takes part."
      />

      <div
        role="tablist"
        aria-label="Choose an audience"
        className="mt-8 flex flex-wrap gap-2"
      >
        {benefits.map((b, i) => {
          const isActive = i === active
          return (
            <button
              key={b.id}
              role="tab"
              type="button"
              id={`impact-tab-${b.id}`}
              aria-selected={isActive}
              aria-controls={`impact-panel-${b.id}`}
              onClick={() => setActive(i)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "border border-border bg-card text-foreground hover:bg-secondary/60",
              )}
            >
              {b.label}
            </button>
          )
        })}
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={audience.id}
            role="tabpanel"
            id={`impact-panel-${audience.id}`}
            aria-labelledby={`impact-tab-${audience.id}`}
            initial={{ opacity: 0, y: reduce ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="max-w-2xl text-balance font-serif text-xl font-semibold leading-snug text-foreground sm:text-2xl">
              {audience.headline}
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {audience.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent"
                  >
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-base leading-relaxed text-foreground/90">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
