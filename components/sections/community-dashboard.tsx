import { LayoutDashboard } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { dashboard, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "dashboard")!

export function CommunityDashboard() {
  return (
    <div>
      <SectionHeading number={meta.number} kicker={meta.kicker} title={dashboard.heading} />

      <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-xs font-medium text-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        {dashboard.futureLabel}
      </p>

      <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/90">
        {dashboard.lead}
      </p>

      <div className="mt-8 rounded-2xl border border-border bg-card p-5 sm:p-7">
        <div className="flex items-center gap-2.5 text-primary">
          <LayoutDashboard className="h-5 w-5" aria-hidden="true" />
          <h3 className="font-serif text-lg font-semibold text-foreground">
            Alameda creative community — at a glance
          </h3>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {dashboard.stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-border bg-secondary/40 p-4"
            >
              <dt className="text-sm text-muted-foreground">{s.label}</dt>
              <dd className="mt-1 font-serif text-3xl font-semibold tabular-nums text-foreground">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 border-t border-border pt-5">
          <p className="text-sm font-semibold text-foreground">
            Additional views could include
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {dashboard.visualizations.map((v) => (
              <li
                key={v}
                className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-foreground/90"
              >
                {v}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-5 text-sm italic text-muted-foreground">
          {dashboard.disclaimer}
        </p>
      </div>
    </div>
  )
}
