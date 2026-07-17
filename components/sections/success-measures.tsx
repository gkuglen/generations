import { BarChart3, HeartHandshake } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { success, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "success")!

export function SuccessMeasures() {
  return (
    <div>
      <SectionHeading
        number={meta.number}
        kicker={meta.kicker}
        title="Measure relationships, not just artwork."
      />
      <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/90">
        {success.intro}
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
          <div className="flex items-center gap-2.5 text-muted-foreground">
            <BarChart3 className="h-5 w-5" aria-hidden="true" />
            <h3 className="font-serif text-lg font-semibold text-foreground">
              {success.outputs.title}
            </h3>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {success.outputs.caption}
          </p>
          <ul className="mt-4 space-y-2.5">
            {success.outputs.items.map((m) => (
              <li
                key={m}
                className="flex items-start gap-2.5 text-base leading-relaxed text-foreground/90"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/60"
                />
                {m}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-primary/30 bg-secondary/40 p-6 sm:p-7">
          <div className="flex items-center gap-2.5 text-primary">
            <HeartHandshake className="h-5 w-5" aria-hidden="true" />
            <h3 className="font-serif text-lg font-semibold text-foreground">
              {success.relationships.title}
            </h3>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {success.relationships.caption}
          </p>
          <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {success.relationships.items.map((m) => (
              <li
                key={m}
                className="flex items-start gap-2.5 text-base leading-relaxed text-foreground/90"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                />
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-6 max-w-3xl text-sm italic text-muted-foreground">
        {success.note}
      </p>
    </div>
  )
}
