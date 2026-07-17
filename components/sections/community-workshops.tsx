import { Users } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { workshops, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "workshops")!

export function CommunityWorkshops() {
  return (
    <div>
      <SectionHeading number={meta.number} kicker={meta.kicker} title={workshops.heading} />

      <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/90">
        {workshops.lead}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
          <Users className="h-4 w-4 text-primary" aria-hidden="true" />
          Open to
        </span>
        {workshops.openTo.map((who) => (
          <span
            key={who}
            className="rounded-full border border-border bg-card px-3 py-1 text-sm text-foreground/90"
          >
            {who}
          </span>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Suggested workshop topics
        </h3>
        <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {workshops.topics.map((topic) => (
            <li
              key={topic}
              className="flex items-center gap-2.5 text-base leading-relaxed text-foreground/90"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
              />
              {topic}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-6 max-w-2xl text-pretty text-base italic leading-relaxed text-muted-foreground">
        {workshops.note}
      </p>
    </div>
  )
}
