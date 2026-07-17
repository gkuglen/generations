import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { phases, sectionsByPhase, site } from "@/lib/content"

export function ProposalOverview() {
  return (
    <section
      aria-labelledby="overview-heading"
      className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 lg:py-20"
    >
      {/* message band */}
      <div className="rounded-3xl border border-border bg-card p-8 text-center sm:p-12">
        <p className="text-balance font-serif text-2xl font-semibold leading-snug text-foreground sm:text-3xl lg:text-4xl">
          {site.secondaryMessage}
        </p>
      </div>

      <div className="mt-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="overview-heading"
            className="font-serif text-2xl font-semibold text-foreground sm:text-3xl"
          >
            Explore the journey
          </h2>
          <p className="text-sm text-muted-foreground">
            {site.navInvitation}
          </p>
        </div>

        <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase, i) => {
            const count = sectionsByPhase(phase.id).length
            return (
              <li key={phase.id}>
                <Link
                  href={`/proposal#phase-${phase.id}`}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40 hover:bg-secondary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm tabular-nums text-muted-foreground">
                      {`0${i + 1}`}
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-foreground">
                    {phase.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {phase.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {phase.blurb}
                  </p>
                  <p className="mt-4 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground/70">
                    {`${count} ${count === 1 ? "section" : "sections"}`}
                  </p>
                </Link>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
