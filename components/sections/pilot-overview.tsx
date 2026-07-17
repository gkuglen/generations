import { Info } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { pilot, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "pilot")!

export function PilotOverview() {
  return (
    <div>
      <SectionHeading number={meta.number} kicker={meta.kicker} title={pilot.heading} />

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {pilot.assumptions.map((a) => (
          <div
            key={a.label}
            className="rounded-2xl border border-border bg-card p-5"
          >
            <p className="font-serif text-2xl font-semibold leading-tight text-primary">
              {a.value}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {a.label}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-6 flex items-start gap-3 rounded-xl border border-primary/25 bg-primary/5 px-5 py-4 text-sm leading-relaxed text-foreground/90">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <span>
          <span className="font-semibold">Preliminary values.</span> {pilot.disclaimer}
        </span>
      </p>
    </div>
  )
}
