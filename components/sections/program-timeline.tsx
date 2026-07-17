import { SectionHeading } from "@/components/section-heading"
import { timeline, timelineNote, sections } from "@/lib/content"

const meta = sections.find((s) => s.id === "timeline")!

export function ProgramTimeline() {
  return (
    <div>
      <SectionHeading
        number={meta.number}
        kicker={meta.kicker}
        title="A phased path from alignment to evaluation."
      />

      <ol className="mt-8 space-y-0">
        {timeline.map((phase, i) => (
          <li key={phase.number} className="relative flex gap-5 pb-8 last:pb-0">
            {/* connector line */}
            {i < timeline.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-[19px] top-10 h-[calc(100%-1.5rem)] w-px bg-border"
              />
            )}
            <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-card font-mono text-sm font-semibold text-primary">
              {phase.number}
            </span>
            <div className="pt-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {phase.duration}
              </p>
              <h3 className="mt-0.5 font-serif text-lg font-semibold text-foreground">
                {phase.title}
              </h3>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-2 max-w-2xl text-sm italic text-muted-foreground">
        {timelineNote}
      </p>
    </div>
  )
}
