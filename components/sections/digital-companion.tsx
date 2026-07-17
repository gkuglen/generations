import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, QrCode, Check } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { companion, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "companion")!

export function DigitalCompanion() {
  return (
    <div>
      <SectionHeading number={meta.number} kicker={meta.kicker} title={companion.heading} />

      <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-xs font-medium text-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        {companion.futureLabel}
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-muted">
            <Image
              src={companion.image || "/placeholder.svg"}
              alt={companion.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground">
            {companion.lead}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
          <div className="flex items-center gap-2.5 text-primary">
            <QrCode className="h-5 w-5" aria-hidden="true" />
            <h3 className="font-serif text-lg font-semibold text-foreground">
              {companion.experienceIntro}
            </h3>
          </div>
          <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {companion.experienceItems.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary"
                >
                  <Check className="h-3 w-3" />
                </span>
                <span className="text-sm leading-relaxed text-foreground/90">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <Link
            href={`/artwork/${companion.sampleSlug}`}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {companion.sampleCta}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-border bg-secondary/40 p-6 sm:p-8">
        <h3 className="font-serif text-xl font-semibold text-foreground">
          {companion.archive.title}
        </h3>
        <p className="mt-2 max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground">
          {companion.archive.body}
        </p>
      </div>
    </div>
  )
}
