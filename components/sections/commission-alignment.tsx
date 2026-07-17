import { Check } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { alignment, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "alignment")!

export function CommissionAlignment() {
  return (
    <div>
      <SectionHeading number={meta.number} kicker={meta.kicker} title={alignment.heading} />

      <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/90">
        {alignment.lead}
      </p>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {alignment.items.map((item) => (
          <li
            key={item.priority}
            className="flex flex-col rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
              >
                <Check className="h-3.5 w-3.5" />
              </span>
              <h3 className="font-serif text-lg font-semibold leading-snug text-foreground">
                {item.priority}
              </h3>
            </div>
            <p className="mt-3 pl-9 text-base leading-relaxed text-muted-foreground">
              {item.how}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
