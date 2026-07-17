import { SectionHeading } from "@/components/section-heading"
import {
  partners,
  partnershipsLabel,
  partnershipsNote,
  sponsors,
  sections,
} from "@/lib/content"

const meta = sections.find((s) => s.id === "partnerships")!

export function PartnershipMap() {
  return (
    <div>
      <SectionHeading
        number={meta.number}
        kicker={meta.kicker}
        title="It takes a community to raise a mural."
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            {partnershipsLabel}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {partners.map((p) => (
              <li
                key={p}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground/90"
              >
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-sm italic text-muted-foreground">
            {partnershipsNote}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
          <h3 className="font-serif text-lg font-semibold text-foreground">
            {sponsors.heading}
          </h3>
          <p className="mt-2 text-base leading-relaxed text-muted-foreground">
            {sponsors.body}
          </p>

          {/* Example acknowledgement, framed as a preview */}
          <div className="mt-5 rounded-xl border border-border bg-secondary/40 p-5 text-center">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              {sponsors.example.prefix}
            </p>
            <p className="mt-1.5 font-serif text-lg font-semibold text-foreground">
              {sponsors.example.name}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {sponsors.example.line}
            </p>
          </div>

          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            {sponsors.optional.map((o) => (
              <li key={o} className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-muted-foreground/50"
                />
                {o}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
