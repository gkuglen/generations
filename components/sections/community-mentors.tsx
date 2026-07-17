import { GraduationCap, Check } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { mentors, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "mentors")!

export function CommunityMentors() {
  return (
    <div>
      <SectionHeading number={meta.number} kicker={meta.kicker} title={mentors.heading} />

      <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/90">
        {mentors.lead}
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <figure className="flex items-start gap-4 rounded-2xl border border-border bg-secondary/40 p-6 sm:p-8">
          <GraduationCap
            className="mt-1 h-6 w-6 shrink-0 text-primary"
            aria-hidden="true"
          />
          <blockquote className="text-balance font-serif text-2xl font-semibold leading-snug text-foreground">
            {mentors.principle}
          </blockquote>
        </figure>

        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Mentors provide
          </h3>
          <ul className="mt-4 space-y-2.5">
            {mentors.provides.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="text-base leading-relaxed text-foreground/90">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
        {mentors.outcome}
      </p>
    </div>
  )
}
