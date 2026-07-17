import type { Metadata } from "next"
import Link from "next/link"
import { PlayCircle } from "lucide-react"
import { MainNavigation } from "@/components/main-navigation"
import { SiteFooter } from "@/components/site-footer"
import { SectionNavigation } from "@/components/section-navigation"
import { PriorityBadge } from "@/components/priority-badge"
import { sectionComponents } from "@/components/sections/registry"
import { phases, sectionsByPhase, site } from "@/lib/content"

export const metadata: Metadata = {
  title: "Explore the Proposal — Generations in Color",
  description:
    "Explore the initiative as a five-part journey — Discover, Learn, Collaborate, Create, and Grow — covering the vision, mentorship and workshops, collaboration, the pilot, precedents, the community knowledge network, and the approval request.",
}

export default function ProposalPage() {
  return (
    <div className="min-h-dvh paper-texture">
      <MainNavigation />

      <main id="main" className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Page intro */}
        <div className="border-b border-border/70 py-12 lg:py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            Explore the Proposal
          </p>
          <h1 className="mt-3 max-w-3xl text-balance font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            {site.primaryMessage}
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Browse the full proposal in any order. Prefer a guided walkthrough?
          </p>
          <Link
            href="/story"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <PlayCircle className="h-4 w-4" aria-hidden="true" />
            Switch to the Guided Story
          </Link>
        </div>

        <div className="flex gap-12 py-12 lg:py-16">
          {/* Sticky side nav (desktop) */}
          <aside className="no-print hidden w-56 shrink-0 lg:block">
            <div className="sticky top-24">
              <SectionNavigation />
            </div>
          </aside>

          {/* Sections, grouped by journey phase */}
          <div className="min-w-0 flex-1 space-y-16 lg:space-y-24">
            {phases.map((phase, phaseIndex) => (
              <div key={phase.id} className="space-y-16 lg:space-y-24">
                {/* Phase intro */}
                <div
                  id={`phase-${phase.id}`}
                  className="scroll-mt-24 border-t border-border pt-8 first:border-t-0 first:pt-0"
                >
                  <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                    <span className="font-mono tabular-nums text-muted-foreground">
                      {`0${phaseIndex + 1}`}
                    </span>
                    {phase.name}
                  </p>
                  <h2 className="mt-2 text-balance font-serif text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                    {phase.tagline}
                  </h2>
                  <p className="mt-2 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
                    {phase.blurb}
                  </p>
                </div>

                {sectionsByPhase(phase.id).map((s) => {
                  const Section = sectionComponents[s.id]
                  return (
                    <section
                      key={s.id}
                      id={s.id}
                      aria-labelledby={`${s.id}-title`}
                      className="scroll-mt-24"
                    >
                      <h3 id={`${s.id}-title`} className="sr-only">
                        {s.title}
                      </h3>
                      {s.badge && (
                        <div className="mb-4">
                          <PriorityBadge label={s.badge} />
                        </div>
                      )}
                      <Section />
                    </section>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
