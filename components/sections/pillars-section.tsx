import { SectionHeading } from "@/components/section-heading"
import { pillars, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "pillars")!

export function PillarsSection() {
  return (
    <div>
      <SectionHeading number={meta.number} kicker={meta.kicker} title={pillars.heading} />

      <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/90">
        {pillars.lead}
      </p>

      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.items.map((p, i) => (
          <li
            key={p.id}
            className="flex flex-col rounded-2xl border border-border bg-card p-6"
          >
            <span
              aria-hidden="true"
              className="font-mono text-sm tabular-nums text-primary"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 font-serif text-xl font-semibold text-foreground">
              {p.name}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              {p.body}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}
