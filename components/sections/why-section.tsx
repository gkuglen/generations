import Image from "next/image"
import { SectionHeading } from "@/components/section-heading"
import { why, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "why")!

export function WhySection() {
  return (
    <div>
      <SectionHeading number={meta.number} kicker={meta.kicker} title={why.heading} />
      <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/90">
        {why.lead}
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
        <div className="grid gap-4 sm:grid-cols-1">
          {why.columns.map((col) => (
            <div
              key={col.title}
              className="rounded-2xl border border-border bg-card p-5 sm:p-6"
            >
              <h3 className="font-serif text-lg font-semibold text-foreground">
                {col.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                {col.body}
              </p>
            </div>
          ))}
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-muted">
          <Image
            src="/images/hands-painting.png"
            alt="An older and a younger pair of hands sketching a colorful mural design together"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
      </div>

      <p className="mt-8 max-w-3xl rounded-xl border border-border bg-secondary/40 px-5 py-4 text-sm leading-relaxed text-muted-foreground">
        {why.note}
      </p>
    </div>
  )
}
