import { SectionHeading } from "@/components/section-heading"
import { vision, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "vision")!

export function LongTermVision() {
  return (
    <div>
      <SectionHeading number={meta.number} kicker={meta.kicker} title={vision.heading} />

      <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/90">
        {vision.lead}
      </p>

      <ul className="mt-8 flex flex-wrap gap-2.5">
        {vision.forms.map((f) => (
          <li
            key={f}
            className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground/90"
          >
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            They should not think
          </p>
          <p className="mt-3 font-serif text-xl font-medium leading-snug text-muted-foreground">
            {vision.emotionalGoal.not}
          </p>
        </div>
        <div className="rounded-2xl border border-primary/30 bg-secondary/50 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            They should think
          </p>
          <p className="mt-3 text-balance font-serif text-xl font-semibold leading-snug text-foreground">
            {vision.emotionalGoal.but}
          </p>
        </div>
      </div>
    </div>
  )
}
