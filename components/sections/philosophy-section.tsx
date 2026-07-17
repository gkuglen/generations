import { SectionHeading } from "@/components/section-heading"
import { philosophy, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "philosophy")!

export function PhilosophySection() {
  return (
    <div>
      <SectionHeading number={meta.number} kicker={meta.kicker} title={philosophy.heading} />

      <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/90">
        {philosophy.lead}
      </p>

      <figure className="mt-8 rounded-2xl border border-border bg-secondary/40 p-6 sm:p-8">
        <blockquote className="text-balance font-serif text-2xl font-semibold leading-snug text-foreground sm:text-3xl">
          {philosophy.statement}
        </blockquote>
      </figure>

      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {philosophy.beliefs.map((b, i) => (
          <li
            key={b.title}
            className="flex flex-col rounded-2xl border border-border bg-card p-6"
          >
            <span
              aria-hidden="true"
              className="font-mono text-sm tabular-nums text-primary"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 font-serif text-lg font-semibold text-foreground">
              {b.title}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              {b.body}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}
