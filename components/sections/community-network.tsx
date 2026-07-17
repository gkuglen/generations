"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { SectionHeading } from "@/components/section-heading"
import { network, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "network")!

export function CommunityNetwork() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState<number | null>(null)

  const size = 460
  const center = size / 2
  const radius = 168
  const nodes = network.nodes.map((label, i) => {
    const angle = (i / network.nodes.length) * Math.PI * 2 - Math.PI / 2
    return {
      label,
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle),
    }
  })

  return (
    <div>
      <SectionHeading number={meta.number} kicker={meta.kicker} title={network.heading} />

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-12">
        <div className="space-y-5 lg:order-1">
          <p className="text-pretty text-lg leading-relaxed text-foreground/90">
            {network.lead}
          </p>
          <ul className="flex flex-wrap gap-2.5">
            {network.nodes.map((n, i) => (
              <li key={n}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-foreground/90 transition-colors hover:border-primary/50 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[pressed=true]:border-primary"
                  aria-pressed={active === i}
                >
                  {n}
                </button>
              </li>
            ))}
          </ul>
          <p className="text-sm italic text-muted-foreground">{network.note}</p>
        </div>

        <div className="lg:order-2">
          <div className="relative mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-4">
            <svg
              viewBox={`0 0 ${size} ${size}`}
              className="h-auto w-full"
              role="img"
              aria-label="A radial diagram showing each mural at the center, connected to artists, youth participants, neighborhoods, schools, community organizations, volunteers, sponsors, and residents."
            >
              {nodes.map((n, i) => {
                const isActive = active === null || active === i
                return (
                  <motion.line
                    key={`line-${i}`}
                    x1={center}
                    y1={center}
                    x2={n.x}
                    y2={n.y}
                    stroke="currentColor"
                    className={isActive ? "text-primary/50" : "text-border"}
                    strokeWidth={active === i ? 2 : 1}
                    initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                    whileInView={reduce ? undefined : { pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.05 * i }}
                  />
                )
              })}

              {/* outer nodes */}
              {nodes.map((n, i) => {
                const isActive = active === null || active === i
                return (
                  <g
                    key={`node-${i}`}
                    className={isActive ? "opacity-100" : "opacity-40"}
                    style={{ transition: "opacity 0.2s" }}
                  >
                    <circle cx={n.x} cy={n.y} r={5} className="fill-primary" />
                    <text
                      x={n.x}
                      y={n.y > center + 4 ? n.y + 18 : n.y - 12}
                      textAnchor="middle"
                      className="fill-foreground text-[13px] font-medium"
                    >
                      {n.label}
                    </text>
                  </g>
                )
              })}

              {/* center node */}
              <circle cx={center} cy={center} r={52} className="fill-accent/15" />
              <circle cx={center} cy={center} r={40} className="fill-accent" />
              <text
                x={center}
                textAnchor="middle"
                className="fill-accent-foreground text-[13px] font-semibold"
              >
                <tspan x={center} y={center - 3}>
                  Each
                </tspan>
                <tspan x={center} y={center + 13}>
                  artwork
                </tspan>
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
