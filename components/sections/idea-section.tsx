import { Check } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { idea, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "idea")!

export function IdeaSection() {
  return (
    <div>
      <SectionHeading number={meta.number} kicker={meta.kicker} title={idea.heading} />

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div className="space-y-5">
          <p className="text-pretty text-lg leading-relaxed text-foreground/90">
            {idea.lead}
          </p>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground">
            {idea.body}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
          <p className="text-sm font-semibold text-foreground">
            {idea.transforms.title}
          </p>
          <ul className="mt-4 space-y-3">
            {idea.transforms.items.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary"
                >
                  <Check className="h-3 w-3" />
                </span>
                <span className="text-base leading-relaxed text-foreground/90">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 grid gap-6 rounded-2xl border border-border bg-secondary/40 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            {idea.differentiator.label}
          </p>
          <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
            {idea.differentiator.body}
          </p>
        </div>
        <p className="text-balance font-serif text-2xl font-semibold leading-tight text-foreground sm:text-3xl">
          {idea.differentiator.statement}
        </p>
      </div>
    </div>
  )
}
