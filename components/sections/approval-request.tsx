import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Check, Printer } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { approval, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "approval")!

export function ApprovalRequest({ withActions = true }: { withActions?: boolean }) {
  return (
    <div>
      <SectionHeading number={meta.number} kicker={meta.kicker} title={approval.heading} />

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <p className="text-pretty text-lg leading-relaxed text-foreground/90">
            {approval.lead}
          </p>
          <ul className="mt-5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {approval.guidance.map((g) => (
              <li key={g} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary"
                >
                  <Check className="h-3 w-3" />
                </span>
                <span className="text-base leading-relaxed text-foreground/90">
                  {g}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-border bg-muted">
          <Image
            src="/images/community-unveiling.png"
            alt="A small community gathering celebrating a freshly painted utility box mural"
            width={800}
            height={1000}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-primary/25 bg-primary/5 p-6 sm:p-8">
        <p className="text-balance font-serif text-2xl font-semibold leading-snug text-foreground sm:text-3xl">
          {approval.callToAction}
        </p>
        {withActions && (
          <div className="no-print mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/story"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              View the Guided Story
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/print"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print / Export PDF
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
